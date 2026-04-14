import secrets

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.referral import Referral
from app.models.user import User

router = APIRouter(prefix="/api/v1/referrals", tags=["referrals"])

BASE_URL = "https://lingua-e.com"


class ReferralStatsOut(BaseModel):
    referral_code: str
    referral_link: str
    total_referred: int
    total_rewarded: int


class ClaimReferralIn(BaseModel):
    referred_by: str


def _ensure_referral_code(user: User, db: Session) -> str:
    """Return the user's referral code, generating one if they don't have one yet."""
    if user.referral_code:
        return user.referral_code
    for _ in range(10):
        code = secrets.token_urlsafe(6)
        if not db.query(User).filter(User.referral_code == code).first():
            user.referral_code = code
            db.commit()
            return code
    raise RuntimeError("Could not generate a unique referral code")


@router.get("/me", response_model=ReferralStatsOut)
def get_referral_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ReferralStatsOut:
    code = _ensure_referral_code(current_user, db)

    referrals = db.query(Referral).filter(Referral.referrer_id == current_user.id).all()

    return ReferralStatsOut(
        referral_code=code,
        referral_link=f"{BASE_URL}/signup?ref={code}",
        total_referred=len(referrals),
        total_rewarded=sum(1 for r in referrals if r.rewarded_at is not None),
    )


@router.post("/claim", status_code=status.HTTP_204_NO_CONTENT)
def claim_referral(
    body: ClaimReferralIn,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> None:
    """Retroactively attach a referral for OAuth users who signed in before the ref was captured."""
    # Already has a referral
    existing = (
        db.query(Referral).filter(Referral.referred_id == current_user.id).first()
    )
    if existing:
        return

    referrer = db.query(User).filter(User.referral_code == body.referred_by).first()
    if referrer is None or referrer.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid referral code",
        )

    current_user.referred_by = body.referred_by
    db.add(
        Referral(
            referrer_id=referrer.id,
            referred_id=current_user.id,
        )
    )
    db.commit()
