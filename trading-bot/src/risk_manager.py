"""Position sizing and trading circuit breakers.

Sizing assumes the account currency matches the quote currency of the
instrument (e.g. a USD account trading EURUSD, where quote currency is USD).
If that's not your setup, convert pip_value_per_lot to account currency
before using this module - trading a JPY or GBP cross from a USD account
without that conversion will size positions wrong.
"""
from __future__ import annotations

import math
from dataclasses import dataclass


@dataclass
class SizingResult:
    lots: float
    risk_amount: float
    target_risk_amount: float
    warning: str | None


def position_size(
    equity: float,
    risk_pct: float,
    stop_distance_price: float,
    pip_size: float,
    contract_size: float,
    min_lot: float,
    lot_step: float,
    max_lot: float,
) -> SizingResult:
    """Size a position so the loss at the stop is ~risk_pct of equity,
    respecting the broker's minimum lot size and lot step.

    On very small accounts the minimum lot is often coarser than what the
    target risk needs. Policy choice made here: when even the minimum lot
    would risk more than the target, the trade is SKIPPED (lots=0) rather
    than forced through at the minimum - on a shrinking account, a forced
    minimum-lot trade risks a growing fraction of equity with every loss,
    which is the opposite of what a risk manager should do. `warning` still
    explains why, so you can see how often this is happening (frequent
    skips on a $20 account point at needing a Cent account for finer
    sizing, not a bug).
    """
    target_risk_amount = equity * risk_pct

    if target_risk_amount <= 0:
        return SizingResult(0.0, 0.0, target_risk_amount, "equity * risk_pct is <= 0, nothing to size")

    if stop_distance_price <= 0:
        return SizingResult(0.0, 0.0, target_risk_amount, "invalid stop distance <= 0")

    pips = stop_distance_price / pip_size
    pip_value_per_lot = contract_size * pip_size  # quote-currency value of 1 pip at 1.0 lot

    raw_lots = target_risk_amount / (pips * pip_value_per_lot)

    # round down to the nearest lot step (never round up past the target risk)
    steps = math.floor(raw_lots / lot_step)
    lots = steps * lot_step

    if lots < min_lot:
        min_lot_risk = min_lot * pips * pip_value_per_lot
        warning = (
            f"Skipped: minimum lot ({min_lot}) would risk ${min_lot_risk:.2f} "
            f"({min_lot_risk / equity:.1%} of equity) against a ${target_risk_amount:.2f} "
            f"({target_risk_amount / equity:.1%}) target. Consider a Cent account for "
            f"finer sizing, or widen/tighten the strategy's stop."
        )
        return SizingResult(0.0, 0.0, target_risk_amount, warning)

    warning = None
    lots = min(lots, max_lot)
    actual_risk = lots * pips * pip_value_per_lot

    if warning is None and abs(actual_risk - target_risk_amount) / target_risk_amount > 0.5:
        warning = (
            f"Actual risk (${actual_risk:.2f}) deviates >50% from target "
            f"(${target_risk_amount:.2f}) due to lot-step rounding."
        )

    return SizingResult(lots, actual_risk, target_risk_amount, warning)


class RiskManager:
    """Tracks daily loss and consecutive-loss circuit breakers across trades.

    Both breakers are day-scoped "cool down until tomorrow" halts, not a
    permanent kill switch: once either trips, no new trades are opened for
    the rest of that calendar day, and both counters clear at the next new
    day. This mirrors a standard day-trading discipline rule ("3 losses in
    a row? stop for today") and, importantly, keeps a single bad stretch
    early in a backtest from silently freezing the strategy for the rest
    of the multi-year sample - a strategy that recovers from a rough week
    should get the chance to prove that in the numbers.

    Equity depletion (balance <= 0) is a separate, unconditional halt -
    there's nothing to size a trade against at that point.

    max_trades_per_day is a deliberate day-trading discipline rule, not a
    safety-net like the other two: it caps how many *new* positions can be
    opened in a calendar day regardless of win/loss, to prevent overtrading
    and revenge-trading after a loss. Set it high (e.g. 999) to disable.
    """

    def __init__(self, max_daily_loss_pct: float, max_consecutive_losses: int, max_trades_per_day: int = 999):
        self.max_daily_loss_pct = max_daily_loss_pct
        self.max_consecutive_losses = max_consecutive_losses
        self.max_trades_per_day = max_trades_per_day
        self.consecutive_losses = 0
        self.daily_loss = 0.0
        self.trades_opened_today = 0
        self._current_day = None
        self.halted_today = False

    def _roll_day(self, day) -> None:
        if day != self._current_day:
            self._current_day = day
            self.daily_loss = 0.0
            self.consecutive_losses = 0
            self.trades_opened_today = 0
            self.halted_today = False

    def record_trade_result(self, day, pnl: float) -> None:
        self._roll_day(day)
        if pnl < 0:
            self.daily_loss += -pnl
            self.consecutive_losses += 1
        else:
            self.consecutive_losses = 0

    def record_trade_opened(self, day) -> None:
        self._roll_day(day)
        self.trades_opened_today += 1

    def can_trade(self, day, equity: float) -> tuple[bool, str]:
        self._roll_day(day)
        if equity <= 0:
            return False, "halted: equity depleted"
        if self.halted_today:
            return False, "halted for today"
        if self.trades_opened_today >= self.max_trades_per_day:
            return False, f"halted for today: reached the {self.max_trades_per_day}-trade daily cap"
        if self.consecutive_losses >= self.max_consecutive_losses:
            self.halted_today = True
            return False, f"halted for today: {self.consecutive_losses} losses in a row"
        if self.daily_loss >= self.max_daily_loss_pct * equity:
            self.halted_today = True
            return False, "halted for today: max daily loss reached"
        return True, ""
