"""GET /api/v1/progress/me — personal progress summary."""

from datetime import date, timedelta

from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import Integer, cast, func
from sqlalchemy.orm import Session
from sqlalchemy.types import Date

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.attempt import Attempt
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic
from app.models.user import CEFRLevel, User
from app.services.scoring import _LEVEL_BASE, get_current_streak
from app.api.v1.streaks import StreakOut

router = APIRouter(prefix="/api/v1/progress", tags=["progress"])

# ---------------------------------------------------------------------------
# Skill → exercise type mapping
# ---------------------------------------------------------------------------

_SKILL_TYPES: dict[str, list[ExerciseType]] = {
    "grammar": [
        ExerciseType.THEORY,
        ExerciseType.MULTIPLE_CHOICE,
        ExerciseType.ODD_ONE_OUT,
        ExerciseType.ERROR_CORRECTION,
        ExerciseType.SENTENCE_TRANSFORMATION,
    ],
    "listening": [
        ExerciseType.LISTEN_AND_TYPE,
        ExerciseType.LISTEN_AND_FILL_GAP,
        ExerciseType.LISTEN_AND_REORDER,
    ],
    "speaking": [
        ExerciseType.LISTEN_AND_REPEAT,
        ExerciseType.READ_ALOUD,
    ],
    "reading": [ExerciseType.READING, ExerciseType.VOCABULARY, ExerciseType.DIALOG],
    "writing": [
        ExerciseType.FILL_GAP,
        ExerciseType.REORDER_WORDS,
        ExerciseType.MATCHING,
        ExerciseType.WRITE_OPPOSITE,
        ExerciseType.WRITE_SYNONYM,
    ],
}

# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------


class SkillStat(BaseModel):
    skill: str
    correct: int  # Unique exercises completed correctly
    total: int  # Total potential exercises in level
    accuracy: int | None  # (correct attempts / total attempts) percentage


class LeaderboardRanks(BaseModel):
    all_time_rank: int | None
    weekly_rank: int | None


class ProgressOut(BaseModel):
    skills: list[SkillStat]
    streak: StreakOut
    leaderboard: LeaderboardRanks


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _skill_stats(user: User, db: Session) -> list[SkillStat]:
    """Return correct/total counts per skill for the user's level.
    Total: Total exercises of that skill type in the user's current level.
    Correct: Unique exercises in that level the user has completed correctly at least once.
    Accuracy: (Correct attempts / Total attempts) for exercises in this level.
    """
    level = user.level or CEFRLevel.A1

    # 1. Get total potential exercises per type for this level
    total_rows = (
        db.query(Exercise.type, func.count(Exercise.id))
        .join(Lesson, Exercise.lesson_id == Lesson.id)
        .join(Topic, Lesson.topic_id == Topic.id)
        .filter(Topic.level == level)
        .group_by(Exercise.type)
        .all()
    )
    totals_by_type = {t: count for t, count in total_rows}

    # 2. Get unique exercises correctly completed by the user in this level
    correct_unique_rows = (
        db.query(Exercise.type, func.count(func.distinct(Exercise.id)))
        .join(Lesson, Exercise.lesson_id == Lesson.id)
        .join(Topic, Lesson.topic_id == Topic.id)
        .join(Attempt, Attempt.exercise_id == Exercise.id)
        .filter(Topic.level == level)
        .filter(Attempt.user_id == user.id)
        .filter(Attempt.is_correct.is_(True))
        .group_by(Exercise.type)
        .all()
    )
    correct_unique_by_type = {t: count for t, count in correct_unique_rows}

    # 3. Get total attempts and correct attempts for accuracy
    attempt_rows = (
        db.query(
            Exercise.type,
            func.count(Attempt.id).label("total_attempts"),
            func.sum(cast(Attempt.is_correct, Integer)).label("correct_attempts"),
        )
        .join(Attempt, Attempt.exercise_id == Exercise.id)
        .join(Lesson, Exercise.lesson_id == Lesson.id)
        .join(Topic, Lesson.topic_id == Topic.id)
        .filter(Topic.level == level)
        .filter(Attempt.user_id == user.id)
        .group_by(Exercise.type)
        .all()
    )
    attempts_by_type = {
        t: (int(total or 0), int(correct or 0)) for t, total, correct in attempt_rows
    }

    stats: list[SkillStat] = []
    for skill, types in _SKILL_TYPES.items():
        total_potential = sum(totals_by_type.get(t, 0) for t in types)
        correct_unique = sum(correct_unique_by_type.get(t, 0) for t in types)

        total_attempts = sum(attempts_by_type.get(t, (0, 0))[0] for t in types)
        correct_attempts = sum(attempts_by_type.get(t, (0, 0))[1] for t in types)

        accuracy = None
        if total_attempts > 0:
            accuracy = round((correct_attempts / total_attempts) * 100)

        # Ensure correct_unique doesn't exceed total_potential
        correct_unique = min(correct_unique, total_potential)

        stats.append(
            SkillStat(
                skill=skill,
                correct=correct_unique,
                total=total_potential,
                accuracy=accuracy,
            )
        )
    return stats


def _leaderboard_ranks(user: User, db: Session) -> LeaderboardRanks:
    """Compute the user's rank in both the all-time and weekly leaderboards."""
    all_users = db.query(User).all()

    sorted_all = sorted(all_users, key=lambda u: u.fl_score, reverse=True)
    all_time_rank = next(
        (i + 1 for i, u in enumerate(sorted_all) if u.id == user.id), None
    )

    from datetime import datetime, timezone

    since = datetime.now(timezone.utc) - timedelta(days=7)
    rows = (
        db.query(Attempt.user_id, func.count(Attempt.id))
        .filter(Attempt.is_correct.is_(True), Attempt.attempted_at >= since)
        .group_by(Attempt.user_id)
        .all()
    )
    default_base = 5
    base_for = {
        u.id: _LEVEL_BASE.get(u.level, default_base)
        if u.level is not None
        else default_base
        for u in all_users
    }
    correct_counts = {uid: count for uid, count in rows}
    weekly_scores = {
        u.id: correct_counts.get(u.id, 0) * base_for.get(u.id, default_base)
        for u in all_users
    }
    sorted_weekly = sorted(all_users, key=lambda u: weekly_scores[u.id], reverse=True)
    weekly_rank = next(
        (i + 1 for i, u in enumerate(sorted_weekly) if u.id == user.id), None
    )

    return LeaderboardRanks(all_time_rank=all_time_rank, weekly_rank=weekly_rank)


def _streak_out(user: User, db: Session) -> StreakOut:
    rows = (
        db.query(cast(Attempt.attempted_at.op("AT TIME ZONE")("UTC"), Date))
        .filter(Attempt.user_id == user.id)
        .distinct()
        .all()
    )
    practiced_days: set[date] = {row[0] for row in rows}
    today = date.today()
    streak = get_current_streak(user.id, db)
    monday = today - timedelta(days=today.weekday())
    week_practiced = [(monday + timedelta(days=i)) in practiced_days for i in range(7)]
    return StreakOut(
        current_streak=streak,
        practiced_today=today in practiced_days,
        week_practiced=week_practiced,
    )


# ---------------------------------------------------------------------------
# Route
# ---------------------------------------------------------------------------


@router.get("/me", response_model=ProgressOut)
def get_my_progress(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> ProgressOut:
    return ProgressOut(
        skills=_skill_stats(current_user, db),
        streak=_streak_out(current_user, db),
        leaderboard=_leaderboard_ranks(current_user, db),
    )
