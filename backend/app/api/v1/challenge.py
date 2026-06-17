"""Public endpoint for the 5-day listening challenge lead capture."""

import logging

from fastapi import APIRouter, BackgroundTasks, status
from pydantic import BaseModel, EmailStr, field_validator

from app.services.systemeio import add_challenge_contact

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/challenge", tags=["challenge"])


class ChallengeSubscribeRequest(BaseModel):
    email: EmailStr
    name: str

    @field_validator("name")
    @classmethod
    def name_must_not_be_empty(cls, v: str) -> str:
        if not v.strip():
            raise ValueError("name must not be empty")
        return v


@router.post("/subscribe", status_code=status.HTTP_201_CREATED)
def subscribe(
    body: ChallengeSubscribeRequest,
    background_tasks: BackgroundTasks,
) -> dict:
    background_tasks.add_task(add_challenge_contact, str(body.email), body.name)
    logger.info("Challenge subscribe request received for %s", body.email)
    return {"status": "ok"}
