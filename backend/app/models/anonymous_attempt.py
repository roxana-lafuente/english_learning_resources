import uuid
from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Index, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, new_uuid


class AnonymousAttempt(Base):
    """Stores exercise attempts by unauthenticated users on the /a1 free page.

    Intentionally separate from Attempt (which requires a user FK).
    session_id is a UUID string generated client-side and stored in localStorage.
    """

    __tablename__ = "anonymous_attempts"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    session_id: Mapped[str] = mapped_column(String(36), nullable=False)
    exercise_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("exercises.id", ondelete="SET NULL"),
        nullable=True,
    )
    user_answer: Mapped[str] = mapped_column(Text, nullable=False)
    is_correct: Mapped[bool] = mapped_column(Boolean, nullable=False)
    attempted_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    __table_args__ = (Index("ix_anonymous_attempts_session_id", "session_id"),)

    def __repr__(self) -> str:
        return (
            f"<AnonymousAttempt session_id={self.session_id} "
            f"exercise_id={self.exercise_id} correct={self.is_correct}>"
        )
