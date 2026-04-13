import enum
import uuid
from typing import TYPE_CHECKING

from sqlalchemy import Enum, ForeignKey, Index, Text, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid

if TYPE_CHECKING:
    from .exercise import Exercise


class TranslationLanguage(str, enum.Enum):
    ES = "es"


class TranslationField(str, enum.Enum):
    QUESTION = "question"
    HINT = "hint"
    EXPLANATION = "explanation"
    OPTIONS = "options"
    CONTENT = "content"


class Translation(Base, TimestampMixin):
    """
    Stores per-field translations for Exercise content.

    Keyed by (exercise_id, language, field) — one row per translatable field
    per language. This avoids duplicating the entire exercise row per language
    and keeps translations independently updatable.
    """

    __tablename__ = "translations"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    exercise_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("exercises.id", ondelete="CASCADE"),
        nullable=False,
    )

    language: Mapped[TranslationLanguage] = mapped_column(
        Enum(
            TranslationLanguage,
            name="translation_language",
            values_callable=lambda x: [e.value for e in x],
        ),
        nullable=False,
    )
    field: Mapped[TranslationField] = mapped_column(
        Enum(TranslationField, name="translation_field"), nullable=False
    )
    translated_text: Mapped[str] = mapped_column(Text, nullable=False)

    # Relationships
    exercise: Mapped["Exercise"] = relationship(
        back_populates="translations", foreign_keys=[exercise_id]
    )

    __table_args__ = (
        # Enforce one translation per (exercise, language, field)
        UniqueConstraint(
            "exercise_id",
            "language",
            "field",
            name="uq_translation_exercise_lang_field",
        ),
        Index("ix_translations_exercise_id", "exercise_id"),
        Index("ix_translations_language", "language"),
    )

    def __repr__(self) -> str:
        return (
            f"<Translation exercise_id={self.exercise_id} "
            f"language={self.language} field={self.field}>"
        )
