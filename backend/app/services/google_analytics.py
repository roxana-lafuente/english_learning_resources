"""Pull page-level visitor counts from Google Analytics 4 for the admin
funnel.

We track a three-step acquisition funnel:
    index page  →  signup page  →  actual signup (DB)

This module is responsible for the first two steps. The admin endpoint
joins them with the DB signup count to compute the full funnel.

Credentials can be provided two ways so the same code works locally and
on Railway:
- GOOGLE_APPLICATION_CREDENTIALS: filesystem path to a service-account
  JSON key (used locally — points at the sibling project's keyfile).
- GOOGLE_APPLICATION_CREDENTIALS_JSON: the raw JSON contents of the same
  key, as a single env var (used in Railway, which can't ship files).
  If set, the contents are written to a temp file at first call and the
  GOOGLE_APPLICATION_CREDENTIALS env var is pointed at it.

Results are cached in-process for 1 hour to stay well under the
25k-tokens/day Data API quota even if the admin dashboard reloads often.
"""

from __future__ import annotations

import logging
import os
import tempfile
import time
from pathlib import Path

from app import config

logger = logging.getLogger(__name__)


_CACHE_TTL_SECONDS = 3600  # 1 hour
_cache: dict[int, tuple[float, dict[str, int]]] = {}
_bounce_cache: dict[int, tuple[float, float]] = {}
_credentials_resolved: bool = False


# Path buckets. A user who visited any of the listed paths counts toward
# the bucket; duplicates across locale variants are summed (a user who
# visited both / and /en is counted twice, since that's how GA reports
# pagePath-dimensioned totalUsers — the ratios still reflect reality
# directionally).
INDEX_PATHS: frozenset[str] = frozenset({"/", "/en", "/es"})
SIGNUP_PATHS: frozenset[str] = frozenset({"/signup", "/en/signup", "/es/signup"})


def _clear_cache() -> None:
    """Reset the in-process cache. For tests only."""
    global _credentials_resolved
    _cache.clear()
    _bounce_cache.clear()
    _credentials_resolved = False


def _resolve_credentials() -> bool:
    """Ensure GOOGLE_APPLICATION_CREDENTIALS points at a usable key file.

    If GOOGLE_APPLICATION_CREDENTIALS_JSON is set, write its contents to
    a temp file and use that path. Otherwise fall back to the file-path
    env var. Returns False if neither is configured.
    """
    global _credentials_resolved
    if _credentials_resolved:
        return True

    if config.GOOGLE_APPLICATION_CREDENTIALS_JSON:
        fd, path = tempfile.mkstemp(suffix=".json", prefix="ga-creds-")
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                f.write(config.GOOGLE_APPLICATION_CREDENTIALS_JSON)
            os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = path
            _credentials_resolved = True
            return True
        except OSError:
            logger.exception("Failed to materialize GA credentials JSON")
            Path(path).unlink(missing_ok=True)
            return False

    if config.GOOGLE_APPLICATION_CREDENTIALS:
        if "GOOGLE_APPLICATION_CREDENTIALS" not in os.environ:
            os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = (
                config.GOOGLE_APPLICATION_CREDENTIALS
            )
        _credentials_resolved = True
        return True

    return False


def _categorize(path: str) -> str | None:
    """Map a GA pagePath to a funnel bucket, or None if irrelevant."""
    if path in INDEX_PATHS:
        return "index"
    if path in SIGNUP_PATHS:
        return "signup"
    return None


def fetch_funnel_visitors(days: int = 30) -> dict[str, int] | None:
    """Return {'index': N, 'signup': N} for the last `days` days.

    Returns None if GA is not configured, credentials are missing, or
    the API call fails. The admin endpoint logs and continues so the
    dashboard still renders the rest of the metrics.

    Cached for 1 hour per `days` value.
    """
    cached = _cache.get(days)
    if cached and (time.time() - cached[0]) < _CACHE_TTL_SECONDS:
        return dict(cached[1])

    if not config.GA4_PROPERTY_ID:
        logger.info("GA4_PROPERTY_ID is not set; skipping GA fetch")
        return None
    if not _resolve_credentials():
        logger.info("No GA credentials configured; skipping GA fetch")
        return None

    try:
        from google.analytics.data_v1beta import BetaAnalyticsDataClient
        from google.analytics.data_v1beta.types import (
            DateRange,
            Dimension,
            Metric,
            RunReportRequest,
        )

        client = BetaAnalyticsDataClient()
        resp = client.run_report(
            RunReportRequest(
                property=f"properties/{config.GA4_PROPERTY_ID}",
                date_ranges=[DateRange(start_date=f"{days}daysAgo", end_date="today")],
                dimensions=[Dimension(name="pagePath")],
                metrics=[Metric(name="totalUsers")],
            )
        )
    except Exception:
        logger.exception("GA Data API call failed")
        return None

    counts: dict[str, int] = {"index": 0, "signup": 0}
    for row in resp.rows:
        try:
            path = row.dimension_values[0].value
            value = int(row.metric_values[0].value)
        except (ValueError, IndexError, AttributeError):
            continue
        bucket = _categorize(path)
        if bucket is not None:
            counts[bucket] += value

    _cache[days] = (time.time(), dict(counts))
    return counts


def fetch_bounce_rate(days: int = 30) -> float | None:
    """Return site-wide bounce rate (0–100) for the last `days` days.

    GA4 defines a bounced session as one that was not engaged (under 10
    seconds and fewer than two pageviews, with no conversion event). The
    metric is returned by GA as a fraction (0.0–1.0); we convert to
    percent and round to 1 decimal.

    Returns None if GA is not configured or the API call fails. Cached
    for 1 hour per `days` value.
    """
    cached = _bounce_cache.get(days)
    if cached and (time.time() - cached[0]) < _CACHE_TTL_SECONDS:
        return cached[1]

    if not config.GA4_PROPERTY_ID:
        return None
    if not _resolve_credentials():
        return None

    try:
        from google.analytics.data_v1beta import BetaAnalyticsDataClient
        from google.analytics.data_v1beta.types import (
            DateRange,
            Metric,
            RunReportRequest,
        )

        client = BetaAnalyticsDataClient()
        resp = client.run_report(
            RunReportRequest(
                property=f"properties/{config.GA4_PROPERTY_ID}",
                date_ranges=[DateRange(start_date=f"{days}daysAgo", end_date="today")],
                metrics=[Metric(name="bounceRate")],
            )
        )
    except Exception:
        logger.exception("GA Data API bounce-rate call failed")
        return None

    if not resp.rows:
        return None
    try:
        fraction = float(resp.rows[0].metric_values[0].value)
    except (ValueError, IndexError, AttributeError):
        return None

    pct = round(fraction * 100, 1)
    _bounce_cache[days] = (time.time(), pct)
    return pct
