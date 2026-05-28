import enum
import uuid
from typing import TYPE_CHECKING, Any, Dict, List, Optional

from sqlalchemy import Float, ForeignKey, Index, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid

if TYPE_CHECKING:
    from .attempt import Attempt
    from .lesson import Lesson
    from .translation import Translation


class ExerciseType(str, enum.Enum):
    FILL_GAP = "fill_gap"
    MULTIPLE_CHOICE = "multiple_choice"
    READING = "reading"
    LISTEN_AND_TYPE = "listen_and_type"
    REORDER_WORDS = "reorder_words"
    ODD_ONE_OUT = "odd_one_out"
    THEORY = "theory"
    VOCABULARY = "vocabulary"
    MATCHING = "matching"
    WRITE_OPPOSITE = "write_opposite"
    WRITE_SYNONYM = "write_synonym"
    LISTEN_AND_REPEAT = "listen_and_repeat"
    LISTEN_AND_FILL_GAP = "listen_and_fill_gap"
    LISTEN_AND_REORDER = "listen_and_reorder"
    READ_ALOUD = "read_aloud"
    ERROR_CORRECTION = "error_correction"
    SENTENCE_TRANSFORMATION = "sentence_transformation"
    DIALOG = "dialog"


class Exercise(Base, TimestampMixin):
    __tablename__ = "exercises"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    lesson_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("lessons.id", ondelete="CASCADE"),
        nullable=False,
    )
    type: Mapped[ExerciseType] = mapped_column(String(50), nullable=False)

    # All text fields default to English
    question: Mapped[str] = mapped_column(Text, nullable=False)
    # Additional media reference (e.g. audio URL, image URL)
    content: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    correct_answer: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # For multiple-choice: [{"key": "a", "text": "..."}]
    # For reorder: [{"index": 0, "text": "..."}]
    options: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSONB, nullable=True)

    order_index: Mapped[float] = mapped_column(
        Float, nullable=False, default=0.0, server_default="0"
    )

    explanation: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    hint: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    audio_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    # Relationships
    lesson: Mapped["Lesson"] = relationship(back_populates="exercises")
    translations: Mapped[List["Translation"]] = relationship(
        back_populates="exercise",
        cascade="all, delete-orphan",
        foreign_keys="Translation.exercise_id",
    )
    attempts: Mapped[List["Attempt"]] = relationship(
        back_populates="exercise", cascade="all, delete-orphan"
    )

    __table_args__ = (
        Index("ix_exercises_lesson_id", "lesson_id"),
        Index("ix_exercises_type", "type"),
    )

    def __repr__(self) -> str:
        return f"<Exercise id={self.id} type={self.type} lesson_id={self.lesson_id}>"
