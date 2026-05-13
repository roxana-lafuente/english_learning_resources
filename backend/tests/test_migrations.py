"""Migration sanity tests.

Run an individual Alembic migration's ``upgrade()`` and ``downgrade()``
functions directly against a real connection, asserting reversibility.

Each test runs inside a transaction that is rolled back on teardown so the
shared ``linguae_test`` schema is not permanently mutated.
"""

from __future__ import annotations

import importlib.util
from pathlib import Path
from typing import Any, Generator

import pytest
from alembic.operations import Operations
from alembic.runtime.migration import MigrationContext
from sqlalchemy import inspect

from .conftest import engine as test_engine


MIGRATION_PATH = (
    Path(__file__).resolve().parents[1]
    / "alembic"
    / "versions"
    / "b3c4d5e6f7a8_add_anon_session_id_to_users.py"
)


def _load_migration() -> Any:
    spec = importlib.util.spec_from_file_location(
        "migration_b3c4d5e6f7a8", MIGRATION_PATH
    )
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture
def migration_connection() -> Generator[Any, None, None]:
    """A connection wrapped in a transaction that is always rolled back.

    The Base.metadata.create_all() in conftest already created the
    ``anon_session_id`` column. Drop it inside this transaction so the
    migration's ``upgrade()`` operates on a clean ``users`` table, then let
    rollback restore the original schema.
    """
    connection = test_engine.connect()
    transaction = connection.begin()

    inspector = inspect(connection)
    existing = {col["name"] for col in inspector.get_columns("users")}
    if "anon_session_id" in existing:
        existing_indexes = {ix["name"] for ix in inspector.get_indexes("users")}
        if "ix_users_anon_session_id" in existing_indexes:
            connection.exec_driver_sql("DROP INDEX IF EXISTS ix_users_anon_session_id")
        connection.exec_driver_sql("ALTER TABLE users DROP COLUMN anon_session_id")

    try:
        yield connection
    finally:
        transaction.rollback()
        connection.close()


def _column_exists(connection: Any, table: str, column: str) -> bool:
    return column in {col["name"] for col in inspect(connection).get_columns(table)}


def _index_exists(connection: Any, table: str, index_name: str) -> bool:
    return index_name in {ix["name"] for ix in inspect(connection).get_indexes(table)}


class TestAnonSessionIdMigration:
    def test_upgrade_adds_column_and_index(self, migration_connection: Any) -> None:
        migration = _load_migration()
        ctx = MigrationContext.configure(migration_connection)
        with Operations.context(ctx):
            migration.upgrade()

        assert _column_exists(migration_connection, "users", "anon_session_id")
        assert _index_exists(migration_connection, "users", "ix_users_anon_session_id")

    def test_downgrade_removes_column_and_index(
        self, migration_connection: Any
    ) -> None:
        migration = _load_migration()
        ctx = MigrationContext.configure(migration_connection)
        with Operations.context(ctx):
            migration.upgrade()
            migration.downgrade()

        assert not _column_exists(migration_connection, "users", "anon_session_id")
        assert not _index_exists(
            migration_connection, "users", "ix_users_anon_session_id"
        )
