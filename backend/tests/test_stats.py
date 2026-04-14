"""Stats endpoint tests."""

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.database import get_db
from app.main import app
from app.models.site_stat import SiteStat


class TestStatsEndpoint:
    def test_returns_zeros_when_no_stats_rows(self, db: Session) -> None:
        app.dependency_overrides[get_db] = lambda: (yield db)
        try:
            resp = TestClient(app).get("/api/v1/stats")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["exercise_count"] == 0
        assert data["topic_count"] == 0

    def test_returns_values_from_site_stat_rows(self, db: Session) -> None:
        db.add(SiteStat(key="exercise_count", value=500))
        db.add(SiteStat(key="topic_count", value=13))
        db.flush()

        app.dependency_overrides[get_db] = lambda: (yield db)
        try:
            resp = TestClient(app).get("/api/v1/stats")
        finally:
            app.dependency_overrides.clear()

        assert resp.status_code == 200
        data = resp.json()
        assert data["exercise_count"] == 500
        assert data["topic_count"] == 13

    def test_ignores_unrelated_stat_keys(self, db: Session) -> None:
        db.add(SiteStat(key="user_count", value=999))
        db.flush()

        app.dependency_overrides[get_db] = lambda: (yield db)
        try:
            resp = TestClient(app).get("/api/v1/stats")
        finally:
            app.dependency_overrides.clear()

        data = resp.json()
        assert "user_count" not in data
        assert data["exercise_count"] == 0
