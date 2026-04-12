from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.user import User

router = APIRouter(prefix="/api/v1/leaderboard", tags=["leaderboard"])


class LeaderboardEntry(BaseModel):
    rank: int
    display_name: str
    level: str | None
    fl_score: int
    is_me: bool = False


class LeaderboardOut(BaseModel):
    entries: list[LeaderboardEntry]


@router.get("", response_model=LeaderboardOut)
def get_leaderboard(
    db: Session = Depends(get_db),
    current_user: User | None = Depends(get_optional_user),
) -> LeaderboardOut:
    users = (
        db.query(User)
        .order_by(User.fl_score.desc())
        .all()
    )

    entries = [
        LeaderboardEntry(
            rank=i + 1,
            display_name=_display_name(user),
            level=user.level.value if user.level else None,
            fl_score=user.fl_score,
            is_me=current_user is not None and user.id == current_user.id,
        )
        for i, user in enumerate(users)
    ]
    return LeaderboardOut(entries=entries)


def _display_name(user: User) -> str:
    if user.name:
        return user.name
    # Show first part of email only, e.g. "roxana" from "roxana@example.com"
    return user.email.split("@")[0]
