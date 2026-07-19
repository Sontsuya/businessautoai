import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src.config import load_config


def test_load_config_reads_real_config_yaml():
    cfg = load_config()
    assert cfg.symbol
    assert cfg.timeframe
    assert cfg.risk_pct_per_trade > 0
    assert cfg.spread_pips >= 0
    assert cfg.commission_per_lot_round_turn >= 0
    assert cfg.orb_session_start_hour == 0
    # safety flags must default to inert values when .env doesn't set them
    assert cfg.live_trading is False
