import sys
from pathlib import Path
from types import SimpleNamespace

import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src import patterns
from src.indicators import ema
from tests.synthetic_data import make_synthetic_ohlc


def test_ema_stays_nan_during_warmup_then_produces_real_values():
    s = pd.Series([1.0] * 5 + [2.0] * 20)
    result = ema(s, period=10)
    assert result.iloc[:9].isna().all()
    assert not pd.isna(result.iloc[9])


def test_orb_session_start_hour_changes_day_bucketing():
    """This is the mechanism the orb_session_start_hour fix relies on: shifting
    the session start hour should move at least some timestamps into a
    different daily bucket than a plain midnight-aligned grouping."""
    idx = pd.date_range("2024-01-01 00:00", periods=48, freq="1h")
    midnight_buckets = idx.normalize()
    shifted_buckets = (idx - pd.Timedelta(hours=12)).normalize()
    assert not (midnight_buckets == shifted_buckets).all()


def make_cfg(**overrides):
    base = dict(
        ema_fast=5, ema_slow=10, ema_trend_filter=20, rsi_period=14, rsi_oversold=30, rsi_overbought=70,
        atr_period=14, atr_mult_sl=1.5, atr_mult_tp=3.0, bollinger_period=20, bollinger_std=2.0,
        orb_minutes=60, orb_session_start_hour=0, timeframe="1h",
    )
    base.update(overrides)
    return SimpleNamespace(**base)


def test_orb_strategy_runs_with_custom_session_start_hour():
    df = make_synthetic_ohlc(n=500, freq="1h")
    cfg = make_cfg(orb_session_start_hour=7)
    signal_df = patterns.run_strategy("orb", df, cfg)
    assert list(signal_df.columns) == ["signal", "sl_dist", "tp_dist"]
    assert signal_df["signal"].isin([-1, 0, 1]).all()


def test_all_strategies_produce_valid_signal_columns_on_synthetic_data():
    df = make_synthetic_ohlc(n=1000, freq="1h")
    cfg = make_cfg()
    for name in patterns.STRATEGIES:
        signal_df = patterns.run_strategy(name, df, cfg)
        assert list(signal_df.columns) == ["signal", "sl_dist", "tp_dist"]
        assert signal_df["signal"].isin([-1, 0, 1]).all()
        traded = signal_df[signal_df["signal"] != 0]
        assert (traded["sl_dist"] > 0).all()
        assert (traded["tp_dist"] > 0).all()
