# Trading Bot - HFM Day-Trading Signal/Execution System

## Read this first

There is no such thing as a "profit-proof" trading system, and nothing in
this repo claims to be one. What it actually does:

1. Downloads years of historical price data for an instrument.
2. Backtests a handful of well-known day-trading setups (patterns) against
   that history to measure whether each one had a real, statistically
   meaningful edge - reported honestly, including on data the strategy
   never saw during development (out-of-sample).
3. Sizes every trade as a fixed, small percentage of account equity, with
   hard circuit breakers (max daily loss, max consecutive losses).
4. Can execute the resulting signals automatically against your HFM
   MT4/5 account through a broker bridge (MetaApi.cloud) - but defaults to
   dry-run (logs what it would do) until you explicitly flip it on.

A positive backtest is evidence of an edge, not a guarantee - markets change,
slippage isn't modeled, and past patterns can stop working. Treat every
number here as an upper bound on what you might get live, never a promise.

## Why $20 changes the plan

With a $20 balance, ask HFM to open (or convert to) a **Cent account**, not
Standard. On a Standard account the smallest position size (0.01 lot on
EURUSD) already risks about $0.10 per pip - a typical 20-30 pip stop can
burn 10-15%+ of a $20 balance in one trade, no matter what risk percentage
you configure. A Cent account gives you finer-grained sizing so the
"risk 5% per trade" rule in `config.yaml` can actually be hit instead of
overshot. `src/risk_manager.py` **skips any trade** where the broker's
minimum lot size would overshoot your risk target rather than forcing it
through - so on a Standard account, expect the bot to sit out a lot of
setups it would otherwise take. Watch the backtest's "sizing warnings"
count: if it's high, that's the account type talking, not the strategy.

## Project layout

```
trading-bot/
  config.yaml            all strategy/risk/instrument settings
  .env.example            copy to .env, fill in MetaApi credentials + safety flags
  src/
    data_fetcher.py        historical OHLC data (yfinance or your own CSV export)
    indicators.py          EMA / RSI / ATR / Bollinger Bands
    patterns.py             the 4 strategies + shared indicator prep
    backtester.py           event-driven backtest engine + metrics
    risk_manager.py         position sizing + daily-loss/streak/trade-count circuit breakers
    gate.py                 go-live gate: pass/fail record checked before LIVE_TRADING
    broker_metaapi.py       live order execution via MetaApi (dry-run by default)
    live_runner.py          the live monitoring/execution loop
  scripts/
    run_backtest.py         CLI: backtest one or all patterns, records the go-live gate
    run_live.py              CLI: run the live loop
  tests/                    unit tests (synthetic data - mechanics only, not proof of profit)
```

`src/broker_metaapi.py` also exposes `get_candles`/`get_closed_deals` as the
only points where `live_runner.py` touches the broker connection - if you
ever swap MetaApi for a different bridge, those two methods (plus
`get_account_info`, `has_open_position`, `place_order`) are the whole
integration surface to reimplement.

## Setup

```bash
cd trading-bot
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # then fill in values as you go
```

## Step 1 - Backtest before anything else

```bash
python scripts/run_backtest.py --strategy all
```

This pulls ~5 years of history for the symbol in `config.yaml` (default
EURUSD, 1h) via yfinance and reports in-sample vs. out-of-sample metrics
for every pattern: win rate, profit factor, expectancy per trade, max
drawdown, longest losing streak, and how many trades hit the broker's
minimum-lot sizing warning.

Notes on the data:
- Yahoo Finance only serves ~2 years of hourly history; the fetcher
  automatically falls back to the max available window and tells you so.
  For a true 5-year intraday backtest, export a report from your MT4/5
  terminal (or use a source like Dukascopy) and pass it with `--csv path.csv`
  (columns: `time, open, high, low, close[, volume]`).
- **Only trust the out-of-sample numbers as a go/no-go signal.** If a
  pattern looks great in-sample but falls apart out-of-sample, that's
  overfitting, not an edge.
- Spread and commission are modeled as a fixed round-turn cost
  (`spread_pips`, `commission_per_lot_round_turn` in `config.yaml`) -
  **put in what HFM actually charges for your account type**, not the
  defaults. Slippage still isn't modeled.

Pick whichever pattern actually shows a positive out-of-sample expectancy
and reasonable drawdown, and set it as `strategy:` in `config.yaml`. If
none of them do, that is a real, useful answer - it means you don't have
an edge yet on this symbol/timeframe, and going live would just be
gambling with extra steps.

Once you run with a single named strategy (not `--strategy all`), the
script also checks the out-of-sample result against a **go-live gate**
(`min_profit_factor_gate` / `min_oos_trades_gate` in `config.yaml`,
default profit factor > 1.3 with >= 30 out-of-sample trades) and records
a pass/fail to `data/gate_status.json`. `live_runner.py` reads this file
and refuses to start with `LIVE_TRADING=true` unless it shows a pass for
the exact symbol/timeframe/strategy currently configured - so a good
number you saw once can't be misremembered into a live decision later.

## Step 2 - Connect to HFM via MetaApi (demo account first)

1. Create a free account at metaapi.cloud.
2. Add your HFM MT4/5 account credentials there (ideally a **demo**
   account first) to get a `METAAPI_ACCOUNT_ID`.
3. Generate an API token (Dashboard > API access) for `METAAPI_TOKEN`.
4. Put both into `.env`.

`src/broker_metaapi.py` documents the exact calls used - the
`metaapi-cloud-sdk` package's API can shift between versions, so if
`connect()` throws an `AttributeError`, check your installed version's
docs before assuming the strategy logic is at fault.

