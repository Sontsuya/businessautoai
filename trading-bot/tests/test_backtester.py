import sys
from pathlib import Path
from types import SimpleNamespace

import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src.backtester import run_backtest, walk_forward_split
from tests.synthetic_data import make_synthetic_ohlc


def make_cfg(**overrides):
    base = dict(
        contract_size=100000, pip_size=0.0001, min_lot=0.01, lot_step=0.01, max_lot=1.0,
        risk_pct_per_trade=0.05, max_daily_loss_pct=0.5, max_consecutive_losses=10,
        max_trades_per_day=999, starting_balance=1000, spread_pips=0.0, commission_per_lot_round_turn=0.0,
    )
    base.update(overrides)
    return SimpleNamespace(**base)


def test_position_force_closed_on_last_bar_of_the_week():
    idx = pd.DatetimeIndex(
        [
            "2024-01-04 00:00",  # Thursday
            "2024-01-04 01:00",  # Thursday
            "2024-01-05 00:00",  # Friday
            "2024-01-05 01:00",  # Friday - last bar of the week
            "2024-01-08 00:00",  # Monday
            "2024-01-08 01:00",  # Monday
        ]
    )
    price_df = pd.DataFrame(
        {"open": [1.1000] * 6, "high": [1.1000] * 6, "low": [1.1000] * 6, "close": [1.1000] * 6},
        index=idx,
    )
    signal_df = pd.DataFrame(
        {
            "signal": [1, 0, 0, 0, 0, 0],
            "sl_dist": [0.0100, None, None, None, None, None],  # far away, won't be hit
            "tp_dist": [0.0200, None, None, None, None, None],  # far away, won't be hit
        },
        index=idx,
    )

    cfg = make_cfg(weekend_flatten_weekday=4)  # Friday
    result = run_backtest(price_df, signal_df, cfg, starting_balance=1000)

    assert result.total_trades == 1
    trade = result.trades[0]
    assert trade.reason == "weekend_flatten"
    assert trade.exit_time == idx[3]  # Friday 01:00, the last bar before the Monday gap


def test_no_new_entry_opens_on_the_weekend_flatten_bar():
    """Regression test: a position opened on the same bar that triggers the
    weekend force-close would immediately ride right back into the gap it
    was meant to avoid - entries on that bar must be blocked."""
    idx = pd.DatetimeIndex(
        [
            "2024-01-04 00:00",  # Thursday
            "2024-01-04 01:00",  # Thursday
            "2024-01-05 00:00",  # Friday - signal fires here
            "2024-01-05 01:00",  # Friday - last bar of the week (would-be entry bar)
            "2024-01-08 00:00",  # Monday
            "2024-01-08 01:00",  # Monday
        ]
    )
    price_df = pd.DataFrame(
        {"open": [1.1000] * 6, "high": [1.1000] * 6, "low": [1.1000] * 6, "close": [1.1000] * 6},
        index=idx,
    )
    signal_df = pd.DataFrame(
        {
            "signal": [0, 0, 1, 0, 0, 0],
            "sl_dist": [None, None, 0.0020, None, None, None],
            "tp_dist": [None, None, 0.0040, None, None, None],
        },
        index=idx,
    )
    cfg = make_cfg(weekend_flatten_weekday=4)
    result = run_backtest(price_df, signal_df, cfg, starting_balance=1000)
    assert result.total_trades == 0


def test_position_force_closed_during_news_blackout(tmp_path):
    idx = pd.DatetimeIndex(
        ["2024-01-05 10:00", "2024-01-05 11:00", "2024-01-05 12:00", "2024-01-05 13:00", "2024-01-05 14:00"]
    )
    price_df = pd.DataFrame(
        {"open": [1.1000] * 5, "high": [1.1000] * 5, "low": [1.1000] * 5, "close": [1.1000] * 5},
        index=idx,
    )
    signal_df = pd.DataFrame(
        {
            "signal": [1, 0, 0, 0, 0],
            "sl_dist": [0.0100, None, None, None, None],  # far away, won't be hit
            "tp_dist": [0.0200, None, None, None, None],  # far away, won't be hit
        },
        index=idx,
    )
    events_file = tmp_path / "events.json"
    events_file.write_text('[{"time": "2024-01-05T12:30:00Z", "title": "Test Event"}]')

    cfg = make_cfg(
        news_blackout_enabled=True, auto_blackout_nfp=False, nfp_hour_utc=12, nfp_minute_utc=30,
        news_events_file=str(events_file), news_blackout_minutes_before=30, news_blackout_minutes_after=60,
    )
    result = run_backtest(price_df, signal_df, cfg, starting_balance=1000)

    assert result.total_trades == 1
    trade = result.trades[0]
    assert trade.reason == "news_blackout"
    assert trade.exit_time == idx[2]  # 12:00, inside the 30min-before/60min-after window of a 12:30 event


def test_no_new_entry_during_news_blackout(tmp_path):
    idx = pd.DatetimeIndex(["2024-01-05 11:00", "2024-01-05 12:00", "2024-01-05 13:00"])
    price_df = pd.DataFrame(
        {"open": [1.1000] * 3, "high": [1.1000] * 3, "low": [1.1000] * 3, "close": [1.1000] * 3},
        index=idx,
    )
    signal_df = pd.DataFrame(
        {"signal": [1, 0, 0], "sl_dist": [0.0020, None, None], "tp_dist": [0.0040, None, None]},
        index=idx,
    )
    events_file = tmp_path / "events.json"
    events_file.write_text('[{"time": "2024-01-05T12:30:00Z", "title": "Test Event"}]')

    cfg = make_cfg(
        news_blackout_enabled=True, auto_blackout_nfp=False, nfp_hour_utc=12, nfp_minute_utc=30,
        news_events_file=str(events_file), news_blackout_minutes_before=30, news_blackout_minutes_after=60,
    )
    result = run_backtest(price_df, signal_df, cfg, starting_balance=1000)
    assert result.total_trades == 0


