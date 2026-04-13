from datetime import datetime, timedelta, timezone
from typing import Literal

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.attempt import Attempt
from app.models.user import CEFRLevel, User
from app.services.scoring import _LEVEL_BASE

router = APIRouter(prefix="/api/v1/leaderboard", tags=["leaderboard"])

_Period = Literal["all_time", "weekly"]

_DEFAULT_BASE = 5


class LeaderboardEntry(BaseModel):
    rank: int
    display_name: str
    level: str | None
    fl_score: int
    is_me: bool = False


class LeaderboardOut(BaseModel):
    entries: list[LeaderboardEntry]


def _weekly_scores(db: Session) -> dict[str, int]:
    """Return {user_id: weekly_fl_score} based on correct attempts in the last 7 days."""
    since = datetime.now(timezone.utc) - timedelta(days=7)
    rows = (
        db.query(Attempt.user_id, func.count(Attempt.id))
        .filter(Attempt.is_correct.is_(True), Attempt.attempted_at >= since)
        .group_by(Attempt.user_id)
        .all()
    )
    # Map user_id → correct attempt count; multiply by base when building entries
    return {str(user_id): count for user_id, count in rows}


@router.get("", response_model=LeaderboardOut)
def get_leaderboard(
    period: _Period = "all_time",
    db: Session = Depends(get_db),
    current_user: User | None = Depends(get_optional_user),
) -> LeaderboardOut:
    users = db.query(User).all()

    if period == "weekly":
        correct_counts = _weekly_scores(db)
        base_for: dict[CEFRLevel | None, int] = {
            level: pts for level, pts in _LEVEL_BASE.items()
        }
        scored = [
            (
                user,
                correct_counts.get(str(user.id), 0)
                * base_for.get(user.level, _DEFAULT_BASE),
            )
            for user in users
        ]
        scored.sort(key=lambda t: t[1], reverse=True)
    else:
        scored = [
            (u, u.fl_score)
            for u in sorted(users, key=lambda u: u.fl_score, reverse=True)
        ]

    entries = [
        LeaderboardEntry(
            rank=i + 1,
            display_name=_display_name(user),
            level=user.level.value if user.level else None,
            fl_score=score,
            is_me=current_user is not None and user.id == current_user.id,
        )
        for i, (user, score) in enumerate(scored)
    ]
    return LeaderboardOut(entries=entries)


def _display_name(user: User) -> str:
    if user.name:
        return user.name
    # Show first part of email only, e.g. "roxana" from "roxana@example.com"
    return user.email.split("@")[0]
