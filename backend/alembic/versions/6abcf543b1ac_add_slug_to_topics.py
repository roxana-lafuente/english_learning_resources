"""add slug to topics

Revision ID: 6abcf543b1ac
Revises: 987cb90acd2c
Create Date: 2026-04-11 14:55:58.170171

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "6abcf543b1ac"
down_revision: Union[str, None] = "987cb90acd2c"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("topics", sa.Column("slug", sa.String(length=255), nullable=True))
    op.create_unique_constraint("uq_topics_slug", "topics", ["slug"])


def downgrade() -> None:
    op.drop_constraint("uq_topics_slug", "topics", type_="unique")
    op.drop_column("topics", "slug")