def test_long_trade_hits_take_profit_and_updates_equity():
    idx = pd.date_range("2024-01-01", periods=5, freq="1h")
    price_df = pd.DataFrame(
        {
            "open": [1.1000] * 5,
            "high": [1.1000, 1.1000, 1.1050, 1.1000, 1.1000],
            "low": [1.1000, 1.1000, 1.0990, 1.1000, 1.1000],
            "close": [1.1000] * 5,
        },
        index=idx,
    )
    signal_df = pd.DataFrame(
        {
            "signal": [1, 0, 0, 0, 0],
            "sl_dist": [0.0020, None, None, None, None],
            "tp_dist": [0.0040, None, None, None, None],
        },
        index=idx,
    )

    cfg = make_cfg()
    result = run_backtest(price_df, signal_df, cfg, starting_balance=1000)

    assert result.total_trades == 1
    trade = result.trades[0]
    assert trade.direction == 1
    assert trade.reason == "tp"
    assert trade.pnl > 0
    assert result.final_balance == 1000 + trade.pnl
    assert result.win_rate == 1.0


def test_spread_and_commission_reduce_pnl():
    idx = pd.date_range("2024-01-01", periods=5, freq="1h")
    price_df = pd.DataFrame(
        {
            "open": [1.1000] * 5,
            "high": [1.1000, 1.1000, 1.1050, 1.1000, 1.1000],
            "low": [1.1000, 1.1000, 1.0990, 1.1000, 1.1000],
            "close": [1.1000] * 5,
        },
        index=idx,
    )
    signal_df = pd.DataFrame(
        {
            "signal": [1, 0, 0, 0, 0],
            "sl_dist": [0.0020, None, None, None, None],
            "tp_dist": [0.0040, None, None, None, None],
        },
        index=idx,
    )

    cfg_no_cost = make_cfg()
    cfg_with_cost = make_cfg(spread_pips=1.5, commission_per_lot_round_turn=7.0)

    result_no_cost = run_backtest(price_df, signal_df, cfg_no_cost, starting_balance=1000)
    result_with_cost = run_backtest(price_df, signal_df, cfg_with_cost, starting_balance=1000)

    trade = result_with_cost.trades[0]
    lots = trade.lots
    expected_spread_cost = 1.5 * cfg_with_cost.pip_size * lots * cfg_with_cost.contract_size
    expected_commission = 7.0 * lots
    expected_pnl = result_no_cost.trades[0].pnl - expected_spread_cost - expected_commission

    assert abs(trade.pnl - expected_pnl) < 1e-9
    assert result_with_cost.final_balance < result_no_cost.final_balance


def test_short_trade_hits_stop_loss():
    idx = pd.date_range("2024-01-01", periods=5, freq="1h")
    price_df = pd.DataFrame(
        {
            "open": [1.1000] * 5,
            "high": [1.1000, 1.1000, 1.1030, 1.1000, 1.1000],
            "low": [1.1000, 1.1000, 1.0995, 1.1000, 1.1000],
            "close": [1.1000] * 5,
        },
        index=idx,
    )
    signal_df = pd.DataFrame(
        {
            "signal": [-1, 0, 0, 0, 0],
            "sl_dist": [0.0020, None, None, None, None],
            "tp_dist": [0.0040, None, None, None, None],
        },
        index=idx,
    )

    cfg = make_cfg()
    result = run_backtest(price_df, signal_df, cfg, starting_balance=1000)

    assert result.total_trades == 1
    trade = result.trades[0]
    assert trade.direction == -1
    assert trade.reason == "sl"
    assert trade.pnl < 0
    assert result.final_balance == 1000 + trade.pnl


def test_no_signal_means_no_trades():
    df = make_synthetic_ohlc(n=100)
    signal_df = pd.DataFrame({"signal": 0, "sl_dist": None, "tp_dist": None}, index=df.index)
    cfg = make_cfg()
    result = run_backtest(df, signal_df, cfg, starting_balance=1000)
    assert result.total_trades == 0
    assert result.final_balance == 1000


def test_walk_forward_split_respects_fraction():
    df = make_synthetic_ohlc(n=1000)
    in_sample, oos = walk_forward_split(df, 0.2)
    assert len(in_sample) == 800
    assert len(oos) == 200
    assert in_sample.index[-1] < oos.index[0]


def test_backtest_runs_end_to_end_on_synthetic_data():
    """Sanity check only: confirms the engine runs without error and produces
    a coherent report on random-walk data. This is NOT evidence of a real
    trading edge - synthetic data has no exploitable pattern by construction."""
    from src import patterns

    df = make_synthetic_ohlc(n=3000)
    cfg = make_cfg(
        ema_fast=20, ema_slow=50, ema_trend_filter=100, rsi_period=14, rsi_oversold=30,
        rsi_overbought=70, atr_period=14, atr_mult_sl=1.5, atr_mult_tp=3.0,
        bollinger_period=20, bollinger_std=2.0, timeframe="1h", orb_minutes=60,
    )
    signal_df = patterns.run_strategy("ema_trend", df, cfg)
    result = run_backtest(df, signal_df, cfg, starting_balance=1000)
    assert result.total_trades >= 0
    assert isinstance(result.summary(), str)
