import uuid
from typing import List, Optional

from pydantic import BaseModel, ConfigDict


class LessonOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    title: Optional[str]
    slug: str
    difficulty_level: int
    exercise_count: int
    exercises_attempted: int = 0
    completed: bool = False


class TopicOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    title: str
    slug: str
    description: Optional[str]
    description_es: Optional[str] = None
    order_index: float
    lesson_count: int
    level: Optional[str] = None
    completed: bool = False
    total_exercises: int = 0
    completed_exercises: int = 0
    is_premium: bool = False


class TopicListOut(BaseModel):
    topics: List[TopicOut]
    upcoming_topics: List[TopicOut] = []
    user_subscription_status: str = "free"
    user_level: Optional[str] = None


class LessonListOut(BaseModel):
    topic_id: uuid.UUID
    topic_slug: str
    topic_title: str
    topic_description: Optional[str]
    lessons: List[LessonOut]


class LessonCompleteOut(BaseModel):
    leveled_up: bool = False
    new_level: Optional[str] = None
