from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.site_stat import SiteStat

router = APIRouter(prefix="/api/v1/stats", tags=["stats"])


@router.get("")
def get_stats(db: Session = Depends(get_db)) -> dict:
    row = db.query(SiteStat).filter(SiteStat.key == "exercise_count").first()
    return {"exercise_count": row.value if row else 0}
