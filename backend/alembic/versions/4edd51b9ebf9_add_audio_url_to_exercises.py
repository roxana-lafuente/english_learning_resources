"""add_audio_url_to_exercises

Revision ID: 4edd51b9ebf9
Revises: c1plus0000aa
Create Date: 2026-05-28 01:11:43.726402

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "4edd51b9ebf9"
down_revision: Union[str, None] = "c1plus0000aa"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("exercises", sa.Column("audio_url", sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column("exercises", "audio_url")
