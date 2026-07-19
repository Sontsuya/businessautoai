"""Go-live gate: a formal, code-enforced checkpoint between "the backtest
looked good" and "real money is now at risk."

scripts/run_backtest.py writes gate_status.json after checking a single
strategy against config.yaml's min_profit_factor_gate/min_oos_trades_gate
thresholds. live_runner.py refuses to start in LIVE mode unless a matching,
passing gate exists for the strategy/symbol/timeframe currently configured.

The point is to make the go/no-go decision a saved fact checked by code,
not a judgment call re-made from memory (or from excitement about a
good-looking number) each time you flip LIVE_TRADING on.
"""
from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path

GATE_STATUS_PATH = Path(__file__).resolve().parent.parent / "data" / "gate_status.json"


def evaluate_gate(profit_factor: float, trades: int, min_profit_factor: float, min_trades: int) -> tuple[bool, str]:
    if trades < min_trades:
        return False, (
            f"only {trades} out-of-sample trades, need >= {min_trades} for a "
            f"statistically meaningful sample"
        )
    if not (profit_factor > min_profit_factor):
        return False, f"out-of-sample profit factor {profit_factor:.2f} does not exceed {min_profit_factor}"
    return True, f"profit factor {profit_factor:.2f} > {min_profit_factor} with {trades} out-of-sample trades"


def write_gate_status(
    symbol: str, timeframe: str, strategy: str, passed: bool, profit_factor: float, trades: int, detail: str,
) -> None:
    GATE_STATUS_PATH.parent.mkdir(parents=True, exist_ok=True)
    status = {
        "symbol": symbol,
        "timeframe": timeframe,
        "strategy": strategy,
        "passed": passed,
        "profit_factor": profit_factor,
        "trades": trades,
        "detail": detail,
        "checked_at": datetime.now(timezone.utc).isoformat(),
    }
    with open(GATE_STATUS_PATH, "w") as f:
        json.dump(status, f, indent=2)


def read_gate_status() -> dict | None:
    if not GATE_STATUS_PATH.exists():
        return None
    with open(GATE_STATUS_PATH) as f:
        return json.load(f)


def check_gate_for_live(cfg) -> tuple[bool, str]:
    """Used by live_runner before allowing LIVE (non-dry-run) trading.
    Returns (ok, reason) - ok is False if there's no gate on record, it
    doesn't match the currently configured symbol/timeframe/strategy, or
    it recorded a failing result."""
    status = read_gate_status()
    if status is None:
        return False, "no gate_status.json found - run scripts/run_backtest.py first"
    if (status.get("symbol"), status.get("timeframe"), status.get("strategy")) != (cfg.symbol, cfg.timeframe, cfg.strategy):
        return False, (
            f"gate_status.json was recorded for "
            f"{status.get('symbol')}/{status.get('timeframe')}/{status.get('strategy')}, "
            f"not the currently configured {cfg.symbol}/{cfg.timeframe}/{cfg.strategy} - re-run the backtest"
        )
    if not status.get("passed"):
        return False, f"last recorded gate check failed: {status.get('detail')}"
    return True, status.get("detail", "")
