"""Day-trading setups (patterns) to test for a historical edge.

Every strategy function takes an OHLC dataframe (already enriched with
indicators via `prepare_indicators`) and the run config, and returns a
dataframe aligned to the same index with three columns:

    signal   : 1 (go long), -1 (go short), 0 (no trade) - fires on the bar
               the setup completes; the backtester enters on the *next* bar's
               open to avoid look-ahead bias.
    sl_dist  : stop-loss distance in price units from the entry price
    tp_dist  : take-profit distance in price units from the entry price

None of these are "guaranteed winners" - they're standard, well-known
day-trading setups. The backtester measures whether each one actually had
a historical edge on your chosen instrument; nothing here assumes the
answer in advance.
"""
from __future__ import annotations

import numpy as np
import pandas as pd

from . import indicators as ind


def timeframe_to_minutes(timeframe: str) -> int:
    timeframe = timeframe.strip().lower()
    unit = timeframe[-1]
    value = int(timeframe[:-1])
    if unit == "m":
        return value
    if unit == "h":
        return value * 60
    if unit == "d":
        return value * 1440
    raise ValueError(f"Unrecognized timeframe '{timeframe}'")


def prepare_indicators(df: pd.DataFrame, cfg) -> pd.DataFrame:
    df = df.copy()
    df["ema_fast"] = ind.ema(df["close"], cfg.ema_fast)
    df["ema_slow"] = ind.ema(df["close"], cfg.ema_slow)
    df["ema_trend"] = ind.ema(df["close"], cfg.ema_trend_filter)
    df["rsi"] = ind.rsi(df["close"], cfg.rsi_period)
    df["atr"] = ind.atr(df, cfg.atr_period)
    df["bb_upper"], df["bb_mid"], df["bb_lower"] = ind.bollinger_bands(
        df["close"], cfg.bollinger_period, cfg.bollinger_std
    )
    return df


def _empty_result(df: pd.DataFrame) -> pd.DataFrame:
    return pd.DataFrame(
        {
            "signal": pd.Series(0, index=df.index, dtype=int),
            "sl_dist": pd.Series(np.nan, index=df.index),
            "tp_dist": pd.Series(np.nan, index=df.index),
        }
    )


def ema_trend_strategy(df: pd.DataFrame, cfg) -> pd.DataFrame:
    """Trend-following: fast/slow EMA cross, taken only in the direction of
    the long-term EMA (only trade with the dominant trend)."""
    prev_fast, prev_slow = df["ema_fast"].shift(1), df["ema_slow"].shift(1)
    cross_up = (prev_fast <= prev_slow) & (df["ema_fast"] > df["ema_slow"])
    cross_down = (prev_fast >= prev_slow) & (df["ema_fast"] < df["ema_slow"])

    long_signal = cross_up & (df["close"] > df["ema_trend"])
    short_signal = cross_down & (df["close"] < df["ema_trend"])

    out = _empty_result(df)
    out.loc[long_signal, "signal"] = 1
    out.loc[short_signal, "signal"] = -1
    out["sl_dist"] = cfg.atr_mult_sl * df["atr"]
    out["tp_dist"] = cfg.atr_mult_tp * df["atr"]
    return out


def rsi_reversion_strategy(df: pd.DataFrame, cfg) -> pd.DataFrame:
    """Mean reversion: RSI extreme, but only traded in the direction of the
    prevailing long-term trend (pullback entry, not counter-trend fade)."""
    long_signal = (df["rsi"] < cfg.rsi_oversold) & (df["close"] > df["ema_trend"])
    short_signal = (df["rsi"] > cfg.rsi_overbought) & (df["close"] < df["ema_trend"])

    out = _empty_result(df)
    out.loc[long_signal, "signal"] = 1
    out.loc[short_signal, "signal"] = -1
    out["sl_dist"] = cfg.atr_mult_sl * df["atr"]
    out["tp_dist"] = cfg.atr_mult_tp * df["atr"]
    return out


def bollinger_strategy(df: pd.DataFrame, cfg) -> pd.DataFrame:
    """Volatility breakout: close pushes outside the bands after being inside."""
    prev_close = df["close"].shift(1)
    long_signal = (df["close"] > df["bb_upper"]) & (prev_close <= df["bb_upper"].shift(1))
    short_signal = (df["close"] < df["bb_lower"]) & (prev_close >= df["bb_lower"].shift(1))

    out = _empty_result(df)
    out.loc[long_signal, "signal"] = 1
    out.loc[short_signal, "signal"] = -1
    out["sl_dist"] = cfg.atr_mult_sl * df["atr"]
    out["tp_dist"] = cfg.atr_mult_tp * df["atr"]
    return out


def orb_strategy(df: pd.DataFrame, cfg) -> pd.DataFrame:
    """Opening range breakout: the classic day-trading setup. Take the
    high/low of the first N minutes of each session, then trade the first
    breakout of that range for the rest of the day.

    "Session" boundaries are midnight-plus-`orb_session_start_hour` in
    whatever timezone the data's index is in - e.g. with UTC-indexed data
    (yfinance's default), set orb_session_start_hour=7 for a London-open
    session or 13 for a New York-open session; leave it at 0 to just use
    the data's own midnight. MT4/5 CSV exports are often in broker-server
    time, not UTC - check your data's timezone before relying on this.
    """
    tf_minutes = timeframe_to_minutes(cfg.timeframe)
    bars_in_range = max(1, cfg.orb_minutes // tf_minutes)
    session_start_hour = getattr(cfg, "orb_session_start_hour", 0)

    out = _empty_result(df)
    dates = (df.index - pd.Timedelta(hours=session_start_hour)).normalize()

    for date in pd.unique(dates):
        day_mask = dates == date
        day_index = df.index[day_mask]
        if len(day_index) <= bars_in_range:
            continue

        opening = df.loc[day_index[:bars_in_range]]
        or_high, or_low = opening["high"].max(), opening["low"].min()
        rng = or_high - or_low
        if rng <= 0:
            continue

        rest_index = day_index[bars_in_range:]
        for ts in rest_index:
            close = df.at[ts, "close"]
            if close > or_high:
                out.at[ts, "signal"] = 1
            elif close < or_low:
                out.at[ts, "signal"] = -1
            else:
                continue
            out.at[ts, "sl_dist"] = rng
            out.at[ts, "tp_dist"] = rng * (cfg.atr_mult_tp / cfg.atr_mult_sl)
            break  # one trade per session for this setup

    return out


STRATEGIES = {
    "ema_trend": ema_trend_strategy,
    "rsi_reversion": rsi_reversion_strategy,
    "bollinger": bollinger_strategy,
    "orb": orb_strategy,
}


def run_strategy(name: str, df: pd.DataFrame, cfg) -> pd.DataFrame:
    if name not in STRATEGIES:
        raise ValueError(f"Unknown strategy '{name}'. Choices: {list(STRATEGIES)}")
    enriched = prepare_indicators(df, cfg)
    return STRATEGIES[name](enriched, cfg)
