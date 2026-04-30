from datetime import date, datetime, timedelta, timezone

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import cast
from sqlalchemy.orm import Session
from sqlalchemy.types import Date

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.attempt import Attempt
from app.models.user import User
from app.services.scoring import get_current_streak

router = APIRouter(prefix="/api/v1/streaks", tags=["streaks"])


class StreakOut(BaseModel):
    current_streak: int
    practiced_today: bool
    # 7 booleans for Mon–Sun of the current ISO week (index 0 = Monday)
    week_practiced: list[bool]
    fl_score: int
    rank: int


@router.get("/me", response_model=StreakOut)
def get_my_streak(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> StreakOut:
    rows = (
        db.query(cast(Attempt.attempted_at.op("AT TIME ZONE")("UTC"), Date))
        .filter(Attempt.user_id == current_user.id)
        .distinct()
        .all()
    )

    practiced_days: set[date] = {row[0] for row in rows}
    today = datetime.now(timezone.utc).date()
    practiced_today = today in practiced_days
    streak = get_current_streak(current_user.id, db)

    monday = today - timedelta(days=today.weekday())
    week_practiced = [(monday + timedelta(days=i)) in practiced_days for i in range(7)]

    rank: int = db.query(User).filter(User.fl_score > current_user.fl_score).count() + 1

    return StreakOut(
        current_streak=streak,
        practiced_today=practiced_today,
        week_practiced=week_practiced,
        fl_score=current_user.fl_score,
        rank=rank,
    )
