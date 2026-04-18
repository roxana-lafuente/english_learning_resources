"""Exercise data for CEFR level A2."""

from app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Daily standup": {
        "Current tasks": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Present continuous",
                "content": "Use present continuous for what you are doing right now or this sprint.",
                "options": {
                    "table": [
                        ["Subject", "Form"],
                        ["I", "am working"],
                        ["You / We / They", "are working"],
                        ["He / She / It", "is working"],
                    ],
                    "examples": [
                        {"sentence": "I am working on the checkout flow."},
                        {"sentence": "She is reviewing the PR."},
                        {"sentence": "We are testing the new feature."},
                        {"sentence": "He is not working on that ticket."},
                        {"sentence": "Are you working on the login bug?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Presente continuo",
                        "content": "Usa el presente continuo para lo que estás haciendo ahora mismo o en este sprint.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma"],
                                ["I", "am working"],
                                ["You / We / They", "are working"],
                                ["He / She / It", "is working"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence:",
                "options": {
                    "words": ["working", "I", "the", "am", "on", "login", "feature"]
                },
                "correct_answer": "I am working on the login feature.",
                "translations": {
                    "es": {"question": "Reordena para formar una oración correcta:"},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "She _____ reviewing the PR right now.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "are"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"She" is third person singular, so use "is".',
                "translations": {
                    "es": {
                        "question": "Ella _____ revisando la PR ahora mismo.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "am"},
                                {"key": "b", "text": "is"},
                                {"key": "c", "text": "are"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ working on the login feature.",
                "correct_answer": "am",
                "explanation": 'With "I", use "am" to form the present continuous.',
                "translations": {
                    "es": {
                        "question": "Yo _____ trabajando en la funcionalidad de login."
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "We are testing the new modal.",
                "translations": {},
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "She is review_____ a pull request.",
                "correct_answer": "ing",
                "explanation": 'Add "-ing" to the base verb: review + ing = reviewing.',
                "translations": {
                    "es": {"question": "Ella está review_____ una pull request."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am waiting for a code review.",
                "translations": {},
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "She is review the PR.",
                "correct_answer": "She is reviewing the PR.",
                "explanation": 'After "is", use the -ing form: "reviewing".',
                "translations": {},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We are _____ (test) the new modal.",
                "correct_answer": "testing",
                "explanation": 'Add "-ing" to the base verb: test + ing = testing.',
                "translations": {
                    "es": {"question": "Nosotros _____ (test) el nuevo modal."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "She is implementing the search feature.",
                "correct_answer": "She is implementing the search feature",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "We are _____ for a code review.",
                "options": {
                    "options": [
                        {"key": "a", "text": "waits"},
                        {"key": "b", "text": "wait"},
                        {"key": "c", "text": "waiting"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'After "are", use the -ing form to make present continuous: "waiting".',
                "translations": {
                    "es": {
                        "question": "Estamos _____ una revisión de código.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "waits"},
                                {"key": "b", "text": "wait"},
                                {"key": "c", "text": "waiting"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite using present continuous.",
                "content": "I work on the login feature.",
                "correct_answer": "I am working on the login feature.",
                "explanation": 'Change "work" to "am working" to express what you are doing right now.',
                "translations": {
                    "es": {"question": "Reescribe usando el presente continuo."},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am _____ a bug in the payment flow.",
                "correct_answer": "fixing",
                "explanation": 'Add "-ing" to the base verb: fix + ing = fixing.',
                "translations": {
                    "es": {"question": "Estoy _____ un bug en el flujo de pago."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.FILL_GAP,
                "question": "He _____ not working on that ticket.",
                "correct_answer": "is",
                "explanation": '"He" is third person singular, so use "is" for the negative: "He is not working."',
                "translations": {
                    "es": {"question": "Él _____ not working on that ticket."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I am _____ the authentication flow.",
                "options": {
                    "options": [
                        {"key": "a", "text": "debugging"},
                        {"key": "b", "text": "debug"},
                        {"key": "c", "text": "debugged"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'After "am", use the -ing form to make present continuous: "debugging".',
                "translations": {
                    "es": {
                        "question": "Estoy _____ el flujo de autenticación.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "debugging"},
                                {"key": "b", "text": "debug"},
                                {"key": "c", "text": "debugged"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.THEORY,
                "question": "Words that signal present continuous",
                "content": "These words and phrases often appear with the present continuous. They show that something is happening now or around now.",
                "options": {
                    "table": [
                        ["Word / phrase", "Example"],
                        ["now", "I am working on it now."],
                        ["right now", "I am fixing the bug right now."],
                        ["at the moment", "She is reviewing it at the moment."],
                        ["at present", "We are testing at present."],
                        ["this sprint", "He is working on it this sprint."],
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Palabras que indican presente continuo",
                        "content": "Estas palabras y frases suelen aparecer con el presente continuo. Indican que algo está ocurriendo ahora o en este momento.",
                        "options": {
                            "table": [
                                ["Palabra / frase", "Ejemplo"],
                                ["now", "I am working on it now."],
                                ["right now", "I am fixing the bug right now."],
                                ["at the moment", "She is reviewing it at the moment."],
                                ["at present", "We are testing at present."],
                                ["this sprint", "He is working on it this sprint."],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am now _____ on the search feature.",
                "content": "I am now working on the search feature.",
                "correct_answer": "working",
                "explanation": 'You hear "I am now working on the search feature."',
                "translations": {
                    "es": {"question": "I am now _____ on the search feature."},
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: reviewing",
                "options": {
                    "words": ["pull", "she", "reviewing", "a", "is", "request"]
                },
                "correct_answer": "She is reviewing a pull request.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: reviewing"
                    },
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I working on the login feature.",
                "correct_answer": "I am working on the login feature.",
                "explanation": 'Present continuous needs the auxiliary verb "am": "I am working..."',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each phrase with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "working on", "right": "current task"},
                        {"left": "reviewing", "right": "checking someone's work"},
                        {"left": "testing", "right": "checking if it works"},
                        {"left": "waiting for", "right": "blocked"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada frase con su significado."},
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.READING,
                "question": "What is Maria working on?",
                "content": "Good morning. This is a summary of the daily standup for the checkout team. Maria is working on the new payment screen. She is fixing a bug in the form. Carlos is reviewing two pull requests. He is also testing the new modal. Ana is not working on a new feature today. She is debugging an issue in the authentication flow. There is one blocker. Carlos is waiting for a review from the backend team.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "Debugging an issue in the authentication flow",
                        },
                        {"key": "b", "text": "The new payment screen"},
                        {
                            "key": "c",
                            "text": "Waiting for a review from the backend team",
                        },
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The text says "Maria is working on the new payment screen."',
                "translations": {
                    "es": {
                        "question": "¿En qué está trabajando Maria?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Depurando un problema en el flujo de autenticación",
                                },
                                {"key": "b", "text": "La nueva pantalla de pago"},
                                {
                                    "key": "c",
                                    "text": "Esperando una revisión del equipo de backend",
                                },
                            ]
                        },
                    }
                },
            },
        ],
        "Future tasks (going to)": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Going to",
                "content": "Use going to for plans and intentions you have already decided before the standup.",
                "options": {
                    "table": [
                        ["Subject", "Form"],
                        ["I", "am going to"],
                        ["You / We / They", "are going to"],
                        ["He / She / It", "is going to"],
                    ],
                    "examples": [
                        {"sentence": "I am going to start the search feature."},
                        {"sentence": "She is going to deploy the fix today."},
                        {"sentence": "We are going to pick up two new tickets."},
                        {"sentence": "He is not going to finish this today."},
                        {"sentence": "Are you going to open a ticket for this?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Going to (futuro planeado)",
                        "content": "Usa going to para planes e intenciones que ya decidiste antes del standup.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma"],
                                ["I", "am going to"],
                                ["You / We / They", "are going to"],
                                ["He / She / It", "is going to"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am go to start the new ticket.",
                "correct_answer": "I am going to start the new ticket.",
                "explanation": 'The correct form is "going to", not "go to".',
                "translations": {},
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "deploy",
                "options": {
                    "word_type": "verb",
                    "meaning": "Release code to production.",
                    "example": "We are going to deploy on Monday.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "desplegar / hacer deploy",
                            "meaning": "Publicar código en producción.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "She _____ going to deploy the fix.",
                "correct_answer": "is",
                "explanation": '"She" is third person singular, so use "is".',
                "translations": {
                    "es": {"question": "Ella _____ going to hacer el deploy del fix."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "We are going to _____ on Monday.",
                "options": {
                    "options": [
                        {"key": "a", "text": "deploy"},
                        {"key": "b", "text": "deploying"},
                        {"key": "c", "text": "deployed"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'After "going to", always use the base form of the verb: "deploy".',
                "translations": {
                    "es": {
                        "question": "Vamos a _____ el lunes.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "deploy"},
                                {"key": "b", "text": "deploying"},
                                {"key": "c", "text": "deployed"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "pick up",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Take a new task from the backlog.",
                    "example": "I am going to pick up the next ticket.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "coger / tomar una tarea",
                            "meaning": "Tomar una nueva tarea del backlog.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We are going to _____ two new tickets.",
                "correct_answer": "pick up",
                "explanation": '"Pick up" means to take a new task from the backlog.',
                "translations": {
                    "es": {"question": "Vamos a _____ dos nuevos tickets."},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I am going to _____ the new ticket today.",
                "options": {
                    "options": [
                        {"key": "a", "text": "start"},
                        {"key": "b", "text": "finish"},
                        {"key": "c", "text": "open"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Start" means to begin a task. The sentence is about beginning work on a new ticket.',
                "translations": {
                    "es": {
                        "question": "Voy a _____ el nuevo ticket hoy.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "start"},
                                {"key": "b", "text": "finish"},
                                {"key": "c", "text": "open"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am going to _____ the next ticket.",
                "content": "I am going to pick up the next ticket.",
                "correct_answer": "pick up",
                "explanation": 'You hear "I am going to pick up the next ticket."',
                "translations": {
                    "es": {"question": "I am going to _____ the next ticket."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.FILL_GAP,
                "question": "He is not going to _____ this today.",
                "correct_answer": "finish",
                "explanation": 'After "going to", use the base form of the verb.',
                "translations": {
                    "es": {"question": "Él no va a _____ esto hoy."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "move",
                "options": {
                    "word_type": "verb",
                    "meaning": "Change the status of a ticket.",
                    "example": "I am going to move this ticket to in review.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mover / cambiar de estado",
                            "meaning": "Cambiar el estado de un ticket.",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am going to _____ this ticket to in review.",
                "correct_answer": "move",
                "explanation": '"Move" is used to change a ticket from one status to another.',
                "translations": {
                    "es": {"question": "Voy a _____ este ticket a in review."},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "She is going to move the ticket to in review.",
                "correct_answer": "She is going to move the ticket to in review",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.VOCABULARY,
                "question": "open",
                "options": {
                    "word_type": "verb",
                    "meaning": "Create a new ticket or issue.",
                    "example": "I am going to open a ticket for this bug.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "abrir / crear",
                            "meaning": "Crear un nuevo ticket o issue.",
                        }
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite using going to.",
                "content": "I start the new ticket today.",
                "correct_answer": "I am going to start the new ticket today.",
                "explanation": 'Change "start" to "am going to start" to express a future plan.',
                "translations": {
                    "es": {"question": "Reescribe usando going to."},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: going to",
                "options": {
                    "words": ["going", "I", "start", "to", "am", "the", "ticket", "new"]
                },
                "correct_answer": "I am going to start the new ticket.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: going to"
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: deploy",
                "options": {
                    "words": ["to", "we", "deploy", "going", "Friday", "are", "on"]
                },
                "correct_answer": "We are going to deploy on Friday.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: deploy"
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "She going to deploy the fix today.",
                "correct_answer": "She is going to deploy the fix today.",
                "explanation": '"Going to" needs the auxiliary verb "is" with "she": "She is going to..."',
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each verb with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "start", "right": "begin a task"},
                        {"left": "deploy", "right": "release to production"},
                        {"left": "pick up", "right": "take from backlog"},
                        {"left": "move", "right": "change ticket status"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada verbo con su significado."},
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READING,
                "question": "What is Maria going to open?",
                "content": "This is the standup for the frontend team. Today Maria is going to finish the payment screen. She is also going to open a ticket for a new bug. Carlos is going to pick up two new stories from the backlog. He is going to start with the search feature. Ana is going to move three tickets to in review. The team is going to deploy the new release on Friday. There are no blockers today.",
                "options": {
                    "options": [
                        {"key": "a", "text": "A ticket for a new bug"},
                        {"key": "b", "text": "The backlog"},
                        {"key": "c", "text": "A new screen"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "She is also going to open a ticket for a new bug."',
                "translations": {
                    "es": {
                        "question": "¿Qué va a abrir Maria?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Un ticket para un nuevo bug"},
                                {"key": "b", "text": "El backlog"},
                                {"key": "c", "text": "Una nueva pantalla"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 20.5,
                "type": ExerciseType.READING,
                "question": "What is Carlos going to start?",
                "content": "This is the standup for the frontend team. Today Maria is going to finish the payment screen. She is also going to open a ticket for a new bug. Carlos is going to pick up two new stories from the backlog. He is going to start with the search feature. Ana is going to move three tickets to in review. The team is going to deploy the new release on Friday. There are no blockers today.",
                "options": {
                    "options": [
                        {"key": "a", "text": "The search feature"},
                        {"key": "b", "text": "The payment screen"},
                        {"key": "c", "text": "The sprint"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "He is going to start with the search feature."',
                "translations": {
                    "es": {
                        "question": "¿Con qué va a empezar Carlos?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "La funcionalidad de búsqueda"},
                                {"key": "b", "text": "La pantalla de pago"},
                                {"key": "c", "text": "El sprint"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.READING,
                "question": "When is the team going to deploy?",
                "content": "This is the standup for the frontend team. Today Maria is going to finish the payment screen. She is also going to open a ticket for a new bug. Carlos is going to pick up two new stories from the backlog. He is going to start with the search feature. Ana is going to move three tickets to in review. The team is going to deploy the new release on Friday. There are no blockers today.",
                "options": {
                    "options": [
                        {"key": "a", "text": "On Friday"},
                        {"key": "b", "text": "On Monday"},
                        {"key": "c", "text": "After the standup"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "The team is going to deploy the new release on Friday."',
                "translations": {
                    "es": {
                        "question": "¿Cuándo va a hacer el deploy el equipo?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "El viernes"},
                                {"key": "b", "text": "El lunes"},
                                {"key": "c", "text": "Después del standup"},
                            ]
                        },
                    }
                },
            },
        ],
        "Yesterday's tasks": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Past simple: regular and irregular verbs",
                "content": "Use the past simple for completed actions in the past.\n\nRegular verbs: add ***-ed*** (or ***-d*** if the verb ends in e).\nIrregular verbs: learn the different form.",
                "options": {
                    "table": [
                        ["Type", "Base form", "Past simple"],
                        ["Regular", "fix", "fixed"],
                        ["Regular", "review", "reviewed"],
                        ["Regular", "deploy", "deployed"],
                        ["Regular", "merge", "merged"],
                        ["Irregular", "find", "found"],
                    ],
                    "examples": [
                        {"sentence": "I fixed the bug."},
                        {"sentence": "She reviewed the PR."},
                        {"sentence": "We deployed the release."},
                        {"sentence": "I found a bug."},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Pasado simple: verbos regulares e irregulares",
                        "content": "Usa el pasado simple para acciones completadas en el pasado.\n\nVerbos regulares: añade ***-ed*** (o ***-d*** si el verbo termina en e).\nVerbos irregulares: aprende la forma diferente.",
                        "options": {
                            "table": [
                                ["Tipo", "Forma base", "Pasado simple"],
                                ["Regular", "fix", "fixed"],
                                ["Regular", "review", "reviewed"],
                                ["Regular", "deploy", "deployed"],
                                ["Regular", "merge", "merged"],
                                ["Irregular", "find", "found"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I _____ a ticket for this issue.",
                "content": "I opened a ticket for this issue.",
                "correct_answer": "opened",
                "explanation": 'You hear "I opened a ticket for this issue." "Open" in the past is "opened".',
                "translations": {
                    "es": {"question": "I _____ a ticket for this issue."},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "She _____ the PR yesterday.",
                "options": {
                    "options": [
                        {"key": "a", "text": "merged"},
                        {"key": "b", "text": "merge"},
                        {"key": "c", "text": "merging"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "Use the past simple form: merge + d = merged.",
                "translations": {
                    "es": {
                        "question": "Ella _____ la PR ayer.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "merged"},
                                {"key": "b", "text": "merge"},
                                {"key": "c", "text": "merging"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ (finish) the login screen yesterday.",
                "correct_answer": "finished",
                "explanation": '"Finish" in the past: finish + ed = finished.',
                "translations": {
                    "es": {"question": "Yo _____ (finish) la pantalla de login ayer."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.FILL_GAP,
                "question": "She _____ (review) two pull requests the day before yesterday.",
                "correct_answer": "reviewed",
                "explanation": '"Review" in the past: review + ed = reviewed.',
                "translations": {
                    "es": {
                        "question": "Ella _____ (review) dos pull requests antes de ayer."
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I did not finish the ticket.",
                "translations": {},
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We _____ the new feature yesterday.",
                "correct_answer": "deployed",
                "explanation": '"Deploy" in the past: deploy + ed = deployed.',
                "translations": {
                    "es": {"question": "Nosotros _____ la nueva funcionalidad ayer."},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "We _____ the release yesterday.",
                "content": "We deployed the release yesterday.",
                "correct_answer": "deployed",
                "explanation": 'You hear "We deployed the release yesterday."',
                "translations": {
                    "es": {"question": "We _____ the release yesterday."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I did not _____ the ticket.",
                "correct_answer": "finish",
                "explanation": 'After "did not", use the base form of the verb, not the past form.',
                "translations": {
                    "es": {"question": "Yo did not _____ el ticket."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "question": "found",
                "options": {
                    "word_type": "verb (past)",
                    "meaning": "Past form of find. To discover something.",
                    "example": "I found a bug in the checkout flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "encontré / encontró",
                            "meaning": "Forma pasada de find. Descubrir algo.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ a bug in the checkout flow.",
                "correct_answer": "found",
                "explanation": '"Found" is the past form of "find".',
                "translations": {
                    "es": {"question": "Yo _____ un bug en el flujo de checkout."},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.THEORY,
                "question": "Past simple: negative sentences",
                "content": "Use ***did not*** + base form of the verb for negative sentences in the past.\n\n***Did not*** can be shortened to ***didn't*** in spoken English.",
                "options": {
                    "table": [
                        ["Positive", "Negative"],
                        ["I finished the ticket.", "I did not finish the ticket."],
                        ["She deployed the fix.", "She did not deploy the fix."],
                        ["We merged the PR.", "We did not merge the PR."],
                    ],
                    "examples": [
                        {"sentence": "I did not finish the ticket."},
                        {"sentence": "She did not deploy yesterday."},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Pasado simple: oraciones negativas",
                        "content": "Usa ***did not*** + forma base del verbo para las oraciones negativas en el pasado.\n\n***Did not*** puede acortarse a ***didn't*** en el inglés hablado.",
                        "options": {
                            "table": [
                                ["Positivo", "Negativo"],
                                [
                                    "I finished the ticket.",
                                    "I did not finish the ticket.",
                                ],
                                [
                                    "She deployed the fix.",
                                    "She did not deploy the fix.",
                                ],
                                ["We merged the PR.", "We did not merge the PR."],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a negative sentence:",
                "options": {"words": ["not", "did", "finish", "she", "the", "ticket"]},
                "correct_answer": "She did not finish the ticket.",
                "translations": {
                    "es": {"question": "Reordena para formar una oración negativa:"},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "She did not reviewed the PR.",
                "correct_answer": "She did not review the PR.",
                "explanation": 'After "did not", use the base form: "review", not "reviewed".',
                "translations": {},
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "Past simple: yes/no questions",
                "content": "Use ***Did*** + subject + base form of the verb for yes/no questions in the past.",
                "options": {
                    "table": [
                        ["Statement", "Question"],
                        ["You finished the PR.", "Did you finish the PR?"],
                        ["She fixed the bug.", "Did she fix the bug?"],
                        ["They deployed.", "Did they deploy?"],
                    ],
                    "examples": [
                        {"sentence": "Did you finish the PR?"},
                        {"sentence": "Did she fix the bug?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Pasado simple: preguntas de si/no",
                        "content": "Usa ***Did*** + sujeto + forma base del verbo para las preguntas de si/no en el pasado.",
                        "options": {
                            "table": [
                                ["Afirmación", "Pregunta"],
                                ["You finished the PR.", "Did you finish the PR?"],
                                ["She fixed the bug.", "Did she fix the bug?"],
                                ["They deployed.", "Did they deploy?"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Did you _____ the bug?",
                "options": {
                    "options": [
                        {"key": "a", "text": "fixed"},
                        {"key": "b", "text": "fixing"},
                        {"key": "c", "text": "fix"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'After "Did", use the base form of the verb: "fix", not "fixed".',
                "translations": {
                    "es": {
                        "question": "¿Did you _____ the bug?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "fixed"},
                                {"key": "b", "text": "fixing"},
                                {"key": "c", "text": "fix"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Did you fix the bug?",
                "translations": {},
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I finished the login screen yesterday.",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I finish the login screen yesterday.",
                "correct_answer": "I finished the login screen yesterday.",
                "explanation": 'Use the past simple "finished" for completed actions in the past.',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "I reviewed two pull requests and merged one.",
                "correct_answer": "I reviewed two pull requests and merged one",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: yesterday",
                "options": {
                    "words": ["finished", "I", "the", "screen", "login", "yesterday"]
                },
                "correct_answer": "I finished the login screen yesterday.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: yesterday"
                    },
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Answer in the negative.",
                "content": "Did you finish the PR?",
                "correct_answer": "No, I did not finish the PR.",
                "explanation": "To answer no in the past: No + subject + did not + base verb.",
                "translations": {
                    "es": {"question": "Responde en negativo."},
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which option is NOT a past simple form?",
                "options": {
                    "options": [
                        {"key": "a", "text": "found"},
                        {"key": "b", "text": "fixed"},
                        {"key": "c", "text": "reviewed"},
                        {"key": "d", "text": "going to"},
                    ]
                },
                "correct_answer": "going to",
                "explanation": '"Found", "fixed", and "reviewed" are all past simple forms. "Going to" is used for future plans.',
                "translations": {
                    "es": {"question": "¿Qué opción NO es un pasado simple?"},
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each past simple verb with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "finished", "right": "completed"},
                        {"left": "fixed", "right": "solved a bug"},
                        {"left": "deployed", "right": "released to production"},
                        {"left": "merged", "right": "combined branches"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Empareja cada verbo en pasado con su significado."
                    },
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.READING,
                "question": "Why did Ana not deploy to production?",
                "content": "Yesterday was a busy day for the team. Maria finished the new payment screen. She also fixed two bugs in the checkout flow. Carlos reviewed three pull requests and merged one. He found a bug in the navigation and opened a ticket for it. Ana deployed the new notification feature to staging. She did not deploy to production. There was one issue. The deploy script did not work. Ana fixed it in the afternoon.",
                "options": {
                    "options": [
                        {"key": "a", "text": "The deploy script did not work"},
                        {"key": "b", "text": "She fixed two bugs in the checkout flow"},
                        {"key": "c", "text": "She found a bug in the navigation"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "The deploy script did not work."',
                "translations": {
                    "es": {
                        "question": "¿Por qué Ana no hizo el deploy a producción?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "El script de deploy no funcionó"},
                                {
                                    "key": "b",
                                    "text": "Corrigió dos bugs en el flujo de checkout",
                                },
                                {
                                    "key": "c",
                                    "text": "Encontró un bug en la navegación",
                                },
                            ]
                        },
                    }
                },
            },
        ],
        "Improving your status updates: prepositions": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Verbs and their prepositions",
                "content": "Some verbs always use the same preposition. Learning the verb and its preposition together helps you sound natural.",
                "options": {
                    "table": [
                        ["Verb", "Preposition", "Example"],
                        ["work", "on", "I am working on a bug."],
                        ["wait", "for", "I am waiting for a review."],
                        ["find", "in", "I found a bug in the code."],
                        ["deploy", "in", "We deployed in staging."],
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Verbos y sus preposiciones",
                        "content": "Algunos verbos siempre usan la misma preposición. Aprender el verbo y su preposición juntos te ayuda a sonar natural.",
                        "options": {
                            "table": [
                                ["Verbo", "Preposición", "Ejemplo"],
                                ["work", "on", "I am working on a bug."],
                                ["wait", "for", "I am waiting for a review."],
                                ["find", "in", "I found a bug in the code."],
                                ["deploy", "in", "We deployed in staging."],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "on",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used for tasks, tickets, and features.",
                    "example": "I am working on the login feature.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "on",
                            "meaning": "Se usa para tareas, tickets y funcionalidades.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am working _____ the new ticket.",
                "content": "I am working on the new ticket.",
                "correct_answer": "on",
                "explanation": 'You hear "I am working on the new ticket."',
                "translations": {
                    "es": {"question": "I am working _____ the new ticket."},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am working _____ the login feature.",
                "correct_answer": "on",
                "explanation": 'Use "on" for tasks and features: "working on the login feature".',
                "translations": {
                    "es": {
                        "question": "Estoy trabajando _____ la funcionalidad de login."
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am working on ticket 42.",
                "translations": {},
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "in",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used for code, files, environments, and flows.",
                    "example": "There is a bug in the code.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "in",
                            "meaning": "Se usa para código, archivos, entornos y flujos.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There is a bug _____ the payment flow.",
                "correct_answer": "in",
                "explanation": 'Use "in" for flows and code: "a bug in the payment flow".',
                "translations": {
                    "es": {"question": "Hay un bug _____ el flujo de pago."},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I found a bug _____ the checkout flow.",
                "content": "I found a bug in the checkout flow.",
                "correct_answer": "in",
                "explanation": 'You hear "I found a bug in the checkout flow."',
                "translations": {
                    "es": {"question": "I found a bug _____ the checkout flow."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "at",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used for work situations and time references.",
                    "example": "We are at the standup.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "at",
                            "meaning": "Se usa para situaciones laborales y referencias de tiempo.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We are _____ the standup right now.",
                "correct_answer": "at",
                "explanation": 'Use "at" for situations and events: "at the standup".',
                "translations": {
                    "es": {"question": "Estamos _____ el standup ahora mismo."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "for",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used for waiting and reasons.",
                    "example": "I am waiting for a review.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "for",
                            "meaning": "Se usa para esperas y motivos.",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am waiting _____ a code review.",
                "correct_answer": "for",
                "explanation": 'Use "for" with "waiting": "waiting for a review".',
                "translations": {
                    "es": {"question": "Estoy esperando _____ una revisión de código."},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "question": "with",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used for tools, teammates, and problems.",
                    "example": "There is a problem with this API.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "with",
                            "meaning": "Se usa para herramientas, compañeros y problemas.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There is a problem _____ this API.",
                "correct_answer": "with",
                "explanation": 'Use "with" for problems: "a problem with this API".',
                "translations": {
                    "es": {"question": "Hay un problema _____ esta API."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "ON, IN and AT: the most common mistakes",
                "content": "These three prepositions are easy to confuse. Here are the most common cases in a standup context.",
                "options": {
                    "table": [
                        ["Preposition", "Use", "Correct", "Wrong"],
                        [
                            "ON",
                            "tasks, tickets, features",
                            "working on the ticket",
                            "working in the ticket",
                        ],
                        [
                            "IN",
                            "code, files, flows, environments",
                            "a bug in the code",
                            "a bug on the code",
                        ],
                        ["AT", "situations and events", "at a meeting", "on a meeting"],
                    ]
                },
                "translations": {
                    "es": {
                        "question": "ON, IN y AT: los errores más comunes",
                        "content": "Estas tres preposiciones son fáciles de confundir. Aquí están los casos más comunes en el contexto del standup.",
                        "options": {
                            "table": [
                                ["Preposición", "Uso", "Correcto", "Incorrecto"],
                                [
                                    "ON",
                                    "tareas, tickets, funcionalidades",
                                    "working on the ticket",
                                    "working in the ticket",
                                ],
                                [
                                    "IN",
                                    "código, archivos, flujos, entornos",
                                    "a bug in the code",
                                    "a bug on the code",
                                ],
                                [
                                    "AT",
                                    "situaciones y eventos",
                                    "at a meeting",
                                    "on a meeting",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I found an error _____ the authentication code.",
                "correct_answer": "in",
                "explanation": 'Use "in" for code and files: "an error in the authentication code".',
                "translations": {
                    "es": {
                        "question": "Encontré un error _____ el código de autenticación."
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I am working _____ the search feature.",
                "options": {
                    "options": [
                        {"key": "a", "text": "in"},
                        {"key": "b", "text": "on"},
                        {"key": "c", "text": "at"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "on" for tasks and features: "working on the search feature".',
                "translations": {
                    "es": {
                        "question": "Estoy trabajando _____ la funcionalidad de búsqueda.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "in"},
                                {"key": "b", "text": "on"},
                                {"key": "c", "text": "at"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "There is a bug in the code.",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: bug",
                "options": {"words": ["bug", "there", "in", "a", "is", "code", "the"]},
                "correct_answer": "There is a bug in the code.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: bug"
                    },
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am working _____ ticket 42.",
                "correct_answer": "on",
                "explanation": 'Use "on" for tickets: "working on ticket 42".',
                "translations": {
                    "es": {"question": "Estoy trabajando _____ el ticket 42."},
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am working in the login feature.",
                "correct_answer": "I am working on the login feature.",
                "explanation": 'Use "on" for features and tasks, not "in".',
                "translations": {},
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There is a bug _____ the code.",
                "options": {
                    "options": [
                        {"key": "a", "text": "on"},
                        {"key": "b", "text": "in"},
                        {"key": "c", "text": "at"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "in" for code and files: "a bug in the code".',
                "translations": {
                    "es": {
                        "question": "Hay un bug _____ el código.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "on"},
                                {"key": "b", "text": "in"},
                                {"key": "c", "text": "at"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is a bug on the code.",
                "correct_answer": "There is a bug in the code.",
                "explanation": 'Use "in" for code, not "on".',
                "translations": {},
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am waiting for a review from the backend team.",
                "translations": {},
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I am waiting _____ a review.",
                "options": {
                    "options": [
                        {"key": "a", "text": "in"},
                        {"key": "b", "text": "on"},
                        {"key": "c", "text": "for"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Use "for" with "waiting": "waiting for a review".',
                "translations": {
                    "es": {
                        "question": "Estoy esperando _____ una revisión.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "in"},
                                {"key": "b", "text": "on"},
                                {"key": "c", "text": "for"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "I am working on the login feature and there is a bug in the code.",
                "correct_answer": "I am working on the login feature and there is a bug in the code",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: search",
                "options": {
                    "words": ["working", "I", "on", "am", "the", "feature", "search"]
                },
                "correct_answer": "I am working on the search feature.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: search"
                    },
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am waiting on a review.",
                "correct_answer": "I am waiting for a review.",
                "explanation": 'Use "for" with "waiting", not "on".',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT a preposition?",
                "options": {
                    "options": [
                        {"key": "a", "text": "on"},
                        {"key": "b", "text": "in"},
                        {"key": "c", "text": "at"},
                        {"key": "d", "text": "and"},
                    ]
                },
                "correct_answer": "and",
                "explanation": '"On", "in", and "at" are prepositions. "And" is a conjunction used to connect words or clauses.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO es una preposición?"},
                },
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each preposition with its use.",
                "options": {
                    "pairs": [
                        {"left": "on", "right": "tasks and tickets"},
                        {"left": "in", "right": "code and flows"},
                        {"left": "at", "right": "situations"},
                        {"left": "for", "right": "waiting and reasons"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada preposición con su uso."},
                },
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.READING,
                "question": "What is the problem Maria is facing?",
                "content": "Good morning. This is the standup for the backend team. Carlos is working on ticket 54. There is a bug in the authentication code and he is working on a fix. Maria is waiting for a review from the frontend team. She is working on the API integration. There is a problem with the database connection. Ana is at a meeting with the product team right now. She is going to join the standup in five minutes. There are two blockers in this sprint.",
                "options": {
                    "options": [
                        {"key": "a", "text": "A problem with ticket 54"},
                        {
                            "key": "b",
                            "text": "She is waiting for a review from the frontend team",
                        },
                        {
                            "key": "c",
                            "text": "She is going to a meeting with the product team",
                        },
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The text says "Maria is waiting for a review from the frontend team."',
                "translations": {
                    "es": {
                        "question": "¿Cuál es el problema al que se enfrenta Maria?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Un problema con el ticket 54"},
                                {
                                    "key": "b",
                                    "text": "Está esperando una revisión del equipo de frontend",
                                },
                                {
                                    "key": "c",
                                    "text": "Va a una reunión con el equipo de producto",
                                },
                            ]
                        },
                    }
                },
            },
        ],
    },
    "Talking about your work": {
        "Current project": [
            {
                "order_index": 0.5,
                "type": ExerciseType.THEORY,
                "question": "Was and were (past simple of 'to be')",
                "content": "Use 'was' and 'were' to describe things that happened in the past.",
                "options": {
                    "table": [
                        ["Subject", "Form", "Negative"],
                        ["I", "was", "was not / wasn't"],
                        ["You / We / They", "were", "were not / weren't"],
                        ["He / She / It", "was", "was not / wasn't"],
                    ],
                    "examples": [
                        {"sentence": "I was the developer on that project."},
                        {"sentence": "We were a team of five."},
                        {"sentence": "She was responsible for the backend."},
                        {"sentence": "They were not ready for the release."},
                        {"sentence": "Was the client happy with the result?"},
                        {"sentence": "Were you on that project last year?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Was y were (pasado simple de 'to be')",
                        "content": "Usa 'was' y 'were' para describir cosas que ocurrieron en el pasado.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma", "Negativo"],
                                ["I", "was", "was not / wasn't"],
                                ["You / We / They", "were", "were not / weren't"],
                                ["He / She / It", "was", "was not / wasn't"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "platform",
                "options": {
                    "word_type": "noun",
                    "meaning": "The system or product the team builds.",
                    "example": "This platform is for e-commerce companies.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "plataforma",
                            "meaning": "El sistema o producto que construye el equipo.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "client",
                "options": {
                    "word_type": "noun",
                    "meaning": "The company or person who uses the product.",
                    "example": "Our client is a US fintech company.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cliente",
                            "meaning": "La empresa o persona que usa el producto.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am working on a payment platform.",
                "translations": {},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am working _____ a payment platform.",
                "correct_answer": "on",
                "explanation": 'Use "on" for projects and tasks: "working on a platform".',
                "translations": {
                    "es": {
                        "question": "Estoy trabajando _____ una plataforma de pagos."
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "stack",
                "options": {
                    "word_type": "noun",
                    "meaning": "The technologies a team uses.",
                    "example": "Our stack is React and Node.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "stack / tecnologías",
                            "meaning": "Las tecnologías que usa un equipo.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Our stack _____ React and Node.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "are"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Stack" is a singular noun, so use "is".',
                "translations": {
                    "es": {
                        "question": "Nuestro stack _____ React y Node.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "am"},
                                {"key": "b", "text": "is"},
                                {"key": "c", "text": "are"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "question": "responsible for",
                "options": {
                    "word_type": "phrase",
                    "meaning": "What you own or manage.",
                    "example": "I am responsible for the frontend.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "responsable de",
                            "meaning": "Lo que posees o gestionas.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am responsible _____ the frontend.",
                "correct_answer": "for",
                "explanation": 'The phrase is always "responsible for", not "responsible of".',
                "translations": {
                    "es": {"question": "Soy responsable _____ el frontend."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am responsible _____ the frontend.",
                "content": "I am responsible for the frontend.",
                "correct_answer": "for",
                "explanation": 'You hear "I am responsible for the frontend."',
                "translations": {
                    "es": {"question": "I am responsible _____ the frontend."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.FILL_GAP,
                "question": "My team _____ five developers.",
                "correct_answer": "has",
                "explanation": 'Use "has" with "my team" (singular subject) to describe its size.',
                "translations": {
                    "es": {"question": "Mi equipo _____ cinco desarrolladores."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "My team has five developers.",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "question": "in charge of",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Who leads or owns something.",
                    "example": "She is in charge of the backend team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "a cargo de / responsable de",
                            "meaning": "Quién lidera o es responsable de algo.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "She is in charge _____ the backend team.",
                "correct_answer": "of",
                "explanation": 'The phrase is always "in charge of".',
                "translations": {
                    "es": {"question": "Ella está a cargo _____ el equipo de backend."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "My team _____ on a fintech platform right now.",
                "options": {
                    "options": [
                        {"key": "a", "text": "worked"},
                        {"key": "b", "text": "works"},
                        {"key": "c", "text": "is working"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Right now" signals present continuous. Use "is working" for what the team is doing at this moment.',
                "translations": {
                    "es": {
                        "question": "Mi equipo _____ en una plataforma fintech ahora mismo.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "worked"},
                                {"key": "b", "text": "works"},
                                {"key": "c", "text": "is working"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.VOCABULARY,
                "question": "previously",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Before the current project.",
                    "example": "I previously worked on a logistics platform.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "anteriormente / antes",
                            "meaning": "Antes del proyecto actual.",
                        }
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I previously _____ on a logistics platform.",
                "correct_answer": "worked",
                "explanation": '"Previously" signals the past, so use the past simple "worked".',
                "translations": {
                    "es": {
                        "question": "Anteriormente _____ en una plataforma logística."
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I previously worked _____ a logistics platform.",
                "content": "I previously worked on a logistics platform.",
                "correct_answer": "on",
                "explanation": 'You hear "I previously worked on a logistics platform."',
                "translations": {
                    "es": {
                        "question": "I previously worked _____ a logistics platform."
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.FILL_GAP,
                "question": "It _____ a platform for e-commerce companies.",
                "correct_answer": "was",
                "explanation": 'Use "was" (past of "is") to describe something that existed before.',
                "translations": {
                    "es": {
                        "question": "Era _____ una plataforma para empresas de e-commerce."
                    },
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I was responsible for the API.",
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "It was a platform for e-commerce companies.",
                "translations": {},
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I _____ responsible for the API in my previous project.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "was"},
                        {"key": "c", "text": "is"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"My previous project" is in the past, so use "was".',
                "translations": {
                    "es": {
                        "question": "Yo _____ responsable de la API en mi proyecto anterior.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "am"},
                                {"key": "b", "text": "was"},
                                {"key": "c", "text": "is"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: platform",
                "options": {
                    "words": ["working", "I", "a", "on", "am", "payment", "platform"]
                },
                "correct_answer": "I am working on a payment platform.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: platform"
                    },
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: responsible",
                "options": {
                    "words": ["responsible", "I", "the", "am", "for", "frontend"]
                },
                "correct_answer": "I am responsible for the frontend.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: responsible"
                    },
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: previously",
                "options": {
                    "words": [
                        "worked",
                        "I",
                        "logistics",
                        "previously",
                        "a",
                        "on",
                        "platform",
                    ]
                },
                "correct_answer": "I previously worked on a logistics platform.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: previously"
                    },
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am responsible of the frontend.",
                "correct_answer": "I am responsible for the frontend.",
                "explanation": 'The correct phrase is "responsible for", not "responsible of".',
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "My team are five developers.",
                "correct_answer": "My team has five developers.",
                "explanation": 'Use "has" to describe the size of a team. "Are" is not used here.',
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I previously work on a logistics platform.",
                "correct_answer": "I previously worked on a logistics platform.",
                "explanation": '"Previously" signals the past. Use the past simple "worked".',
                "translations": {},
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite in the past simple.",
                "content": "I work on the frontend.",
                "correct_answer": "I worked on the frontend.",
                "explanation": 'Change "work" to "worked" (past simple) to talk about a previous project.',
                "translations": {
                    "es": {"question": "Reescribe en pasado simple."},
                },
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite in the past simple: in charge of",
                "content": "I am in charge of the backend.",
                "correct_answer": "I was in charge of the backend.",
                "explanation": 'Change "am" to "was" (past of "am") to talk about a previous role.',
                "translations": {
                    "es": {"question": "Reescribe en pasado simple: in charge of"},
                },
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentences out loud.",
                "content": "I am working on a fintech platform. I am responsible for the frontend. My team has four developers.",
                "correct_answer": "I am working on a fintech platform I am responsible for the frontend My team has four developers",
                "translations": {
                    "es": {"question": "Lee las oraciones en voz alta."},
                },
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentences out loud: previously",
                "content": "I previously worked on a logistics platform. I was in charge of the backend.",
                "correct_answer": "I previously worked on a logistics platform I was in charge of the backend",
                "translations": {
                    "es": {"question": "Lee las oraciones en voz alta: previously"},
                },
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT used to describe a work context?",
                "options": {
                    "options": [
                        {"key": "a", "text": "project"},
                        {"key": "b", "text": "platform"},
                        {"key": "c", "text": "client"},
                        {"key": "d", "text": "sprint"},
                    ]
                },
                "correct_answer": "sprint",
                "explanation": '"Project", "platform", and "client" describe the external work context. "Sprint" is an internal agile planning unit.',
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO se usa para describir un contexto de trabajo?"
                    },
                },
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "project", "right": "a piece of work"},
                        {"left": "stack", "right": "technologies used"},
                        {"left": "client", "right": "who uses the product"},
                        {"left": "responsible for", "right": "what you own"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada palabra con su significado."},
                },
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.READING,
                "question": "What is Carlos working on right now?",
                "content": "Hi, my name is Carlos. I am a frontend developer. I am working on a payment platform for a US fintech company. My team has six developers. I am responsible for the checkout flow. We use React and TypeScript. Previously I worked on a logistics platform. It was a project for a large retail company in Argentina. I was in charge of the mobile interface. That project had three frontend developers and two backend developers. Now I work with a bigger team and the stack is more complex.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "A payment platform for a US fintech company",
                        },
                        {
                            "key": "b",
                            "text": "A logistics platform for a retail company in Argentina",
                        },
                        {"key": "c", "text": "The checkout flow"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Carlos says "I am working on a payment platform for a US fintech company."',
                "translations": {
                    "es": {
                        "question": "¿En qué está trabajando Carlos ahora mismo?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Una plataforma de pagos para una empresa fintech de EE. UU.",
                                },
                                {
                                    "key": "b",
                                    "text": "Una plataforma logística para una empresa de retail en Argentina",
                                },
                                {"key": "c", "text": "El flujo de checkout"},
                            ]
                        },
                    }
                },
            },
        ],
        "Talking to colleagues": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "own",
                "options": {
                    "word_type": "verb",
                    "meaning": "To be responsible for a part of the system.",
                    "example": "My team owns the payment service.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ser dueño de / ser responsable de",
                            "meaning": "Ser responsable de una parte del sistema.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "handle",
                "options": {
                    "word_type": "verb",
                    "meaning": "To manage or take care of something.",
                    "example": "We handle all the API integrations.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "gestionar / encargarse de",
                            "meaning": "Gestionar o encargarse de algo.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What does your team do?",
                "translations": {},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We _____ the payment service.",
                "correct_answer": "own",
                "explanation": '"Own" means your team is responsible for that service.',
                "translations": {
                    "es": {"question": "Nosotros _____ el servicio de pagos."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "support",
                "options": {
                    "word_type": "verb",
                    "meaning": "To help or maintain something.",
                    "example": "My team supports the mobile app.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "dar soporte / mantener",
                            "meaning": "Ayudar o mantener algo.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "maintain",
                "options": {
                    "word_type": "verb",
                    "meaning": "To keep something working correctly.",
                    "example": "I maintain the authentication service.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mantener",
                            "meaning": "Mantener algo funcionando correctamente.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We _____ all the API integrations.",
                "correct_answer": "handle",
                "explanation": '"Handle" means to manage or take care of something.',
                "translations": {
                    "es": {
                        "question": "Nosotros _____ todas las integraciones de API."
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "We own the payment service.",
                "translations": {},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "collaborate",
                "options": {
                    "word_type": "verb",
                    "meaning": "To work together with another team.",
                    "example": "We collaborate with the backend team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "colaborar",
                            "meaning": "Trabajar junto a otro equipo.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Do you _____ with the frontend team?",
                "correct_answer": "collaborate",
                "explanation": '"Collaborate with" means to work together with someone.',
                "translations": {
                    "es": {"question": "¿_____ con el equipo de frontend?"},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "report to",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Who your manager is.",
                    "example": "I report to the engineering manager.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "reportar a / tener como manager a",
                            "meaning": "Quién es tu manager.",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I report _____ the engineering manager.",
                "correct_answer": "to",
                "explanation": 'The phrase is always "report to". Do not use "at" or "for".',
                "translations": {
                    "es": {"question": "Reporto _____ el engineering manager."},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I report to the engineering manager.",
                "translations": {},
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.VOCABULARY,
                "question": "focus on",
                "options": {
                    "word_type": "phrase",
                    "meaning": "The main area of your work.",
                    "example": "My team focuses on performance.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "enfocarse en",
                            "meaning": "El área principal de tu trabajo.",
                        }
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.FILL_GAP,
                "question": "My team _____ on performance.",
                "correct_answer": "focuses",
                "explanation": '"My team" is singular. Use "focuses" (third person singular) not "focus".',
                "translations": {
                    "es": {"question": "Mi equipo _____ en el rendimiento."},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "My team focuses on performance.",
                "translations": {},
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.THEORY,
                "question": "Asking what teams do",
                "content": "Use these question forms to ask about your colleagues' work.",
                "options": {
                    "table": [
                        ["Question", "Example answer"],
                        ["What does your team do?", "We own the payment service."],
                        [
                            "What does your team own?",
                            "We own the authentication service.",
                        ],
                        ["What do you work on?", "I work on the API integrations."],
                        [
                            "Who do you report to?",
                            "I report to the engineering manager.",
                        ],
                        [
                            "What is your team responsible for?",
                            "Performance and scalability.",
                        ],
                        [
                            "Do you collaborate with the frontend team?",
                            "Yes, every sprint.",
                        ],
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Preguntar qué hacen los equipos",
                        "content": "Usa estas formas de pregunta para preguntar sobre el trabajo de tus compañeros.",
                        "options": {
                            "table": [
                                ["Pregunta", "Ejemplo de respuesta"],
                                [
                                    "What does your team do?",
                                    "We own the payment service.",
                                ],
                                [
                                    "What does your team own?",
                                    "We own the authentication service.",
                                ],
                                [
                                    "What do you work on?",
                                    "I work on the API integrations.",
                                ],
                                [
                                    "Who do you report to?",
                                    "I report to the engineering manager.",
                                ],
                                [
                                    "What is your team responsible for?",
                                    "Performance and scalability.",
                                ],
                                [
                                    "Do you collaborate with the frontend team?",
                                    "Yes, every sprint.",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.FILL_GAP,
                "question": "What does your team _____?",
                "correct_answer": "do",
                "explanation": '"What does your team do?" is the most common way to ask about a team\'s work.',
                "translations": {
                    "es": {"question": "¿Qué _____ tu equipo?"},
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "What _____ your team own?",
                "options": {
                    "options": [
                        {"key": "a", "text": "do"},
                        {"key": "b", "text": "does"},
                        {"key": "c", "text": "is"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Team" is third person singular, so use "does" in the question.',
                "translations": {
                    "es": {
                        "question": "¿Qué _____ tu equipo?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "do"},
                                {"key": "b", "text": "does"},
                                {"key": "c", "text": "is"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Who _____ you report to?",
                "options": {
                    "options": [
                        {"key": "a", "text": "does"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "do"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"You" is second person, so use "do" in the question: "Who do you report to?"',
                "translations": {
                    "es": {
                        "question": "¿A quién _____ reportas?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "does"},
                                {"key": "b", "text": "is"},
                                {"key": "c", "text": "do"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "My team _____ the authentication service.",
                "options": {
                    "options": [
                        {"key": "a", "text": "own"},
                        {"key": "b", "text": "owns"},
                        {"key": "c", "text": "maintains"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Maintain" means to keep something working correctly. The context is about keeping the service running.',
                "translations": {
                    "es": {
                        "question": "Mi equipo _____ el servicio de autenticación.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "own"},
                                {"key": "b", "text": "owns"},
                                {"key": "c", "text": "maintains"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "What does your team _____?",
                "content": "What does your team own?",
                "correct_answer": "own",
                "explanation": 'You hear "What does your team own?"',
                "translations": {
                    "es": {"question": "What does your team _____?"},
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "We _____ with the data team.",
                "content": "We collaborate with the data team.",
                "correct_answer": "collaborate",
                "explanation": 'You hear "We collaborate with the data team."',
                "translations": {
                    "es": {"question": "We _____ with the data team."},
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a question: own",
                "options": {"words": ["your", "does", "what", "team", "own"]},
                "correct_answer": "What does your team own?",
                "translations": {
                    "es": {"question": "Reordena para formar una pregunta: own"},
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: payment service",
                "options": {"words": ["the", "we", "payment", "own", "service"]},
                "correct_answer": "We own the payment service.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: payment service"
                    },
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: report to",
                "options": {
                    "words": ["report", "I", "the", "to", "engineering", "manager"]
                },
                "correct_answer": "I report to the engineering manager.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: report to"
                    },
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "What does your team owns?",
                "correct_answer": "What does your team own?",
                "explanation": 'After "does", use the base form of the verb: "own", not "owns".',
                "translations": {},
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I report at the engineering manager.",
                "correct_answer": "I report to the engineering manager.",
                "explanation": 'The phrase is always "report to". Do not use "at".',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "My team focus on performance.",
                "correct_answer": "My team focuses on performance.",
                "explanation": '"My team" is singular. Use "focuses" (with -es) not "focus".',
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Turn into a question.",
                "content": "My team owns the payment service.",
                "correct_answer": "What does your team own?",
                "explanation": 'Use "What does" + subject + base verb to ask about ownership.',
                "translations": {
                    "es": {"question": "Convierte en una pregunta."},
                },
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Turn into a question: report to",
                "content": "I report to the engineering manager.",
                "correct_answer": "Who do you report to?",
                "explanation": 'Use "Who do you" + verb to ask about who someone reports to.',
                "translations": {
                    "es": {"question": "Convierte en una pregunta: report to"},
                },
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the question out loud.",
                "content": "What is your team responsible for?",
                "correct_answer": "What is your team responsible for",
                "translations": {
                    "es": {"question": "Lee la pregunta en voz alta."},
                },
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: collaborate",
                "content": "We handle all the API integrations and we collaborate with the frontend team.",
                "correct_answer": "We handle all the API integrations and we collaborate with the frontend team",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: collaborate"},
                },
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which verb is NOT used to describe an ongoing responsibility?",
                "options": {
                    "options": [
                        {"key": "a", "text": "own"},
                        {"key": "b", "text": "handle"},
                        {"key": "c", "text": "maintain"},
                        {"key": "d", "text": "deploy"},
                    ]
                },
                "correct_answer": "deploy",
                "explanation": '"Own", "handle", and "maintain" describe ongoing responsibilities. "Deploy" is a specific one-time technical action.',
                "translations": {
                    "es": {
                        "question": "¿Qué verbo NO se usa para describir una responsabilidad continua?"
                    },
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each verb with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "own", "right": "responsible for a system"},
                        {"left": "handle", "right": "manage integrations"},
                        {"left": "support", "right": "help maintain"},
                        {"left": "report to", "right": "your manager"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada verbo con su significado."},
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.READING,
                "question": "What does Ana's team own?",
                "content": "Hi, I am Ana. I am a backend developer. My team owns the authentication service. We also handle the API integrations for three external clients. I report to the backend engineering manager. We collaborate with the frontend team every sprint. My colleague Carlos is a DevOps engineer. His team maintains the infrastructure and supports the deployment pipeline. He reports to the CTO. Our teams focus on different things but we work together on every release.",
                "options": {
                    "options": [
                        {"key": "a", "text": "The authentication service"},
                        {
                            "key": "b",
                            "text": "The API integrations for external clients",
                        },
                        {"key": "c", "text": "The deployment pipeline"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Ana says "My team owns the authentication service." They handle (not own) the API integrations.',
                "translations": {
                    "es": {
                        "question": "¿Qué tiene el equipo de Ana?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "El servicio de autenticación"},
                                {
                                    "key": "b",
                                    "text": "Las integraciones de API para clientes externos",
                                },
                                {"key": "c", "text": "El pipeline de despliegue"},
                            ]
                        },
                    }
                },
            },
        ],
        "The office": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "help",
                "options": {
                    "word_type": "verb",
                    "meaning": "To assist someone with a task.",
                    "example": "Can you help me with this bug?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ayudar",
                            "meaning": "Asistir a alguien con una tarea.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "show",
                "options": {
                    "word_type": "verb",
                    "meaning": "To demonstrate or explain something.",
                    "example": "Can you show me how this works?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mostrar / enseñar",
                            "meaning": "Demostrar o explicar algo.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Can you help me with this bug?",
                "translations": {},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can you _____ me with this bug?",
                "correct_answer": "help",
                "explanation": '"Can you help me with...?" is the standard way to ask for help.',
                "translations": {
                    "es": {"question": "¿Can you _____ me with this bug?"},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "share",
                "options": {
                    "word_type": "verb",
                    "meaning": "To give access to something.",
                    "example": "Can you share the documentation?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "compartir",
                            "meaning": "Dar acceso a algo.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can you _____ the documentation?",
                "correct_answer": "share",
                "explanation": '"Can you share...?" means to ask someone to give you access to something.',
                "translations": {
                    "es": {"question": "¿Can you _____ the documentation?"},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "question": "explain",
                "options": {
                    "word_type": "verb",
                    "meaning": "To make something clear.",
                    "example": "Can you explain this error?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "explicar",
                            "meaning": "Aclarar algo.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can you _____ this error to me?",
                "correct_answer": "explain",
                "explanation": '"Can you explain...?" is used to ask someone to make something clear.',
                "translations": {
                    "es": {"question": "¿Can you _____ this error to me?"},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "join",
                "options": {
                    "word_type": "verb",
                    "meaning": "To participate in a meeting or call.",
                    "example": "Can you join the call at 3pm?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "unirse / conectarse",
                            "meaning": "Participar en una reunión o llamada.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "question": "available",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Free to help or talk.",
                    "example": "Are you available this afternoon?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "disponible",
                            "meaning": "Libre para ayudar o hablar.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Are you _____ this afternoon?",
                "correct_answer": "available",
                "explanation": '"Are you available?" is the standard way to check if someone is free to talk.',
                "translations": {
                    "es": {"question": "¿Estás _____ esta tarde?"},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Are you available this afternoon?",
                "translations": {},
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "question": "busy",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Not free, currently working on something.",
                    "example": "I am busy right now. Can we talk later?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ocupado",
                            "meaning": "No libre, actualmente trabajando en algo.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I cannot join the call right now. I am _____.",
                "correct_answer": "busy",
                "explanation": '"I am busy" is the standard way to say you are not free.',
                "translations": {
                    "es": {
                        "question": "No puedo unirme a la llamada ahora mismo. Estoy _____."
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.VOCABULARY,
                "question": "meeting room",
                "options": {
                    "word_type": "noun",
                    "meaning": "A room for calls and discussions.",
                    "example": "The meeting room is on the second floor.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "sala de reuniones",
                            "meaning": "Una sala para llamadas y reuniones.",
                        }
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.THEORY,
                "question": "Can / Can you: asking for help",
                "content": "Use ***can*** to say what you are able to do.\nUse ***can you*** to ask someone for help or a favour.",
                "options": {
                    "table": [
                        ["Expression", "Use"],
                        ["Can you help me?", "asking for help"],
                        ["Can you show me?", "asking for a demonstration"],
                        ["Can you share this?", "asking for access"],
                        ["I can help you.", "offering help"],
                        ["I cannot help right now.", "declining politely"],
                    ],
                    "examples": [
                        {"sentence": "Can you help me with this bug?"},
                        {"sentence": "Can you explain this error to me?"},
                        {"sentence": "I can show you after the standup."},
                        {"sentence": "I cannot join the call right now. I am busy."},
                        {"sentence": "Are you available this afternoon?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Can / Can you: pedir ayuda",
                        "content": "Usa ***can*** para decir lo que puedes hacer.\nUsa ***can you*** para pedir ayuda a alguien.",
                        "options": {
                            "table": [
                                ["Expresión", "Uso"],
                                ["Can you help me?", "pedir ayuda"],
                                ["Can you show me?", "pedir una demostración"],
                                ["Can you share this?", "pedir acceso"],
                                ["I can help you.", "ofrecer ayuda"],
                                ["I cannot help right now.", "declinar educadamente"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ show you after the standup.",
                "correct_answer": "can",
                "explanation": 'Use "can" to say what you are able to do: "I can show you."',
                "translations": {
                    "es": {"question": "Yo _____ mostrarte después del standup."},
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Can you _____ me how this works?",
                "options": {
                    "options": [
                        {"key": "a", "text": "show"},
                        {"key": "b", "text": "shows"},
                        {"key": "c", "text": "showing"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'After "can you", use the base form of the verb: "show".',
                "translations": {
                    "es": {
                        "question": "¿Can you _____ me how this works?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "show"},
                                {"key": "b", "text": "shows"},
                                {"key": "c", "text": "showing"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I _____ help you right now. I am in a meeting.",
                "options": {
                    "options": [
                        {"key": "a", "text": "can"},
                        {"key": "b", "text": "cannot"},
                        {"key": "c", "text": "do not"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "cannot" to say you are not able to do something: "I cannot help right now."',
                "translations": {
                    "es": {
                        "question": "Yo _____ ayudarte ahora mismo. Estoy en una reunión.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "can"},
                                {"key": "b", "text": "cannot"},
                                {"key": "c", "text": "do not"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ you available this afternoon?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Do"},
                        {"key": "b", "text": "Can"},
                        {"key": "c", "text": "Are"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Available" is an adjective. Use "Are you available?" not "Do you available?"',
                "translations": {
                    "es": {
                        "question": "¿_____ disponible esta tarde?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Do"},
                                {"key": "b", "text": "Can"},
                                {"key": "c", "text": "Are"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Can you _____ me with this?",
                "content": "Can you help me with this?",
                "correct_answer": "help",
                "explanation": 'You hear "Can you help me with this?"',
                "translations": {
                    "es": {"question": "Can you _____ me with this?"},
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I _____ join the call right now.",
                "content": "I cannot join the call right now.",
                "correct_answer": "cannot",
                "explanation": 'You hear "I cannot join the call right now."',
                "translations": {
                    "es": {"question": "I _____ join the call right now."},
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I can show you after the standup.",
                "translations": {},
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I cannot help right now. I am busy.",
                "translations": {},
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a question: help",
                "options": {
                    "words": ["help", "can", "me", "you", "this", "bug", "with"]
                },
                "correct_answer": "Can you help me with this bug?",
                "translations": {
                    "es": {"question": "Reordena para formar una pregunta: help"},
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: show",
                "options": {
                    "words": ["show", "I", "you", "after", "can", "standup", "the"]
                },
                "correct_answer": "I can show you after the standup.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: show"
                    },
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a question: available",
                "options": {"words": ["available", "you", "this", "are", "afternoon"]},
                "correct_answer": "Are you available this afternoon?",
                "translations": {
                    "es": {"question": "Reordena para formar una pregunta: available"},
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Can you to help me with this?",
                "correct_answer": "Can you help me with this?",
                "explanation": 'After "can you", use the base form directly. Do not add "to".',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I can't to join the call.",
                "correct_answer": "I cannot join the call.",
                "explanation": 'Use "cannot" (or "can\'t") followed directly by the base verb. Do not add "to".',
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Are you available for help me?",
                "correct_answer": "Are you available to help me?",
                "explanation": 'Use "to" + base verb after "available": "available to help", not "for help me".',
                "translations": {},
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Turn into a polite request.",
                "content": "I help you.",
                "correct_answer": "Can you help me?",
                "explanation": 'Flip the perspective: "Can you help me?" asks someone else for help.',
                "translations": {
                    "es": {"question": "Convierte en una petición educada."},
                },
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Respond politely to a request for help.",
                "content": "I am not available.",
                "correct_answer": "I cannot help right now. I am busy.",
                "explanation": 'A polite refusal explains why you cannot help and uses "cannot".',
                "translations": {
                    "es": {
                        "question": "Responde educadamente a una petición de ayuda."
                    },
                },
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: stack trace",
                "content": "Can you explain this error? I do not understand the stack trace.",
                "correct_answer": "Can you explain this error I do not understand the stack trace",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: stack trace"},
                },
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: after the meeting",
                "content": "I can help you after the meeting. Are you available at 3pm?",
                "correct_answer": "I can help you after the meeting Are you available at 3pm",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: after the meeting"},
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which verb is NOT used in an office conversation asking for help?",
                "options": {
                    "options": [
                        {"key": "a", "text": "help"},
                        {"key": "b", "text": "show"},
                        {"key": "c", "text": "explain"},
                        {"key": "d", "text": "deploy"},
                    ]
                },
                "correct_answer": "deploy",
                "explanation": '"Help", "show", and "explain" are used when asking a colleague for assistance. "Deploy" is a technical action, not an office interaction.',
                "translations": {
                    "es": {
                        "question": "¿Qué verbo NO se usa en una conversación de oficina para pedir ayuda?"
                    },
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each expression with its use.",
                "options": {
                    "pairs": [
                        {"left": "can you help", "right": "asking for help"},
                        {"left": "can you show", "right": "asking for demo"},
                        {"left": "are you available", "right": "checking schedule"},
                        {"left": "I cannot", "right": "polite refusal"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada expresión con su uso."},
                },
            },
            {
                "order_index": 37.0,
                "type": ExerciseType.READING,
                "question": "What does Ana ask Carlos to share?",
                "content": "Carlos is at his desk. He has a problem with a bug in the authentication flow. He does not understand the error. He goes to Ana's desk. 'Are you available?' he asks. 'I am a little busy right now,' Ana says. 'I am in the middle of a PR review. Can you wait ten minutes?' Carlos says yes. Ten minutes later Ana comes to his desk. 'Can you show me the error?' she asks. Carlos shows her the stack trace. 'I can explain this,' Ana says. 'This is a timeout error. Can you share the logs with me?' Carlos shares the logs and Ana helps him fix the bug.",
                "options": {
                    "options": [
                        {"key": "a", "text": "The bug"},
                        {"key": "b", "text": "The logs"},
                        {"key": "c", "text": "The Trello ticket"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Ana says "Can you share the logs with me?"',
                "translations": {
                    "es": {
                        "question": "¿Qué le pide Ana a Carlos que comparta?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "El bug"},
                                {"key": "b", "text": "Los logs"},
                                {"key": "c", "text": "El ticket de Trello"},
                            ]
                        },
                    }
                },
            },
        ],
        "My routine": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "usually",
                "options": {
                    "word_type": "adverb",
                    "meaning": "What you do most of the time.",
                    "example": "I usually start work at 9am.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "normalmente / generalmente",
                            "meaning": "Lo que haces la mayor parte del tiempo.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "always",
                "options": {
                    "word_type": "adverb",
                    "meaning": "What you do every time.",
                    "example": "I always check Slack first.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "siempre",
                            "meaning": "Lo que haces cada vez.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I usually start work at 9am.",
                "translations": {},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I usually _____ work at 9am.",
                "correct_answer": "start",
                "explanation": 'Use the present simple base form after "usually": "I usually start".',
                "translations": {
                    "es": {"question": "Normalmente _____ a trabajar a las 9."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "sometimes",
                "options": {
                    "word_type": "adverb",
                    "meaning": "What you do occasionally.",
                    "example": "I sometimes work from the office.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "a veces",
                            "meaning": "Lo que haces de vez en cuando.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I sometimes _____ from the office.",
                "correct_answer": "work",
                "explanation": 'Use the present simple base form after "sometimes": "I sometimes work".',
                "translations": {
                    "es": {"question": "A veces _____ desde la oficina."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "question": "never",
                "options": {
                    "word_type": "adverb",
                    "meaning": "What you do not do.",
                    "example": "I never work on weekends.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "nunca",
                            "meaning": "Lo que no haces.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "question": "currently",
                "options": {
                    "word_type": "adverb",
                    "meaning": "What is happening right now or this period.",
                    "example": "I am currently working on a new feature.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "actualmente / ahora mismo",
                            "meaning": "Lo que está ocurriendo ahora mismo o en este periodo.",
                        }
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am currently _____ on a new feature.",
                "correct_answer": "working",
                "explanation": '"Currently" signals present continuous. Use "am working".',
                "translations": {
                    "es": {"question": "Actualmente _____ en una nueva funcionalidad."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This week I am working on a spike.",
                "translations": {},
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "but",
                "options": {
                    "word_type": "conjunction",
                    "meaning": "To introduce a contrast.",
                    "example": "I usually work from home, but today I am in the office.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "pero",
                            "meaning": "Para introducir un contraste.",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "My team usually deploys on Fridays, _____ this week we are deploying on Wednesday.",
                "correct_answer": "but",
                "explanation": 'Use "but" to show a contrast between the usual routine and the current situation.',
                "translations": {
                    "es": {
                        "question": "Mi equipo normalmente despliega los viernes, _____ esta semana lo haremos el miércoles."
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "question": "this week",
                "options": {
                    "word_type": "phrase",
                    "meaning": "A time reference used with present continuous.",
                    "example": "This week I am working on a spike.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "esta semana",
                            "meaning": "Una referencia de tiempo usada con el presente continuo.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.VOCABULARY,
                "question": "every day",
                "options": {
                    "word_type": "phrase",
                    "meaning": "A time reference used with present simple.",
                    "example": "I check my tickets every day.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "todos los días",
                            "meaning": "Una referencia de tiempo usada con el presente simple.",
                        }
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple vs present continuous",
                "content": "Use ***present simple*** for routines and habits.\nUse ***present continuous*** for what is happening now or this period.\nUse ***but*** to contrast a routine with a current exception.",
                "options": {
                    "table": [
                        ["Tense", "Use", "Example"],
                        [
                            "Present simple",
                            "routines and habits",
                            "I usually start work at 9am.",
                        ],
                        [
                            "Present continuous",
                            "what is happening now",
                            "I am currently working on a spike.",
                        ],
                        [
                            "But + contrast",
                            "routine vs current exception",
                            "I usually work from home, but today I am in the office.",
                        ],
                    ],
                    "examples": [
                        {"sentence": "I usually start work at 9am."},
                        {"sentence": "This week I am working on a spike."},
                        {
                            "sentence": "I usually work from home, but today I am in the office."
                        },
                        {
                            "sentence": "I always use React, but this sprint I am working with Vue."
                        },
                        {
                            "sentence": "My team usually deploys on Fridays, but this week we are deploying on Wednesday."
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Presente simple vs presente continuo",
                        "content": "Usa el ***presente simple*** para rutinas y hábitos.\nUsa el ***presente continuo*** para lo que está ocurriendo ahora o en este periodo.\nUsa ***but*** para contrastar una rutina con una excepción actual.",
                        "options": {
                            "table": [
                                ["Tiempo verbal", "Uso", "Ejemplo"],
                                [
                                    "Presente simple",
                                    "rutinas y hábitos",
                                    "I usually start work at 9am.",
                                ],
                                [
                                    "Presente continuo",
                                    "lo que ocurre ahora",
                                    "I am currently working on a spike.",
                                ],
                                [
                                    "But + contraste",
                                    "rutina vs excepción actual",
                                    "I usually work from home, but today I am in the office.",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This week I am _____ on a spike.",
                "correct_answer": "working",
                "explanation": '"This week" signals present continuous: "I am working".',
                "translations": {
                    "es": {"question": "Esta semana _____ en un spike."},
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I always check Slack _____, but today I am in a meeting.",
                "correct_answer": "first",
                "explanation": '"I always check Slack first" means Slack is always the first thing you check.',
                "translations": {
                    "es": {
                        "question": "Siempre compruebo Slack _____, pero hoy estoy en una reunión."
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I usually _____ React, but this sprint I am working with Vue.",
                "options": {
                    "options": [
                        {"key": "a", "text": "use"},
                        {"key": "b", "text": "am using"},
                        {"key": "c", "text": "used"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Usually" goes with present simple: "I usually use".',
                "translations": {
                    "es": {
                        "question": "Normalmente _____ React, pero este sprint estoy trabajando con Vue.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "use"},
                                {"key": "b", "text": "am using"},
                                {"key": "c", "text": "used"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This week we _____ standups every day.",
                "options": {
                    "options": [
                        {"key": "a", "text": "do"},
                        {"key": "b", "text": "does"},
                        {"key": "c", "text": "are doing"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"This week" signals present continuous: "we are doing".',
                "translations": {
                    "es": {
                        "question": "Esta semana _____ standups todos los días.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "do"},
                                {"key": "b", "text": "does"},
                                {"key": "c", "text": "are doing"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I _____ never work on weekends.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "do"},
                        {"key": "c", "text": "is"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'For habits with "never", use present simple with "do": "I do never work" — though in natural English "I never work" is more common. The auxiliary "do" is needed here for emphasis.',
                "translations": {
                    "es": {
                        "question": "Yo _____ never work on weekends.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "am"},
                                {"key": "b", "text": "do"},
                                {"key": "c", "text": "is"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I usually start work at _____, but today I am starting at 10.",
                "content": "I usually start work at 9am, but today I am starting at 10.",
                "correct_answer": "9am",
                "explanation": 'You hear "I usually start work at 9am, but today I am starting at 10."',
                "translations": {
                    "es": {
                        "question": "Normalmente empiezo a trabajar a las _____, pero hoy empiezo a las 10."
                    },
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am currently working on a _____, but I usually do frontend work.",
                "content": "I am currently working on a spike, but I usually do frontend work.",
                "correct_answer": "spike",
                "explanation": 'You hear "I am currently working on a spike, but I usually do frontend work."',
                "translations": {
                    "es": {
                        "question": "Actualmente estoy trabajando en un _____, pero normalmente hago trabajo de frontend."
                    },
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I usually work from home, but today I am in the office.",
                "translations": {},
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I always check Slack first.",
                "translations": {},
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: usually",
                "options": {"words": ["usually", "I", "at", "start", "9am", "work"]},
                "correct_answer": "I usually start work at 9am.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: usually"
                    },
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: this week",
                "options": {
                    "words": ["working", "this", "I", "week", "am", "a", "on", "spike"]
                },
                "correct_answer": "This week I am working on a spike.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: this week"
                    },
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: but today",
                "options": {
                    "words": [
                        "home",
                        "I",
                        "work",
                        "usually",
                        "from",
                        "but",
                        "today",
                        "in",
                        "am",
                        "the",
                        "I",
                        "office",
                    ]
                },
                "correct_answer": "I usually work from home, but today I am in the office.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: but today"
                    },
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am usually start work at 9am.",
                "correct_answer": "I usually start work at 9am.",
                "explanation": '"Usually" goes with present simple, not present continuous. Remove "am".',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "This week I work on a spike.",
                "correct_answer": "This week I am working on a spike.",
                "explanation": '"This week" signals present continuous: "I am working", not "I work".',
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I usually work from home but today I working in the office.",
                "correct_answer": "I usually work from home, but today I am working in the office.",
                "explanation": 'Present continuous needs "am": "I am working". Also add a comma before "but".',
                "translations": {},
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Add 'usually' and contrast with 'but today'.",
                "content": "I start work at 9am.",
                "correct_answer": "I usually start work at 9am, but today I am starting at 10.",
                "explanation": '"Usually" + present simple for the habit. "But today" + present continuous for the exception.',
                "translations": {
                    "es": {
                        "question": "Añade 'usually' y un contraste con 'but today'."
                    },
                },
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Add 'usually' and contrast with 'but this week'.",
                "content": "My team deploys on Fridays.",
                "correct_answer": "My team usually deploys on Fridays, but this week we are deploying on Wednesday.",
                "explanation": '"Usually" + present simple for the routine. "But this week" + present continuous for the exception.',
                "translations": {
                    "es": {
                        "question": "Añade 'usually' y un contraste con 'but this week'."
                    },
                },
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: morning routine",
                "content": "I usually do a code review in the morning, but today I am working on a bug.",
                "correct_answer": "I usually do a code review in the morning but today I am working on a bug",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: morning routine"},
                },
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: standup",
                "content": "My team always does a standup at 10am, but this week we are doing it at 9.",
                "correct_answer": "My team always does a standup at 10am but this week we are doing it at 9",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: standup"},
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT signal a present simple habit?",
                "options": {
                    "options": [
                        {"key": "a", "text": "usually"},
                        {"key": "b", "text": "always"},
                        {"key": "c", "text": "sometimes"},
                        {"key": "d", "text": "currently"},
                    ]
                },
                "correct_answer": "currently",
                "explanation": '"Usually", "always", and "sometimes" signal present simple routines. "Currently" signals present continuous.',
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO indica un hábito en presente simple?"
                    },
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its use.",
                "options": {
                    "pairs": [
                        {"left": "usually", "right": "present simple habit"},
                        {"left": "currently", "right": "present continuous"},
                        {"left": "but", "right": "contrast"},
                        {
                            "left": "this week",
                            "right": "present continuous time reference",
                        },
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada palabra con su uso."},
                },
            },
            {
                "order_index": 37.0,
                "type": ExerciseType.READING,
                "question": "What does Maria always do first?",
                "content": "My name is Maria. I am a full stack developer. I usually start work at 9am. I always check Slack and my tickets first. My team does a standup every morning at 10am. I usually work from home, but this week I am in the office. We are working on a big release. I usually focus on the frontend, but this sprint I am working on the backend API. It is a new area for me. I sometimes work late when there is a deadline, but I never work on weekends. This week is different: there is a big deployment on Saturday and I am going to be there.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Check Slack and her tickets"},
                        {"key": "b", "text": "Write code"},
                        {"key": "c", "text": "Attend the standup meeting"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Maria says "I always check Slack and my tickets first."',
                "translations": {
                    "es": {
                        "question": "¿Qué hace Maria siempre en primer lugar?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Comprobar Slack y sus tickets"},
                                {"key": "b", "text": "Escribir código"},
                                {"key": "c", "text": "Asistir al standup"},
                            ]
                        },
                    }
                },
            },
        ],
    },
}
