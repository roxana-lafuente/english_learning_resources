import logging
import os
import traceback
from contextlib import asynccontextmanager
from typing import AsyncGenerator

import sentry_sdk
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sentry_sdk.integrations.fastapi import FastApiIntegration
from sentry_sdk.integrations.starlette import StarletteIntegration

from app import config
from app.api.v1.a1 import router as a1_router
from app.api.v1.a2 import router as a2_router
from app.api.v1.challenge import router as challenge_router
from app.api.v1.experiments import router as experiments_router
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
from app.database import SessionLocal
from app.services.subscriptions import expire_trials

if config.SENTRY_DSN:
    sentry_sdk.init(
        dsn=config.SENTRY_DSN,
        integrations=[StarletteIntegration(), FastApiIntegration()],
        traces_sample_rate=0.2,
        send_default_pii=False,
    )


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    db = SessionLocal()
    try:
        expire_trials(db)
    except Exception:
        logging.exception("Error expiring trials on startup")
    finally:
        db.close()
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
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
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
app.include_router(a2_router)
app.include_router(admin_router)
app.include_router(challenge_router)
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
app.include_router(experiments_router)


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
