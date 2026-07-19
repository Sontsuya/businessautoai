"""Live execution adapter: bridges the bot to your HFM MT4/5 account via
MetaApi.cloud (https://metaapi.cloud) - a hosted service that talks to the
MetaTrader terminal for you, so this code never touches your broker
password directly.

SAFETY GATES - both are required before a single real order is sent:
    LIVE_TRADING=true   (in .env)
    CONFIRM_LIVE=I_UNDERSTAND_THE_RISK   (in .env)
Missing or wrong either one keeps every method here in dry-run: it logs
what it *would* have sent and returns without calling the broker.

Setup (do this on an HFM DEMO account first, not the $20 live one):
    1. Create a free account at https://metaapi.cloud
    2. Add your HFM MT4/5 account (server + login/password) to MetaApi -
       this gives you METAAPI_ACCOUNT_ID; generate an API token for
       METAAPI_TOKEN under Dashboard > API access.
    3. Put both in your .env (see .env.example).
    4. Run scripts/run_live.py with LIVE_TRADING=false first and confirm
       the logged signals/order intents look right for at least a couple
       of weeks of demo/paper observation before flipping LIVE_TRADING=true.

NOTE: the metaapi-cloud-sdk Python package's method names below reflect
its documented API at time of writing. SDK surfaces do change between
versions - if `connect()` raises AttributeError, check
https://metaapi.cloud/docs/client/python/ for the exact call your
installed version expects.
"""
from __future__ import annotations

import logging
from dataclasses import dataclass
from datetime import datetime, timezone

import pandas as pd

log = logging.getLogger(__name__)

_LIVE_CONFIRM_TOKEN = "I_UNDERSTAND_THE_RISK"


@dataclass
class OrderIntent:
    symbol: str
    direction: int  # 1 = buy, -1 = sell
    lots: float
    stop_loss: float
    take_profit: float
    comment: str = "trading-bot"


class BrokerAdapter:
    def __init__(self, cfg):
        self.cfg = cfg
        self._connection = None
        self.live_enabled = bool(cfg.live_trading and cfg.confirm_live == _LIVE_CONFIRM_TOKEN)
        if cfg.live_trading and not self.live_enabled:
            log.warning(
                "LIVE_TRADING=true but CONFIRM_LIVE does not match the required "
                "confirmation token - staying in DRY-RUN. Set CONFIRM_LIVE=%s "
                "in .env to actually enable live orders.",
                _LIVE_CONFIRM_TOKEN,
            )
        log.info("BrokerAdapter starting in %s mode.", "LIVE" if self.live_enabled else "DRY-RUN")

    async def connect(self) -> None:
        if not self.cfg.metaapi_token or not self.cfg.metaapi_account_id:
            raise RuntimeError(
                "METAAPI_TOKEN and METAAPI_ACCOUNT_ID must be set in .env to connect - "
                "see broker_metaapi.py module docstring for setup steps."
            )
        from metaapi_cloud_sdk import MetaApi

        api = MetaApi(self.cfg.metaapi_token)
        account = await api.metatrader_account_api.get_account(self.cfg.metaapi_account_id)
        await account.wait_connected()
        connection = account.get_rpc_connection()
        await connection.connect()
        await connection.wait_synchronized()
        self._connection = connection
        log.info("Connected to MetaApi account %s", self.cfg.metaapi_account_id)

    async def get_account_info(self) -> dict:
        info = await self._connection.get_account_information()
        return {"balance": info["balance"], "equity": info["equity"]}

    async def has_open_position(self, symbol: str) -> bool:
        positions = await self._connection.get_positions()
        return any(p["symbol"] == symbol for p in positions)

    async def get_candles(self, symbol: str, timeframe: str, limit: int = 300) -> pd.DataFrame:
        """Fetch recent OHLC candles as a dataframe indexed by time.

        NOTE: verify `get_historical_candles`'s exact signature against your
        installed metaapi-cloud-sdk version's docs
        (https://metaapi.cloud/docs/client/python/) - it may differ by
        release.
        """
        candles = await self._connection.get_historical_candles(
            symbol=symbol, timeframe=timeframe, start_time=None, limit=limit,
        )
        df = pd.DataFrame(candles)
        df["time"] = pd.to_datetime(df["time"])
        df = df.set_index("time").rename(columns={"tickVolume": "volume"})
        return df[["open", "high", "low", "close", "volume"]].sort_index()

    async def get_closed_deals(self, since: datetime) -> list[dict]:
        """Fetch closing deals since `since` (UTC), for risk-manager reconciliation.

        NOTE: verify `get_deals_by_time_range`'s exact signature against your
        installed metaapi-cloud-sdk version's docs - some versions expose
        this on the RPC connection, others via a history-storage object. If
        this raises AttributeError, adjust to match your version before
        relying on the live circuit breaker being accurate.
        """
        until = datetime.now(timezone.utc)
        return await self._connection.get_deals_by_time_range(since, until)

    async def close_position(self, symbol: str) -> None:
        """Close any open position(s) on `symbol` - used for the weekend flatten rule.

        NOTE: verify `close_positions_by_symbol` against your installed
        metaapi-cloud-sdk version's docs - some versions may instead require
        closing by individual position id via get_positions().
        """
        if not self.live_enabled:
            log.info("[DRY-RUN] Would close open position(s) on %s ahead of the weekend.", symbol)
            return
        await self._connection.close_positions_by_symbol(symbol)
        log.info("Closed open position(s) on %s ahead of the weekend.", symbol)

    async def place_order(self, intent: OrderIntent) -> dict | None:
        if not self.live_enabled:
            log.info(
                "[DRY-RUN] Would place %s %s lots=%.2f sl=%.5f tp=%.5f",
                "BUY" if intent.direction == 1 else "SELL",
                intent.symbol, intent.lots, intent.stop_loss, intent.take_profit,
            )
            return None

        if intent.direction == 1:
            result = await self._connection.create_market_buy_order(
                intent.symbol, intent.lots, intent.stop_loss, intent.take_profit,
                {"comment": intent.comment},
            )
        else:
            result = await self._connection.create_market_sell_order(
                intent.symbol, intent.lots, intent.stop_loss, intent.take_profit,
                {"comment": intent.comment},
            )
        log.info("Live order placed: %s", result)
        return result
