from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.user import CEFRLevel, OAuthProvider, SubscriptionStatus, User
from app.services.scoring import _LEVEL_BASE
from app.schemas.auth import (
    LoginRequest,
    OAuthSignInRequest,
    RegisterRequest,
    TokenResponse,
    UserOut,
)
from app.services.auth import create_access_token, hash_password, verify_password

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])


@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    request: RegisterRequest, db: Session = Depends(get_db)
) -> TokenResponse:
    if db.query(User).filter(User.email == request.email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered",
        )
    user = User(
        email=request.email,
        name=request.name.strip(),
        password_hash=hash_password(request.password),
        subscription_status=SubscriptionStatus.FREE,
        level=CEFRLevel.A1,
        fl_score=_LEVEL_BASE[CEFRLevel.A1],
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/login", response_model=TokenResponse)
def login(
    request: LoginRequest, db: Session = Depends(get_db)
) -> TokenResponse:
    user = db.query(User).filter(User.email == request.email).first()
    if user is None or not user.password_hash:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )
    if not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )
    user.last_login_date = datetime.now(timezone.utc)
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/oauth-signin", response_model=TokenResponse)
def oauth_signin(
    request: OAuthSignInRequest, db: Session = Depends(get_db)
) -> TokenResponse:
    try:
        provider = OAuthProvider(request.provider)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unknown provider: {request.provider}",
        )

    # Look up by provider + account ID first
    user = (
        db.query(User)
        .filter(
            User.provider == provider,
            User.provider_account_id == request.provider_account_id,
        )
        .first()
    )

    if user is None:
        # Fall back to email — link OAuth to existing account if found
        user = db.query(User).filter(User.email == request.email).first()
        if user is not None:
            user.provider = provider
            user.provider_account_id = request.provider_account_id
        else:
            user = User(
                email=request.email,
                name=request.name,
                provider=provider,
                provider_account_id=request.provider_account_id,
                subscription_status=SubscriptionStatus.FREE,
                level=CEFRLevel.A1,
                fl_score=_LEVEL_BASE[CEFRLevel.A1],
            )
            db.add(user)

    # Keep name in sync with the OAuth provider (only fill if not already set)
    if request.name and not user.name:
        user.name = request.name

    user.last_login_date = datetime.now(timezone.utc)
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)) -> UserOut:
    return UserOut.model_validate(current_user)
