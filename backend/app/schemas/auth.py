import uuid

from typing import Any, Optional

from pydantic import BaseModel, EmailStr, field_validator


def _coerce_optional_uuid(value: Any) -> Optional[uuid.UUID]:
    """Return a UUID for a valid UUID string, or None for missing or malformed input.

    The anon_session_id is a best-effort funnel join key. A malformed or missing
    value must never block signup, so we coerce-to-None instead of raising.
    """
    if value is None or value == "":
        return None
    if isinstance(value, uuid.UUID):
        return value
    if isinstance(value, str):
        try:
            return uuid.UUID(value)
        except ValueError:
            return None
    return None


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    name: str
    referred_by: Optional[str] = None
    utm_source: Optional[str] = None
    anon_session_id: Optional[uuid.UUID] = None

    @field_validator("password")
    @classmethod
    def password_min_length(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters.")
        if v.isdigit():
            raise ValueError("Password must contain at least one letter.")
        return v

    @field_validator("anon_session_id", mode="before")
    @classmethod
    def coerce_anon_session_id(cls, v: Any) -> Optional[uuid.UUID]:
        return _coerce_optional_uuid(v)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class OAuthSignInRequest(BaseModel):
    provider: str
    provider_account_id: str
    email: EmailStr
    name: Optional[str] = None
    referred_by: Optional[str] = None
    utm_source: Optional[str] = None
    anon_session_id: Optional[uuid.UUID] = None

    @field_validator("anon_session_id", mode="before")
    @classmethod
    def coerce_anon_session_id(cls, v: Any) -> Optional[uuid.UUID]:
        return _coerce_optional_uuid(v)


class UserOut(BaseModel):
    id: uuid.UUID
    email: str
    name: str | None = None
    provider: str | None = None
    subscription_status: str
    level: str | None = None
    native_language: str | None = None
    notifications_enabled: bool = True
    fl_score: int = 0
    referral_code: str | None = None

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

    @field_validator("new_password")
    @classmethod
    def password_min_length(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters.")
        if v.isdigit():
            raise ValueError("Password must contain at least one letter.")
        return v
