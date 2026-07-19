import sys
from datetime import datetime, timezone
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from src.news_calendar import NewsEvent, build_blackout_calendar, generate_nfp_events, in_blackout, load_manual_events


def test_generate_nfp_events_picks_first_friday_of_each_month():
    events = generate_nfp_events(datetime(2024, 1, 1), datetime(2024, 3, 31), hour=12, minute=30)
    dates = sorted(e.time.date() for e in events)
    # Jan 5, Feb 2, Mar 1 2024 are the first Fridays of those months
    assert dates == [datetime(2024, 1, 5).date(), datetime(2024, 2, 2).date(), datetime(2024, 3, 1).date()]
    assert all(e.time.hour == 12 and e.time.minute == 30 for e in events)


def test_in_blackout_true_within_window_false_outside():
    events = [NewsEvent(datetime(2024, 1, 5, 12, 30), "NFP")]
    assert in_blackout(datetime(2024, 1, 5, 12, 0), events, minutes_before=30, minutes_after=60) is True
    assert in_blackout(datetime(2024, 1, 5, 13, 25), events, minutes_before=30, minutes_after=60) is True
    assert in_blackout(datetime(2024, 1, 5, 11, 0), events, minutes_before=30, minutes_after=60) is False
    assert in_blackout(datetime(2024, 1, 5, 14, 0), events, minutes_before=30, minutes_after=60) is False


def test_in_blackout_handles_tz_aware_and_naive_consistently():
    events = [NewsEvent(datetime(2024, 1, 5, 12, 30, tzinfo=timezone.utc), "NFP")]
    naive_ts = datetime(2024, 1, 5, 12, 40)
    assert in_blackout(naive_ts, events, minutes_before=30, minutes_after=60) is True


def test_in_blackout_empty_events_always_false():
    assert in_blackout(datetime(2024, 1, 5, 12, 30), [], minutes_before=30, minutes_after=60) is False


def test_load_manual_events_missing_file_returns_empty():
    assert load_manual_events("this/file/does/not/exist.json") == []


def test_load_manual_events_reads_json(tmp_path):
    p = tmp_path / "events.json"
    p.write_text('[{"time": "2024-01-05T12:30:00Z", "title": "NFP"}]')
    events = load_manual_events(p)
    assert len(events) == 1
    assert events[0].title == "NFP"


def test_build_blackout_calendar_disabled_returns_empty():
    cfg = SimpleNamespace(news_blackout_enabled=False)
    events = build_blackout_calendar(cfg, datetime(2024, 1, 1), datetime(2024, 3, 1))
    assert events == []


def test_build_blackout_calendar_combines_nfp_and_manual(tmp_path):
    manual_file = tmp_path / "events.json"
    manual_file.write_text('[{"time": "2024-01-15T18:00:00Z", "title": "FOMC"}]')
    cfg = SimpleNamespace(
        news_blackout_enabled=True, auto_blackout_nfp=True, nfp_hour_utc=12, nfp_minute_utc=30,
        news_events_file=str(manual_file),
    )
    events = build_blackout_calendar(cfg, datetime(2024, 1, 1), datetime(2024, 1, 31))
    titles = {e.title for e in events}
    assert "FOMC" in titles
    assert any("NFP" in t for t in titles)
    # sorted by time
    assert events == sorted(events, key=lambda e: e.time)
