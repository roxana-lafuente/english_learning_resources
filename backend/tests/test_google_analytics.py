"""Tests for the GA funnel service.

The GA SDK is mocked at the BetaAnalyticsDataClient import path so these
tests never make a network call and never need real credentials.
"""

import json
import os
from unittest.mock import MagicMock, patch

from app.services import google_analytics
from app.services.google_analytics import (
    _clear_cache,
    fetch_bounce_rate,
    fetch_funnel_visitors,
)


class _FakeRow:
    def __init__(self, path: str, value: str) -> None:
        self.dimension_values = [type("D", (), {"value": path})()]
        self.metric_values = [type("M", (), {"value": value})()]


class _FakeMetricOnlyRow:
    def __init__(self, value: str) -> None:
        self.metric_values = [type("M", (), {"value": value})()]


class _FakeResp:
    def __init__(self, rows: list[_FakeRow]) -> None:
        self.rows = rows


def _fake_client(resp: _FakeResp) -> MagicMock:
    client = MagicMock()
    client.run_report.return_value = resp
    return client


def _set_ga_env(monkeypatch, property_id="12345", creds_path="/tmp/k.json"):
    monkeypatch.setattr(google_analytics.config, "GA4_PROPERTY_ID", property_id)
    monkeypatch.setattr(
        google_analytics.config, "GOOGLE_APPLICATION_CREDENTIALS", creds_path
    )
    monkeypatch.setattr(
        google_analytics.config, "GOOGLE_APPLICATION_CREDENTIALS_JSON", ""
    )


def test_returns_none_when_property_id_missing(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch, property_id="", creds_path="/tmp/k.json")
    assert fetch_funnel_visitors(days=30) is None


def test_returns_none_when_no_credentials(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch, property_id="12345", creds_path="")
    assert fetch_funnel_visitors(days=30) is None


def test_buckets_index_and_signup_paths(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    rows = [
        _FakeRow("/", "100"),
        _FakeRow("/en", "50"),
        _FakeRow("/es", "25"),
        _FakeRow("/signup", "20"),
        _FakeRow("/en/signup", "10"),
        _FakeRow("/es/signup", "5"),
        _FakeRow("/pricing", "200"),  # irrelevant; ignored
        _FakeRow("/learn", "300"),  # irrelevant; ignored
    ]
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient",
        return_value=_fake_client(_FakeResp(rows)),
    ):
        result = fetch_funnel_visitors(days=30)

    assert result == {"index": 175, "signup": 35}


def test_returns_zero_buckets_when_no_matching_rows(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    rows = [_FakeRow("/pricing", "200"), _FakeRow("/learn", "300")]
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient",
        return_value=_fake_client(_FakeResp(rows)),
    ):
        result = fetch_funnel_visitors(days=30)

    assert result == {"index": 0, "signup": 0}


def test_returns_none_on_sdk_exception(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    failing = MagicMock()
    failing.run_report.side_effect = RuntimeError("quota exceeded")
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient", return_value=failing
    ):
        assert fetch_funnel_visitors(days=30) is None


def test_cache_avoids_second_call(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    client = _fake_client(_FakeResp([_FakeRow("/", "99")]))
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient", return_value=client
    ):
        first = fetch_funnel_visitors(days=30)
        second = fetch_funnel_visitors(days=30)

    assert first == second == {"index": 99, "signup": 0}
    assert client.run_report.call_count == 1


def test_skips_unparseable_rows(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    rows = [_FakeRow("/", "100"), _FakeRow("/en", "not-a-number")]
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient",
        return_value=_fake_client(_FakeResp(rows)),
    ):
        result = fetch_funnel_visitors(days=30)

    assert result == {"index": 100, "signup": 0}


def test_credentials_json_env_var_materializes_to_file(monkeypatch, tmp_path):
    """If GOOGLE_APPLICATION_CREDENTIALS_JSON is set, the service writes
    the contents to a temp file and points the GOOGLE_APPLICATION_CREDENTIALS
    env var at it."""
    _clear_cache()
    fake_creds = json.dumps({"type": "service_account", "project_id": "x"})
    monkeypatch.setattr(google_analytics.config, "GA4_PROPERTY_ID", "12345")
    monkeypatch.setattr(google_analytics.config, "GOOGLE_APPLICATION_CREDENTIALS", "")
    monkeypatch.setattr(
        google_analytics.config, "GOOGLE_APPLICATION_CREDENTIALS_JSON", fake_creds
    )
    # Clear any pre-existing env var
    monkeypatch.delenv("GOOGLE_APPLICATION_CREDENTIALS", raising=False)

    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient",
        return_value=_fake_client(_FakeResp([_FakeRow("/", "5")])),
    ):
        result = fetch_funnel_visitors(days=30)

    assert result == {"index": 5, "signup": 0}
    written_path = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS")
    assert written_path is not None
    with open(written_path, encoding="utf-8") as f:
        assert f.read() == fake_creds


# ---------------------------------------------------------------------------
# Bounce rate
# ---------------------------------------------------------------------------


def test_bounce_rate_returns_none_when_property_id_missing(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch, property_id="", creds_path="/tmp/k.json")
    assert fetch_bounce_rate(days=30) is None


def test_bounce_rate_returns_percent_from_fraction(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    # GA returns bounce rate as a 0–1 fraction; we convert to percent.
    resp = _FakeResp([_FakeMetricOnlyRow("0.6234")])
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient",
        return_value=_fake_client(resp),
    ):
        assert fetch_bounce_rate(days=30) == 62.3


def test_bounce_rate_returns_none_when_no_rows(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient",
        return_value=_fake_client(_FakeResp([])),
    ):
        assert fetch_bounce_rate(days=30) is None


def test_bounce_rate_returns_none_on_sdk_exception(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    failing = MagicMock()
    failing.run_report.side_effect = RuntimeError("quota exceeded")
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient", return_value=failing
    ):
        assert fetch_bounce_rate(days=30) is None


def test_bounce_rate_cache_avoids_second_call(monkeypatch):
    _clear_cache()
    _set_ga_env(monkeypatch)

    client = _fake_client(_FakeResp([_FakeMetricOnlyRow("0.5")]))
    with patch(
        "google.analytics.data_v1beta.BetaAnalyticsDataClient", return_value=client
    ):
        first = fetch_bounce_rate(days=30)
        second = fetch_bounce_rate(days=30)

    assert first == second == 50.0
    assert client.run_report.call_count == 1
