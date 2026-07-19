"""Synthetic random-walk OHLC generator - for exercising code mechanics in
tests ONLY. It is not real market data and proves nothing about whether any
strategy has a real edge; that question can only be answered by backtesting
on actual historical prices (see scripts/run_backtest.py)."""
from __future__ import annotations

import numpy as np
import pandas as pd


def make_synthetic_ohlc(n: int = 2000, start_price: float = 1.1000, seed: int = 42, freq: str = "1h") -> pd.DataFrame:
    rng = np.random.default_rng(seed)
    returns = rng.normal(0, 0.0006, n)
    close = start_price * np.cumprod(1 + returns)
    high = close * (1 + np.abs(rng.normal(0, 0.0003, n)))
    low = close * (1 - np.abs(rng.normal(0, 0.0003, n)))
    open_ = np.roll(close, 1)
    open_[0] = start_price

    idx = pd.date_range("2020-01-01", periods=n, freq=freq)
    df = pd.DataFrame(
        {"open": open_, "high": np.maximum(high, close), "low": np.minimum(low, close), "close": close, "volume": 0},
        index=idx,
    )
    df.index.name = "time"
    return df
