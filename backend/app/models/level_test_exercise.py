import uuid
from typing import Any, Dict, Optional

from sqlalchemy import Enum, Float, String, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, new_uuid
from .exercise import ExerciseType
from .user import CEFRLevel


class EnglishLevelTestExercise(Base):
    __tablename__ = "english_level_test_exercises"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    level: Mapped[CEFRLevel] = mapped_column(
        Enum(CEFRLevel, name="cefr_level", create_type=False), nullable=False
    )
    order_index: Mapped[float] = mapped_column(Float, nullable=False)
    type: Mapped[ExerciseType] = mapped_column(String(50), nullable=False)
    question: Mapped[str] = mapped_column(Text, nullable=False)
    content: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    correct_answer: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    options: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSONB, nullable=True)
    explanation: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    translations: Mapped[Optional[Dict[str, Any]]] = mapped_column(JSONB, nullable=True)

    def __repr__(self) -> str:
        return (
            f"<EnglishLevelTestExercise level={self.level} order={self.order_index}"
            f" type={self.type}>"
        )
