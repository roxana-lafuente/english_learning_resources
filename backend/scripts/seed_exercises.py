import uuid
import sys
import os

# Add the backend directory to sys.path so we can import app
sys.path.append(os.path.join(os.getcwd()))

from app.database import SessionLocal
from app.models.lesson import Lesson
from app.models.exercise import Exercise, ExerciseType

def seed_exercises():
    db = SessionLocal()
    try:
        lessons = db.query(Lesson).all()
        print(f"Found {len(lessons)} lessons. Seeding exercises...")

        # Clear existing exercises to have exactly 5 per lesson
        db.query(Exercise).delete()
        
        for lesson in lessons:
            exercises = [
                Exercise(
                    lesson_id=lesson.id,
                    type=ExerciseType.MULTIPLE_CHOICE,
                    question="Which of these is the most professional way to report progress?",
                    options={
                        "options": [
                            {"key": "a", "text": "I finished the task."},
                            {"key": "b", "text": "I have completed the implementation of the auth service."},
                            {"key": "c", "text": "The thing is done."},
                        ]
                    },
                    correct_answer="b",
                    explanation="'I have completed the implementation' is precise and professional.",
                    difficulty_level=1
                ),
                Exercise(
                    lesson_id=lesson.id,
                    type=ExerciseType.FILL_GAP,
                    question="I am currently _______ on the database migration.",
                    correct_answer="working",
                    explanation="We use the present continuous (am working) for ongoing tasks.",
                    difficulty_level=2
                ),
                Exercise(
                    lesson_id=lesson.id,
                    type=ExerciseType.REORDER_WORDS,
                    question="Form a correct sentence using these words:",
                    options={"words": ["finish", "I", "EOD", "review", "by", "will", "the"]},
                    correct_answer="I will finish the review by EOD",
                    explanation="Subject + will + verb + object + time indicator.",
                    difficulty_level=3
                ),
                Exercise(
                    lesson_id=lesson.id,
                    type=ExerciseType.ODD_ONE_OUT,
                    question="Which word does not fit with the others in a technical context?",
                    options={
                        "options": [
                            {"key": "a", "text": "Bug"},
                            {"key": "b", "text": "Feature"},
                            {"key": "c", "text": "Banana"},
                            {"key": "d", "text": "Refactor"},
                        ]
                    },
                    correct_answer="Banana",
                    explanation="Banana is a fruit, while the others are common software development terms.",
                    difficulty_level=4
                ),
                Exercise(
                    lesson_id=lesson.id,
                    type=ExerciseType.LISTEN_AND_TYPE,
                    question="Type exactly what you hear:",
                    content="The pull request was approved yesterday",
                    correct_answer="The pull request was approved yesterday",
                    explanation="Pay attention to the passive voice 'was approved'.",
                    difficulty_level=5
                ),
            ]
            db.add_all(exercises)
        
        db.commit()
        print("Successfully seeded 5 exercises for each lesson.")
    except Exception as e:
        print(f"Error seeding exercises: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_exercises()
