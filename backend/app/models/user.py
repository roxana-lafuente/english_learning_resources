import enum
import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import DateTime, Enum, Index, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid

if TYPE_CHECKING:
    from .attempt import Attempt
    from .feedback import Feedback
    from .payment import Payment
    from .referral import Referral
    from .subscription import Subscription
    from .testimonial import Testimonial


class CEFRLevel(str, enum.Enum):
    A1 = "A1"
    A2 = "A2"
    B1 = "B1"
    B2 = "B2"
    C1 = "C1"
    C2 = "C2"
    C1_PLUS = "C1+"


class NativeLanguage(str, enum.Enum):
    ES = "es"
    EN = "en"


# Derived access level used for content gating. Written only by
# sync_access_level() in app/services/subscriptions.py, which reads the
# Subscription table (SubscriptionStatusEnum) as the source of truth.
class SubscriptionStatus(str, enum.Enum):
    FREE = "free"
    TRIAL = "trial"
    PAID = "paid"


class OAuthProvider(str, enum.Enum):
    GOOGLE = "google"
    MICROSOFT = "microsoft"


class User(Base, TimestampMixin):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    email: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    password_hash: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    level: Mapped[Optional[CEFRLevel]] = mapped_column(
        Enum(
            CEFRLevel,
            name="cefr_level",
            values_callable=lambda e: [m.value for m in e],
        ),
        nullable=True,
    )
    fl_score: Mapped[int] = mapped_column(
        Integer, default=0, nullable=False, server_default="0"
    )

    last_login_date: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    last_practice_date: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    buyer_intent_at: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    almost_buyer_at: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    native_language: Mapped[Optional[NativeLanguage]] = mapped_column(
        Enum(
            NativeLanguage,
            name="native_language",
            values_callable=lambda x: [e.value for e in x],
        ),
        nullable=True,
    )
    notifications_enabled: Mapped[bool] = mapped_column(
        default=True, nullable=False, server_default="true"
    )
    is_admin: Mapped[bool] = mapped_column(
        default=False, nullable=False, server_default="false"
    )
    main_goal: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    subscription_status: Mapped[SubscriptionStatus] = mapped_column(
        Enum(SubscriptionStatus, name="subscription_status"),
        default=SubscriptionStatus.FREE,
        nullable=False,
    )

    # OAuth fields — both null for password-based accounts
    provider: Mapped[Optional[OAuthProvider]] = mapped_column(
        Enum(OAuthProvider, name="oauth_provider"), nullable=True
    )
    provider_account_id: Mapped[Optional[str]] = mapped_column(
        String(255), nullable=True
    )

    # Acquisition tracking
    utm_source: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    # Bridge to pre-signup anonymous A1 activity (see anonymous_attempts.session_id).
    anon_session_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True), nullable=True, index=True
    )

    # Password reset (email/password users only; single-use, 1-hour expiry)
    password_reset_token: Mapped[Optional[str]] = mapped_column(
        String(255), nullable=True, unique=True, index=True
    )
    password_reset_expires: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True), nullable=True
    )

    # Referral programme
    referral_code: Mapped[Optional[str]] = mapped_column(
        String(20), unique=True, nullable=True
    )
    referred_by: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)

    # Relationships
    subscriptions: Mapped[List["Subscription"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    payments: Mapped[List["Payment"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    attempts: Mapped[List["Attempt"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    feedback: Mapped[List["Feedback"]] = relationship(
        back_populates="user", cascade="all, delete-orphan"
    )
    referrals_given: Mapped[List["Referral"]] = relationship(
        "Referral",
        foreign_keys="Referral.referrer_id",
        back_populates="referrer",
        cascade="all, delete-orphan",
    )
    referral_received: Mapped[Optional["Referral"]] = relationship(
        "Referral",
        foreign_keys="Referral.referred_id",
        back_populates="referred",
        uselist=False,
        cascade="all, delete-orphan",
    )
    testimonial: Mapped[Optional["Testimonial"]] = relationship(
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan",
    )

    __table_args__ = (
        # Fast OAuth lookups
        Index("ix_users_provider_account", "provider", "provider_account_id"),
        # Leaderboard queries
        Index("ix_users_fl_score", "fl_score"),
    )

    def __repr__(self) -> str:
        return f"<User id={self.id} email={self.email}>"
