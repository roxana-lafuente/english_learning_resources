from typing import Optional

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import CEFRLevel, User
from app.schemas.auth import UserOut

router = APIRouter(prefix="/api/v1/users", tags=["users"])


class UpdateProfileRequest(BaseModel):
    level: Optional[CEFRLevel] = None


@router.patch("/me", response_model=UserOut)
def update_profile(
    request: UpdateProfileRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> UserOut:
    if request.level is not None:
        current_user.level = request.level
    db.commit()
    db.refresh(current_user)
    return UserOut.model_validate(current_user)
