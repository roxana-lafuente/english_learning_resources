import logging
import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_optional_user
from app.models.feedback import Feedback
from app.models.user import User

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/feedback", tags=["feedback"])

VALID_SOURCES = ("voluntary", "cancellation", "trial_end", "exercise")


class FeedbackRequest(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    missing_features: Optional[str] = None
    what_didnt_work: Optional[str] = None
    source: str = Field(default="voluntary")
    exercise_id: Optional[uuid.UUID] = None


@router.post("", status_code=status.HTTP_201_CREATED)
def submit_feedback(
    body: FeedbackRequest,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db),
) -> dict:
    if body.source not in VALID_SOURCES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid source.",
        )

    feedback = Feedback(
        user_id=current_user.id if current_user else None,
        exercise_id=body.exercise_id,
        rating=body.rating,
        missing_features=(body.missing_features or "").strip() or None,
        what_didnt_work=(body.what_didnt_work or "").strip() or None,
        source=body.source,
    )
    db.add(feedback)
    db.commit()

    logger.info(
        "Feedback submitted: rating=%s source=%s user=%s",
        body.rating,
        body.source,
        current_user.id if current_user else "anonymous",
    )
    return {"status": "ok"}
