import asyncio
import sys
from pathlib import Path
from types import SimpleNamespace

import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src import patterns
from src.live_runner import LiveRunner, _closing_deals_pnl
from tests.synthetic_data import make_synthetic_ohlc


def make_cfg(**overrides):
    base = dict(
        symbol="EURUSD", timeframe="1h", strategy="ema_trend",
        contract_size=100000, pip_size=0.0001, min_lot=0.01, lot_step=0.01, max_lot=1.0,
        risk_pct_per_trade=0.05, max_daily_loss_pct=0.5, max_consecutive_losses=10,
        starting_balance=1000, spread_pips=0.0, commission_per_lot_round_turn=0.0,
        ema_fast=5, ema_slow=10, ema_trend_filter=20, rsi_period=14, rsi_oversold=30, rsi_overbought=70,
        atr_period=14, atr_mult_sl=1.5, atr_mult_tp=3.0, bollinger_period=20, bollinger_std=2.0, orb_minutes=60,
    )
    base.update(overrides)
    return SimpleNamespace(**base)


class StubBroker:
    def __init__(self, equity=1000, open_position=False):
        self.equity = equity
        self.open_position = open_position
        self.orders = []
        self.closed_deals = []

    async def get_account_info(self):
        return {"balance": self.equity, "equity": self.equity}

    async def has_open_position(self, symbol):
        return self.open_position

    async def get_closed_deals(self, since):
        return self.closed_deals

    async def place_order(self, intent):
        self.orders.append(intent)
        return {"status": "ok"}


async def _async_return(value):
    return value


def test_closing_deals_pnl_filters_symbol_and_entry_type():
    deals = [
        {
            "symbol": "EURUSD", "entryType": "DEAL_ENTRY_OUT", "time": "2024-01-01T10:00:00Z",
            "profit": -5.0, "commission": -0.5, "swap": 0.0,
        },
        {
            "symbol": "GBPUSD", "entryType": "DEAL_ENTRY_OUT", "time": "2024-01-01T11:00:00Z",
            "profit": 100.0, "commission": 0.0, "swap": 0.0,
        },
        {
            "symbol": "EURUSD", "entryType": "DEAL_ENTRY_IN", "time": "2024-01-01T09:00:00Z",
            "profit": 0.0, "commission": 0.0, "swap": 0.0,
        },
    ]
    results = _closing_deals_pnl(deals, "EURUSD")
    assert len(results) == 1
    _, pnl = results[0]
    assert pnl == -5.5


def test_step_skips_when_position_already_open():
    cfg = make_cfg()
    broker = StubBroker(equity=1000, open_position=True)
    df = make_synthetic_ohlc(n=200)
    runner = LiveRunner(cfg, broker=broker, candle_source=lambda: _async_return(df))
    asyncio.run(runner.step())
    assert broker.orders == []


def test_step_skips_when_risk_halted():
    cfg = make_cfg(max_consecutive_losses=1)
    broker = StubBroker(equity=1000, open_position=False)
    df = make_synthetic_ohlc(n=200)
    runner = LiveRunner(cfg, broker=broker, candle_source=lambda: _async_return(df))
    runner.risk_mgr.record_trade_result(df.index[-1].date(), -5)
    asyncio.run(runner.step())
    assert broker.orders == []


def test_step_places_order_on_forced_signal(monkeypatch):
    cfg = make_cfg(strategy="__test_forced__")
    broker = StubBroker(equity=1000, open_position=False)
    df = make_synthetic_ohlc(n=200)

    def forced_strategy(enriched_df, _cfg):
        out = pd.DataFrame({"signal": 0, "sl_dist": None, "tp_dist": None}, index=enriched_df.index)
        out.iloc[-2, out.columns.get_loc("signal")] = 1
        out.iloc[-2, out.columns.get_loc("sl_dist")] = 0.0020
        out.iloc[-2, out.columns.get_loc("tp_dist")] = 0.0040
        return out

    monkeypatch.setitem(patterns.STRATEGIES, "__test_forced__", forced_strategy)

    runner = LiveRunner(cfg, broker=broker, candle_source=lambda: _async_return(df))
    asyncio.run(runner.step())

    assert len(broker.orders) == 1
    order = broker.orders[0]
    assert order.direction == 1
    assert order.lots > 0


def test_step_syncs_closed_deals_before_checking_risk():
    cfg = make_cfg(max_consecutive_losses=1)
    broker = StubBroker(equity=1000, open_position=False)
    df = make_synthetic_ohlc(n=200)
    broker.closed_deals = [
        {
            "symbol": "EURUSD", "entryType": "DEAL_ENTRY_OUT",
            "time": df.index[-1].to_pydatetime().isoformat() + "Z",
            "profit": -5.0, "commission": 0.0, "swap": 0.0,
        }
    ]
    runner = LiveRunner(cfg, broker=broker, candle_source=lambda: _async_return(df))
    asyncio.run(runner.step())
    # the synced loss alone should already trip the 1-loss halt, so no order fires
    assert broker.orders == []
    assert runner.risk_mgr.consecutive_losses == 1
