"""Loads config.yaml + .env into a single plain object used across the bot."""
from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path

import yaml
from dotenv import load_dotenv

REPO_ROOT = Path(__file__).resolve().parent.parent


@dataclass
class Config:
    symbol: str
    timeframe: str
    history_years: int
    strategy: str

    contract_size: float
    pip_size: float
    min_lot: float
    lot_step: float
    max_lot: float

    risk_pct_per_trade: float
    max_daily_loss_pct: float
    max_consecutive_losses: int
    max_trades_per_day: int
    starting_balance: float
    spread_pips: float
    commission_per_lot_round_turn: float

    ema_fast: int
    ema_slow: int
    ema_trend_filter: int
    rsi_period: int
    rsi_oversold: float
    rsi_overbought: float
    atr_period: int
    atr_mult_sl: float
    atr_mult_tp: float
    orb_minutes: int
    orb_session_start_hour: int
    bollinger_period: int
    bollinger_std: float

    weekend_flatten_weekday: int
    weekend_flatten_hour_utc: int

    news_blackout_enabled: bool
    news_blackout_minutes_before: int
    news_blackout_minutes_after: int
    auto_blackout_nfp: bool
    nfp_hour_utc: int
    nfp_minute_utc: int
    news_events_file: str

    out_of_sample_fraction: float
    min_profit_factor_gate: float
    min_oos_trades_gate: int

    metaapi_token: str = field(default="")
    metaapi_account_id: str = field(default="")
    live_trading: bool = field(default=False)
    confirm_live: str = field(default="")


def load_config(path: str | os.PathLike | None = None) -> Config:
    load_dotenv(REPO_ROOT / ".env")
    cfg_path = Path(path) if path else REPO_ROOT / "config.yaml"
    with open(cfg_path, "r") as f:
        raw = yaml.safe_load(f)

    return Config(
        symbol=raw["symbol"],
        timeframe=raw["timeframe"],
        history_years=raw["history_years"],
        strategy=raw["strategy"],
        contract_size=raw["contract_size"],
        pip_size=raw["pip_size"],
        min_lot=raw["min_lot"],
        lot_step=raw["lot_step"],
        max_lot=raw["max_lot"],
        risk_pct_per_trade=raw["risk_pct_per_trade"],
        max_daily_loss_pct=raw["max_daily_loss_pct"],
        max_consecutive_losses=raw["max_consecutive_losses"],
        max_trades_per_day=raw.get("max_trades_per_day", 999),
        starting_balance=raw["starting_balance"],
        spread_pips=raw.get("spread_pips", 0.0),
        commission_per_lot_round_turn=raw.get("commission_per_lot_round_turn", 0.0),
        ema_fast=raw["ema_fast"],
        ema_slow=raw["ema_slow"],
        ema_trend_filter=raw["ema_trend_filter"],
        rsi_period=raw["rsi_period"],
        rsi_oversold=raw["rsi_oversold"],
        rsi_overbought=raw["rsi_overbought"],
        atr_period=raw["atr_period"],
        atr_mult_sl=raw["atr_mult_sl"],
        atr_mult_tp=raw["atr_mult_tp"],
        orb_minutes=raw["orb_minutes"],
        orb_session_start_hour=raw.get("orb_session_start_hour", 0),
        bollinger_period=raw["bollinger_period"],
        bollinger_std=raw["bollinger_std"],
        weekend_flatten_weekday=raw.get("weekend_flatten_weekday", 4),
        weekend_flatten_hour_utc=raw.get("weekend_flatten_hour_utc", 20),
        news_blackout_enabled=raw.get("news_blackout_enabled", True),
        news_blackout_minutes_before=raw.get("news_blackout_minutes_before", 30),
        news_blackout_minutes_after=raw.get("news_blackout_minutes_after", 60),
        auto_blackout_nfp=raw.get("auto_blackout_nfp", True),
        nfp_hour_utc=raw.get("nfp_hour_utc", 12),
        nfp_minute_utc=raw.get("nfp_minute_utc", 30),
        news_events_file=raw.get("news_events_file", "news_events.json"),
        out_of_sample_fraction=raw["out_of_sample_fraction"],
        min_profit_factor_gate=raw.get("min_profit_factor_gate", 1.3),
        min_oos_trades_gate=raw.get("min_oos_trades_gate", 30),
        metaapi_token=os.environ.get("METAAPI_TOKEN", ""),
        metaapi_account_id=os.environ.get("METAAPI_ACCOUNT_ID", ""),
        live_trading=os.environ.get("LIVE_TRADING", "false").strip().lower() == "true",
        confirm_live=os.environ.get("CONFIRM_LIVE", ""),
    )
