"""
Seed script: populates the english_level_test_exercises table.

Each CEFR level (A1–B2) has 5 exercises. If a user answers all exercises
for a given level correctly, they are considered to already know that level.
Answering all B2 exercises correctly results in a "above C1" outcome —
no exercises are stored for C1.

Usage (from the backend/ directory):
    .venv/bin/python -m scripts.seed_level_test
"""

import os
import sys

sys.path.append(os.path.join(os.getcwd()))

from app.database import SessionLocal
from app.models.exercise import ExerciseType
from app.models.level_test_exercise import EnglishLevelTestExercise
from app.models.user import CEFRLevel

DATA: list[dict] = [
    # -------------------------------------------------------------------------
    # A1
    # -------------------------------------------------------------------------
    {
        "level": CEFRLevel.A1,
        "order_index": 1.0,
        "type": ExerciseType.FILL_GAP,
        "question": 'name = "Alice". This variable _____ a string.',
        "correct_answer": "is",
        "translations": {
            "es": {
                "question": 'name = "Alice". Esta variable _____ una cadena de texto.',
            }
        },
    },
    {
        "level": CEFRLevel.A1,
        "order_index": 2.0,
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "There ___ one blocker.",
        "options": {
            "choices": [
                {"key": "a", "text": "is"},
                {"key": "b", "text": "are"},
                {"key": "c", "text": "be"},
            ]
        },
        "correct_answer": "a",
        "translations": {
            "es": {
                "question": "There ___ one blocker.",
            }
        },
    },
    {
        "level": CEFRLevel.A1,
        "order_index": 3.0,
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "The sum function receives two integers and _____ one integer.",
        "options": {
            "choices": [
                {"key": "a", "text": "returns"},
                {"key": "b", "text": "return"},
                {"key": "c", "text": "rejects"},
            ]
        },
        "correct_answer": "a",
        "translations": {
            "es": {
                "question": "La función sum recibe dos enteros y _____ un entero.",
            }
        },
    },
    {
        "level": CEFRLevel.A1,
        "order_index": 4.0,
        "type": ExerciseType.LISTEN_AND_TYPE,
        "question": "There are two new screens in this flow.",
        "correct_answer": "There are two new screens in this flow.",
    },
    {
        "level": CEFRLevel.A1,
        "order_index": 5.0,
        "type": ExerciseType.READ_ALOUD,
        "question": "This feature is not ready.",
    },
    # -------------------------------------------------------------------------
    # A2
    # -------------------------------------------------------------------------
    {
        "level": CEFRLevel.A2,
        "order_index": 1.0,
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "Did you _____ the bug?",
        "options": {
            "choices": [
                {"key": "a", "text": "fixed"},
                {"key": "b", "text": "fixing"},
                {"key": "c", "text": "fix"},
            ]
        },
        "correct_answer": "c",
        "translations": {
            "es": {
                "question": "¿_____ el bug?",
            }
        },
    },
    {
        "level": CEFRLevel.A2,
        "order_index": 2.0,
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "I usually _____ React, but this sprint I am working with Vue.",
        "options": {
            "choices": [
                {"key": "a", "text": "use"},
                {"key": "b", "text": "am using"},
                {"key": "c", "text": "used"},
            ]
        },
        "correct_answer": "a",
        "translations": {
            "es": {
                "question": "Normalmente _____ React, pero este sprint estoy trabajando con Vue.",
            }
        },
    },
    {
        "level": CEFRLevel.A2,
        "order_index": 3.0,
        "type": ExerciseType.ERROR_CORRECTION,
        "question": "Can you to help me with this?",
        "correct_answer": "Can you help me with this?",
    },
    {
        "level": CEFRLevel.A2,
        "order_index": 4.0,
        "type": ExerciseType.LISTEN_AND_TYPE,
        "question": "I am working on the login feature.",
        "correct_answer": "I am working on the login feature.",
    },
    {
        "level": CEFRLevel.A2,
        "order_index": 5.0,
        "type": ExerciseType.READING,
        "content": (
            "Carlos is a backend developer. He usually works on the authentication service. "
            "He normally uses REST APIs and he always cleans up his code before opening a PR. "
            "This sprint is different. He is replacing the old REST API with a GraphQL API. "
            "He is also refactoring the user model because there are new role requirements. "
            "He is removing three deprecated endpoints this week. He does not usually modify "
            "this part of the codebase, but the team needs it before the next release."
        ),
        "question": "What is true about Carlos this sprint?",
        "options": {
            "choices": [
                {
                    "key": "a",
                    "text": "He is working on something different from his normal routine",
                },
                {"key": "b", "text": "He is adding new deprecated endpoints"},
                {"key": "c", "text": "He only works with REST APIs"},
            ]
        },
        "correct_answer": "a",
        "explanation": (
            "Carlos normally works on the authentication service with REST APIs, "
            "but this sprint he is replacing the REST API with GraphQL and refactoring "
            "the user model — both outside his usual scope."
        ),
        "translations": {
            "es": {
                "question": "¿Qué es verdad sobre Carlos este sprint?",
                "options": {
                    "choices": [
                        {
                            "key": "a",
                            "text": "Está trabajando en algo diferente a su rutina habitual",
                        },
                        {
                            "key": "b",
                            "text": "Está añadiendo nuevos endpoints obsoletos",
                        },
                        {
                            "key": "c",
                            "text": "Solo trabaja con REST APIs",
                        },
                    ]
                },
            }
        },
    },
    # -------------------------------------------------------------------------
    # B1
    # -------------------------------------------------------------------------
    {
        "level": CEFRLevel.B1,
        "order_index": 1.0,
        "type": ExerciseType.READING,
        "content": (
            "Tom's standup: 'Yesterday I finished the search indexer. "
            "Today I'm going to integrate it with the frontend. "
            "I'm blocked on the design mock-ups — the design team hasn't shared them yet.'"
        ),
        "question": "What is Tom's blocker?",
        "options": {
            "choices": [
                {"key": "a", "text": "He finished the search indexer"},
                {
                    "key": "b",
                    "text": "The design team has not shared the mock-ups",
                },
                {
                    "key": "c",
                    "text": "He needs to integrate the frontend with the backend",
                },
            ]
        },
        "correct_answer": "b",
        "explanation": (
            "Tom says he is blocked on the design mock-ups because "
            "the design team hasn't shared them yet."
        ),
        "translations": {
            "es": {
                "question": "¿Cuál es el bloqueante de Tom?",
                "options": {
                    "choices": [
                        {"key": "a", "text": "Terminó el indexador de búsqueda"},
                        {
                            "key": "b",
                            "text": "El equipo de diseño no ha compartido los mock-ups",
                        },
                        {
                            "key": "c",
                            "text": "Necesita integrar el frontend con el backend",
                        },
                    ]
                },
            }
        },
    },
    {
        "level": CEFRLevel.B1,
        "order_index": 2.0,
        "type": ExerciseType.ERROR_CORRECTION,
        "question": "I already finished the PR. Did you reviewed it?",
        "correct_answer": "Did you review it?",
        "explanation": (
            "After the auxiliary 'did', the main verb must be in the base form. "
            "'Reviewed' is the past simple form and cannot follow 'did'."
        ),
    },
    {
        "level": CEFRLevel.B1,
        "order_index": 3.0,
        "type": ExerciseType.MULTIPLE_CHOICE,
        "question": "The bug _____ by QA before the release.",
        "options": {
            "choices": [
                {"key": "a", "text": "found"},
                {"key": "b", "text": "was found"},
                {"key": "c", "text": "has found"},
            ]
        },
        "correct_answer": "b",
        "explanation": (
            "This sentence requires the passive voice in the past simple: "
            "'was found' (was + past participle)."
        ),
        "translations": {
            "es": {
                "question": "El bug _____ por QA antes del lanzamiento.",
            }
        },
    },
    {
        "level": CEFRLevel.B1,
        "order_index": 4.0,
        "type": ExerciseType.LISTEN_AND_REPEAT,
        "question": "If we merge this now, it will break the payment flow.",
    },
    {
        "level": CEFRLevel.B1,
        "order_index": 5.0,
        "type": ExerciseType.ERROR_CORRECTION,
        "question": "You should to open a separate PR for that.",
        "correct_answer": "You should open a separate PR for that.",
        "explanation": (
            "Modal verbs like 'should', 'can', 'must', and 'will' "
            "are always followed by the base form of the verb, never by 'to'."
        ),
    },
    # -------------------------------------------------------------------------
    # B2
    # -------------------------------------------------------------------------
    {
        "level": CEFRLevel.B2,
        "order_index": 1.0,
        "type": ExerciseType.LISTEN_AND_REPEAT,
        "question": (
            "The root cause was identified as a misconfigured environment variable."
        ),
    },
    {
        "level": CEFRLevel.B2,
        "order_index": 2.0,
        "type": ExerciseType.READING,
        "content": (
            "Lead Developer: 'OK, let's take stock of where we are. We have three proposals "
            "on the table and we need to make a decision today.'\n"
            "Carlos: 'I still think the microservices approach is the right call. "
            "The monolith is not going to scale past 10,000 concurrent users.'\n"
            "Ana: 'I hear you, but the operational complexity of microservices is significant. "
            "We do not have the infrastructure team to support it right now.'\n"
            "Lead Developer: 'I think what Carlos is saying is that scalability is a risk we "
            "cannot ignore. And what Ana is saying is that we do not have the capacity to manage "
            "that complexity today. Both are valid.'\n"
            "Carlos: 'Can we park the microservices debate for now and come back to it once we "
            "have defined the traffic projections?'\n"
            "Lead Developer: 'Agreed. To summarize what we have agreed on so far — we are keeping "
            "the monolith for this quarter, we are going to define the traffic projections by end "
            "of sprint, and we are going to revisit the architecture decision in sprint 15. "
            "Does everyone agree with that?'"
        ),
        "question": "What is true about this meeting?",
        "options": {
            "choices": [
                {
                    "key": "a",
                    "text": "The team decides to migrate to microservices immediately",
                },
                {
                    "key": "b",
                    "text": "The lead developer summarizes a decision that satisfies both positions",
                },
                {
                    "key": "c",
                    "text": "Carlos agrees to drop the microservices proposal permanently",
                },
            ]
        },
        "correct_answer": "b",
        "explanation": (
            "The lead developer reframes both positions as valid and proposes a middle ground: "
            "keep the monolith now, revisit the architecture decision later. "
            "Carlos does not drop the proposal — he parks it."
        ),
        "translations": {
            "es": {
                "question": "¿Qué es verdad sobre esta reunión?",
                "options": {
                    "choices": [
                        {
                            "key": "a",
                            "text": "El equipo decide migrar a microservicios de inmediato",
                        },
                        {
                            "key": "b",
                            "text": "El lead developer resume una decisión que satisface ambas posiciones",
                        },
                        {
                            "key": "c",
                            "text": "Carlos acepta abandonar definitivamente la propuesta de microservicios",
                        },
                    ]
                },
            }
        },
    },
    {
        "level": CEFRLevel.B2,
        "order_index": 3.0,
        "type": ExerciseType.FILL_GAP,
        "question": (
            "The reason we chose this approach is ______ it reduces the risk of data loss "
            "in the event of a server failure. What this means in practice is that users "
            "will not notice any downtime during the migration."
        ),
        "correct_answer": "that",
        "translations": {
            "es": {
                "question": (
                    "La razón por la que elegimos este enfoque es ______ reduce el riesgo de "
                    "pérdida de datos en caso de un fallo del servidor. Lo que esto significa "
                    "en la práctica es que los usuarios no notarán ninguna interrupción "
                    "durante la migración."
                ),
            }
        },
    },
    {
        "level": CEFRLevel.B2,
        "order_index": 4.0,
        "type": ExerciseType.READING,
        "content": (
            '"Given the complexity of the integration, I would not feel comfortable '
            'committing to that deadline."'
        ),
        "question": "Do they keep that deadline?",
        "options": {
            "choices": [
                {"key": "a", "text": "Yes"},
                {"key": "b", "text": "No"},
            ]
        },
        "correct_answer": "b",
        "explanation": (
            "The speaker says they would not feel comfortable committing to the deadline, "
            "which means they are declining to accept it."
        ),
        "translations": {
            "es": {
                "question": "¿Mantienen ese plazo?",
                "options": {
                    "choices": [
                        {"key": "a", "text": "Sí"},
                        {"key": "b", "text": "No"},
                    ]
                },
            }
        },
    },
    {
        "level": CEFRLevel.B2,
        "order_index": 5.0,
        "type": ExerciseType.LISTEN_AND_REPEAT,
        "question": (
            "This decision was driven by the need to improve scalability "
            "and reduce deployment risk."
        ),
    },
]


def seed() -> None:
    db = SessionLocal()
    try:
        db.query(EnglishLevelTestExercise).delete()
        for row in DATA:
            db.add(EnglishLevelTestExercise(**row))
        db.commit()
        print(f"Seeded {len(DATA)} level test exercises.")
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()
