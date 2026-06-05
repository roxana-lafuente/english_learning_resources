import enum
import uuid
from datetime import datetime
from typing import TYPE_CHECKING, List, Optional

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    DateTime,
    Enum,
    ForeignKey,
    Index,
    Integer,
    String,
    func,
    text,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .base import Base, new_uuid

if TYPE_CHECKING:
    from .user import User


class ExperimentStatus(str, enum.Enum):
    RUNNING = "running"
    STOPPED = "stopped"
    WINNER_PICKED = "winner_picked"


class ExperimentUserContext(str, enum.Enum):
    LOGGED_IN = "logged_in"
    LOGGED_OUT = "logged_out"
    ALL = "all"


class Experiment(Base):
    __tablename__ = "experiments"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    slug: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[ExperimentStatus] = mapped_column(
        Enum(ExperimentStatus, name="experimentstatus"),
        nullable=False,
        default=ExperimentStatus.RUNNING,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    primary_metric: Mapped[Optional[str]] = mapped_column(
        String(255), nullable=True, default=None
    )
    user_context: Mapped[ExperimentUserContext] = mapped_column(
        Enum(ExperimentUserContext, name="experimentusercontext"),
        nullable=False,
        default=ExperimentUserContext.ALL,
    )

    variants: Mapped[List["ExperimentVariant"]] = relationship(
        "ExperimentVariant",
        back_populates="experiment",
        order_by="ExperimentVariant.created_at",
        passive_deletes=True,
    )
    assignments: Mapped[List["ExperimentAssignment"]] = relationship(
        "ExperimentAssignment", back_populates="experiment", passive_deletes=True
    )
    events: Mapped[List["ExperimentEvent"]] = relationship(
        "ExperimentEvent", back_populates="experiment", passive_deletes=True
    )


class ExperimentVariant(Base):
    __tablename__ = "experiment_variants"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    experiment_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("experiments.id", ondelete="CASCADE"),
        nullable=False,
    )
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    is_control: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    is_winner: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    weight: Mapped[int] = mapped_column(Integer, nullable=False, default=50)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    experiment: Mapped["Experiment"] = relationship(
        "Experiment", back_populates="variants"
    )
    assignments: Mapped[List["ExperimentAssignment"]] = relationship(
        "ExperimentAssignment", back_populates="variant", passive_deletes=True
    )
    events: Mapped[List["ExperimentEvent"]] = relationship(
        "ExperimentEvent", back_populates="variant", passive_deletes=True
    )


class ExperimentAssignment(Base):
    __tablename__ = "experiment_assignments"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    experiment_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("experiments.id", ondelete="CASCADE"),
        nullable=False,
    )
    variant_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("experiment_variants.id", ondelete="CASCADE"),
        nullable=False,
    )
    # At least one of user_id or anon_id must be non-null (enforced via CHECK).
    user_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
    )
    anon_id: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    __table_args__ = (
        CheckConstraint(
            "user_id IS NOT NULL OR anon_id IS NOT NULL",
            name="ck_assignment_has_identity",
        ),
        # Partial unique indexes so NULLs don't break the one-per-identity guarantee.
        Index(
            "uq_assignment_experiment_user",
            "experiment_id",
            "user_id",
            unique=True,
            postgresql_where=text("user_id IS NOT NULL"),
        ),
        Index(
            "uq_assignment_experiment_anon",
            "experiment_id",
            "anon_id",
            unique=True,
            postgresql_where=text("anon_id IS NOT NULL"),
        ),
    )

    experiment: Mapped["Experiment"] = relationship(
        "Experiment", back_populates="assignments"
    )
    variant: Mapped["ExperimentVariant"] = relationship(
        "ExperimentVariant", back_populates="assignments"
    )
    user: Mapped[Optional["User"]] = relationship("User")


class ExperimentEvent(Base):
    __tablename__ = "experiment_events"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=new_uuid
    )
    experiment_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("experiments.id", ondelete="CASCADE"),
        nullable=False,
    )
    variant_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("experiment_variants.id", ondelete="CASCADE"),
        nullable=False,
    )
    user_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="SET NULL"),
        nullable=True,
    )
    anon_id: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    event_type: Mapped[str] = mapped_column(String(255), nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    __table_args__ = (
        CheckConstraint(
            "user_id IS NOT NULL OR anon_id IS NOT NULL",
            name="ck_experiment_events_identity",
        ),
    )

    experiment: Mapped["Experiment"] = relationship(
        "Experiment", back_populates="events"
    )
    variant: Mapped["ExperimentVariant"] = relationship(
        "ExperimentVariant", back_populates="events"
    )
