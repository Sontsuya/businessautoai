"""News blackout: avoid opening or holding trades around high-impact
economic releases, which can move price sharply in either direction with
wider spreads and worse fills than any backtest can capture - the safest
response to "which way will it go" is often to just not be in the market
when it drops.

Two sources feed the blackout calendar:

1. NFP (US Non-Farm Payrolls) - the single most reliably-scheduled
   high-impact release for forex, computed algorithmically (first Friday
   of each month) so it works with zero setup. The release time
   (8:30am US Eastern) shifts between 12:30 and 13:30 UTC depending on
   US daylight saving - `nfp_hour_utc`/`nfp_minute_utc` in config.yaml is
   a fixed approximation, not DST-aware; widen `news_blackout_minutes_before/
   after` if you want more margin for that.
2. A manually-maintained events file (`news_events.json`, gitignored) for
   everything else - FOMC decisions, CPI, other central bank releases -
   since there's no free, reliable economic-calendar API wired in here.
   Copy `news_events.example.json` and fill in the dates you care about
   from a calendar site (ForexFactory, Investing.com, etc.).
"""
from __future__ import annotations

import json
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pandas as pd

REPO_ROOT = Path(__file__).resolve().parent.parent


@dataclass
class NewsEvent:
    time: datetime
    title: str = ""


def _as_naive_utc(dt) -> datetime:
    if isinstance(dt, pd.Timestamp):
        dt = dt.to_pydatetime()
    if dt.tzinfo is not None:
        dt = dt.astimezone(timezone.utc).replace(tzinfo=None)
    return dt


def load_manual_events(path: str | Path) -> list[NewsEvent]:
    p = Path(path)
    if not p.is_absolute():
        p = REPO_ROOT / p
    if not p.exists():
        return []
    with open(p) as f:
        raw = json.load(f)
    events = []
    for item in raw:
        ts = datetime.fromisoformat(item["time"].replace("Z", "+00:00"))
        events.append(NewsEvent(_as_naive_utc(ts), item.get("title", "")))
    return events


def generate_nfp_events(start: datetime, end: datetime, hour: int = 12, minute: int = 30) -> list[NewsEvent]:
    """First Friday of each calendar month overlapping [start, end], at
    `hour:minute` UTC. See module docstring for the DST caveat."""
    start, end = _as_naive_utc(start), _as_naive_utc(end)
    events = []
    year, month = start.year, start.month
    while (year, month) <= (end.year, end.month):
        first_of_month = datetime(year, month, 1)
        days_until_friday = (4 - first_of_month.weekday()) % 7
        release_time = (first_of_month + timedelta(days=days_until_friday)).replace(hour=hour, minute=minute)
        if start - timedelta(days=1) <= release_time <= end + timedelta(days=1):
            events.append(NewsEvent(release_time, "NFP (approx.)"))
        month += 1
        if month > 12:
            month, year = 1, year + 1
    return events


def build_blackout_calendar(cfg, start: datetime, end: datetime) -> list[NewsEvent]:
    if not getattr(cfg, "news_blackout_enabled", False):
        return []
    events: list[NewsEvent] = []
    if getattr(cfg, "auto_blackout_nfp", True):
        events.extend(generate_nfp_events(start, end, cfg.nfp_hour_utc, cfg.nfp_minute_utc))
    events.extend(load_manual_events(getattr(cfg, "news_events_file", "news_events.json")))
    return sorted(events, key=lambda e: e.time)


def in_blackout(ts, events: list[NewsEvent], minutes_before: int, minutes_after: int) -> bool:
    if not events:
        return False
    ts = _as_naive_utc(ts)
    before, after = timedelta(minutes=minutes_before), timedelta(minutes=minutes_after)
    return any(_as_naive_utc(event.time) - before <= ts <= _as_naive_utc(event.time) + after for event in events)
