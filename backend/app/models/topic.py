import uuid
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import Boolean, Enum as SAEnum, Float, Index, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid
from .user import CEFRLevel

if TYPE_CHECKING:
    from .lesson import Lesson


class Topic(Base, TimestampMixin):
    __tablename__ = "topics"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    slug: Mapped[str] = mapped_column(String(255), nullable=False, unique=True)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    description_es: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    # Controls display order in the topic browser
    order_index: Mapped[float] = mapped_column(Float, nullable=False, default=0.0)
    # CEFR level this topic is designed for
    level: Mapped[Optional[CEFRLevel]] = mapped_column(
        SAEnum(CEFRLevel, name="cefr_level", create_type=False), nullable=True
    )
    # Premium topics are only accessible on paid plans
    is_premium: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False, server_default="false"
    )

    # Relationships
    lessons: Mapped[List["Lesson"]] = relationship(
        back_populates="topic",
        cascade="all, delete-orphan",
        order_by="Lesson.difficulty_level",
    )

    __table_args__ = (Index("ix_topics_level", "level"),)

    def __repr__(self) -> str:
        return f"<Topic id={self.id} title={self.title!r} level={self.level}>"
