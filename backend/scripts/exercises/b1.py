"""Exercise data for CEFR level B1."""

from app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Daily standup": {
        "Theory": [
            {
                "order_index": 0.0,
                "type": ExerciseType.THEORY,
                "question": "The present continuous for current tasks",
                "content": "Use the ***present continuous*** (am/is/are + -ing) to talk about what you are doing right now or this week.",
                "options": {
                    "table": [
                        ["I", "am working"],
                        ["You", "are working"],
                        ["He/She", "is working"],
                        ["We/They", "are working"],
                    ],
                    "examples": [
                        {
                            "sentence": "I am working on the auth module today.",
                            "note": "Current task",
                        },
                        {
                            "sentence": "We are refactoring the legacy code this week.",
                            "note": "Ongoing task",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "El presente continuo para tareas actuales",
                        "content": "Usa el ***presente continuo*** (am/is/are + -ing) para hablar de lo que estás haciendo ahora mismo o esta semana.",
                        "options": {
                            "table": [
                                ["I", "am working (estoy trabajando)"],
                                ["You", "are working (estás trabajando)"],
                                ["He/She", "is working (está trabajando)"],
                                ["We/They", "are working (estamos/están trabajando)"],
                            ],
                            "examples": [
                                {
                                    "sentence": "I am working on the auth module today.",
                                    "note": "Tarea actual",
                                },
                                {
                                    "sentence": "We are refactoring the legacy code this week.",
                                    "note": "Tarea en curso",
                                },
                            ],
                        },
                    }
                },
            }
        ],
        "Yesterday's progress": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order to form a progress update:",
                "options": {
                    "words": [
                        "reviewed",
                        "I",
                        "tickets",
                        "three",
                        "yesterday",
                        "support",
                    ]
                },
                "correct_answer": "I reviewed three support tickets yesterday",
                "explanation": "Subject + verb + object + time expression is the natural order.",
            },
        ],
        "Today's plan": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a sentence describing today's plan:",
                "options": {
                    "words": [
                        "refactor",
                        "going",
                        "the",
                        "I'm",
                        "module",
                        "auth",
                        "to",
                    ]
                },
                "correct_answer": "I'm going to refactor the auth module",
                "explanation": "'I'm going to' + infinitive is a common way to express a near-future plan.",
            },
        ],
        "Flagging blockers": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Arrange the words to report a blocker:",
                "options": {
                    "words": [
                        "waiting",
                        "approval",
                        "I'm",
                        "environment",
                        "on",
                        "for",
                        "staging",
                    ]
                },
                "correct_answer": "I'm waiting for staging environment approval",
                "explanation": "'I'm waiting for' + noun phrase describes the dependency clearly.",
            },
        ],
        "The complete standup": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "What is Tom's blocker?",
                "content": "Tom's standup: 'Yesterday I finished the search indexer. Today I'm going to integrate it with the frontend. I'm blocked on the design mock-ups — the design team hasn't shared them yet.'",
                "correct_answer": "the design mock-ups not being shared by the design team",
                "explanation": "Tom clearly states he is waiting on mock-ups from the design team.",
            },
        ],
    },
    "Sprint review": {
        "Presenting completed work": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a sentence presenting completed work:",
                "options": {
                    "words": [
                        "delivered",
                        "We",
                        "stories",
                        "all",
                        "sprint",
                        "user",
                        "this",
                    ]
                },
                "correct_answer": "We delivered all user stories this sprint",
                "explanation": "A direct statement of delivery gives stakeholders a clear summary.",
            },
        ],
        "Demoing features": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a sentence to start a demo:",
                "options": {
                    "words": [
                        "show",
                        "I'll",
                        "you",
                        "how",
                        "the",
                        "new",
                        "works",
                        "dashboard",
                    ]
                },
                "correct_answer": "I'll show you how the new dashboard works",
                "explanation": "'I'll show you how X works' is a natural opening for a product demo.",
            },
        ],
        "Handling stakeholder questions": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a response to an out-of-scope question:",
                "options": {
                    "words": [
                        "backlog",
                        "on",
                        "It's",
                        "the",
                        "for",
                        "next",
                        "quarter",
                    ]
                },
                "correct_answer": "It's on the backlog for next quarter",
                "explanation": "'On the backlog' signals the request is recorded without over-promising delivery.",
            },
        ],
        "Sprint metrics and velocity": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a velocity update sentence:",
                "options": {
                    "words": [
                        "points",
                        "our",
                        "average",
                        "story",
                        "sprint",
                        "is",
                        "38",
                    ]
                },
                "correct_answer": "our average sprint story points is 38",
                "explanation": "Quoting average velocity over several sprints is more meaningful than a single sprint value.",
            },
        ],
    },
    "Sprint planning": {},
    "Retrospective": {
        "What went well": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a 'what went well' retrospective item:",
                "options": {
                    "words": ["well", "worked", "pair", "really", "programming"]
                },
                "correct_answer": "pair programming worked really well",
                "explanation": "Retrospective items should be specific and actionable.",
            },
        ],
        "What could improve": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build an improvement suggestion:",
                "options": {
                    "words": [
                        "clearer",
                        "need",
                        "acceptance",
                        "We",
                        "criteria",
                        "earlier",
                    ]
                },
                "correct_answer": "We need clearer acceptance criteria earlier",
                "explanation": "Framing improvements as 'We need' keeps the team accountable collectively.",
            },
        ],
        "Action items and follow-up": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build an action item sentence:",
                "options": {
                    "words": [
                        "will",
                        "set",
                        "Ali",
                        "up",
                        "the",
                        "alerts",
                        "monitoring",
                    ]
                },
                "correct_answer": "Ali will set up the monitoring alerts",
                "explanation": "Action items should clearly state who does what.",
            },
        ],
        "Facilitating the retro": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a facilitator prompt:",
                "options": {
                    "words": [
                        "any",
                        "Does",
                        "before",
                        "add",
                        "we",
                        "move",
                        "anyone",
                        "want",
                        "to",
                        "on",
                    ]
                },
                "correct_answer": "Does anyone want to add anything before we move on",
                "explanation": "A good facilitator checks for unheard voices before moving to the next topic.",
            },
        ],
    },
    "1:1 with manager": {
        "Sharing your progress": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a 1-1 progress update:",
                "options": {
                    "words": ["schedule", "is", "feature", "search", "on", "The"]
                },
                "correct_answer": "The search feature is on schedule",
                "explanation": "Brief, specific status updates ('on schedule', 'at risk', 'blocked') are ideal for 1-1s.",
            },
        ],
        "Asking for feedback": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a feedback request:",
                "options": {
                    "words": [
                        "could",
                        "improve",
                        "I",
                        "Where",
                        "most",
                        "right",
                        "now",
                    ]
                },
                "correct_answer": "Where could I improve the most right now",
                "explanation": "Asking 'where could I improve' invites constructive, forward-looking feedback.",
            },
        ],
        "Discussing career goals": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a career goal sentence:",
                "options": {
                    "words": [
                        "stronger",
                        "become",
                        "I",
                        "want",
                        "technical",
                        "to",
                        "leader",
                        "a",
                    ]
                },
                "correct_answer": "I want to become a stronger technical leader",
                "explanation": "Expressing a development goal as 'I want to become' shows clarity and ambition.",
            },
        ],
        "Raising concerns": [
            {
                "order_index": 1.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Build a sentence to introduce a concern:",
                "options": {
                    "words": [
                        "something",
                        "that's",
                        "I've",
                        "been",
                        "there's",
                        "noticed",
                        "thinking",
                        "me",
                        "about",
                    ]
                },
                "correct_answer": "I've noticed there's something that's been thinking me about",
                "explanation": "Introducing a concern with 'I've noticed' grounds it in observation rather than opinion.",
            },
        ],
    },
}
