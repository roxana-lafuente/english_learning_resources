"""set_a1_topics_not_premium

Revision ID: c2d3e4f5a6b8
Revises: 7ed52b939bf2
Create Date: 2026-06-11 00:00:00.000000

"""

from typing import Sequence, Union

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "c2d3e4f5a6b8"
down_revision: Union[str, None] = "7ed52b939bf2"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.execute("UPDATE topics SET is_premium = false WHERE level = 'A1'")


def downgrade() -> None:
    # Re-mark A1 topics that were premium before this migration.
    # Filters on slug (unique column) rather than title.
    # The two slugs below were the only free A1 topics before this migration.
    op.execute(
        "UPDATE topics SET is_premium = true"
        " WHERE level = 'A1'"
        " AND slug NOT IN"
        " ('greetings-and-introductions-a1', 'asking-basic-information-a1')"
    )
