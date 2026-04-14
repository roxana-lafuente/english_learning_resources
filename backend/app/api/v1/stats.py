from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.site_stat import SiteStat

router = APIRouter(prefix="/api/v1/stats", tags=["stats"])


@router.get("")
def get_stats(db: Session = Depends(get_db)) -> dict:
    rows = (
        db.query(SiteStat)
        .filter(SiteStat.key.in_(["exercise_count", "topic_count"]))
        .all()
    )
    data = {r.key: r.value for r in rows}
    return {
        "exercise_count": data.get("exercise_count", 0),
        "topic_count": data.get("topic_count", 0),
    }
