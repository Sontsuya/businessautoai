"""Live monitoring/execution loop.

Structured so the decision logic (indicators -> signal -> risk check ->
sizing -> order) is identical to the backtester's, and is independent of
the exact MetaApi candle-fetching call - `candle_source` is injectable so
it can be unit-tested with synthetic data without a live connection.

KNOWN LIMITATION - read before enabling LIVE_TRADING:
This loop currently derives its consecutive-loss / daily-loss circuit
breaker state only from trades it places itself in this process. It does
NOT yet reconcile against your MT4/5 account's closed-trade history, so
if the process restarts mid-day, or a position is closed manually/by the
broker between polls, the circuit breaker can lose track. Until
`sync_closed_trades` is wired up to your MetaApi SDK version's deal
history API and tested, treat the daily/consecutive-loss halt as
best-effort, not a hard guarantee - watch the account yourself too,
especially in the first weeks.
"""
from __future__ import annotations

import asyncio
import logging

import pandas as pd

from . import patterns
from .broker_metaapi import BrokerAdapter, OrderIntent
from .risk_manager import RiskManager, position_size

log = logging.getLogger(__name__)


class LiveRunner:
    def __init__(self, cfg, broker: BrokerAdapter | None = None, candle_source=None):
        self.cfg = cfg
        self.broker = broker or BrokerAdapter(cfg)
        self.candle_source = candle_source or self._default_candle_source
        self.risk_mgr = RiskManager(cfg.max_daily_loss_pct, cfg.max_consecutive_losses)

    async def _default_candle_source(self) -> pd.DataFrame:
        # Verify this call against your installed metaapi-cloud-sdk version's
        # docs (https://metaapi.cloud/docs/client/python/) before relying on it -
        # method name/shape may differ by SDK release.
        candles = await self.broker._connection.get_historical_candles(
            symbol=self.cfg.symbol, timeframe=self.cfg.timeframe, start_time=None, limit=300,
        )
        df = pd.DataFrame(candles)
        df["time"] = pd.to_datetime(df["time"])
        df = df.set_index("time").rename(columns={"tickVolume": "volume"})
        return df[["open", "high", "low", "close", "volume"]].sort_index()

    async def step(self) -> None:
        df = await self.candle_source()
        warmup = max(self.cfg.ema_trend_filter, self.cfg.atr_period, self.cfg.bollinger_period) + 2
        if len(df) < warmup:
            log.warning("Only %d candles available, need >= %d for indicators to warm up.", len(df), warmup)
            return

        enriched = patterns.prepare_indicators(df, self.cfg)
        signal_df = patterns.STRATEGIES[self.cfg.strategy](enriched, self.cfg)
        latest = signal_df.iloc[-2]  # last fully-closed bar, not the forming one
        day = df.index[-1].date()

        account_info = await self.broker.get_account_info()
        equity = account_info["equity"]

        if await self.broker.has_open_position(self.cfg.symbol):
            log.info("Position already open on %s - skipping this bar.", self.cfg.symbol)
            return

        can_trade, reason = self.risk_mgr.can_trade(day, equity)
        if not can_trade:
            log.warning("Not trading: %s", reason)
            return

        if latest["signal"] == 0 or pd.isna(latest["sl_dist"]):
            log.info("No signal on latest closed bar.")
            return

        sizing = position_size(
            equity, self.cfg.risk_pct_per_trade, latest["sl_dist"], self.cfg.pip_size,
            self.cfg.contract_size, self.cfg.min_lot, self.cfg.lot_step, self.cfg.max_lot,
        )
        if sizing.warning:
            log.warning(sizing.warning)
        if sizing.lots <= 0:
            log.info("Computed lot size is 0 - skipping trade.")
            return

        direction = int(latest["signal"])
        last_close = df["close"].iloc[-1]
        sl_price = last_close - direction * latest["sl_dist"]
        tp_price = last_close + direction * latest["tp_dist"]

        intent = OrderIntent(self.cfg.symbol, direction, sizing.lots, sl_price, tp_price)
        result = await self.broker.place_order(intent)
        log.info("Order intent processed: %s", result)

    async def run_forever(self, poll_seconds: int | None = None) -> None:
        interval = poll_seconds or patterns.timeframe_to_minutes(self.cfg.timeframe) * 60
        await self.broker.connect()
        log.info("Live runner started: %s %s, polling every %ds", self.cfg.symbol, self.cfg.timeframe, interval)
        while True:
            try:
                await self.step()
            except Exception:
                log.exception("Error during live step - will retry next cycle.")
            await asyncio.sleep(interval)
