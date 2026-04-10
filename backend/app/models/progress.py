import uuid
from typing import TYPE_CHECKING, Optional

from sqlalchemy import Boolean, ForeignKey, Index, Integer, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid

if TYPE_CHECKING:
    from .lesson import Lesson
    from .user import User


class UserProgress(Base, TimestampMixin):
    __tablename__ = "user_progress"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
    )
    lesson_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("lessons.id", ondelete="CASCADE"),
        nullable=False,
    )
    completed: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    # 0–100 percentage score for the last completed attempt
    score: Mapped[Optional[int]] = mapped_column(Integer, nullable=True)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="progress")
    lesson: Mapped["Lesson"] = relationship(back_populates="user_progress")

    __table_args__ = (
        # One progress record per user per lesson
        UniqueConstraint("user_id", "lesson_id", name="uq_user_progress_user_lesson"),
        Index("ix_user_progress_user_id", "user_id"),
        Index("ix_user_progress_lesson_id", "lesson_id"),
        Index("ix_user_progress_completed", "completed"),
    )

    def __repr__(self) -> str:
        return (
            f"<UserProgress user_id={self.user_id} lesson_id={self.lesson_id} "
            f"completed={self.completed} score={self.score}>"
        )
