from datetime import datetime, timezone
from typing import Literal, Optional

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Response, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import CEFRLevel, NativeLanguage, SubscriptionStatus, User
from app.schemas.auth import UserOut
from app.services.scoring import _LEVEL_BASE, award_level_up
from app.services.systemeio import add_contact, delete_contact

router = APIRouter(prefix="/api/v1/users", tags=["users"])


class UpdateProfileRequest(BaseModel):
    name: Optional[str] = None
    level: Optional[CEFRLevel] = None
    native_language: Optional[NativeLanguage] = None
    notifications_enabled: Optional[bool] = None
    utm_source: Optional[str] = None


@router.patch("/me", response_model=UserOut)
def update_profile(
    request: UpdateProfileRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> UserOut:
    if request.name is not None:
        current_user.name = request.name.strip() or None
    if request.level is not None and request.level != current_user.level:
        if (
            current_user.level is not None
            and current_user.subscription_status == SubscriptionStatus.FREE
        ):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Free users cannot change their English level. Upgrade to premium.",
            )
        previous_level = current_user.level
        current_user.level = request.level
        if previous_level is None:
            # First time setting a level — initialize to the level's base score
            current_user.fl_score = max(
                current_user.fl_score, _LEVEL_BASE.get(request.level, 5)
            )
        else:
            award_level_up(current_user, db)
    if request.native_language is not None:
        current_user.native_language = request.native_language
    if request.notifications_enabled is not None:
        current_user.notifications_enabled = request.notifications_enabled
    utm_source_set = False
    if request.utm_source is not None and current_user.utm_source is None:
        current_user.utm_source = request.utm_source
        utm_source_set = True
    db.commit()
    db.refresh(current_user)
    if utm_source_set:
        background_tasks.add_task(
            add_contact, current_user.email, current_user.name, current_user.utm_source
        )
    return UserOut.model_validate(current_user)


class MarkIntentRequest(BaseModel):
    intent_type: Literal["buyer_intent", "almost_buyer"]


@router.post("/me/intent", status_code=status.HTTP_204_NO_CONTENT)
def mark_intent(
    request: MarkIntentRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Response:
    now = datetime.now(tz=timezone.utc)
    if request.intent_type == "buyer_intent" and current_user.buyer_intent_at is None:
        current_user.buyer_intent_at = now
        db.commit()
    elif request.intent_type == "almost_buyer" and current_user.almost_buyer_at is None:
        current_user.almost_buyer_at = now
        db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_account(
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Response:
    email = current_user.email
    db.delete(current_user)
    db.commit()
    background_tasks.add_task(delete_contact, email)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
