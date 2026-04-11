import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import ForeignKey, Index, Integer, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid

if TYPE_CHECKING:
    from .exercise import Exercise
    from .progress import UserProgress
    from .topic import Topic


class Lesson(Base, TimestampMixin):
    __tablename__ = "lessons"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    topic_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("topics.id", ondelete="CASCADE"),
        nullable=False,
    )
    title: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    slug: Mapped[str] = mapped_column(String(255), nullable=False, unique=True)
    # 1 (easiest) – 10 (hardest)
    difficulty_level: Mapped[int] = mapped_column(Integer, nullable=False, default=1)

    # Relationships
    topic: Mapped["Topic"] = relationship(back_populates="lessons")
    exercises: Mapped[List["Exercise"]] = relationship(
        back_populates="lesson",
        cascade="all, delete-orphan",
    )
    user_progress: Mapped[List["UserProgress"]] = relationship(
        back_populates="lesson", cascade="all, delete-orphan"
    )

    __table_args__ = (
        Index("ix_lessons_topic_id", "topic_id"),
        Index("ix_lessons_difficulty_level", "difficulty_level"),
    )

    def __repr__(self) -> str:
        return f"<Lesson id={self.id} topic_id={self.topic_id} difficulty={self.difficulty_level}>"
