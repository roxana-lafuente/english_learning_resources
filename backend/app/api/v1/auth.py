import logging
import secrets
from datetime import datetime, timedelta, timezone

import resend
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app import config
from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.activity import LoginEvent
from app.models.referral import Referral
from app.models.subscription import Subscription, SubscriptionStatusEnum
from app.models.user import OAuthProvider, SubscriptionStatus, User
from app.schemas.auth import (
    ForgotPasswordRequest,
    LoginRequest,
    OAuthSignInRequest,
    RegisterRequest,
    ResetPasswordRequest,
    TokenResponse,
    UserOut,
)
from app.services.auth import create_access_token, hash_password, verify_password
from app.services.subscriptions import expire_trials, sync_access_level
from app.services.systemeio import add_contact

logger = logging.getLogger(__name__)

# Set once at import time; the key never changes at runtime.
if config.RESEND_API_KEY:
    resend.api_key = config.RESEND_API_KEY

TRIAL_DAYS = 7


def _generate_referral_code(db: Session) -> str:
    """Return a unique 8-character URL-safe referral code."""
    for _ in range(10):
        code = secrets.token_urlsafe(6)  # 8 chars after base64 padding
        if not db.query(User).filter(User.referral_code == code).first():
            return code
    raise RuntimeError("Could not generate a unique referral code")


def _start_trial(db: Session, user: User) -> None:
    """Grant a new user one week of full-access trial."""
    now = datetime.now(timezone.utc)
    db.add(
        Subscription(
            user_id=user.id,
            status=SubscriptionStatusEnum.TRIAL,
            provider="trial",
            provider_subscription_id=f"trial-{user.id}",
            start_date=now,
            end_date=now + timedelta(days=TRIAL_DAYS),
        )
    )
    db.flush()
    sync_access_level(user, db)


def _attach_referral(db: Session, new_user: User, referred_by: str) -> None:
    """Create a Referral row if the code is valid and not self-referral.

    Also extends the referred user's trial immediately — they get +7 days on signup.
    The referrer's reward is granted separately when the referred user completes
    their first exercise.
    """
    referrer = db.query(User).filter(User.referral_code == referred_by).first()
    if referrer is None or referrer.id == new_user.id:
        return
    new_user.referred_by = referred_by
    if not new_user.utm_source:
        new_user.utm_source = "referral"
    db.add(
        Referral(
            referrer_id=referrer.id,
            referred_id=new_user.id,
        )
    )
    # Extend the referred user's own trial immediately
    trial_sub = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == new_user.id,
            Subscription.status == SubscriptionStatusEnum.TRIAL,
        )
        .first()
    )
    if trial_sub and trial_sub.end_date:
        trial_sub.end_date = trial_sub.end_date + timedelta(days=TRIAL_DAYS)


router = APIRouter(prefix="/api/v1/auth", tags=["auth"])


@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    request: RegisterRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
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
        referral_code=_generate_referral_code(db),
        utm_source=request.utm_source,
        anon_session_id=request.anon_session_id,
    )
    db.add(user)
    db.flush()
    _start_trial(db, user)
    if request.referred_by:
        _attach_referral(db, user, request.referred_by)
    db.commit()
    db.refresh(user)
    background_tasks.add_task(add_contact, user.email, user.name, user.utm_source)
    token = create_access_token({"sub": str(user.id)})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/login", response_model=TokenResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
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
    expire_trials(db)
    now = datetime.now(timezone.utc)
    user.last_login_date = now
    db.add(LoginEvent(user_id=user.id, logged_in_at=now))
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.post("/oauth-signin", response_model=TokenResponse)
def oauth_signin(
    request: OAuthSignInRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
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
                referral_code=_generate_referral_code(db),
                utm_source=request.utm_source,
                anon_session_id=request.anon_session_id,
            )
            db.add(user)
            db.flush()
            _start_trial(db, user)
            if request.referred_by:
                _attach_referral(db, user, request.referred_by)
            background_tasks.add_task(
                add_contact, request.email, request.name, user.utm_source
            )

    # Keep name in sync with the OAuth provider (only fill if not already set)
    if request.name and not user.name:
        user.name = request.name

    expire_trials(db)
    now = datetime.now(timezone.utc)
    user.last_login_date = now
    db.add(LoginEvent(user_id=user.id, logged_in_at=now))
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id)})
    return TokenResponse(access_token=token, user=UserOut.model_validate(user))


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)) -> UserOut:
    return UserOut.model_validate(current_user)


@router.post("/forgot-password", status_code=status.HTTP_200_OK)
def forgot_password(
    request: ForgotPasswordRequest,
    db: Session = Depends(get_db),
) -> dict[str, str]:
    """Send a password-reset email if the address belongs to a password user.

    Always returns 200 to prevent user enumeration.
    """
    user = db.query(User).filter(User.email == request.email).first()
    if user is None or not user.password_hash:
        # Unknown email or OAuth-only user: return 200 silently.
        return {"message": "ok"}

    token = secrets.token_urlsafe(32)
    user.password_reset_token = token
    user.password_reset_expires = datetime.now(timezone.utc) + timedelta(hours=1)
    db.commit()

    reset_url = f"{config.APP_URL}/reset-password?token={token}"
    if config.RESEND_API_KEY:
        try:
            resend.Emails.send(
                {
                    "from": "noreply@roxanalafuente.com",
                    "to": user.email,
                    "subject": "Reset your Lingua-e password",
                    "html": (
                        f'<p>Click <a href="{reset_url}">here</a> to reset your '
                        "password. Link expires in 1 hour.</p>"
                    ),
                }
            )
        except Exception:
            logger.exception("Failed to send password reset email to %s", user.email)

    return {"message": "ok"}


@router.post("/reset-password", status_code=status.HTTP_200_OK)
def reset_password(
    request: ResetPasswordRequest,
    db: Session = Depends(get_db),
) -> dict[str, str]:
    """Validate a reset token and update the user's password."""
    user = db.query(User).filter(User.password_reset_token == request.token).first()
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Invalid reset link.",
        )

    if user.password_reset_expires is None or datetime.now(timezone.utc) > (
        user.password_reset_expires.replace(tzinfo=timezone.utc)
        if user.password_reset_expires.tzinfo is None
        else user.password_reset_expires
    ):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Reset link has expired.",
        )

    user.password_hash = hash_password(request.new_password)
    user.password_reset_token = None
    user.password_reset_expires = None
    db.commit()

    return {"message": "ok"}
