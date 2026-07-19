import sys
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src.gate import check_gate_for_live, evaluate_gate, read_gate_status, write_gate_status


def test_evaluate_gate_fails_on_too_few_trades():
    passed, detail = evaluate_gate(profit_factor=2.0, trades=5, min_profit_factor=1.3, min_trades=30)
    assert not passed
    assert "trades" in detail


def test_evaluate_gate_fails_on_low_profit_factor():
    passed, detail = evaluate_gate(profit_factor=1.1, trades=50, min_profit_factor=1.3, min_trades=30)
    assert not passed
    assert "profit factor" in detail


def test_evaluate_gate_passes():
    passed, _ = evaluate_gate(profit_factor=1.5, trades=50, min_profit_factor=1.3, min_trades=30)
    assert passed


def test_write_and_read_gate_status_roundtrip(tmp_path, monkeypatch):
    monkeypatch.setattr("src.gate.GATE_STATUS_PATH", tmp_path / "gate_status.json")
    write_gate_status("EURUSD", "1h", "ema_trend", True, 1.5, 40, "looks good")
    status = read_gate_status()
    assert status["symbol"] == "EURUSD"
    assert status["passed"] is True


def test_check_gate_for_live_missing_file(tmp_path, monkeypatch):
    monkeypatch.setattr("src.gate.GATE_STATUS_PATH", tmp_path / "nope.json")
    cfg = SimpleNamespace(symbol="EURUSD", timeframe="1h", strategy="ema_trend")
    ok, reason = check_gate_for_live(cfg)
    assert not ok
    assert "no gate_status.json" in reason


def test_check_gate_for_live_mismatched_config(tmp_path, monkeypatch):
    monkeypatch.setattr("src.gate.GATE_STATUS_PATH", tmp_path / "gate_status.json")
    write_gate_status("EURUSD", "1h", "ema_trend", True, 1.5, 40, "looks good")
    cfg = SimpleNamespace(symbol="EURUSD", timeframe="1h", strategy="orb")
    ok, reason = check_gate_for_live(cfg)
    assert not ok
    assert "not the currently configured" in reason


def test_check_gate_for_live_failed_gate(tmp_path, monkeypatch):
    monkeypatch.setattr("src.gate.GATE_STATUS_PATH", tmp_path / "gate_status.json")
    write_gate_status("EURUSD", "1h", "ema_trend", False, 0.9, 40, "bad profit factor")
    cfg = SimpleNamespace(symbol="EURUSD", timeframe="1h", strategy="ema_trend")
    ok, _ = check_gate_for_live(cfg)
    assert not ok


def test_check_gate_for_live_passes(tmp_path, monkeypatch):
    monkeypatch.setattr("src.gate.GATE_STATUS_PATH", tmp_path / "gate_status.json")
    write_gate_status("EURUSD", "1h", "ema_trend", True, 1.5, 40, "looks good")
    cfg = SimpleNamespace(symbol="EURUSD", timeframe="1h", strategy="ema_trend")
    ok, _ = check_gate_for_live(cfg)
    assert ok
