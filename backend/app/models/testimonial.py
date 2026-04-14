import uuid
from typing import TYPE_CHECKING, Optional

from sqlalchemy import Boolean, ForeignKey, Index, Integer, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, TimestampMixin, new_uuid

if TYPE_CHECKING:
    from .user import User


class Testimonial(Base, TimestampMixin):
    """
    One testimonial per user (enforced by UNIQUE on user_id).

    is_published is admin-controlled — submissions are never auto-published.
    """

    __tablename__ = "testimonials"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
    )

    rating: Mapped[int] = mapped_column(Integer, nullable=False)
    text: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    consent: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    is_published: Mapped[bool] = mapped_column(
        Boolean, default=False, nullable=False, server_default="false"
    )

    user: Mapped["User"] = relationship(back_populates="testimonial")

    __table_args__ = (Index("ix_testimonials_user_id", "user_id"),)

    def __repr__(self) -> str:
        return f"<Testimonial user_id={self.user_id} rating={self.rating}>"
