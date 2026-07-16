import time
import uuid
from datetime import datetime, timedelta, timezone
from typing import Literal, NamedTuple

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import case, func, literal
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.attempt import Attempt
from app.models.user import User
from app.services.scoring import _LEVEL_BASE

router = APIRouter(prefix="/api/v1/leaderboard", tags=["leaderboard"])

_Period = Literal["all_time", "weekly"]

_DEFAULT_BASE = 5
TOP_N = 10
NEIGHBORHOOD = 10
CACHE_TTL = 300  # seconds — refresh leaderboard every 5 minutes

# CASE WHEN u.level = 'a1' THEN 5 ... ELSE 5 END
_LEVEL_CASE = case(
    *[(User.level == level.value, literal(pts)) for level, pts in _LEVEL_BASE.items()],
    else_=literal(_DEFAULT_BASE),
)


# ---------------------------------------------------------------------------
# Cache
# ---------------------------------------------------------------------------


class _RankedRow(NamedTuple):
    user_id: uuid.UUID
    display_name: str
    level: str | None
    score: int


class _CacheEntry(NamedTuple):
    rows: list[_RankedRow]
    expires_at: float


_cache: dict[str, _CacheEntry] = {}


def _get_cached(period: str) -> list[_RankedRow] | None:
    entry = _cache.get(period)
    if entry and time.monotonic() < entry.expires_at:
        return entry.rows
    return None


def _set_cached(period: str, rows: list[_RankedRow]) -> None:
    _cache[period] = _CacheEntry(rows=rows, expires_at=time.monotonic() + CACHE_TTL)


def clear_cache() -> None:
    """Invalidate all cached leaderboard results. Exposed for testing."""
    _cache.clear()


# ---------------------------------------------------------------------------
# Schema
# ---------------------------------------------------------------------------


class LeaderboardEntry(BaseModel):
    rank: int
    display_name: str
    level: str | None
    fl_score: int
    is_me: bool = False
    gap_before: bool = False


class LeaderboardOut(BaseModel):
    entries: list[LeaderboardEntry]


# ---------------------------------------------------------------------------
# DB queries — only called on cache miss
# ---------------------------------------------------------------------------


def _query_alltime(db: Session) -> list[_RankedRow]:
    rows = db.query(User).order_by(User.fl_score.desc()).all()
    return [
        _RankedRow(
            user_id=u.id,
            display_name=_display_name(u),
            level=u.level.value if u.level else None,
            score=u.fl_score,
        )
        for u in rows
    ]


def _query_weekly(db: Session) -> list[_RankedRow]:
    since = datetime.now(timezone.utc) - timedelta(days=7)
    score_expr = (
        func.count(Attempt.id).filter(
            Attempt.is_correct.is_(True), Attempt.attempted_at >= since
        )
        * _LEVEL_CASE
    ).label("weekly_score")

    rows = (
        db.query(User, score_expr)
        .outerjoin(Attempt, Attempt.user_id == User.id)
        .group_by(User.id)
        .order_by(score_expr.desc())
        .all()
    )
    return [
        _RankedRow(
            user_id=u.id,
            display_name=_display_name(u),
            level=u.level.value if u.level else None,
            score=score,
        )
        for u, score in rows
    ]


def _filter_weekly(rows: list[_RankedRow]) -> list[_RankedRow]:
    """Keep only users with a positive weekly score."""
    return [r for r in rows if r.score > 0]


def _ranked_rows(period: str, db: Session) -> list[_RankedRow]:
    """Return the full ranked list, from cache or DB."""
    cached = _get_cached(period)
    if cached is not None:
        return cached
    rows = _query_alltime(db) if period == "all_time" else _query_weekly(db)
    _set_cached(period, rows)
    return rows


# ---------------------------------------------------------------------------
# Personalization — pure in-memory, no DB
# ---------------------------------------------------------------------------


def _personalize(
    rows: list[_RankedRow],
    current_user: User | None,
) -> list[LeaderboardEntry]:
    """Slice top N + neighborhood and apply is_me / gap_before flags."""
    me_id = current_user.id if current_user else None
    me_idx = next((i for i, r in enumerate(rows) if r.user_id == me_id), None)

    top_slice = rows[:TOP_N]
    entries = [
        LeaderboardEntry(
            rank=i + 1,
            display_name=r.display_name,
            level=r.level,
            fl_score=r.score,
            is_me=(r.user_id == me_id),
        )
        for i, r in enumerate(top_slice)
    ]

    if me_idx is not None and me_idx >= TOP_N:
        low = max(TOP_N, me_idx - NEIGHBORHOOD)
        high = min(len(rows), me_idx + NEIGHBORHOOD + 1)
        for i in range(low, high):
            r = rows[i]
            entries.append(
                LeaderboardEntry(
                    rank=i + 1,
                    display_name=r.display_name,
                    level=r.level,
                    fl_score=r.score,
                    is_me=(r.user_id == me_id),
                    gap_before=(i == low),
                )
            )

    return entries


# ---------------------------------------------------------------------------
# Route
# ---------------------------------------------------------------------------


@router.get("", response_model=LeaderboardOut)
def get_leaderboard(
    period: _Period = "all_time",
    db: Session = Depends(get_db),
    current_user: User | None = Depends(get_optional_user),
) -> LeaderboardOut:
    rows = _ranked_rows(period, db)
    if period == "weekly":
        rows = _filter_weekly(rows)
    return LeaderboardOut(entries=_personalize(rows, current_user))


def _display_name(user: User) -> str:
    if user.name:
        return user.name
    return user.email.split("@")[0]
