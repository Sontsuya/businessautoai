#!/usr/bin/env python3
"""CLI: run the live monitoring/execution loop against your HFM account via MetaApi.

Defaults to dry-run (logs intended orders, sends nothing) unless both
LIVE_TRADING=true and CONFIRM_LIVE=I_UNDERSTAND_THE_RISK are set in .env.
Run this in dry-run against a DEMO account for a couple of weeks before
ever pointing it at the real $20 account.
"""
from __future__ import annotations

import asyncio
import logging
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src.config import load_config
from src.live_runner import LiveRunner


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    cfg = load_config()
    log = logging.getLogger(__name__)
    log.info(
        "Starting live_runner for %s (%s) using strategy '%s'. LIVE_TRADING=%s",
        cfg.symbol, cfg.timeframe, cfg.strategy, cfg.live_trading,
    )
    runner = LiveRunner(cfg)
    asyncio.run(runner.run_forever())


if __name__ == "__main__":
    main()
