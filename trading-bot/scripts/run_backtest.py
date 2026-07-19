#!/usr/bin/env python3
"""CLI: backtest one or all patterns over historical data.

Examples:
    python scripts/run_backtest.py
    python scripts/run_backtest.py --strategy all
    python scripts/run_backtest.py --csv data/my_mt5_export.csv --strategy orb
"""
from __future__ import annotations

import argparse
import logging
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src import data_fetcher, patterns
from src.backtester import run_backtest, walk_forward_split
from src.config import load_config
from src.gate import evaluate_gate, write_gate_status


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", default=None, help="Path to config.yaml (default: repo root)")
    parser.add_argument("--csv", default=None, help="Local OHLC CSV to use instead of yfinance")
    parser.add_argument("--strategy", default=None, help="Override config strategy; 'all' compares every pattern")
    parser.add_argument("--no-cache", action="store_true", help="Ignore cached history and re-fetch")
    args = parser.parse_args()

    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    cfg = load_config(args.config)
    strategy_arg = args.strategy or cfg.strategy

    df = data_fetcher.fetch_history(
        cfg.symbol, cfg.timeframe, cfg.history_years, csv_path=args.csv, use_cache=not args.no_cache
    )
    print(f"Loaded {len(df)} bars for {cfg.symbol} ({cfg.timeframe}): {df.index[0]} -> {df.index[-1]}\n")

    names = list(patterns.STRATEGIES) if strategy_arg == "all" else [strategy_arg]

    for name in names:
        signal_df = patterns.run_strategy(name, df, cfg)
        in_price, oos_price = walk_forward_split(df, cfg.out_of_sample_fraction)
        in_sig, oos_sig = walk_forward_split(signal_df, cfg.out_of_sample_fraction)

        in_result = run_backtest(in_price, in_sig, cfg)
        oos_result = run_backtest(oos_price, oos_sig, cfg)

        in_pct = 1 - cfg.out_of_sample_fraction
        print(f"=================== {name} ===================")
        print(f"--- In-sample ({in_pct:.0%} of history) ---")
        print(in_result.summary())
        print(f"\n--- Out-of-sample ({cfg.out_of_sample_fraction:.0%} of history, held out) ---")
        print(oos_result.summary())

        if strategy_arg != "all":
            passed, detail = evaluate_gate(
                oos_result.profit_factor, oos_result.total_trades, cfg.min_profit_factor_gate, cfg.min_oos_trades_gate,
            )
            write_gate_status(cfg.symbol, cfg.timeframe, name, passed, oos_result.profit_factor, oos_result.total_trades, detail)
            verdict = "PASS" if passed else "FAIL"
            print(f"\nGo-live gate: {verdict} - {detail}")
            print(f"(recorded to data/gate_status.json - live_runner checks this before allowing LIVE_TRADING=true)")
        print()

    if strategy_arg == "all":
        print(
            "No go-live gate was recorded because --strategy all was used - "
            "run again with a specific strategy to record a gate result for it."
        )

    print(
        "Reminder: out-of-sample results are the honest number - if a "
        "pattern looks great in-sample but falls apart out-of-sample, "
        "that's overfitting, not a real edge. Spread/commission are modeled "
        "but slippage isn't, so treat all of this as an upper bound."
    )


if __name__ == "__main__":
    main()
