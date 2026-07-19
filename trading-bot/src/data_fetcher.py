"""Historical OHLC data acquisition.

Two sources are supported:

1. yfinance (free, no API key) - good enough to prototype a strategy, but
   Yahoo only serves ~2 years of intraday (1h/60m) history. For a true 5-year
   intraday backtest, export a report from your MT4/5 terminal (or a
   Dukascopy/Twelve Data dump) and pass it via --csv instead.
2. A local CSV with columns: time, open, high, low, close[, volume]

Network access to Yahoo Finance is blocked in this sandbox's build/test
environment (outbound HTTPS is restricted to an allowlist) - this module is
written to run in your own environment where that restriction won't apply.
"""
from __future__ import annotations

import logging
from pathlib import Path

import pandas as pd

log = logging.getLogger(__name__)

DATA_DIR = Path(__file__).resolve().parent.parent / "data"

# yfinance intraday intervals are hard-capped by Yahoo regardless of what you ask for.
_YFINANCE_INTRADAY_MAX_DAYS = {
    "1m": 7,
    "5m": 60,
    "15m": 60,
    "30m": 60,
    "60m": 730,
    "1h": 730,
}


def _to_yfinance_symbol(symbol: str) -> str:
    """Best-effort mapping of a plain FX/metal ticker to a Yahoo Finance symbol."""
    s = symbol.upper().replace("/", "")
    metals = {"XAUUSD": "GC=F", "XAGUSD": "SI=F"}
    if s in metals:
        return metals[s]
    if len(s) == 6 and s.isalpha():
        return f"{s}=X"
    return symbol


def fetch_yfinance(symbol: str, timeframe: str, years: int) -> pd.DataFrame:
    import yfinance as yf

    yf_symbol = _to_yfinance_symbol(symbol)
    interval = timeframe
    max_days = _YFINANCE_INTRADAY_MAX_DAYS.get(interval)

    if max_days is not None and years * 365 > max_days:
        log.warning(
            "Yahoo Finance only serves ~%d days of '%s' data; you asked for "
            "%d years. Falling back to the max available window. For a true "
            "%d-year intraday backtest, supply a CSV export instead (--csv).",
            max_days, interval, years, years,
        )
        period = f"{max_days}d"
    else:
        period = f"{years}y"

    df = yf.download(yf_symbol, period=period, interval=interval, progress=False, auto_adjust=False)
    if df.empty:
        raise RuntimeError(f"yfinance returned no data for {yf_symbol} ({interval}, {period})")

    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    df = df.rename(columns=str.lower)[["open", "high", "low", "close", "volume"]]
    df.index.name = "time"
    return df


def load_csv(path: str | Path) -> pd.DataFrame:
    df = pd.read_csv(path)
    df.columns = [c.strip().lower() for c in df.columns]
    if "time" not in df.columns:
        raise ValueError("CSV must have a 'time' column")
    df["time"] = pd.to_datetime(df["time"])
    df = df.set_index("time").sort_index()
    required = {"open", "high", "low", "close"}
    missing = required - set(df.columns)
    if missing:
        raise ValueError(f"CSV is missing required columns: {missing}")
    if "volume" not in df.columns:
        df["volume"] = 0
    return df[["open", "high", "low", "close", "volume"]]


def fetch_history(
    symbol: str,
    timeframe: str,
    years: int,
    csv_path: str | Path | None = None,
    use_cache: bool = True,
) -> pd.DataFrame:
    if csv_path:
        return load_csv(csv_path)

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    cache_file = DATA_DIR / f"{symbol}_{timeframe}_{years}y.csv"

    if use_cache and cache_file.exists():
        log.info("Loading cached history from %s", cache_file)
        return load_csv(cache_file)

    df = fetch_yfinance(symbol, timeframe, years)
    if use_cache:
        df.to_csv(cache_file)
        log.info("Cached %d rows to %s", len(df), cache_file)
    return df
