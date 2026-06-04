"""add user context to experiments

Revision ID: 06e15a417f59
Revises: 3031428d24bd
Create Date: 2026-06-03 17:20:52.979768

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision: str = "06e15a417f59"
down_revision: Union[str, None] = "3031428d24bd"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Use uppercase names to match SQLAlchemy's enum serialization behaviour
    # (SQLAlchemy inserts the Python enum .name, not .value).
    op.execute(
        "CREATE TYPE experimentusercontext AS ENUM ('LOGGED_IN', 'LOGGED_OUT', 'ALL')"
    )
    op.add_column(
        "experiments",
        sa.Column(
            "user_context",
            postgresql.ENUM(
                "LOGGED_IN",
                "LOGGED_OUT",
                "ALL",
                name="experimentusercontext",
                create_type=False,
            ),
            nullable=False,
            server_default="ALL",
        ),
    )


def downgrade() -> None:
    op.drop_column("experiments", "user_context")
    op.execute("DROP TYPE experimentusercontext")
