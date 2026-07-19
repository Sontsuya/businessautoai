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
    target risk needs - this function flags that case via `warning` instead
    of silently under- or over-risking.
    """
    target_risk_amount = equity * risk_pct

    if stop_distance_price <= 0:
        return SizingResult(0.0, 0.0, target_risk_amount, "invalid stop distance <= 0")

    pips = stop_distance_price / pip_size
    pip_value_per_lot = contract_size * pip_size  # quote-currency value of 1 pip at 1.0 lot

    raw_lots = target_risk_amount / (pips * pip_value_per_lot)

    # round down to the nearest lot step (never round up past the target risk)
    steps = math.floor(raw_lots / lot_step)
    lots = steps * lot_step

    warning = None
    if lots < min_lot:
        lots = min_lot
        actual_risk = lots * pips * pip_value_per_lot
        warning = (
            f"Target risk (${target_risk_amount:.2f}) is smaller than what the "
            f"broker's minimum lot ({min_lot}) risks at this stop distance "
            f"(${actual_risk:.2f}, {actual_risk / equity:.1%} of equity). "
            f"Consider a Cent account for finer sizing, or widen/tighten the "
            f"strategy's stop."
        )
    lots = min(lots, max_lot)
    actual_risk = lots * pips * pip_value_per_lot

    if warning is None and abs(actual_risk - target_risk_amount) / target_risk_amount > 0.5:
        warning = (
            f"Actual risk (${actual_risk:.2f}) deviates >50% from target "
            f"(${target_risk_amount:.2f}) due to lot-step rounding."
        )

    return SizingResult(lots, actual_risk, target_risk_amount, warning)


class RiskManager:
    """Tracks daily loss and consecutive-loss circuit breakers across trades."""

    def __init__(self, max_daily_loss_pct: float, max_consecutive_losses: int):
        self.max_daily_loss_pct = max_daily_loss_pct
        self.max_consecutive_losses = max_consecutive_losses
        self.consecutive_losses = 0
        self.daily_loss = 0.0
        self._current_day = None
        self.halted_for_review = False

    def _roll_day(self, day) -> None:
        if day != self._current_day:
            self._current_day = day
            self.daily_loss = 0.0

    def record_trade_result(self, day, pnl: float) -> None:
        self._roll_day(day)
        if pnl < 0:
            self.daily_loss += -pnl
            self.consecutive_losses += 1
        else:
            self.consecutive_losses = 0

    def can_trade(self, day, equity: float) -> tuple[bool, str]:
        self._roll_day(day)
        if self.halted_for_review:
            return False, "halted: max consecutive losses hit, manual review required"
        if self.consecutive_losses >= self.max_consecutive_losses:
            self.halted_for_review = True
            return False, "halted: max consecutive losses hit, manual review required"
        if self.daily_loss >= self.max_daily_loss_pct * equity:
            return False, "halted: max daily loss reached, resume tomorrow"
        return True, ""

    def reset_manual_halt(self) -> None:
        self.halted_for_review = False
        self.consecutive_losses = 0
