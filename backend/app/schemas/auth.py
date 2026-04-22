import uuid

from typing import Optional

from pydantic import BaseModel, EmailStr, field_validator


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    name: str
    referred_by: Optional[str] = None
    utm_source: Optional[str] = None

    @field_validator("password")
    @classmethod
    def password_min_length(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters.")
        if v.isdigit():
            raise ValueError("Password must contain at least one letter.")
        return v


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
