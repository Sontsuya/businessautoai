"""Live monitoring/execution loop.

Structured so the decision logic (indicators -> signal -> risk check ->
sizing -> order) is identical to the backtester's, and is independent of
the exact MetaApi calls - `candle_source` and `broker` are injectable so
the loop can be unit-tested with stubs, without a live connection.

Each cycle first reconciles any trades that closed on the broker side
since the last cycle into the RiskManager (`_closing_deals_pnl`), so the
daily-loss / consecutive-loss circuit breaker reflects what actually
happened in the account - not just orders this process itself placed -
even across a restart (as long as `since` covers the gap).
"""
from __future__ import annotations

import asyncio
import logging
from datetime import datetime, timezone

import pandas as pd

from . import patterns
from .broker_metaapi import BrokerAdapter, OrderIntent
from .risk_manager import RiskManager, position_size

log = logging.getLogger(__name__)

_CLOSING_ENTRY_TYPES = {"DEAL_ENTRY_OUT", "DEAL_ENTRY_OUT_BY"}


def _closing_deals_pnl(deals: list[dict], symbol: str) -> list[tuple[object, float]]:
    """Pure helper: extract (day, net_pnl) for closing deals of `symbol` from
    raw MetaApi deal dicts. Kept separate from any network call so it can be
    unit-tested with plain dicts.

    Expects each deal dict to (optionally) have: symbol, entryType, time,
    profit, commission, swap. Missing cost fields default to 0.
    """
    results = []
    for deal in deals:
        if deal.get("symbol") != symbol:
            continue
        if deal.get("entryType") not in _CLOSING_ENTRY_TYPES:
            continue
        net = deal.get("profit", 0.0) + deal.get("commission", 0.0) + deal.get("swap", 0.0)
        ts = deal.get("time")
        if isinstance(ts, str):
            ts = datetime.fromisoformat(ts.replace("Z", "+00:00"))
        results.append((ts.date(), net))
    return results


class LiveRunner:
    def __init__(self, cfg, broker: BrokerAdapter | None = None, candle_source=None):
        self.cfg = cfg
        self.broker = broker or BrokerAdapter(cfg)
        self.candle_source = candle_source or (lambda: self.broker.get_candles(cfg.symbol, cfg.timeframe))
        self.risk_mgr = RiskManager(cfg.max_daily_loss_pct, cfg.max_consecutive_losses)
        self._last_sync_time = datetime.now(timezone.utc)

    async def _sync_closed_trades(self) -> None:
        try:
            deals = await self.broker.get_closed_deals(self._last_sync_time)
        except Exception:
            log.exception(
                "Could not fetch closed-deal history for risk reconciliation - "
                "the circuit breaker may be out of sync until this succeeds again."
            )
            return
        for day, pnl in _closing_deals_pnl(deals, self.cfg.symbol):
            self.risk_mgr.record_trade_result(day, pnl)
        self._last_sync_time = datetime.now(timezone.utc)

    async def step(self) -> None:
        await self._sync_closed_trades()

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
