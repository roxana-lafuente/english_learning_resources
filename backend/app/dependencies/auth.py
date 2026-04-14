import uuid
from datetime import datetime, timezone
from typing import Optional

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import SubscriptionStatus, User
from app.services.auth import decode_access_token

security = HTTPBearer()
optional_security = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db),
) -> User:
    token = credentials.credentials
    payload = decode_access_token(token)
    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
        )
    user_id: str | None = payload.get("sub")
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token payload",
        )
    user = db.query(User).filter(User.id == uuid.UUID(user_id)).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )

    # Lazy downgrade: if user is PAID but has no subscription with future access, set FREE.
    if user.subscription_status == SubscriptionStatus.PAID:
        now = datetime.now(timezone.utc)
        has_access = (
            db.query(Subscription)
            .filter(
                Subscription.user_id == user.id,
                Subscription.status == SubscriptionStatusEnum.ACTIVE,
            )
            .union(
                db.query(Subscription).filter(
                    Subscription.user_id == user.id,
                    Subscription.status.in_(  # type: ignore[union-attr]
                        [SubscriptionStatusEnum.CANCELED, SubscriptionStatusEnum.TRIAL]
                    ),
                    Subscription.end_date > now,  # type: ignore[operator]
                )
            )
            .first()
        )
        if not has_access:
            user.subscription_status = SubscriptionStatus.FREE
            db.commit()

    return user


def get_optional_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(optional_security),
    db: Session = Depends(get_db),
) -> Optional[User]:
    if credentials is None:
        return None
    payload = decode_access_token(credentials.credentials)
    if payload is None:
        return None
    user_id: Optional[str] = payload.get("sub")
    if user_id is None:
        return None
    return db.query(User).filter(User.id == uuid.UUID(user_id)).first()
