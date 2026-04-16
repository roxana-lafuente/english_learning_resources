"""Exercise data for CEFR level A2."""

from app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Daily standup": {
        "Yesterday's progress": [
            {
                "order_index": 1.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which sentence best reports yesterday's progress in a standup?",
                "options": {
                    "options": [
                        {"key": "a", "text": "I did some stuff with the database."},
                        {
                            "key": "b",
                            "text": "I completed the database migration script and verified it on staging.",
                        },
                        {"key": "c", "text": "The database."},
                    ]
                },
                "correct_answer": "b",
                "explanation": "Good progress updates are specific: what you did and the outcome.",
            },
        ],
        "Today's plan": [
            {
                "order_index": 1.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which sentence best describes today's plan in a standup?",
                "options": {
                    "options": [
                        {"key": "a", "text": "I will work on stuff."},
                        {
                            "key": "b",
                            "text": "I plan to implement the retry logic for the notification service.",
                        },
                        {"key": "c", "text": "Maybe I'll look at some bugs."},
                    ]
                },
                "correct_answer": "b",
                "explanation": "A good plan is specific and action-oriented.",
            },
        ],
        "Flagging blockers": [
            {
                "order_index": 1.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which is the clearest way to raise a blocker in a standup?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Things aren't going well."},
                        {
                            "key": "b",
                            "text": "I'm blocked on the code review — the PR has been open for two days.",
                        },
                        {"key": "c", "text": "Someone should fix this."},
                    ]
                },
                "correct_answer": "b",
                "explanation": "State what is blocking you, how long, and implicitly who can help.",
            },
        ],
        "The complete standup": [
            {
                "order_index": 1.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "What is the correct order for a standup update?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Blockers → Yesterday → Today"},
                        {"key": "b", "text": "Today → Yesterday → Blockers"},
                        {"key": "c", "text": "Yesterday → Today → Blockers"},
                    ]
                },
                "correct_answer": "c",
                "explanation": "The classic standup format is: what did you do, what will you do, what is blocking you.",
            },
        ],
    },
    "Talking about your work": {
        "Describing your role": [
            {
                "order_index": 1.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "present continuous of 'work'",
                "question": "I am _____ on a bug in the authentication service.",
                "correct_answer": "working",
                "explanation": "Use 'working on' to describe a task you are currently doing.",
                "translations": {
                    "es": {
                        "question": "Estoy _____ en un bug en el servicio de autenticación.",
                        "explanation": "Usa 'working on' para describir una tarea que estás haciendo ahora.",
                        "hint": "presente continuo de 'work'",
                    }
                },
            },
        ],
    },
    "Making suggestions": {},
    "Asking basic information": {},
}