## Step 3 - Run live in dry-run mode (still against the demo account)

```bash
python scripts/run_live.py
```

With `LIVE_TRADING=false` (the default), every cycle logs the signal and
the order it *would* place, but sends nothing to the broker. Let this run
for at least a couple of weeks against the demo account and compare its
paper results to what the backtest predicted before touching real money.

## Step 4 - Go live (only once you've actually done Steps 1-3)

In `.env`, set:
```
LIVE_TRADING=true
CONFIRM_LIVE=I_UNDERSTAND_THE_RISK
```
Both are required - this is intentionally two separate flags so flipping
one by accident doesn't silently arm real orders. A third gate applies
automatically: `run_live.py` will refuse to start in LIVE mode unless
`data/gate_status.json` records a pass for your exact
symbol/timeframe/strategy (see the go-live gate above) - if it refuses,
re-run the backtest rather than working around the check.

## Trading rules (risk discipline, decided deliberately - not just defaults)

These came out of a direct conversation about how to minimize losses
on a $20 account, not just what was easiest to code:

1. **Skip the trade if the minimum lot size overshoots your risk target**
   (`risk_manager.position_size`). On a Standard account, the broker's
   0.01 minimum lot can risk more than `risk_pct_per_trade` allows - and
   that overshoot gets *worse* as the balance shrinks after each loss.
   Rather than force an oversized trade through, the bot skips it
   entirely and logs why. Expect fewer trades on a small Standard
   account; a Cent account will hit this far less often.
2. **Max trades per day** (`max_trades_per_day`, default 2). A day-trading
   discipline cap independent of win/loss - take your best setup(s) and
   stop, rather than overtrading or revenge-trading after a loss.
3. **Flatten before the weekend** (`weekend_flatten_weekday` /
   `weekend_flatten_hour_utc`, default Friday). Forex can gap over the
   weekend with no way to react or hold a stop; the backtester force-closes
   any open position on the last bar of the trading week, and the live
   runner closes any open position once the configured cutoff hour hits
   on the configured weekday, skipping new entries until the next check.
4. **Formal go-live gate** (`min_profit_factor_gate` / `min_oos_trades_gate`,
   default profit factor > 1.3 with >= 30 out-of-sample trades) - see
   above. Enforced automatically, not just a number to eyeball.
5. **News blackout** (`src/news_calendar.py`) - high-impact news can move
   price sharply in either direction with wider spreads and worse fills
   than any backtest can capture, so the bot stays flat around it:
   - Any open position is force-closed once a blackout window starts
     (backtester: on the bar the window opens; live: on the next poll
     cycle), and no new entries are taken until it's over.
   - **NFP** (US Non-Farm Payrolls) is computed automatically - first
     Friday of the month, ~12:30 UTC (`auto_blackout_nfp`,
     `nfp_hour_utc`/`nfp_minute_utc` - this is a DST-naive approximation,
     see the caveat in `news_calendar.py`) - so it works with zero setup.
   - Everything else (FOMC, CPI, other central bank releases) needs a
     manually-maintained `news_events.json` (gitignored - it's your data,
     not source code). Copy `news_events.example.json` to get started and
     fill in real dates from a calendar site (ForexFactory, Investing.com).
   - `news_blackout_minutes_before` / `news_blackout_minutes_after`
     (default 30/60) control how wide the exclusion window is around each
     event.
   - Set `news_blackout_enabled: false` to turn the whole thing off.

Also already in place from the original design: fixed `risk_pct_per_trade`
position sizing, a same-day daily-loss cap, and a same-day consecutive-loss
cool-down (both documented in `risk_manager.py`).

Worth discussing further if you want to keep tightening this: a minimum
ATR/volatility filter to avoid dead, choppy sessions, and a hard weekly
(not just daily) loss cap.

## Known limitations - read before trusting this with real money

- **Slippage isn't modeled.** Spread and commission are (see above), but
  getting filled worse than the requested price during fast moves is not
  - real fills, especially around news, will be worse than the backtest.
- **Circuit-breaker reconciliation depends on your MetaApi SDK version.**
  The live loop syncs closed trades from your MT4/5 deal history each
  cycle (`live_runner._sync_closed_trades`) so the daily-loss /
  consecutive-loss halt reflects the real account, not just orders this
  process placed itself - but the exact MetaApi call
  (`get_deals_by_time_range`) needs to be checked against your installed
  SDK version's docs before you trust it (see the docstring in
  `broker_metaapi.py`). If it silently fails, the sync logs an error but
  trading continues on possibly-stale risk state - don't treat the halt
  as a substitute for watching the account yourself, especially early on.
- **One instrument, one position at a time** by design - this keeps risk
  bounded and the logic simple for a $20 account; it is not a
  multi-strategy portfolio system.
- **Account-currency assumption**: sizing math assumes your account
  currency matches the quote currency of the traded pair (e.g. USD
  account trading EURUSD). Trading a cross where that's not true needs a
  currency conversion added to `risk_manager.py` first.
- **News blackout covers NFP automatically, everything else manually.**
  There's no free, reliable economic-calendar API wired in, so FOMC/CPI/etc.
  dates only get excluded if you maintain `news_events.json` yourself (see
  "Trading rules" below) - an unmaintained file silently means no
  protection for those events, not an error.

## Running tests

```bash
pytest tests/
```

Tests use synthetic random-walk data to verify the backtester and risk
manager's *mechanics* (correct pnl math, correct halt behavior) - they
prove the code is correct, not that any strategy is profitable. Only
`scripts/run_backtest.py` against real historical data can answer that.
