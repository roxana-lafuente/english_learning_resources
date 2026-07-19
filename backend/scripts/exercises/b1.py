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
    "Talking about code": {
        "Describing code in depth": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "receive",
                "options": {
                    "word_type": "verb",
                    "meaning": "To get data as input.",
                    "example": "This function receives a user ID.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "recibir",
                            "meaning": "Obtener datos como entrada.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "return",
                "options": {
                    "word_type": "verb",
                    "meaning": "To send data back as output.",
                    "example": "This function returns a boolean.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "devolver / retornar",
                            "meaning": "Enviar datos de vuelta como salida.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "call",
                "options": {
                    "word_type": "verb",
                    "meaning": "To execute another function.",
                    "example": "This function calls the database.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "llamar",
                            "meaning": "Ejecutar otra función.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "check",
                "options": {
                    "word_type": "verb",
                    "meaning": "To verify a condition.",
                    "example": "This function checks if the user exists.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "comprobar / verificar",
                            "meaning": "Verificar una condición.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "depend on",
                "options": {
                    "word_type": "phrase",
                    "meaning": "To need something else to work.",
                    "example": "This module depends on the auth service.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "depender de",
                            "meaning": "Necesitar algo más para funcionar.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This function receives a user ID and returns a boolean.",
                "translations": {},
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This function _____ a user ID and returns a token.",
                "correct_answer": "receives",
                "translations": {
                    "es": {
                        "question": "This function _____ a user ID and returns a token."
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This module _____ on the auth service.",
                "correct_answer": "depends",
                "translations": {
                    "es": {"question": "This module _____ on the auth service."}
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "throw",
                "options": {
                    "word_type": "verb",
                    "meaning": "To produce an error intentionally.",
                    "example": "This function throws an error if the token is invalid.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lanzar (un error)",
                            "meaning": "Producir un error de forma intencional.",
                        }
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "question": "connect to",
                "options": {
                    "word_type": "phrase",
                    "meaning": "To establish a link with another system.",
                    "example": "This service connects to the payment gateway.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "conectar con",
                            "meaning": "Establecer un enlace con otro sistema.",
                        }
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "expose",
                "options": {
                    "word_type": "verb",
                    "meaning": "To make something available to other parts of the system.",
                    "example": "This module exposes three endpoints.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "exponer",
                            "meaning": "Hacer algo disponible para otras partes del sistema.",
                        }
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This function _____ an error if the token is invalid.",
                "correct_answer": "throws",
                "translations": {
                    "es": {
                        "question": "This function _____ an error if the token is invalid."
                    }
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This service _____ to the payment gateway.",
                "correct_answer": "connects",
                "translations": {
                    "es": {"question": "This service _____ to the payment gateway."}
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This function receives the request and _____ the database.",
                "options": {
                    "options": [
                        {"key": "a", "text": "calls"},
                        {"key": "b", "text": "is calling"},
                        {"key": "c", "text": "called"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use present simple ("calls") to describe what code does as a fact.',
                "translations": {
                    "es": {
                        "question": "This function receives the request and _____ the database.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "calls"},
                                {"key": "b", "text": "is calling"},
                                {"key": "c", "text": "called"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "Describing what code does: present simple for facts",
                "content": "Use present simple to describe what code does. It describes facts, not actions happening right now.",
                "options": {
                    "examples": [
                        {
                            "sentence": "This function receives a user ID and returns a boolean.",
                            "note": "two actions linked with 'and'",
                        },
                        {
                            "sentence": "This service connects to the payment gateway.",
                            "note": "describing a connection",
                        },
                        {
                            "sentence": "This module depends on the auth service.",
                            "note": "describing a dependency",
                        },
                        {
                            "sentence": "This function throws an error if the token is invalid.",
                            "note": "condition with 'if'",
                        },
                        {
                            "sentence": "This service returns false if the user does not exist.",
                            "note": "condition with 'if'",
                        },
                        {
                            "sentence": "This endpoint exposes the user data.",
                            "note": "describing what is available",
                        },
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Describir lo que hace el código: presente simple para hechos",
                        "content": "Usa el presente simple para describir lo que hace el código. Describe hechos, no acciones que ocurren ahora mismo.",
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This endpoint _____ the user data to the frontend.",
                "correct_answer": "exposes",
                "translations": {
                    "es": {
                        "question": "This endpoint _____ the user data to the frontend."
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This function _____ if the user exists in the database.",
                "correct_answer": "checks",
                "translations": {
                    "es": {
                        "question": "This function _____ if the user exists in the database."
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This service _____ false if the user does not exist.",
                "options": {
                    "options": [
                        {"key": "a", "text": "returns"},
                        {"key": "b", "text": "is returning"},
                        {"key": "c", "text": "return"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use present simple ("returns") to describe what a service does.',
                "translations": {
                    "es": {
                        "question": "This service _____ false if the user does not exist.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "returns"},
                                {"key": "b", "text": "is returning"},
                                {"key": "c", "text": "return"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This module _____ three endpoints.",
                "options": {
                    "options": [
                        {"key": "a", "text": "expose"},
                        {"key": "b", "text": "exposes"},
                        {"key": "c", "text": "is exposing"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"This module" is third person singular, so use "exposes" (with -s).',
                "translations": {
                    "es": {
                        "question": "This module _____ three endpoints.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "expose"},
                                {"key": "b", "text": "exposes"},
                                {"key": "c", "text": "is exposing"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "This function _____ a boolean.",
                "correct_answer": "returns",
                "translations": {"es": {"question": "This function _____ a boolean."}},
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "This module _____ on the payment service.",
                "correct_answer": "depends",
                "translations": {
                    "es": {"question": "This module _____ on the payment service."}
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This service connects to the payment gateway.",
                "translations": {},
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This function throws an error if the token is invalid.",
                "translations": {},
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This module exposes three endpoints.",
                "translations": {},
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: receives and returns",
                "options": {
                    "words": [
                        "receives",
                        "this",
                        "user",
                        "function",
                        "a",
                        "ID",
                        "and",
                        "boolean",
                        "returns",
                        "a",
                    ]
                },
                "correct_answer": "This function receives a user ID and returns a boolean.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: receives and returns"
                    }
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: throws if",
                "options": {
                    "words": [
                        "throws",
                        "this",
                        "error",
                        "an",
                        "function",
                        "if",
                        "token",
                        "invalid",
                        "is",
                        "the",
                    ]
                },
                "correct_answer": "This function throws an error if the token is invalid.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: throws if"
                    }
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: depends on",
                "options": {
                    "words": [
                        "depends",
                        "this",
                        "on",
                        "module",
                        "the",
                        "auth",
                        "service",
                    ]
                },
                "correct_answer": "This module depends on the auth service.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: depends on"
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "This function receive a user ID.",
                "correct_answer": "This function receives a user ID.",
                "explanation": '"This function" is third person singular, so use "receives" (with -s).',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "This module is depending on the auth service.",
                "correct_answer": "This module depends on the auth service.",
                "explanation": 'Use present simple ("depends on") to describe a dependency, not present continuous.',
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: checks and returns",
                "content": "This function checks if the user exists and returns a boolean.",
                "correct_answer": "this function checks if the user exists and returns a boolean",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: depends and connects",
                "content": "This module depends on the auth service and connects to the database.",
                "correct_answer": "this module depends on the auth service and connects to the database",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Combine into one sentence.",
                "content": "This function gets a token. It sends back a boolean.",
                "correct_answer": "This function receives a token and returns a boolean.",
                "explanation": 'Use "receives" (not "gets") and "returns" (not "sends back"), linked with "and".',
                "translations": {"es": {"question": "Combina en una sola oración."}},
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Combine with if.",
                "content": "The input is null. The function produces an error.",
                "correct_answer": "This function throws an error if the input is null.",
                "explanation": 'Use "throws an error if" to combine a condition and its result.',
                "translations": {"es": {"question": "Combina con if."}},
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "receive"},
                        {"key": "b", "text": "return"},
                        {"key": "c", "text": "throw"},
                        {"key": "d", "text": "rename"},
                    ]
                },
                "correct_answer": "rename",
                "explanation": "'Rename' modifies the name of code; receive, return, and throw describe what code does at runtime.",
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "receive"},
                                {"key": "b", "text": "return"},
                                {"key": "c", "text": "throw"},
                                {"key": "d", "text": "rename"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its definition.",
                "options": {
                    "pairs": [
                        {"left": "receive", "right": "get input"},
                        {"left": "return", "right": "send output"},
                        {"left": "throw", "right": "produce an error"},
                        {"left": "expose", "right": "make available"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada palabra con su definición."}
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.READING,
                "question": "What is true about the authentication service?",
                "content": "This is the authentication service. It exposes two endpoints. The first endpoint receives an email and a password. It checks if the user exists in the database. If the user exists, it returns a token. If the user does not exist, it throws an error. The second endpoint receives a token. It checks if the token is valid and returns the user profile. This service depends on the database module and the encryption library.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "It exposes two endpoints and returns a token when the user exists",
                        },
                        {"key": "b", "text": "It does not depend on any other module"},
                        {"key": "c", "text": "It has only one endpoint"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "It exposes two endpoints" and "If the user exists, it returns a token."',
                "translations": {
                    "es": {
                        "question": "¿Qué es verdad sobre el servicio de autenticación?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Expone dos endpoints y devuelve un token cuando el usuario existe",
                                },
                                {
                                    "key": "b",
                                    "text": "No depende de ningún otro módulo",
                                },
                                {"key": "c", "text": "Solo tiene un endpoint"},
                            ]
                        },
                    }
                },
            },
        ],
        "Debugging: stack trace and breakpoints": [
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "stack trace",
                "options": {
                    "word_type": "noun",
                    "meaning": "The list of function calls that shows where an error happened.",
                    "example": "The stack trace shows the error is in the auth module.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "stack trace",
                            "meaning": "La lista de llamadas a funciones que muestra dónde ocurrió un error.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "breakpoint",
                "options": {
                    "word_type": "noun",
                    "meaning": "A marker in the code where execution stops so you can inspect it.",
                    "example": "I am adding a breakpoint here.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "punto de interrupción / breakpoint",
                            "meaning": "Una marca en el código donde la ejecución se detiene para inspeccionarlo.",
                        }
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "The stack trace _____ the error is in the auth module.",
                "correct_answer": "shows",
                "translations": {
                    "es": {
                        "question": "The stack trace _____ the error is in the auth module."
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I am _____ a breakpoint here.",
                "options": {
                    "options": [
                        {"key": "a", "text": "adding"},
                        {"key": "b", "text": "add"},
                        {"key": "c", "text": "added"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"I am _____ here" is present continuous: use the -ing form.',
                "translations": {
                    "es": {
                        "question": "I am _____ a breakpoint here.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "adding"},
                                {"key": "b", "text": "add"},
                                {"key": "c", "text": "added"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "The stack trace shows the error is in the auth module.",
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: stack trace",
                "options": {
                    "words": [
                        "trace",
                        "stack",
                        "the",
                        "shows",
                        "error",
                        "the",
                        "auth",
                        "in",
                        "is",
                        "the",
                        "module",
                    ]
                },
                "correct_answer": "The stack trace shows the error is in the auth module.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: stack trace"
                    }
                },
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "The stack trace show the error is in the auth module.",
                "correct_answer": "The stack trace shows the error is in the auth module.",
                "explanation": '"Stack trace" is third person singular, so use "shows" (with -s).',
                "translations": {},
            },
        ],
    },
}
