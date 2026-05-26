"""FL (Fluency Level) score award logic.

Base points per level: A1=5, A2=10, B1=15, B2=20, C1=25, C2=30.

Rules (all multiplied by the user's level base):
  - Finish an exercise : +base
  - Finish a lesson    : +(current_streak + 1) * base
  - Level up           : +current_streak * 2 * base
"""

from datetime import date, datetime, timedelta, timezone

from sqlalchemy import cast
from sqlalchemy.orm import Session
from sqlalchemy.types import Date

from app.models.attempt import Attempt
from app.models.user import CEFRLevel, User

_LEVEL_BASE: dict[CEFRLevel, int] = {
    CEFRLevel.A1: 5,
    CEFRLevel.A2: 10,
    CEFRLevel.B1: 15,
    CEFRLevel.B2: 20,
    CEFRLevel.C1: 25,
    CEFRLevel.C2: 30,
    CEFRLevel.C1_PLUS: 25,
}


def _base(user: User) -> int:
    return _LEVEL_BASE.get(user.level, 5) if user.level else 5


def get_current_streak(user_id, db: Session) -> int:
    """Return the user's current streak (consecutive days with at least one attempt)."""
    rows = (
        db.query(cast(Attempt.attempted_at.op("AT TIME ZONE")("UTC"), Date))
        .filter(Attempt.user_id == user_id)
        .distinct()
        .all()
    )
    practiced_days: set[date] = {row[0] for row in rows}
    today = datetime.now(timezone.utc).date()
    streak = 0
    cursor = today
    while cursor in practiced_days:
        streak += 1
        cursor -= timedelta(days=1)
    return streak


def award_exercise(user: User, db: Session) -> None:
    user.fl_score += _base(user)
    db.flush()


def award_lesson(user: User, db: Session) -> None:
    streak = get_current_streak(user.id, db)
    user.fl_score += (streak + 1) * _base(user)
    db.flush()


def award_level_up(user: User, db: Session) -> None:
    streak = get_current_streak(user.id, db)
    user.fl_score += streak * 2 * _base(user)
    db.flush()


def award_level_test_answers(
    user: User, correct_per_level: dict[CEFRLevel, int], db: Session
) -> None:
    """Award points for correct answers in the level test.

    Points per answer use the same base table as regular exercises:
    A1=5, A2=10, B1=15, B2=20, C1=25, C2=30.
    """
    total = sum(_LEVEL_BASE.get(lvl, 5) * cnt for lvl, cnt in correct_per_level.items())
    user.fl_score += total
    db.flush()
