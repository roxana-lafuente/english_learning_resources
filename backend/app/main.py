import logging
import os
import traceback
from contextlib import asynccontextmanager
from typing import AsyncIterator

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.v1.a1 import router as a1_router
from app.api.v1.admin import router as admin_router
from app.api.v1.auth import router as auth_router
from app.api.v1.churn import router as churn_router
from app.api.v1.feedback import router as feedback_router
from app.api.v1.payments import router as payments_router
from app.api.v1.referrals import router as referrals_router
from app.api.v1.stats import router as stats_router
from app.api.v1.level_test import router as level_test_router
from app.api.v1.testimonials import router as testimonials_router
from app.api.v1.exercises import router as exercises_router
from app.api.v1.leaderboard import router as leaderboard_router
from app.api.v1.progress import router as progress_router
from app.api.v1.streaks import router as streaks_router
from app.api.v1.topics import router as topics_router
from app.api.v1.users import router as users_router

logger = logging.getLogger(__name__)


def _seed_level_test_if_empty() -> None:
    """Seed level-test exercises on first boot if the table is empty."""
    from app.database import SessionLocal
    from app.models.level_test_exercise import EnglishLevelTestExercise
    from scripts.seed_level_test import DATA

    db = SessionLocal()
    try:
        count = db.query(EnglishLevelTestExercise).count()
        if count > 0:
            return
        for row in DATA:
            db.add(EnglishLevelTestExercise(**row))
        db.commit()
        logger.info("Seeded %d level-test exercises.", len(DATA))
    except Exception:
        db.rollback()
        logger.exception("Failed to seed level-test exercises.")
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    _seed_level_test_if_empty()
    yield


app = FastAPI(
    title="Lingua-e API",
    version="0.1.0",
    lifespan=lifespan,
)

_raw_origins = os.getenv("ALLOWED_ORIGINS", "")
_extra_origins = [o.strip() for o in _raw_origins.split(",") if o.strip()]
_origins = [
    "http://localhost:3000",
    "http://10.10.10.241:3000",
] + _extra_origins

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(a1_router)
app.include_router(admin_router)
app.include_router(churn_router)
app.include_router(auth_router)
app.include_router(feedback_router)
app.include_router(payments_router)
app.include_router(referrals_router)
app.include_router(users_router)
app.include_router(topics_router)
app.include_router(exercises_router)
app.include_router(streaks_router)
app.include_router(leaderboard_router)
app.include_router(progress_router)
app.include_router(stats_router)
app.include_router(level_test_router)
app.include_router(testimonials_router)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    logging.error(
        "Unhandled error on %s %s:\n%s",
        request.method,
        request.url,
        traceback.format_exc(),
    )
    return JSONResponse(status_code=500, content={"detail": str(exc)})


@app.get("/")
def root() -> dict:
    return {"name": "Lingua-e API", "docs": "/docs", "health": "/health"}


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}
