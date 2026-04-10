import uuid

from pydantic import BaseModel, EmailStr


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class OAuthSignInRequest(BaseModel):
    provider: str
    provider_account_id: str
    email: EmailStr


class UserOut(BaseModel):
    id: uuid.UUID
    email: str
    provider: str | None = None
    subscription_status: str
    level: str | None = None

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut
