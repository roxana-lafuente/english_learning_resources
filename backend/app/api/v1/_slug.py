"""Slug helpers shared across a1.py and topics.py.

All public endpoints accept either a "display slug" (e.g. greetings-and-introductions)
or the full DB slug (e.g. greetings-and-introductions-a1). This avoids redundant level
and topic-prefix repetition in URLs.
"""

from typing import Optional

from sqlalchemy.orm import Session

from app.models.lesson import Lesson
from app.models.topic import CEFRLevel, Topic

# Every CEFR level suffix appended by the seed script.
_CEFR_SUFFIXES = ("-a1", "-a2", "-b1", "-b2", "-c1", "-c2")


def find_topic_by_slug(
    slug: str, db: Session, level: Optional[CEFRLevel] = None
) -> Topic | None:
    """Look up a topic by its full slug or display slug.

    Display slug = full slug with the level suffix stripped
    (e.g. "greetings-and-introductions" for "greetings-and-introductions-a1").

    When *level* is provided only topics at that level are considered, which
    prevents a same-name A1 topic from shadowing an A2 lookup (or vice versa).
    """
    q = db.query(Topic)
    if level is not None:
        q = q.filter(Topic.level == level)

    topic = q.filter(Topic.slug == slug).first()
    if topic:
        return topic
    for suffix in _CEFR_SUFFIXES:
        t = q.filter(Topic.slug == f"{slug}{suffix}").first()
        if t:
            return t
    return None


def find_lesson_by_slug(lesson_slug: str, topic: Topic, db: Session) -> Lesson | None:
    """Look up a lesson by its short slug or full slug.

    Short slug = full slug with the topic-slug prefix stripped
    (e.g. "greetings" for "greetings-and-introductions-a1-greetings").
    """
    full = f"{topic.slug}-{lesson_slug}"
    return (
        db.query(Lesson)
        .filter(
            Lesson.topic_id == topic.id,
            Lesson.slug.in_([full, lesson_slug]),
        )
        .first()
    )


def topic_display_slug(slug: str) -> str:
    """Strip the CEFR level suffix from a topic slug."""
    for suffix in _CEFR_SUFFIXES:
        if slug.endswith(suffix):
            return slug[: -len(suffix)]
    return slug


def lesson_display_slug(lesson_slug: str, full_topic_slug: str) -> str:
    """Strip the topic-slug prefix from a lesson slug."""
    prefix = f"{full_topic_slug}-"
    return lesson_slug[len(prefix) :] if lesson_slug.startswith(prefix) else lesson_slug
