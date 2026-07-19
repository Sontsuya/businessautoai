"""Event-driven backtest engine.

Modeling simplifications worth knowing about (all conservative-leaning,
not chosen to flatter results):

* Entries execute at the *next* bar's open after the signal bar closes -
  no look-ahead.
* If a bar's high/low would hit both the stop-loss and take-profit, the
  stop-loss is assumed to hit first (worst case for the strategy).
* A position isn't checked for exit on the same bar it was opened - the
  first exit check happens on the following bar. This slightly
  understates how fast a stop can be hit, but avoids ambiguity about
  what happened before vs. after the entry within one bar.
* Spread and commission ARE modeled as a fixed round-turn cost per trade
  (`cfg.spread_pips`, `cfg.commission_per_lot_round_turn`) - but slippage
  (getting filled worse than the requested price during fast moves) is
  not, and real spreads widen around news/session opens. Set the config
  values to what HFM actually charges on your account type, and still
  treat backtest output as an upper bound, not a forecast.
"""
from __future__ import annotations

from dataclasses import dataclass, field

import numpy as np
import pandas as pd

from . import news_calendar
from .risk_manager import RiskManager, position_size


@dataclass
class Trade:
    entry_time: object
    exit_time: object
    direction: int
    entry_price: float
    exit_price: float
    lots: float
    pnl: float
    reason: str


@dataclass
class BacktestResult:
    trades: list = field(default_factory=list)
    equity_curve: pd.Series = field(default_factory=lambda: pd.Series(dtype=float))
    starting_balance: float = 0.0
    final_balance: float = 0.0
    sizing_warnings: int = 0

    @property
    def total_trades(self) -> int:
        return len(self.trades)

    @property
    def win_rate(self) -> float:
        if not self.trades:
            return 0.0
        wins = sum(1 for t in self.trades if t.pnl > 0)
        return wins / len(self.trades)

    @property
    def profit_factor(self) -> float:
        gains = sum(t.pnl for t in self.trades if t.pnl > 0)
        losses = -sum(t.pnl for t in self.trades if t.pnl < 0)
        if losses == 0:
            return float("inf") if gains > 0 else 0.0
        return gains / losses

    @property
    def expectancy(self) -> float:
        if not self.trades:
            return 0.0
        return sum(t.pnl for t in self.trades) / len(self.trades)

    @property
    def total_return_pct(self) -> float:
        if self.starting_balance == 0:
            return 0.0
        return (self.final_balance / self.starting_balance - 1) * 100

    @property
    def max_drawdown_pct(self) -> float:
        if self.equity_curve.empty:
            return 0.0
        running_max = self.equity_curve.cummax()
        drawdown = (self.equity_curve - running_max) / running_max
        return drawdown.min() * 100

    @property
    def longest_losing_streak(self) -> int:
        streak = longest = 0
        for t in self.trades:
            if t.pnl < 0:
                streak += 1
                longest = max(longest, streak)
            else:
                streak = 0
        return longest

    def summary(self) -> str:
        pf = self.profit_factor
        pf_str = f"{pf:.2f}" if np.isfinite(pf) else "inf (no losing trades)"
        return (
            f"Trades: {self.total_trades}\n"
            f"Win rate: {self.win_rate:.1%}\n"
            f"Profit factor: {pf_str}\n"
            f"Expectancy/trade: ${self.expectancy:.4f}\n"
            f"Total return: {self.total_return_pct:.1f}% "
            f"(${self.starting_balance:.2f} -> ${self.final_balance:.2f})\n"
            f"Max drawdown: {self.max_drawdown_pct:.1f}%\n"
            f"Longest losing streak: {self.longest_losing_streak}\n"
            f"Signals skipped (min-lot would overshoot risk target): {self.sizing_warnings}"
        )


