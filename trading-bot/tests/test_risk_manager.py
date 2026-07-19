import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src.risk_manager import RiskManager, position_size


def test_position_size_basic():
    result = position_size(
        equity=1000, risk_pct=0.05, stop_distance_price=0.0020, pip_size=0.0001,
        contract_size=100000, min_lot=0.01, lot_step=0.01, max_lot=1.0,
    )
    assert abs(result.lots - 0.25) < 1e-9
    assert result.warning is None
    assert abs(result.risk_amount - 50) < 1e-6


def test_position_size_skips_trade_when_min_lot_overshoots_risk():
    result = position_size(
        equity=20, risk_pct=0.05, stop_distance_price=0.0020, pip_size=0.0001,
        contract_size=100000, min_lot=0.01, lot_step=0.01, max_lot=1.0,
    )
    # target risk = $1.00, but the broker's minimum lot (0.01) would risk $2.00 -
    # policy is to skip rather than force an oversized trade onto a small account
    assert result.lots == 0.0
    assert result.risk_amount == 0.0
    assert "Skipped" in result.warning


def test_position_size_invalid_stop_distance():
    result = position_size(
        equity=1000, risk_pct=0.05, stop_distance_price=0, pip_size=0.0001,
        contract_size=100000, min_lot=0.01, lot_step=0.01, max_lot=1.0,
    )
    assert result.lots == 0.0
    assert result.warning is not None


def test_consecutive_loss_halts_for_the_day():
    rm = RiskManager(max_daily_loss_pct=0.5, max_consecutive_losses=3)
    day = "2024-01-01"
    for _ in range(3):
        can, _ = rm.can_trade(day, 100)
        assert can
        rm.record_trade_result(day, -5)

    can, reason = rm.can_trade(day, 100)
    assert not can
    assert "losses in a row" in reason


def test_daily_loss_halt():
    rm = RiskManager(max_daily_loss_pct=0.1, max_consecutive_losses=10)
    day = "2024-01-01"
    rm.record_trade_result(day, -11)  # > 10% of 100
    can, reason = rm.can_trade(day, 100)
    assert not can
    assert "daily" in reason


def test_new_day_clears_both_daily_loss_and_consecutive_count():
    """A halt is a same-day cool-down, not a permanent kill switch - both
    counters and the halt itself should clear on the next calendar day, so
    one bad stretch doesn't silently freeze trading forever (this matters a
    lot for backtests spanning years)."""
    rm = RiskManager(max_daily_loss_pct=0.1, max_consecutive_losses=2)
    day1 = "2024-01-01"
    rm.record_trade_result(day1, -11)
    rm.record_trade_result(day1, -11)
    can, _ = rm.can_trade(day1, 100)
    assert not can  # halted for the rest of day1

    can, _ = rm.can_trade("2024-01-02", 100)
    assert can  # fresh day, fresh start
    assert rm.consecutive_losses == 0
    assert rm.daily_loss == 0.0


def test_win_resets_consecutive_loss_counter():
    rm = RiskManager(max_daily_loss_pct=0.9, max_consecutive_losses=2)
    day = "2024-01-01"
    rm.record_trade_result(day, -5)
    rm.record_trade_result(day, 5)  # a win should reset the streak
    can, _ = rm.can_trade(day, 100)
    assert can
    rm.record_trade_result(day, -5)
    rm.record_trade_result(day, -5)
    can, reason = rm.can_trade(day, 100)
    assert not can


def test_max_trades_per_day_caps_new_entries():
    rm = RiskManager(max_daily_loss_pct=0.9, max_consecutive_losses=10, max_trades_per_day=2)
    day = "2024-01-01"
    can, _ = rm.can_trade(day, 100)
    assert can
    rm.record_trade_opened(day)
    can, _ = rm.can_trade(day, 100)
    assert can
    rm.record_trade_opened(day)

    can, reason = rm.can_trade(day, 100)
    assert not can
    assert "daily cap" in reason

    # a new day resets the count
    can, _ = rm.can_trade("2024-01-02", 100)
    assert can


def test_equity_depleted_halts_regardless_of_other_counters():
    rm = RiskManager(max_daily_loss_pct=0.9, max_consecutive_losses=10)
    can, reason = rm.can_trade("2024-01-01", 0)
    assert not can
    assert "depleted" in reason

    can, reason = rm.can_trade("2024-01-01", -5)
    assert not can
    assert "depleted" in reason