def run_backtest(price_df: pd.DataFrame, signal_df: pd.DataFrame, cfg, starting_balance: float | None = None) -> BacktestResult:
    df = price_df.join(signal_df, how="left")
    equity = starting_balance if starting_balance is not None else cfg.starting_balance
    starting = equity

    risk_mgr = RiskManager(cfg.max_daily_loss_pct, cfg.max_consecutive_losses, cfg.max_trades_per_day)
    position = None
    trades: list[Trade] = []
    equity_curve = {}
    sizing_warnings = 0

    weekend_flatten_weekday = getattr(cfg, "weekend_flatten_weekday", None)
    blackout_events = news_calendar.build_blackout_calendar(cfg, df.index[0].to_pydatetime(), df.index[-1].to_pydatetime())

    for i in range(1, len(df)):
        ts = df.index[i]
        bar = df.iloc[i]
        prev = df.iloc[i - 1]
        day = ts.date()

        is_last_bar_of_week = weekend_flatten_weekday is not None and ts.weekday() == weekend_flatten_weekday and (
            i == len(df) - 1 or df.index[i + 1].date() != day
        )
        blackout_now = news_calendar.in_blackout(
            ts, blackout_events,
            getattr(cfg, "news_blackout_minutes_before", 30), getattr(cfg, "news_blackout_minutes_after", 60),
        )

        if position is not None:
            direction = position["direction"]
            sl_hit = bar["low"] <= position["sl"] if direction == 1 else bar["high"] >= position["sl"]
            tp_hit = bar["high"] >= position["tp"] if direction == 1 else bar["low"] <= position["tp"]

            exit_price = None
            reason = None
            if sl_hit:
                exit_price, reason = position["sl"], "sl"
            elif tp_hit:
                exit_price, reason = position["tp"], "tp"
            elif is_last_bar_of_week:
                exit_price, reason = bar["close"], "weekend_flatten"
            elif blackout_now:
                exit_price, reason = bar["close"], "news_blackout"

            if exit_price is not None:
                gross_pnl = (exit_price - position["entry"]) * direction * position["lots"] * cfg.contract_size
                spread_cost = cfg.spread_pips * cfg.pip_size * position["lots"] * cfg.contract_size
                commission_cost = cfg.commission_per_lot_round_turn * position["lots"]
                pnl = gross_pnl - spread_cost - commission_cost
                equity += pnl
                trades.append(
                    Trade(position["entry_time"], ts, direction, position["entry"], exit_price, position["lots"], pnl, reason)
                )
                risk_mgr.record_trade_result(day, pnl)
                position = None

        # A position opened on the same bar that just triggered a forced
        # flatten would immediately ride right back into the gap/blackout it
        # was meant to avoid - block new entries on that bar too.
        if position is None and prev["signal"] != 0 and not is_last_bar_of_week and not blackout_now:
            sl_dist, tp_dist = prev["sl_dist"], prev["tp_dist"]
            if not pd.isna(sl_dist) and sl_dist > 0:
                can_trade, _ = risk_mgr.can_trade(day, equity)
                if can_trade:
                    sizing = position_size(
                        equity, cfg.risk_pct_per_trade, sl_dist, cfg.pip_size, cfg.contract_size,
                        cfg.min_lot, cfg.lot_step, cfg.max_lot,
                    )
                    if sizing.warning:
                        sizing_warnings += 1
                    if sizing.lots > 0:
                        direction = int(prev["signal"])
                        entry_price = bar["open"]
                        position = {
                            "direction": direction,
                            "entry": entry_price,
                            "sl": entry_price - direction * sl_dist,
                            "tp": entry_price + direction * tp_dist,
                            "lots": sizing.lots,
                            "entry_time": ts,
                        }
                        risk_mgr.record_trade_opened(day)

        equity_curve[ts] = equity

    return BacktestResult(
        trades=trades,
        equity_curve=pd.Series(equity_curve),
        starting_balance=starting,
        final_balance=equity,
        sizing_warnings=sizing_warnings,
    )


def walk_forward_split(df: pd.DataFrame, out_of_sample_fraction: float) -> tuple[pd.DataFrame, pd.DataFrame]:
    split_idx = int(len(df) * (1 - out_of_sample_fraction))
    return df.iloc[:split_idx], df.iloc[split_idx:]
