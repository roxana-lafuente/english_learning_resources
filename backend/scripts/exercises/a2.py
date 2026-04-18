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
    "Talking about code": {
        "Modifying code": [
            # ---------- vocab ----------
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "refactor",
                "options": {
                    "word_type": "verb",
                    "meaning": "To improve the structure of code without changing what it does.",
                    "example": "I am refactoring the authentication module.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "refactorizar",
                            "meaning": "Mejorar la estructura del código sin cambiar lo que hace.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "update",
                "options": {
                    "word_type": "verb",
                    "meaning": "To change something to a newer or better version.",
                    "example": "I usually update the dependencies every sprint.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "actualizar",
                            "meaning": "Cambiar algo a una versión más reciente o mejor.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "modify",
                "options": {
                    "word_type": "verb",
                    "meaning": "To make changes to existing code.",
                    "example": "I am modifying the payment flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "modificar",
                            "meaning": "Hacer cambios en el código existente.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "replace",
                "options": {
                    "word_type": "verb",
                    "meaning": "To swap one thing for another.",
                    "example": "I am replacing the old API with a new one.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "reemplazar",
                            "meaning": "Cambiar una cosa por otra.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "clean up",
                "options": {
                    "word_type": "phrase",
                    "meaning": "To remove unnecessary or messy code.",
                    "example": "I usually clean up the code before a PR.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "limpiar",
                            "meaning": "Eliminar código innecesario o desordenado.",
                        }
                    }
                },
            },
            # ---------- first practice ----------
            {
                "order_index": 6.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am refactoring the authentication module.",
                "translations": {},
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am _____ the authentication module.",
                "correct_answer": "refactoring",
                "translations": {
                    "es": {"question": "I am _____ the authentication module."}
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I usually _____ the code before opening a PR.",
                "correct_answer": "clean up",
                "translations": {
                    "es": {"question": "I usually _____ the code before opening a PR."}
                },
            },
            # ---------- more vocab ----------
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "extend",
                "options": {
                    "word_type": "verb",
                    "meaning": "To add new functionality to existing code.",
                    "example": "I am extending the user model.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "extender",
                            "meaning": "Añadir nueva funcionalidad al código existente.",
                        }
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "question": "remove",
                "options": {
                    "word_type": "verb",
                    "meaning": "To delete something from the code.",
                    "example": "I am removing the deprecated endpoints.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "eliminar",
                            "meaning": "Borrar algo del código.",
                        }
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "deprecated",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Old code that is no longer recommended.",
                    "example": "This method is deprecated.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "obsoleto / deprecated",
                            "meaning": "Código antiguo que ya no se recomienda usar.",
                        }
                    }
                },
            },
            # ---------- practice round 2 ----------
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This sprint I am _____ the old API with a new one.",
                "correct_answer": "replacing",
                "translations": {
                    "es": {
                        "question": "This sprint I am _____ the old API with a new one."
                    }
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I usually _____ dependencies every sprint.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am updating"},
                        {"key": "b", "text": "update"},
                        {"key": "c", "text": "updated"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use present simple ("update") for routines.',
                "translations": {
                    "es": {
                        "question": "I usually _____ dependencies every sprint.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "am updating"},
                                {"key": "b", "text": "update"},
                                {"key": "c", "text": "updated"},
                            ]
                        },
                    }
                },
            },
            # ---------- theory ----------
            {
                "order_index": 14.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple vs present continuous for code work",
                "content": "Use present simple for what you normally do. Use present continuous for what you are doing right now or this sprint. Use 'but' to show contrast between your routine and what you are doing now.",
                "options": {
                    "examples": [
                        {
                            "sentence": "I usually refactor after a feature is complete.",
                            "note": "present simple: routine",
                        },
                        {
                            "sentence": "I always clean up the code before opening a PR.",
                            "note": "present simple: habit",
                        },
                        {
                            "sentence": "I am refactoring the authentication module.",
                            "note": "present continuous: happening now",
                        },
                        {
                            "sentence": "This sprint I am replacing the old API.",
                            "note": "present continuous: this sprint",
                        },
                        {
                            "sentence": "I usually work on the frontend, but this sprint I am modifying the backend API.",
                            "note": "contrast: routine vs current work",
                        },
                        {
                            "sentence": "I normally use REST, but right now I am working with GraphQL.",
                            "note": "contrast: normal vs right now",
                        },
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Presente simple vs presente continuo para hablar de trabajo",
                        "content": "Usa el presente simple para lo que haces normalmente. Usa el presente continuo para lo que estás haciendo ahora mismo o en este sprint. Usa 'but' para mostrar contraste entre tu rutina y lo que estás haciendo ahora.",
                    }
                },
            },
            # ---------- post-theory practice ----------
            {
                "order_index": 15.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I normally work on the frontend, _____ this sprint I am modifying the backend.",
                "correct_answer": "but",
                "translations": {
                    "es": {
                        "question": "I normally work on the frontend, _____ this sprint I am modifying the backend."
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This method is _____. I am removing it.",
                "correct_answer": "deprecated",
                "translations": {
                    "es": {"question": "This method is _____. I am removing it."}
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am _____ the user model to support new roles.",
                "correct_answer": "extending",
                "translations": {
                    "es": {
                        "question": "I am _____ the user model to support new roles."
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This sprint I _____ the payment flow.",
                "options": {
                    "options": [
                        {"key": "a", "text": "modify"},
                        {"key": "b", "text": "am modifying"},
                        {"key": "c", "text": "modified"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use present continuous ("am modifying") for actions happening this sprint.',
                "translations": {
                    "es": {
                        "question": "This sprint I _____ the payment flow.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "modify"},
                                {"key": "b", "text": "am modifying"},
                                {"key": "c", "text": "modified"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I normally _____ REST, but right now I am working with GraphQL.",
                "options": {
                    "options": [
                        {"key": "a", "text": "use"},
                        {"key": "b", "text": "am using"},
                        {"key": "c", "text": "used"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use present simple ("use") with "normally".',
                "translations": {
                    "es": {
                        "question": "I normally _____ REST, but right now I am working with GraphQL.",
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
                "order_index": 20.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am _____ the deprecated endpoints.",
                "correct_answer": "removing",
                "translations": {
                    "es": {"question": "I am _____ the deprecated endpoints."}
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I usually _____ the code before a PR.",
                "correct_answer": "clean up",
                "translations": {
                    "es": {"question": "I usually _____ the code before a PR."}
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I usually clean up the code before opening a PR.",
                "translations": {},
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This sprint I am replacing the old API.",
                "translations": {},
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I normally use REST, but right now I am working with GraphQL.",
                "translations": {},
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: refactoring",
                "options": {
                    "words": [
                        "refactoring",
                        "I",
                        "authentication",
                        "am",
                        "the",
                        "module",
                    ]
                },
                "correct_answer": "I am refactoring the authentication module.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: refactoring"
                    }
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: clean up",
                "options": {
                    "words": [
                        "usually",
                        "I",
                        "the",
                        "clean",
                        "before",
                        "up",
                        "code",
                        "a",
                        "PR",
                    ]
                },
                "correct_answer": "I usually clean up the code before a PR.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: clean up"
                    }
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: this sprint replacing",
                "options": {
                    "words": [
                        "sprint",
                        "this",
                        "replacing",
                        "I",
                        "old",
                        "the",
                        "am",
                        "API",
                    ]
                },
                "correct_answer": "This sprint I am replacing the old API.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: this sprint replacing"
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am usually refactor after a feature.",
                "correct_answer": "I usually refactor after a feature is complete.",
                "explanation": 'After "usually" use present simple: "refactor", not "am refactor". Add "is complete" to finish the idea.',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "This sprint I modify the backend API.",
                "correct_answer": "This sprint I am modifying the backend API.",
                "explanation": '"This sprint" signals an action in progress, so use present continuous: "am modifying".',
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I normally use REST but right now I working with GraphQL.",
                "correct_answer": "I normally use REST, but right now I am working with GraphQL.",
                "explanation": 'Missing "am" before "working". Present continuous needs: subject + am/is/are + verb-ing.',
                "translations": {},
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: user model",
                "content": "I am extending the user model. I usually do this when there is a new feature.",
                "correct_answer": "i am extending the user model i usually do this when there is a new feature",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: backend API",
                "content": "I normally work on the frontend, but this sprint I am modifying the backend API.",
                "correct_answer": "i normally work on the frontend but this sprint i am modifying the backend api",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Transform using: this sprint",
                "content": "I refactor the code.",
                "correct_answer": "This sprint I am refactoring the code.",
                "explanation": 'Change to present continuous and add "This sprint" at the start.',
                "translations": {"es": {"question": "Transforma usando: this sprint"}},
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Add contrast: but this sprint",
                "content": "I work on the frontend.",
                "correct_answer": "I normally work on the frontend, but this sprint I am modifying the backend.",
                "explanation": 'Add "normally" and use "but this sprint + present continuous" to show contrast.',
                "translations": {
                    "es": {"question": "Añade contraste: but this sprint"}
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "refactor"},
                        {"key": "b", "text": "clean up"},
                        {"key": "c", "text": "extend"},
                        {"key": "d", "text": "deploy"},
                    ]
                },
                "correct_answer": "deploy",
                "explanation": "'Deploy' ships code to production; refactor, clean up, and extend all modify existing code.",
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "refactor"},
                                {"key": "b", "text": "clean up"},
                                {"key": "c", "text": "extend"},
                                {"key": "d", "text": "deploy"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its definition.",
                "options": {
                    "pairs": [
                        {"left": "refactor", "right": "improve structure"},
                        {"left": "replace", "right": "swap for something new"},
                        {"left": "extend", "right": "add functionality"},
                        {"left": "deprecated", "right": "no longer recommended"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada palabra con su definición."}
                },
            },
            # correct: A and C — restructured so A is unambiguously correct
            {
                "order_index": 37.0,
                "type": ExerciseType.READING,
                "question": "What is true about Carlos this sprint?",
                "content": "Carlos is a backend developer. He usually works on the authentication service. He normally uses REST APIs and he always cleans up his code before opening a PR. This sprint is different. He is replacing the old REST API with a GraphQL API. He is also refactoring the user model because there are new role requirements. He is removing three deprecated endpoints this week. He does not usually modify this part of the codebase, but the team needs it before the next release.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "He is working on something different from his normal routine",
                        },
                        {"key": "b", "text": "He is adding new deprecated endpoints"},
                        {"key": "c", "text": "He only works with REST APIs"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "This sprint is different" and describes work he does not usually do.',
                "translations": {
                    "es": {
                        "question": "¿Qué es verdad sobre Carlos en este sprint?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Está haciendo algo diferente a su rutina habitual",
                                },
                                {
                                    "key": "b",
                                    "text": "Está añadiendo nuevos endpoints obsoletos",
                                },
                                {"key": "c", "text": "Solo trabaja con REST APIs"},
                            ]
                        },
                    }
                },
            },
        ],
        "Making suggestions": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "consider",
                "options": {
                    "word_type": "verb",
                    "meaning": "To think about an option.",
                    "example": "Can we consider using a different approach here?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "considerar",
                            "meaning": "Pensar en una opción.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "suggest",
                "options": {
                    "word_type": "verb",
                    "meaning": "To propose an idea.",
                    "example": "I suggest we move this logic to a separate function.",
                },
                "translations": {
                    "es": {
                        "options": {"word": "sugerir", "meaning": "Proponer una idea."}
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "instead",
                "options": {
                    "word_type": "adverb",
                    "meaning": "As an alternative.",
                    "example": "Can we use a constant instead?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "en su lugar / en cambio",
                            "meaning": "Como alternativa.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "avoid",
                "options": {
                    "word_type": "verb",
                    "meaning": "To not do something on purpose.",
                    "example": "We should avoid repeating this logic.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "evitar",
                            "meaning": "No hacer algo deliberadamente.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "move",
                "options": {
                    "word_type": "verb",
                    "meaning": "To put code in a different place.",
                    "example": "I think we should move this to a helper function.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mover",
                            "meaning": "Poner el código en un lugar diferente.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Can we consider using a constant here?",
                "translations": {},
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can we _____ using a constant here?",
                "correct_answer": "consider",
                "translations": {
                    "es": {"question": "Can we _____ using a constant here?"}
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I suggest _____ this variable.",
                "correct_answer": "renaming",
                "translations": {"es": {"question": "I suggest _____ this variable."}},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "extract",
                "options": {
                    "word_type": "verb",
                    "meaning": "To take a piece of code and put it somewhere else.",
                    "example": "Can we extract this into a separate module?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "extraer",
                            "meaning": "Tomar un fragmento de código y ponerlo en otro lugar.",
                        }
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "question": "rename",
                "options": {
                    "word_type": "verb",
                    "meaning": "To give something a clearer name.",
                    "example": "I suggest renaming this variable.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "renombrar",
                            "meaning": "Dar a algo un nombre más claro.",
                        }
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "simplify",
                "options": {
                    "word_type": "verb",
                    "meaning": "To make code easier to read or understand.",
                    "example": "Can we simplify this function?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "simplificar",
                            "meaning": "Hacer el código más fácil de leer o entender.",
                        }
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "We should _____ repeating this logic.",
                "correct_answer": "avoid",
                "translations": {
                    "es": {"question": "We should _____ repeating this logic."}
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can we _____ this into a separate module?",
                "correct_answer": "extract",
                "translations": {
                    "es": {"question": "Can we _____ this into a separate module?"}
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I suggest _____ this function.",
                "options": {
                    "options": [
                        {"key": "a", "text": "simplifying"},
                        {"key": "b", "text": "simplify"},
                        {"key": "c", "text": "simplified"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'After "suggest", use the -ing form: "suggest simplifying".',
                "translations": {
                    "es": {
                        "question": "I suggest _____ this function.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "simplifying"},
                                {"key": "b", "text": "simplify"},
                                {"key": "c", "text": "simplified"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "Making suggestions in a PR",
                "content": "There are different ways to make suggestions during a code review.",
                "options": {
                    "examples": [
                        {
                            "sentence": "Can we consider using a constant here?",
                            "note": "soft suggestion",
                        },
                        {
                            "sentence": "I think we should move this to a helper.",
                            "note": "soft suggestion",
                        },
                        {
                            "sentence": "What do you think about extracting this?",
                            "note": "asking for opinion",
                        },
                        {
                            "sentence": "I suggest renaming this variable.",
                            "note": "direct suggestion",
                        },
                        {
                            "sentence": "We should avoid repeating this logic.",
                            "note": "direct suggestion",
                        },
                        {
                            "sentence": "Can we use a constant instead?",
                            "note": "offering an alternative",
                        },
                        {
                            "sentence": "Instead of this approach, we can use a utility function.",
                            "note": "offering an alternative",
                        },
                        {
                            "sentence": "What do you think? Does this make sense?",
                            "note": "asking for feedback",
                        },
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Hacer sugerencias en una PR",
                        "content": "Hay diferentes formas de hacer sugerencias durante una revisión de código.",
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can we use a helper function _____?",
                "correct_answer": "instead",
                "translations": {
                    "es": {"question": "Can we use a helper function _____?"}
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I think we should _____ this to a utility function.",
                "correct_answer": "move",
                "translations": {
                    "es": {
                        "question": "I think we should _____ this to a utility function."
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Can we _____ a constant instead?",
                "options": {
                    "options": [
                        {"key": "a", "text": "use"},
                        {"key": "b", "text": "using"},
                        {"key": "c", "text": "used"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'After "can we", use the base form: "use".',
                "translations": {
                    "es": {
                        "question": "Can we _____ a constant instead?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "use"},
                                {"key": "b", "text": "using"},
                                {"key": "c", "text": "used"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "What do you _____ about this approach?",
                "options": {
                    "options": [
                        {"key": "a", "text": "say"},
                        {"key": "b", "text": "think"},
                        {"key": "c", "text": "feel"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"What do you think about...?" is the standard phrase to ask for an opinion.',
                "translations": {
                    "es": {
                        "question": "What do you _____ about this approach?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "say"},
                                {"key": "b", "text": "think"},
                                {"key": "c", "text": "feel"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I suggest _____ this variable.",
                "correct_answer": "renaming",
                "translations": {"es": {"question": "I suggest _____ this variable."}},
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Can we _____ this logic into a helper?",
                "correct_answer": "extract",
                "translations": {
                    "es": {"question": "Can we _____ this logic into a helper?"}
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I suggest renaming this variable.",
                "translations": {},
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "We should avoid repeating this logic.",
                "translations": {},
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What do you think about this approach?",
                "translations": {},
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: consider",
                "options": {
                    "words": ["consider", "can", "using", "we", "constant", "a", "here"]
                },
                "correct_answer": "Can we consider using a constant here?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: consider"
                    }
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: suggest renaming",
                "options": {"words": ["suggest", "I", "this", "renaming", "variable"]},
                "correct_answer": "I suggest renaming this variable.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: suggest renaming"
                    }
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: avoid repeating",
                "options": {
                    "words": ["should", "we", "repeating", "avoid", "logic", "this"]
                },
                "correct_answer": "We should avoid repeating this logic.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: avoid repeating"
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I suggest to rename this variable.",
                "correct_answer": "I suggest renaming this variable.",
                "explanation": 'After "suggest", use the -ing form: "suggest renaming", not "suggest to rename".',
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Can we consider to use a constant?",
                "correct_answer": "Can we consider using a constant?",
                "explanation": 'After "consider", use the -ing form: "consider using", not "consider to use".',
                "translations": {},
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "We should to avoid repeating this logic.",
                "correct_answer": "We should avoid repeating this logic.",
                "explanation": 'After "should", use the base form without "to": "should avoid", not "should to avoid".',
                "translations": {},
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: helper function",
                "content": "I think we should move this to a helper function. Can we extract this logic?",
                "correct_answer": "i think we should move this to a helper function can we extract this logic",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: simplify",
                "content": "I suggest simplifying this function. It is too long. What do you think?",
                "correct_answer": "i suggest simplifying this function it is too long what do you think",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Transform into a suggestion.",
                "content": "This function is too long.",
                "correct_answer": "I think we should simplify this function.",
                "explanation": 'Use "I think we should + base verb" to make a polite suggestion.',
                "translations": {"es": {"question": "Transforma en una sugerencia."}},
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Transform into a suggestion with avoid.",
                "content": "We repeat this logic in two places.",
                "correct_answer": "We should avoid repeating this logic. Can we extract it into a helper?",
                "explanation": 'Use "We should avoid + -ing" and follow with "Can we...?" to add a suggestion.',
                "translations": {
                    "es": {"question": "Transforma en una sugerencia usando avoid."}
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "suggest"},
                        {"key": "b", "text": "consider"},
                        {"key": "c", "text": "avoid"},
                        {"key": "d", "text": "deploy"},
                    ]
                },
                "correct_answer": "deploy",
                "explanation": "'Deploy' ships code to production; suggest, consider, and avoid are all used when making suggestions.",
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "suggest"},
                                {"key": "b", "text": "consider"},
                                {"key": "c", "text": "avoid"},
                                {"key": "d", "text": "deploy"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its definition.",
                "options": {
                    "pairs": [
                        {"left": "consider", "right": "think about an option"},
                        {"left": "extract", "right": "move to a separate module"},
                        {"left": "rename", "right": "give a clearer name"},
                        {"left": "instead", "right": "as an alternative"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada palabra con su definición."}
                },
            },
            # correct A and C — restructured: A covers both suggestions
            {
                "order_index": 37.0,
                "type": ExerciseType.READING,
                "question": "What is true about Ana's PR review?",
                "content": "This is a PR review comment from Ana. 'I have a few suggestions. First, this function is too long. I think we should extract this logic into a helper function. Second, this variable name is not clear. I suggest renaming it to userAuthToken. Third, we are repeating this validation in three places. We should avoid that. Can we consider moving it to a utility module? What do you think? Does this make sense?'",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "She makes three suggestions about code quality",
                        },
                        {
                            "key": "b",
                            "text": "She wants to delete the function completely",
                        },
                        {
                            "key": "c",
                            "text": "She has no comments about variable names",
                        },
                    ]
                },
                "correct_answer": "a",
                "explanation": "Ana makes three suggestions: extract logic into a helper, rename the variable, and move the validation.",
                "translations": {
                    "es": {
                        "question": "¿Qué es verdad sobre la revisión de PR de Ana?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Hace tres sugerencias sobre la calidad del código",
                                },
                                {
                                    "key": "b",
                                    "text": "Quiere eliminar la función por completo",
                                },
                                {
                                    "key": "c",
                                    "text": "No comenta nada sobre los nombres de las variables",
                                },
                            ]
                        },
                    }
                },
            },
        ],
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
            # correct A and B — restructured: A captures both facts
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
        "Debugging": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "trace",
                "options": {
                    "word_type": "verb",
                    "meaning": "To follow the path of an error through the code.",
                    "example": "I am tracing the error through the flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "rastrear / seguir",
                            "meaning": "Seguir el camino de un error a través del código.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "reproduce",
                "options": {
                    "word_type": "verb",
                    "meaning": "To make the error happen again on purpose.",
                    "example": "I am trying to reproduce the bug.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "reproducir",
                            "meaning": "Hacer que el error ocurra de nuevo a propósito.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "log",
                "options": {
                    "word_type": "verb",
                    "meaning": "To print information to the console to understand what is happening.",
                    "example": "I am logging the response to see what the API returns.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "loggear / registrar",
                            "meaning": "Imprimir información en la consola para entender lo que ocurre.",
                        }
                    }
                },
            },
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
                "order_index": 6.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am trying to reproduce the bug.",
                "translations": {},
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am trying to _____ the bug.",
                "correct_answer": "reproduce",
                "translations": {"es": {"question": "I am trying to _____ the bug."}},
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
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "question": "narrow down",
                "options": {
                    "word_type": "phrase",
                    "meaning": "To reduce the possible causes of a problem.",
                    "example": "I am trying to narrow down the cause.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "acotar / reducir",
                            "meaning": "Reducir las posibles causas de un problema.",
                        }
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "question": "isolate",
                "options": {
                    "word_type": "verb",
                    "meaning": "To find the exact part of the code causing the problem.",
                    "example": "I need to isolate this function to test it.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "aislar",
                            "meaning": "Encontrar la parte exacta del código que causa el problema.",
                        }
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "question": "seem",
                "options": {
                    "word_type": "verb",
                    "meaning": "To appear to be something without being certain.",
                    "example": "The problem seems to be in the middleware.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "parecer",
                            "meaning": "Dar la impresión de ser algo sin estar seguro.",
                        }
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am _____ the response to see what the API returns.",
                "correct_answer": "logging",
                "translations": {
                    "es": {
                        "question": "I am _____ the response to see what the API returns."
                    }
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am not sure _____ the problem is.",
                "correct_answer": "where",
                "translations": {
                    "es": {"question": "I am not sure _____ the problem is."}
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "The error _____ to be in the middleware.",
                "options": {
                    "options": [
                        {"key": "a", "text": "seems"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "looks"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Seems to be" expresses uncertainty; "is" states a fact you cannot confirm yet.',
                "translations": {
                    "es": {
                        "question": "The error _____ to be in the middleware.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "seems"},
                                {"key": "b", "text": "is"},
                                {"key": "c", "text": "looks"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "Language for debugging",
                "content": "Use different phrases depending on what stage of debugging you are in.",
                "options": {
                    "examples": [
                        {
                            "sentence": "The error message says the token is null.",
                            "note": "reading the error",
                        },
                        {
                            "sentence": "The stack trace shows the error is in the auth module.",
                            "note": "reading the error",
                        },
                        {
                            "sentence": "I am trying to reproduce the bug.",
                            "note": "explaining what you are doing",
                        },
                        {
                            "sentence": "I am logging the response to see what the API returns.",
                            "note": "explaining what you are doing",
                        },
                        {
                            "sentence": "I am not sure where the problem is. I am trying to narrow down the cause.",
                            "note": "when you cannot find it",
                        },
                        {
                            "sentence": "Can you take a look at this? I am stuck on this.",
                            "note": "asking for help",
                        },
                        {
                            "sentence": "I found the problem. The token is null.",
                            "note": "when you find it",
                        },
                        {
                            "sentence": "This function is returning undefined instead of an array.",
                            "note": "describing the root cause",
                        },
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Vocabulario para depurar errores",
                        "content": "Usa frases diferentes según en qué etapa del debugging te encuentres.",
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I am trying to _____ down the cause.",
                "correct_answer": "narrow",
                "translations": {
                    "es": {"question": "I am trying to _____ down the cause."}
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can you take a _____ at this?",
                "correct_answer": "look",
                "translations": {"es": {"question": "Can you take a _____ at this?"}},
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ the problem. The token is null.",
                "correct_answer": "found",
                "translations": {
                    "es": {"question": "I _____ the problem. The token is null."}
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This function is returning _____ instead of an array.",
                "correct_answer": "undefined",
                "translations": {
                    "es": {
                        "question": "This function is returning _____ instead of an array."
                    }
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I cannot _____ it consistently.",
                "options": {
                    "options": [
                        {"key": "a", "text": "reproduce"},
                        {"key": "b", "text": "reproducing"},
                        {"key": "c", "text": "reproduced"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'After "cannot", use the base form: "reproduce".',
                "translations": {
                    "es": {
                        "question": "I cannot _____ it consistently.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "reproduce"},
                                {"key": "b", "text": "reproducing"},
                                {"key": "c", "text": "reproduced"},
                            ]
                        },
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
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I am trying to _____ the bug.",
                "correct_answer": "reproduce",
                "translations": {"es": {"question": "I am trying to _____ the bug."}},
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "The problem _____ to be in the middleware.",
                "correct_answer": "seems",
                "translations": {
                    "es": {"question": "The problem _____ to be in the middleware."}
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "I _____ the problem. The token is null.",
                "correct_answer": "found",
                "translations": {
                    "es": {"question": "I _____ the problem. The token is null."}
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "The stack trace shows the error is in the auth module.",
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am not sure where the problem is.",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Can you take a look at this?",
                "translations": {},
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I found the problem. The token is null.",
                "translations": {},
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: reproduce",
                "options": {
                    "words": ["trying", "I", "reproduce", "am", "to", "bug", "the"]
                },
                "correct_answer": "I am trying to reproduce the bug.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: reproduce"
                    }
                },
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
            # original had 2-sentence answer; replaced with a single clean sentence
            {
                "order_index": 31.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: found",
                "options": {
                    "words": ["I", "found", "the", "problem", "in", "the", "middleware"]
                },
                "correct_answer": "I found the problem in the middleware.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: found"
                    }
                },
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I am try to reproduce the bug.",
                "correct_answer": "I am trying to reproduce the bug.",
                "explanation": 'Present continuous needs the -ing form: "am trying", not "am try".',
                "translations": {},
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "The stack trace show the error is in the auth module.",
                "correct_answer": "The stack trace shows the error is in the auth module.",
                "explanation": '"Stack trace" is third person singular, so use "shows" (with -s).',
                "translations": {},
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I founded the problem.",
                "correct_answer": "I found the problem.",
                "explanation": '"Find" is irregular. The past simple is "found", not "founded".',
                "translations": {},
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: logging",
                "content": "I am logging the response to see what the API returns.",
                "correct_answer": "i am logging the response to see what the api returns",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: narrow down",
                "content": "The error does not appear every time. I am trying to narrow down the cause.",
                "correct_answer": "the error does not appear every time i am trying to narrow down the cause",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 37.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: found the issue",
                "content": "I found the issue. This function is returning undefined instead of an array.",
                "correct_answer": "i found the issue this function is returning undefined instead of an array",
                "translations": {"es": {"question": "Lee la oración en voz alta."}},
            },
            {
                "order_index": 38.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Ask for help.",
                "content": "I do not know where the problem is.",
                "correct_answer": "I am not sure where the problem is. Can you take a look at this?",
                "explanation": 'Use "I am not sure" instead of "I do not know" and add "Can you take a look at this?" to ask for help.',
                "translations": {"es": {"question": "Pide ayuda."}},
            },
            {
                "order_index": 39.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Report the bug found.",
                "content": "The function does not return an array.",
                "correct_answer": "I found the issue. This function is returning undefined instead of an array.",
                "explanation": 'Start with "I found the issue." and describe the root cause using present continuous.',
                "translations": {"es": {"question": "Describe el bug encontrado."}},
            },
            {
                "order_index": 40.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "reproduce"},
                        {"key": "b", "text": "log"},
                        {"key": "c", "text": "narrow down"},
                        {"key": "d", "text": "deploy"},
                    ]
                },
                "correct_answer": "deploy",
                "explanation": "'Deploy' ships code to production; reproduce, log, and narrow down are all debugging actions.",
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "reproduce"},
                                {"key": "b", "text": "log"},
                                {"key": "c", "text": "narrow down"},
                                {"key": "d", "text": "deploy"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 41.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its definition.",
                "options": {
                    "pairs": [
                        {"left": "reproduce", "right": "make the error happen again"},
                        {"left": "log", "right": "print to console"},
                        {"left": "stack trace", "right": "shows where error happened"},
                        {"left": "isolate", "right": "find the exact cause"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada palabra con su definición."}
                },
            },
            # correct A and B — restructured: A captures the collaboration aspect
            {
                "order_index": 42.0,
                "type": ExerciseType.READING,
                "question": "What is true about the debugging process?",
                "content": "Carlos has a bug in the payment flow. The error message says the response is null. He is trying to reproduce the bug but it does not appear every time. He is logging the API response to see what it returns. The stack trace shows the error is somewhere in the middleware. He is not sure where exactly. He adds a breakpoint and traces the flow step by step. He cannot narrow it down. 'Can you take a look at this?' he asks Ana. Ana looks at the stack trace. 'I think I see it,' she says. 'This function is returning undefined instead of an object. The middleware is not handling it correctly.' Carlos finds the line. The function is missing a return statement.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "Carlos and Ana work together to find the problem",
                        },
                        {"key": "b", "text": "Carlos reproduces the bug easily"},
                        {"key": "c", "text": "The error is in the database connection"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "Carlos asks Ana for help and she identifies the root cause. The bug does not appear consistently and is in the middleware, not the database.",
                "translations": {
                    "es": {
                        "question": "¿Qué es verdad sobre el proceso de depuración?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Carlos y Ana trabajan juntos para encontrar el problema",
                                },
                                {
                                    "key": "b",
                                    "text": "Carlos reproduce el bug fácilmente",
                                },
                                {
                                    "key": "c",
                                    "text": "El error está en la conexión a la base de datos",
                                },
                            ]
                        },
                    }
                },
            },
        ],
    },
    "Asking basic information": {
        # ------------------------------------------------------------------
        # Lesson 1: Asking follow-up questions
        # ------------------------------------------------------------------
        "Asking follow-up questions": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "repeat",
                "options": {
                    "word_type": "verb",
                    "meaning": "To say something again.",
                    "example": "Sorry, can you repeat that?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "repetir",
                            "meaning": "Decir algo de nuevo.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Sorry, can you repeat that?",
                "translations": {},
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Sorry, can you _____ that?",
                "correct_answer": "repeat",
                "explanation": '"Repeat" means to say something again.',
                "translations": {"es": {"question": "Sorry, can you _____ that?"}},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "catch",
                "options": {
                    "word_type": "verb",
                    "meaning": "To hear and understand something.",
                    "example": "Sorry, I did not catch that.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "escuchar/entender",
                            "meaning": "Oír y entender algo.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "mean",
                "options": {
                    "word_type": "verb",
                    "meaning": "To have a particular sense or definition.",
                    "example": "What do you mean by microservices?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "significar / querer decir",
                            "meaning": "Tener un sentido o definición particular.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "example",
                "options": {
                    "word_type": "noun",
                    "meaning": "A specific case that illustrates something.",
                    "example": "Can you give me an example?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ejemplo",
                            "meaning": "Un caso concreto que ilustra algo.",
                        }
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "question": "saying",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Used to confirm your understanding.",
                    "example": "So you are saying the frontend calls the API directly?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "es decir / o sea",
                            "meaning": "Usado para confirmar tu comprensión.",
                        }
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "question": "same as",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Identical or equivalent to something else.",
                    "example": "Is that the same as a REST API?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "igual que / lo mismo que",
                            "meaning": "Idéntico o equivalente a otra cosa.",
                        }
                    }
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.THEORY,
                "question": "Keeping the conversation going",
                "content": "Use these phrases when you need to understand more clearly.",
                "options": {
                    "table": [
                        ["When you need to...", "Phrase"],
                        ["hear again", "Sorry, can you repeat that?"],
                        ["understand", "What do you mean by microservices?"],
                        ["hear differently", "Can you say that differently?"],
                        ["get an example", "Can you give me an example?"],
                        [
                            "confirm",
                            "So you are saying the frontend calls the API directly?",
                        ],
                        ["ask what happens", "And what happens if the API is down?"],
                    ],
                    "examples": [
                        {
                            "sentence": "Sorry, I did not catch that. Can you say it again?"
                        },
                        {"sentence": "What do you mean by microservices?"},
                        {"sentence": "Is that the same as a REST API?"},
                        {
                            "sentence": "So you are saying the frontend never calls the database directly?"
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Mantener la conversacion activa",
                        "content": "Usa estas frases cuando necesitas entender algo con mas claridad.",
                        "options": {
                            "table": [
                                ["Cuando necesitas...", "Frase"],
                                ["escuchar de nuevo", "Sorry, can you repeat that?"],
                                ["entender", "What do you mean by microservices?"],
                                [
                                    "escuchar de otra manera",
                                    "Can you say that differently?",
                                ],
                                ["obtener un ejemplo", "Can you give me an example?"],
                                [
                                    "confirmar",
                                    "So you are saying the frontend calls the API directly?",
                                ],
                                [
                                    "preguntar que pasa",
                                    "And what happens if the API is down?",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "What do you _____ by microservices?",
                "options": {
                    "options": [
                        {"key": "a", "text": "say"},
                        {"key": "b", "text": "mean"},
                        {"key": "c", "text": "tell"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Mean" is the correct verb: "What do you mean by X?" asks for the definition of X.',
                "translations": {
                    "es": {
                        "question": "What do you _____ by microservices?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "say"},
                                {"key": "b", "text": "mean"},
                                {"key": "c", "text": "tell"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: example",
                "options": {"words": ["give", "Can", "me", "you", "an", "example?"]},
                "correct_answer": "Can you give me an example?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: example"
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Sorry, I did not _____ that. Can you say it again?",
                "correct_answer": "catch",
                "explanation": '"Catch" means to hear and understand something.',
                "translations": {
                    "es": {
                        "question": "Sorry, I did not _____ that. Can you say it again?"
                    }
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "So you are _____ the frontend calls the API directly?",
                "content": "So you are saying the frontend calls the API directly?",
                "correct_answer": "saying",
                "explanation": 'You hear "So you are saying the frontend calls the API directly?"',
                "translations": {
                    "es": {
                        "question": "So you are _____ the frontend calls the API directly?"
                    }
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: same as a REST API",
                "content": "Is that the same as a REST API?",
                "correct_answer": "is that the same as a rest api",
                "translations": {
                    "es": {"question": "Lee en voz alta: same as a REST API"}
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "And what _____ if the API is down?",
                "options": {
                    "options": [
                        {"key": "a", "text": "happen"},
                        {"key": "b", "text": "happens"},
                        {"key": "c", "text": "happening"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "happens" (third person singular) with "what".',
                "translations": {
                    "es": {
                        "question": "And what _____ if the API is down?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "happen"},
                                {"key": "b", "text": "happens"},
                                {"key": "c", "text": "happening"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: mean by",
                "options": {
                    "words": ["mean", "what", "you", "do", "by", "microservices?"]
                },
                "correct_answer": "What do you mean by microservices?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: mean by"
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Is that the _____ as a REST API?",
                "correct_answer": "same",
                "explanation": '"The same as" means identical or equivalent to something else.',
                "translations": {
                    "es": {"question": "Is that the _____ as a REST API?"}
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Sorry, I did not catch that. Can you say it again?",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "What do you mean microservices?",
                "correct_answer": "What do you mean by microservices?",
                "explanation": 'Use "by" after "mean" to introduce the topic: "What do you mean by X?"',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: what happens if the API is down",
                "content": "And what happens if the API is down?",
                "correct_answer": "and what happens if the api is down",
                "translations": {
                    "es": {
                        "question": "Lee en voz alta: what happens if the API is down"
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.FILL_GAP,
                "question": "So you are _____ the frontend calls the API directly?",
                "correct_answer": "saying",
                "explanation": '"So you are saying..." confirms your understanding of what someone just said.',
                "translations": {
                    "es": {
                        "question": "So you are _____ the frontend calls the API directly?"
                    }
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Sorry, can you _____ that differently?",
                "content": "Sorry, can you say that differently?",
                "correct_answer": "say",
                "explanation": 'You hear "Sorry, can you say that differently?"',
                "translations": {
                    "es": {"question": "Sorry, can you _____ that differently?"}
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite as a follow-up question.",
                "content": "I do not understand microservices.",
                "correct_answer": "What do you mean by microservices? Can you give me an example?",
                "explanation": "Ask for the meaning first, then an example.",
                "translations": {
                    "es": {"question": "Reescribe como una pregunta de seguimiento."}
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: did not catch",
                "options": {"words": ["catch", "I", "did", "not", "that.", "Sorry,"]},
                "correct_answer": "Sorry, I did not catch that.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: did not catch"
                    }
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "So you are say the frontend calls the API directly?",
                "correct_answer": "So you are saying the frontend calls the API directly?",
                "explanation": 'After "are", use the -ing form: "saying".',
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Can you give me an example?",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "repeat"},
                        {"key": "b", "text": "catch"},
                        {"key": "c", "text": "mean"},
                        {"key": "d", "text": "deploy"},
                    ]
                },
                "correct_answer": "deploy",
                "explanation": '"Deploy" is a technical action. The others are verbs used to keep a conversation going.',
                "translations": {
                    "es": {
                        "question": "¿Que palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "repeat"},
                                {"key": "b", "text": "catch"},
                                {"key": "c", "text": "mean"},
                                {"key": "d", "text": "deploy"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each phrase with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "repeat", "right": "say again"},
                        {"left": "catch", "right": "hear and understand"},
                        {"left": "mean", "right": "have a definition"},
                        {"left": "same as", "right": "equivalent to"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada frase con su significado."}
                },
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.READING,
                "question": "What is true about Carlos in this conversation?",
                "content": "Carlos is in his first week. A senior developer is explaining the architecture. She says the frontend calls a microservice that connects to the database. Carlos does not understand. 'Sorry, can you repeat that?' he asks. She repeats it. 'What do you mean by microservice?' Carlos asks. 'Is that the same as a REST API?' She gives him an example. 'So you are saying the frontend never calls the database directly?' Carlos asks. 'Exactly,' she says. 'And what happens if the microservice is down?' Carlos asks. 'Good question,' she says.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "He asks multiple questions and confirms his understanding",
                        },
                        {
                            "key": "b",
                            "text": "He understands everything the first time",
                        },
                        {
                            "key": "c",
                            "text": "He stays silent when he does not understand",
                        },
                    ]
                },
                "correct_answer": "a",
                "explanation": "Carlos asks to repeat, asks for definitions, confirms understanding ('So you are saying...'), and asks what happens next.",
                "translations": {
                    "es": {
                        "question": "¿Que es cierto sobre Carlos en esta conversacion?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Hace varias preguntas y confirma su comprension",
                                },
                                {"key": "b", "text": "Entiende todo a la primera"},
                                {
                                    "key": "c",
                                    "text": "Se queda en silencio cuando no entiende",
                                },
                            ]
                        },
                    }
                },
            },
        ],
        # ------------------------------------------------------------------
        # Lesson 2: Asking about processes
        # ------------------------------------------------------------------
        "Asking about processes": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "process",
                "options": {
                    "word_type": "noun",
                    "meaning": "A set of steps to complete something.",
                    "example": "What is the process for opening a ticket?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "proceso",
                            "meaning": "Un conjunto de pasos para completar algo.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "approval",
                "options": {
                    "word_type": "noun",
                    "meaning": "Permission from someone to proceed.",
                    "example": "Do I need approval before I merge?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "aprobacion",
                            "meaning": "Permiso de alguien para continuar.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "merge",
                "options": {
                    "word_type": "verb",
                    "meaning": "To combine a branch into main.",
                    "example": "Do I need approval before I merge?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "fusionar",
                            "meaning": "Combinar una rama en main.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "access",
                "options": {
                    "word_type": "noun",
                    "meaning": "Permission to use a system or repository.",
                    "example": "Who do I talk to about access to the repository?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "acceso",
                            "meaning": "Permiso para usar un sistema o repositorio.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "in review",
                "options": {
                    "word_type": "phrase",
                    "meaning": "The status of a ticket waiting to be checked.",
                    "example": "Do I move it to in review?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "en revision",
                            "meaning": "El estado de un ticket que esta esperando ser revisado.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "talk to",
                "options": {
                    "word_type": "phrase",
                    "meaning": "To contact the right person about something.",
                    "example": "Who do I talk to about the deployment process?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hablar con",
                            "meaning": "Contactar a la persona correcta sobre algo.",
                        }
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.THEORY,
                "question": "Asking about processes",
                "content": "Use these question patterns to find out how things work on your team.",
                "options": {
                    "table": [
                        ["Pattern", "Example"],
                        ["How does...?", "How does the code review process work here?"],
                        [
                            "How long does...?",
                            "How long does a PR review usually take?",
                        ],
                        [
                            "Who do I talk to...?",
                            "Who do I talk to about access to the repository?",
                        ],
                        [
                            "What is the process for...?",
                            "What is the process for opening a ticket?",
                        ],
                        [
                            "What happens after...?",
                            "What happens after I finish a ticket?",
                        ],
                        ["Do I need...?", "Do I need approval before I merge?"],
                    ],
                    "examples": [
                        {"sentence": "How does the code review process work here?"},
                        {"sentence": "Do I need approval before I merge?"},
                        {
                            "sentence": "Who is the right person to ask about deployments?"
                        },
                        {"sentence": "Do I move it to in review?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Preguntar sobre procesos",
                        "content": "Usa estos patrones de preguntas para entender como funcionan las cosas en tu equipo.",
                        "options": {
                            "table": [
                                ["Patron", "Ejemplo"],
                                [
                                    "How does...?",
                                    "How does the code review process work here?",
                                ],
                                [
                                    "How long does...?",
                                    "How long does a PR review usually take?",
                                ],
                                [
                                    "Who do I talk to...?",
                                    "Who do I talk to about access to the repository?",
                                ],
                                [
                                    "What is the process for...?",
                                    "What is the process for opening a ticket?",
                                ],
                                [
                                    "What happens after...?",
                                    "What happens after I finish a ticket?",
                                ],
                                ["Do I need...?", "Do I need approval before I merge?"],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "What is the _____ for opening a ticket?",
                "correct_answer": "process",
                "explanation": '"Process" means a set of steps to complete something.',
                "translations": {
                    "es": {"question": "What is the _____ for opening a ticket?"}
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What is the process for opening a ticket?",
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Who do I _____ to about access to the repository?",
                "options": {
                    "options": [
                        {"key": "a", "text": "speak"},
                        {"key": "b", "text": "talk"},
                        {"key": "c", "text": "tell"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Talk to" is the correct phrase for contacting someone about something.',
                "translations": {
                    "es": {
                        "question": "Who do I _____ to about access to the repository?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "speak"},
                                {"key": "b", "text": "talk"},
                                {"key": "c", "text": "tell"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: code review process",
                "options": {
                    "words": [
                        "does",
                        "How",
                        "code",
                        "the",
                        "review",
                        "work",
                        "process",
                        "here?",
                    ]
                },
                "correct_answer": "How does the code review process work here?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: code review process"
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Do I need _____ before I merge?",
                "correct_answer": "approval",
                "explanation": '"Approval" means permission from someone to proceed.',
                "translations": {"es": {"question": "Do I need _____ before I merge?"}},
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Who is the right _____ to ask about the deployment process?",
                "content": "Who is the right person to ask about the deployment process?",
                "correct_answer": "person",
                "explanation": 'You hear "Who is the right person to ask about the deployment process?"',
                "translations": {
                    "es": {
                        "question": "Who is the right _____ to ask about the deployment process?"
                    }
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: how long does a PR review take",
                "content": "How long does a PR review usually take?",
                "correct_answer": "how long does a pr review usually take",
                "translations": {
                    "es": {
                        "question": "Lee en voz alta: how long does a PR review take"
                    }
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "What _____ after I finish a ticket?",
                "options": {
                    "options": [
                        {"key": "a", "text": "happen"},
                        {"key": "b", "text": "happens"},
                        {"key": "c", "text": "is happening"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "happens" (present simple, third person singular) for a general process.',
                "translations": {
                    "es": {
                        "question": "What _____ after I finish a ticket?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "happen"},
                                {"key": "b", "text": "happens"},
                                {"key": "c", "text": "is happening"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: in review",
                "options": {"words": ["I", "do", "to", "move", "it", "in", "review?"]},
                "correct_answer": "Do I move it to in review?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: in review"
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Who do I talk to about _____ to the repository?",
                "correct_answer": "access",
                "explanation": '"Access" means permission to use a system or repository.',
                "translations": {
                    "es": {
                        "question": "Who do I talk to about _____ to the repository?"
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Do I need approval before I merge?",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "How the code review process works here?",
                "correct_answer": "How does the code review process work here?",
                "explanation": 'Use "does" after "How" to form a question in the present simple.',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: who do I talk to about deployments",
                "content": "Who do I talk to about the deployment process?",
                "correct_answer": "who do i talk to about the deployment process",
                "translations": {
                    "es": {
                        "question": "Lee en voz alta: who do I talk to about deployments"
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.FILL_GAP,
                "question": "How long does a PR review usually _____?",
                "correct_answer": "take",
                "explanation": '"How long does it take?" asks about the duration of a process.',
                "translations": {
                    "es": {"question": "How long does a PR review usually _____?"}
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "What _____ after I finish a ticket?",
                "content": "What happens after I finish a ticket?",
                "correct_answer": "happens",
                "explanation": 'You hear "What happens after I finish a ticket?"',
                "translations": {
                    "es": {"question": "What _____ after I finish a ticket?"}
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite as a process question.",
                "content": "I do not know the process for opening a ticket.",
                "correct_answer": "What is the process for opening a ticket?",
                "explanation": 'Use "What is the process for...?" to ask about a procedure.',
                "translations": {
                    "es": {"question": "Reescribe como una pregunta sobre procesos."}
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: right person to ask",
                "options": {
                    "words": [
                        "right",
                        "Who",
                        "person",
                        "is",
                        "ask",
                        "the",
                        "to",
                        "about",
                        "deployments?",
                    ]
                },
                "correct_answer": "Who is the right person to ask about deployments?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: right person to ask"
                    }
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Do I need approval before I will merge?",
                "correct_answer": "Do I need approval before I merge?",
                "explanation": 'After "before", use the base verb without "will".',
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What happens after I finish a ticket? Do I move it to in review?",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "process"},
                        {"key": "b", "text": "approval"},
                        {"key": "c", "text": "access"},
                        {"key": "d", "text": "stack"},
                    ]
                },
                "correct_answer": "stack",
                "explanation": '"Stack" is a technical term. The others are related to processes and permissions.',
                "translations": {
                    "es": {
                        "question": "¿Que palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "process"},
                                {"key": "b", "text": "approval"},
                                {"key": "c", "text": "access"},
                                {"key": "d", "text": "stack"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "process", "right": "steps to complete something"},
                        {"left": "approval", "right": "permission to proceed"},
                        {"left": "merge", "right": "combine branches"},
                        {"left": "in review", "right": "waiting to be checked"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada palabra con su significado."}
                },
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.READING,
                "question": "What is true about Maria's first week?",
                "content": "It is Maria's first week on the team. She finishes her first ticket and does not know what to do next. 'What is the process for opening a new ticket?' she asks her team lead. 'We use Jira,' he says. 'And what happens after I finish a ticket? Do I move it to in review?' 'Yes,' he says, 'and then you open a PR.' 'Do I need approval before I merge?' Maria asks. 'Yes, you need two approvals.' 'How long does a PR review usually take?' 'One or two days,' he says. 'And who do I talk to about access to the staging environment?' 'Talk to Carlos. He manages the infrastructure.'",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "She needs two approvals and uses Jira for tickets",
                        },
                        {
                            "key": "b",
                            "text": "She already has access to the staging environment",
                        },
                        {"key": "c", "text": "She asks only one question"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "The team lead says she needs two approvals. Maria uses Jira for tickets.",
                "translations": {
                    "es": {
                        "question": "¿Que es cierto sobre la primera semana de Maria?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Necesita dos aprobaciones y usa Jira para los tickets",
                                },
                                {
                                    "key": "b",
                                    "text": "Ya tiene acceso al entorno de staging",
                                },
                                {"key": "c", "text": "Solo hace una pregunta"},
                            ]
                        },
                    }
                },
            },
        ],
        # ------------------------------------------------------------------
        # Lesson 3: Asking about tools and systems
        # ------------------------------------------------------------------
        "Asking about tools and systems": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "branching strategy",
                "options": {
                    "word_type": "noun",
                    "meaning": "The rules a team follows for creating and naming branches.",
                    "example": "What is the branching strategy here?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "estrategia de ramas",
                            "meaning": "Las reglas que sigue el equipo para crear y nombrar ramas.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "staging environment",
                "options": {
                    "word_type": "noun",
                    "meaning": "A copy of production used for testing before release.",
                    "example": "Do we have a staging environment?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "entorno de staging",
                            "meaning": "Una copia de produccion usada para probar antes del lanzamiento.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "environment variables",
                "options": {
                    "word_type": "noun",
                    "meaning": "Configuration values stored outside the code.",
                    "example": "Where do I find the environment variables?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "variables de entorno",
                            "meaning": "Valores de configuracion almacenados fuera del codigo.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "monitoring",
                "options": {
                    "word_type": "noun",
                    "meaning": "Tools that track the health and performance of a system.",
                    "example": "What tool do we use for monitoring?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "monitorizacion",
                            "meaning": "Herramientas que rastrean la salud y el rendimiento de un sistema.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "style guide",
                "options": {
                    "word_type": "noun",
                    "meaning": "Rules for how code should be written and formatted.",
                    "example": "Is there a style guide for the code?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "guia de estilo",
                            "meaning": "Reglas sobre como se debe escribir y formatear el codigo.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "design system",
                "options": {
                    "word_type": "noun",
                    "meaning": "A library of reusable UI components and standards.",
                    "example": "Do we have a design system?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "sistema de diseno",
                            "meaning": "Una biblioteca de componentes de UI reutilizables y estandares.",
                        }
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.THEORY,
                "question": "Asking about tools",
                "content": "Use these question patterns to find out about the tools and systems your team uses.",
                "options": {
                    "table": [
                        ["Pattern", "Example"],
                        [
                            "Where do I find...?",
                            "Where do I find the API documentation?",
                        ],
                        ["Do we use...?", "Do we use Jira or Linear for tickets?"],
                        ["Do we have...?", "Do we have a staging environment?"],
                        ["What is the...?", "What is the branching strategy here?"],
                        [
                            "What tool do we use for...?",
                            "What tool do we use for monitoring?",
                        ],
                        ["Is there a...?", "Is there a style guide for the code?"],
                    ],
                    "examples": [
                        {"sentence": "Where do I find the environment variables?"},
                        {"sentence": "Do we have a design system?"},
                        {"sentence": "What is the branching strategy here?"},
                        {"sentence": "Is there a style guide for the code?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Preguntar sobre herramientas",
                        "content": "Usa estos patrones de preguntas para conocer las herramientas y sistemas de tu equipo.",
                        "options": {
                            "table": [
                                ["Patron", "Ejemplo"],
                                [
                                    "Where do I find...?",
                                    "Where do I find the API documentation?",
                                ],
                                [
                                    "Do we use...?",
                                    "Do we use Jira or Linear for tickets?",
                                ],
                                ["Do we have...?", "Do we have a staging environment?"],
                                [
                                    "What is the...?",
                                    "What is the branching strategy here?",
                                ],
                                [
                                    "What tool do we use for...?",
                                    "What tool do we use for monitoring?",
                                ],
                                [
                                    "Is there a...?",
                                    "Is there a style guide for the code?",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Where do I find the API _____?",
                "correct_answer": "documentation",
                "explanation": '"API documentation" describes how to use an API.',
                "translations": {"es": {"question": "Where do I find the API _____?"}},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Do we use Jira or Linear for tickets?",
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "What is the _____ strategy here?",
                "options": {
                    "options": [
                        {"key": "a", "text": "merge"},
                        {"key": "b", "text": "branching"},
                        {"key": "c", "text": "deploy"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Branching strategy" refers to the rules for creating and naming branches.',
                "translations": {
                    "es": {
                        "question": "What is the _____ strategy here?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "merge"},
                                {"key": "b", "text": "branching"},
                                {"key": "c", "text": "deploy"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: staging environment",
                "options": {
                    "words": ["we", "Do", "a", "have", "staging", "environment?"]
                },
                "correct_answer": "Do we have a staging environment?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: staging environment"
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Where do I find the environment _____?",
                "correct_answer": "variables",
                "explanation": '"Environment variables" are configuration values stored outside the code.',
                "translations": {
                    "es": {"question": "Where do I find the environment _____?"}
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "What _____ do we use for monitoring?",
                "content": "What tool do we use for monitoring?",
                "correct_answer": "tool",
                "explanation": 'You hear "What tool do we use for monitoring?"',
                "translations": {
                    "es": {"question": "What _____ do we use for monitoring?"}
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: is there a style guide",
                "content": "Is there a style guide for the code?",
                "correct_answer": "is there a style guide for the code",
                "translations": {
                    "es": {"question": "Lee en voz alta: is there a style guide"}
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ there a design system?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Are"},
                        {"key": "b", "text": "Do"},
                        {"key": "c", "text": "Is"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Use "Is there" for singular nouns and uncountable nouns.',
                "translations": {
                    "es": {
                        "question": "_____ there a design system?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Are"},
                                {"key": "b", "text": "Do"},
                                {"key": "c", "text": "Is"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: branching strategy",
                "options": {
                    "words": ["branching", "What", "the", "is", "strategy", "here?"]
                },
                "correct_answer": "What is the branching strategy here?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: branching strategy"
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Do we use Jira or Linear for _____?",
                "correct_answer": "tickets",
                "explanation": "Teams use tools like Jira or Linear to track and manage tickets.",
                "translations": {
                    "es": {"question": "Do we use Jira or Linear for _____?"}
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Where do I find the environment variables?",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Where I find the API documentation?",
                "correct_answer": "Where do I find the API documentation?",
                "explanation": 'Use "do" before "I" to form a question in the present simple.',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: what tool do we use for monitoring",
                "content": "What tool do we use for monitoring?",
                "correct_answer": "what tool do we use for monitoring",
                "translations": {
                    "es": {
                        "question": "Lee en voz alta: what tool do we use for monitoring"
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Is there a _____ guide for the code?",
                "correct_answer": "style",
                "explanation": 'A "style guide" gives rules for how code should be written.',
                "translations": {
                    "es": {"question": "Is there a _____ guide for the code?"}
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Do we have a _____ environment?",
                "content": "Do we have a staging environment?",
                "correct_answer": "staging",
                "explanation": 'You hear "Do we have a staging environment?"',
                "translations": {"es": {"question": "Do we have a _____ environment?"}},
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite as a question about tools.",
                "content": "I do not know the branching strategy.",
                "correct_answer": "What is the branching strategy here?",
                "explanation": 'Use "What is the...?" to ask about a tool or system.',
                "translations": {
                    "es": {
                        "question": "Reescribe como una pregunta sobre herramientas."
                    }
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: environment variables",
                "options": {
                    "words": [
                        "find",
                        "Where",
                        "the",
                        "do",
                        "I",
                        "variables",
                        "environment?",
                    ]
                },
                "correct_answer": "Where do I find the environment variables?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: environment variables"
                    }
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Do we have design system?",
                "correct_answer": "Do we have a design system?",
                "explanation": 'Use the article "a" before "design system" (singular countable noun).',
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Is there a style guide for the code?",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "monitoring"},
                        {"key": "b", "text": "staging environment"},
                        {"key": "c", "text": "style guide"},
                        {"key": "d", "text": "sprint"},
                    ]
                },
                "correct_answer": "sprint",
                "explanation": '"Sprint" is a process term. The others are tools or technical systems.',
                "translations": {
                    "es": {
                        "question": "¿Que palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "monitoring"},
                                {"key": "b", "text": "staging environment"},
                                {"key": "c", "text": "style guide"},
                                {"key": "d", "text": "sprint"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each term with its definition.",
                "options": {
                    "pairs": [
                        {"left": "branching strategy", "right": "rules for branches"},
                        {
                            "left": "staging environment",
                            "right": "testing before production",
                        },
                        {
                            "left": "environment variables",
                            "right": "config outside the code",
                        },
                        {"left": "design system", "right": "reusable UI components"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada termino con su definicion."}
                },
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.READING,
                "question": "What is true about Ana's first day?",
                "content": "Ana is a new frontend developer. On her first day she has a lot of questions. 'Do we use Jira or Linear for tickets?' she asks. 'We use Jira,' her team lead says. 'Where do I find the API documentation?' 'It is in Notion,' he says. 'Do we have a staging environment?' 'Yes, there are two: staging and QA.' 'What is the branching strategy here?' 'We use Git Flow,' he says. 'Is there a style guide for the code?' 'Yes, it is in the repository. And we have a design system in Figma.' Ana writes everything down. 'One more question: where do I find the environment variables?' 'In the team Notion page,' he says. 'Everything is there.'",
                "options": {
                    "options": [
                        {"key": "a", "text": "The team uses Linear for tickets"},
                        {
                            "key": "b",
                            "text": "There are two testing environments and the style guide is in the repository",
                        },
                        {
                            "key": "c",
                            "text": "The environment variables are stored in GitHub",
                        },
                    ]
                },
                "correct_answer": "b",
                "explanation": "The team lead says there are two environments: staging and QA. The style guide is in the repository.",
                "translations": {
                    "es": {
                        "question": "¿Que es cierto sobre el primer dia de Ana?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "El equipo usa Linear para los tickets",
                                },
                                {
                                    "key": "b",
                                    "text": "Hay dos entornos de prueba y la guia de estilo esta en el repositorio",
                                },
                                {
                                    "key": "c",
                                    "text": "Las variables de entorno estan en GitHub",
                                },
                            ]
                        },
                    }
                },
            },
        ],
        # ------------------------------------------------------------------
        # Lesson 4: When you don't understand
        # ------------------------------------------------------------------
        "When you don't understand": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "follow",
                "options": {
                    "word_type": "verb",
                    "meaning": "To understand what someone is saying.",
                    "example": "Sorry, I do not follow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "seguir / entender",
                            "meaning": "Entender lo que alguien esta diciendo.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "differently",
                "options": {
                    "word_type": "adverb",
                    "meaning": "In another way.",
                    "example": "Can you say that differently?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "de otra manera",
                            "meaning": "De una forma diferente.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "acronym",
                "options": {
                    "word_type": "noun",
                    "meaning": "An abbreviation made from the first letters of words.",
                    "example": "What does that acronym stand for?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "acronimo",
                            "meaning": "Una abreviatura formada por las primeras letras de varias palabras.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "stand for",
                "options": {
                    "word_type": "phrase",
                    "meaning": "What an acronym or abbreviation means.",
                    "example": "What does CI stand for?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "significar / representar",
                            "meaning": "Lo que significa un acronimo o abreviatura.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "context",
                "options": {
                    "word_type": "noun",
                    "meaning": "The situation in which a word or phrase is used.",
                    "example": "What does idempotent mean in this context?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "contexto",
                            "meaning": "La situacion en la que se usa una palabra o frase.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "correctly",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Without mistakes, accurately.",
                    "example": "So if I understand correctly, the service sends the request.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "correctamente",
                            "meaning": "Sin errores, con precision.",
                        }
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.THEORY,
                "question": "Language for navigating confusion",
                "content": "Use these phrases when you do not understand something in a technical conversation.",
                "options": {
                    "table": [
                        ["Situation", "Phrase"],
                        ["You do not follow", "Sorry, I do not follow."],
                        ["You are not sure", "I am not sure I understand."],
                        ["You need it again", "Can you explain that again?"],
                        ["You need it differently", "Can you say that differently?"],
                        [
                            "You need a definition",
                            "What does idempotent mean in this context?",
                        ],
                        ["You need an acronym", "What does that acronym stand for?"],
                        [
                            "You are confirming",
                            "So if I understand correctly, the service sends the request?",
                        ],
                    ],
                    "examples": [
                        {
                            "sentence": "Sorry, I do not follow. Can you explain that again?"
                        },
                        {"sentence": "What does ETL stand for?"},
                        {"sentence": "Can you show me an example?"},
                        {"sentence": "Are you saying the function runs twice?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Expresiones para navegar la confusion",
                        "content": "Usa estas frases cuando no entiendes algo en una conversacion tecnica.",
                        "options": {
                            "table": [
                                ["Situacion", "Frase"],
                                ["No sigues", "Sorry, I do not follow."],
                                ["No estas seguro", "I am not sure I understand."],
                                [
                                    "Necesitas que lo repitan",
                                    "Can you explain that again?",
                                ],
                                [
                                    "Necesitas que lo digan diferente",
                                    "Can you say that differently?",
                                ],
                                [
                                    "Necesitas una definicion",
                                    "What does idempotent mean in this context?",
                                ],
                                [
                                    "Necesitas un acronimo",
                                    "What does that acronym stand for?",
                                ],
                                [
                                    "Estas confirmando",
                                    "So if I understand correctly, the service sends the request?",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Sorry, I do not _____.",
                "correct_answer": "follow",
                "explanation": '"Follow" here means to understand what someone is saying.',
                "translations": {"es": {"question": "Sorry, I do not _____."}},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Sorry, I do not follow. Can you explain that again?",
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Can you say that _____?",
                "options": {
                    "options": [
                        {"key": "a", "text": "different"},
                        {"key": "b", "text": "differently"},
                        {"key": "c", "text": "difference"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Differently" is the adverb form. Use adverbs to modify verbs like "say".',
                "translations": {
                    "es": {
                        "question": "Can you say that _____?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "different"},
                                {"key": "b", "text": "differently"},
                                {"key": "c", "text": "difference"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: idempotent in this context",
                "options": {
                    "words": [
                        "mean",
                        "does",
                        "idempotent",
                        "What",
                        "context",
                        "this",
                        "in?",
                    ]
                },
                "correct_answer": "What does idempotent mean in this context?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: idempotent in this context"
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "What does that _____ stand for?",
                "correct_answer": "acronym",
                "explanation": 'An "acronym" is an abbreviation made from the first letters of words, like CI or PR.',
                "translations": {"es": {"question": "What does that _____ stand for?"}},
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "So if I understand _____, the service sends the request?",
                "content": "So if I understand correctly, the service sends the request?",
                "correct_answer": "correctly",
                "explanation": 'You hear "So if I understand correctly, the service sends the request?"',
                "translations": {
                    "es": {
                        "question": "So if I understand _____, the service sends the request?"
                    }
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: can you show me an example",
                "content": "Can you show me an example?",
                "correct_answer": "can you show me an example",
                "translations": {
                    "es": {"question": "Lee en voz alta: can you show me an example"}
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Are you _____ the function runs twice?",
                "options": {
                    "options": [
                        {"key": "a", "text": "tell"},
                        {"key": "b", "text": "said"},
                        {"key": "c", "text": "saying"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Are you saying...?" uses the present continuous to confirm what someone just said.',
                "translations": {
                    "es": {
                        "question": "Are you _____ the function runs twice?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "tell"},
                                {"key": "b", "text": "said"},
                                {"key": "c", "text": "saying"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: not sure I understand",
                "options": {"words": ["sure", "not", "I", "understand.", "am", "I"]},
                "correct_answer": "I am not sure I understand.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: not sure I understand"
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Can you _____ that differently?",
                "correct_answer": "say",
                "explanation": '"Can you say that differently?" asks someone to explain in a different way.',
                "translations": {"es": {"question": "Can you _____ that differently?"}},
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What does that acronym stand for?",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Sorry, I do not following.",
                "correct_answer": "Sorry, I do not follow.",
                "explanation": 'After "do not", use the base verb without -ing: "follow".',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: if I understand correctly",
                "content": "So if I understand correctly, the service sends the request and waits for the response?",
                "correct_answer": "so if i understand correctly the service sends the request and waits for the response",
                "translations": {
                    "es": {"question": "Lee en voz alta: if I understand correctly"}
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.FILL_GAP,
                "question": "So if I understand _____, the service sends the request?",
                "correct_answer": "correctly",
                "explanation": '"So if I understand correctly..." is used to confirm your understanding.',
                "translations": {
                    "es": {
                        "question": "So if I understand _____, the service sends the request?"
                    }
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "What does _____ mean in this context?",
                "content": "What does idempotent mean in this context?",
                "correct_answer": "idempotent",
                "explanation": 'You hear "What does idempotent mean in this context?"',
                "translations": {
                    "es": {"question": "What does _____ mean in this context?"}
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite as a clarification question.",
                "content": "I do not understand what idempotent means.",
                "correct_answer": "What does idempotent mean in this context?",
                "explanation": 'Use "What does X mean in this context?" to ask for a definition.',
                "translations": {
                    "es": {"question": "Reescribe como una pregunta de aclaracion."}
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: are you saying",
                "options": {
                    "words": [
                        "saying",
                        "you",
                        "Are",
                        "the",
                        "function",
                        "runs",
                        "twice?",
                    ]
                },
                "correct_answer": "Are you saying the function runs twice?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: are you saying"
                    }
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Can you say that different?",
                "correct_answer": "Can you say that differently?",
                "explanation": '"Differently" is the adverb. You need an adverb to modify the verb "say".',
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "I am not sure I understand. Are you saying the function runs twice?",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "follow"},
                        {"key": "b", "text": "differently"},
                        {"key": "c", "text": "context"},
                        {"key": "d", "text": "merge"},
                    ]
                },
                "correct_answer": "merge",
                "explanation": '"Merge" is a technical action. The others are used for clarification in conversation.',
                "translations": {
                    "es": {
                        "question": "¿Que palabra NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "follow"},
                                {"key": "b", "text": "differently"},
                                {"key": "c", "text": "context"},
                                {"key": "d", "text": "merge"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "follow", "right": "understand what someone says"},
                        {"left": "stand for", "right": "what an acronym means"},
                        {"left": "differently", "right": "in another way"},
                        {"left": "correctly", "right": "without mistakes"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada palabra con su significado."}
                },
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.READING,
                "question": "What is true about Carlos in this meeting?",
                "content": "Carlos is in a technical meeting. The architect is explaining the new system design. She uses a lot of words Carlos does not know. 'The service is idempotent,' she says. Carlos does not follow. 'Sorry, what does idempotent mean in this context?' he asks. She explains it. 'Can you give me an example?' he asks. She shows him one. 'And what does ETL stand for?' Carlos asks. 'Extract, Transform, Load,' she says. 'So if I understand correctly, the service runs the same operation multiple times but the result is always the same?' 'Exactly,' she says. Carlos is not sure he understands everything, but he is not silent. He asks until it is clear.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "He stays silent when he does not understand",
                        },
                        {
                            "key": "b",
                            "text": "He keeps asking questions until things are clear",
                        },
                        {"key": "c", "text": "He already knows what ETL stands for"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "Carlos asks for definitions, examples, and confirms his understanding. The passage says he is not silent.",
                "translations": {
                    "es": {
                        "question": "¿Que es cierto sobre Carlos en esta reunion?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "Se queda en silencio cuando no entiende",
                                },
                                {
                                    "key": "b",
                                    "text": "Sigue haciendo preguntas hasta que todo esta claro",
                                },
                                {"key": "c", "text": "Ya sabe lo que significa ETL"},
                            ]
                        },
                    }
                },
            },
        ],
        # ------------------------------------------------------------------
        # Lesson 5: Asking for clarification on a ticket
        # ------------------------------------------------------------------
        "Asking for clarification on a ticket": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "expected behavior",
                "options": {
                    "word_type": "phrase",
                    "meaning": "What the feature or function should do.",
                    "example": "What is the expected behavior when the user clicks this button?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "comportamiento esperado",
                            "meaning": "Lo que la funcionalidad o funcion debe hacer.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "definition of done",
                "options": {
                    "word_type": "phrase",
                    "meaning": "The conditions a story must meet to be complete.",
                    "example": "What is the definition of done for this story?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "definicion de hecho",
                            "meaning": "Las condiciones que debe cumplir una historia para estar completa.",
                        }
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "acceptance criteria",
                "options": {
                    "word_type": "phrase",
                    "meaning": "The specific requirements a feature must meet.",
                    "example": "Is there acceptance criteria for this ticket?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "criterios de aceptacion",
                            "meaning": "Los requisitos especificos que debe cumplir una funcionalidad.",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "endpoint",
                "options": {
                    "word_type": "noun",
                    "meaning": "A specific URL in an API that handles a request.",
                    "example": "Is there an existing endpoint for this?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "endpoint",
                            "meaning": "Una URL especifica en una API que maneja una solicitud.",
                        }
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "priority",
                "options": {
                    "word_type": "noun",
                    "meaning": "How urgent or important a ticket is.",
                    "example": "What is the priority of this ticket?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "prioridad",
                            "meaning": "Que tan urgente o importante es un ticket.",
                        }
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "question": "blocked by",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Dependent on something else before it can start.",
                    "example": "Is this ticket blocked by anything?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "bloqueado por",
                            "meaning": "Dependiente de otra cosa antes de poder empezar.",
                        }
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.THEORY,
                "question": "Clarifying a ticket before you start",
                "content": "Ask these questions before you start working on a ticket to avoid surprises.",
                "options": {
                    "table": [
                        ["About...", "Question"],
                        [
                            "behavior",
                            "What is the expected behavior when the user clicks this button?",
                        ],
                        [
                            "scope",
                            "Is there an existing endpoint for this or do I need to create a new one?",
                        ],
                        ["testing", "Does this need a unit test?"],
                        ["priority", "What is the priority of this ticket?"],
                        ["blockers", "Is this ticket blocked by anything?"],
                        [
                            "completion",
                            "What is the definition of done for this story?",
                        ],
                        [
                            "users",
                            "Who is this feature for: the admin or the end user?",
                        ],
                    ],
                    "examples": [
                        {
                            "sentence": "What is the expected behavior when the user clicks this button?"
                        },
                        {"sentence": "Is there a design for this?"},
                        {"sentence": "Does this need a unit test?"},
                        {"sentence": "What is the priority of this ticket?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Aclarar un ticket antes de empezar",
                        "content": "Haz estas preguntas antes de empezar a trabajar en un ticket para evitar sorpresas.",
                        "options": {
                            "table": [
                                ["Sobre...", "Pregunta"],
                                [
                                    "comportamiento",
                                    "What is the expected behavior when the user clicks this button?",
                                ],
                                [
                                    "alcance",
                                    "Is there an existing endpoint for this or do I need to create a new one?",
                                ],
                                ["pruebas", "Does this need a unit test?"],
                                ["prioridad", "What is the priority of this ticket?"],
                                ["bloqueos", "Is this ticket blocked by anything?"],
                                [
                                    "completitud",
                                    "What is the definition of done for this story?",
                                ],
                                [
                                    "usuarios",
                                    "Who is this feature for: the admin or the end user?",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "What is the expected _____ when the user clicks this button?",
                "correct_answer": "behavior",
                "explanation": '"Expected behavior" means what the feature should do.',
                "translations": {
                    "es": {
                        "question": "What is the expected _____ when the user clicks this button?"
                    }
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What is the expected behavior when the user clicks this button?",
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Is this ticket _____ by anything?",
                "options": {
                    "options": [
                        {"key": "a", "text": "block"},
                        {"key": "b", "text": "blocking"},
                        {"key": "c", "text": "blocked"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Use the past participle "blocked" in passive constructions.',
                "translations": {
                    "es": {
                        "question": "Is this ticket _____ by anything?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "block"},
                                {"key": "b", "text": "blocking"},
                                {"key": "c", "text": "blocked"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: who is this feature for",
                "options": {
                    "words": [
                        "this",
                        "is",
                        "for",
                        "feature",
                        "Who",
                        "the",
                        "admin",
                        "or",
                        "end",
                        "the",
                        "user?",
                    ]
                },
                "correct_answer": "Who is this feature for the admin or the end user?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: who is this feature for"
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "What is the _____ of done for this story?",
                "correct_answer": "definition",
                "explanation": '"Definition of done" describes the conditions that make a ticket complete.',
                "translations": {
                    "es": {"question": "What is the _____ of done for this story?"}
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "What is the _____ of this ticket?",
                "content": "What is the priority of this ticket?",
                "correct_answer": "priority",
                "explanation": 'You hear "What is the priority of this ticket?"',
                "translations": {
                    "es": {"question": "What is the _____ of this ticket?"}
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: is there a design for this",
                "content": "Is there a design for this?",
                "correct_answer": "is there a design for this",
                "translations": {
                    "es": {"question": "Lee en voz alta: is there a design for this"}
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Is there an existing _____ for this or do I need to create a new one?",
                "options": {
                    "options": [
                        {"key": "a", "text": "module"},
                        {"key": "b", "text": "endpoint"},
                        {"key": "c", "text": "function"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Endpoint" is the specific URL in an API that handles a request.',
                "translations": {
                    "es": {
                        "question": "Is there an existing _____ for this or do I need to create a new one?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "module"},
                                {"key": "b", "text": "endpoint"},
                                {"key": "c", "text": "function"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: does this need a unit test",
                "options": {"words": ["need", "this", "Does", "a", "unit", "test?"]},
                "correct_answer": "Does this need a unit test?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: does this need a unit test"
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Is this ticket blocked by _____?",
                "correct_answer": "anything",
                "explanation": '"Is this ticket blocked by anything?" asks if there is a dependency.',
                "translations": {
                    "es": {"question": "Is this ticket blocked by _____?"}
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Is there an existing endpoint for this or do I need to create a new one?",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "What is the expected behavior when the user click this button?",
                "correct_answer": "What is the expected behavior when the user clicks this button?",
                "explanation": 'The subject "the user" is third person singular, so the verb needs -s: "clicks".',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read aloud: what is the definition of done",
                "content": "What is the definition of done for this story?",
                "correct_answer": "what is the definition of done for this story",
                "translations": {
                    "es": {
                        "question": "Lee en voz alta: what is the definition of done"
                    }
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Who is this feature _____, the admin or the end user?",
                "correct_answer": "for",
                "explanation": '"Who is this feature for?" identifies who will use the feature.',
                "translations": {
                    "es": {
                        "question": "Who is this feature _____, the admin or the end user?"
                    }
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Does this _____ a unit test?",
                "content": "Does this need a unit test?",
                "correct_answer": "need",
                "explanation": 'You hear "Does this need a unit test?"',
                "translations": {"es": {"question": "Does this _____ a unit test?"}},
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite as a ticket clarification question.",
                "content": "I do not know who this feature is for.",
                "correct_answer": "Who is this feature for: the admin or the end user?",
                "explanation": 'Use "Who is this feature for?" and add the options to be specific.',
                "translations": {
                    "es": {
                        "question": "Reescribe como una pregunta de aclaracion de ticket."
                    }
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: what is the priority",
                "options": {
                    "words": ["priority", "What", "the", "is", "ticket", "this", "of?"]
                },
                "correct_answer": "What is the priority of this ticket?",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oracion correcta: what is the priority"
                    }
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Is this ticket block by anything?",
                "correct_answer": "Is this ticket blocked by anything?",
                "explanation": 'Use the past participle "blocked" (not the base form "block") in passive constructions.',
                "translations": {},
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "What is the definition of done for this story?",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which phrase does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "expected behavior"},
                        {"key": "b", "text": "definition of done"},
                        {"key": "c", "text": "priority"},
                        {"key": "d", "text": "stack trace"},
                    ]
                },
                "correct_answer": "stack trace",
                "explanation": '"Stack trace" is a debugging term. The others are used when clarifying a ticket.',
                "translations": {
                    "es": {
                        "question": "¿Que frase NO pertenece?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "expected behavior"},
                                {"key": "b", "text": "definition of done"},
                                {"key": "c", "text": "priority"},
                                {"key": "d", "text": "stack trace"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each phrase with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "expected behavior", "right": "what it should do"},
                        {
                            "left": "definition of done",
                            "right": "conditions to complete",
                        },
                        {"left": "blocked by", "right": "dependent on something"},
                        {
                            "left": "acceptance criteria",
                            "right": "specific requirements",
                        },
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada frase con su significado."}
                },
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.READING,
                "question": "What is true about the ticket Ana receives?",
                "content": "Ana opens a new ticket. The description is two lines long. There are no acceptance criteria and no design. She goes to her product manager. 'Who is this feature for: the admin or the end user?' she asks. 'The admin,' he says. 'Is there a design for this?' 'Not yet. It is coming tomorrow.' 'What is the expected behavior when the admin clicks this button?' He explains it. 'Does this need a unit test?' 'Yes,' he says. 'Is there an existing endpoint for this or do I need to create a new one?' 'There is an existing one. Check the API documentation.' 'What is the priority of this ticket?' 'It is high. We need it before the sprint review.' Ana writes everything down before she starts.",
                "options": {
                    "options": [
                        {
                            "key": "a",
                            "text": "The ticket has complete acceptance criteria",
                        },
                        {
                            "key": "b",
                            "text": "It is a high priority ticket with an existing endpoint",
                        },
                        {"key": "c", "text": "Ana needs to create a new endpoint"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "The product manager says the priority is high and there is an existing endpoint.",
                "translations": {
                    "es": {
                        "question": "¿Que es cierto sobre el ticket que recibe Ana?",
                        "options": {
                            "options": [
                                {
                                    "key": "a",
                                    "text": "El ticket tiene criterios de aceptacion completos",
                                },
                                {
                                    "key": "b",
                                    "text": "Es un ticket de alta prioridad con un endpoint existente",
                                },
                                {
                                    "key": "c",
                                    "text": "Ana necesita crear un nuevo endpoint",
                                },
                            ]
                        },
                    }
                },
            },
        ],
    },
}


# ---------------------------------------------------------------------------
# A2 — Sprint Review (appended)
# ---------------------------------------------------------------------------

DATA["Sprint Review"] = {
    "Explaining what changed and why": [
        {
            "order_index": 1.0,
            "type": "vocabulary",
            "question": "changed",
            "options": {
                "word_type": "verb",
                "meaning": "Made something different from before.",
                "example": "We changed this button because the old "
                "design was confusing.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "cambiar",
                        "meaning": "Hacer algo diferente a como era antes.",
                    }
                }
            },
        },
        {
            "order_index": 2.0,
            "type": "vocabulary",
            "question": "moved",
            "options": {
                "word_type": "verb",
                "meaning": "Put something in a different place.",
                "example": "We moved the button to the top of the screen.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "mover",
                        "meaning": "Poner algo en un lugar diferente.",
                    }
                }
            },
        },
        {
            "order_index": 3.0,
            "type": "vocabulary",
            "question": "replaced",
            "options": {
                "word_type": "verb",
                "meaning": "Swapped something old for something new.",
                "example": "We replaced the old form with a new one.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "reemplazar",
                        "meaning": "Cambiar algo viejo por algo nuevo.",
                    }
                }
            },
        },
        {
            "order_index": 4.0,
            "type": "vocabulary",
            "question": "removed",
            "options": {
                "word_type": "verb",
                "meaning": "Deleted something that was there before.",
                "example": "We removed the sidebar because users did not use it.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "eliminar",
                        "meaning": "Borrar algo que estaba antes.",
                    }
                }
            },
        },
        {
            "order_index": 5.0,
            "type": "vocabulary",
            "question": "because",
            "options": {
                "word_type": "conjunction",
                "meaning": "Used to give a reason.",
                "example": "We changed this because the old design was confusing.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "porque",
                        "meaning": "Usado para dar una razon.",
                    }
                }
            },
        },
        {
            "order_index": 6.0,
            "type": "vocabulary",
            "question": "confusing",
            "options": {
                "word_type": "adjective",
                "meaning": "Difficult to understand.",
                "example": "The old design was confusing for new users.",
            },
            "translations": {
                "es": {
                    "options": {"word": "confuso", "meaning": "Dificil de entender."}
                }
            },
        },
        {
            "order_index": 7.0,
            "type": "vocabulary",
            "question": "decision",
            "options": {
                "word_type": "noun",
                "meaning": "A choice the team made.",
                "example": "This was a design decision.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "decision",
                        "meaning": "Una eleccion que tomo el equipo.",
                    }
                }
            },
        },
        {
            "order_index": 8.0,
            "type": "theory",
            "question": "Explaining what changed and why",
            "content": "Use the past simple and 'because' to explain changes and "
            "the reason behind them.",
            "options": {
                "table": [
                    ["What changed", "Why it changed"],
                    [
                        "We changed this button.",
                        "...because the old design was confusing.",
                    ],
                    ["We moved the navigation.", "...because users could not find it."],
                    ["We removed the sidebar.", "...because users did not use it."],
                    ["We replaced the old form.", "...because it was too slow."],
                ],
                "examples": [
                    {
                        "sentence": "We changed this button "
                        "because the old design "
                        "was confusing."
                    },
                    {
                        "sentence": "We moved the navigation "
                        "to the top because "
                        "users could not find "
                        "it."
                    },
                    {
                        "sentence": "We removed the sidebar "
                        "because the data showed "
                        "nobody was clicking "
                        "it."
                    },
                ],
            },
            "translations": {
                "es": {
                    "question": "Explicar que cambio y por que",
                    "content": "Usa el pasado simple y "
                    "'because' para explicar los "
                    "cambios y la razon detras de "
                    "ellos.",
                    "options": {
                        "table": [
                            ["Que cambio", "Por que cambio"],
                            [
                                "We changed this button.",
                                "...because the old design was confusing.",
                            ],
                            [
                                "We moved the navigation.",
                                "...because users could not find it.",
                            ],
                            [
                                "We removed the sidebar.",
                                "...because users did not use it.",
                            ],
                            [
                                "We replaced the old form.",
                                "...because it was too slow.",
                            ],
                        ]
                    },
                }
            },
        },
        {
            "order_index": 9.0,
            "type": "fill_gap",
            "question": "We _____ this button because the old design was confusing.",
            "correct_answer": "changed",
            "explanation": 'Use the past simple of "change": changed.',
            "translations": {
                "es": {
                    "question": "We _____ this button because "
                    "the old design was "
                    "confusing."
                }
            },
        },
        {
            "order_index": 10.0,
            "type": "listen_and_repeat",
            "correct_answer": "We changed this button because the old design was "
            "confusing.",
            "translations": {},
        },
        {
            "order_index": 11.0,
            "type": "multiple_choice",
            "question": "We _____ the sidebar because users did not use it.",
            "options": {
                "options": [
                    {"key": "a", "text": "change"},
                    {"key": "b", "text": "removed"},
                    {"key": "c", "text": "move"},
                ]
            },
            "correct_answer": "b",
            "explanation": '"Removed" (past simple) means deleted something that '
            "was there.",
            "translations": {
                "es": {
                    "question": "We _____ the sidebar because users did not use it.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "change"},
                            {"key": "b", "text": "removed"},
                            {"key": "c", "text": "move"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 12.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: moved navigation because",
            "options": {
                "words": [
                    "moved",
                    "We",
                    "the",
                    "to",
                    "navigation",
                    "top",
                    "the",
                    "because",
                    "find",
                    "could",
                    "not",
                    "users",
                    "it.",
                ]
            },
            "correct_answer": "We moved the navigation to the top because users "
            "could not find it.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: moved "
                    "navigation because"
                }
            },
        },
        {
            "order_index": 13.0,
            "type": "fill_gap",
            "question": "We replaced the old form _____ a new one.",
            "correct_answer": "with",
            "explanation": '"Replace X with Y" means swap X for Y.',
            "translations": {
                "es": {"question": "We replaced the old form _____ a new one."}
            },
        },
        {
            "order_index": 14.0,
            "type": "listen_and_fill_gap",
            "question": "We _____ the sidebar because the data showed nobody was "
            "clicking it.",
            "content": "We removed the sidebar because the data showed nobody was "
            "clicking it.",
            "correct_answer": "removed",
            "explanation": 'You hear "We removed the sidebar because the data '
            'showed nobody was clicking it."',
            "translations": {
                "es": {
                    "question": "We _____ the sidebar because "
                    "the data showed nobody was "
                    "clicking it."
                }
            },
        },
        {
            "order_index": 15.0,
            "type": "read_aloud",
            "question": "Read aloud: changed because confusing",
            "content": "We changed this button because the old design was confusing.",
            "correct_answer": "we changed this button because the old design was "
            "confusing",
            "translations": {
                "es": {"question": "Lee en voz alta: changed because confusing"}
            },
        },
        {
            "order_index": 16.0,
            "type": "multiple_choice",
            "question": "We moved the button to the top _____ users could not find it.",
            "options": {
                "options": [
                    {"key": "a", "text": "so"},
                    {"key": "b", "text": "because"},
                    {"key": "c", "text": "and"},
                ]
            },
            "correct_answer": "b",
            "explanation": '"Because" gives the reason for the action.',
            "translations": {
                "es": {
                    "question": "We moved the button to the "
                    "top _____ users could not "
                    "find it.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "so"},
                            {"key": "b", "text": "because"},
                            {"key": "c", "text": "and"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 17.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: replaced old form",
            "options": {
                "words": [
                    "replaced",
                    "We",
                    "old",
                    "the",
                    "form",
                    "a",
                    "with",
                    "new",
                    "one.",
                ]
            },
            "correct_answer": "We replaced the old form with a new one.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: replaced "
                    "old form"
                }
            },
        },
        {
            "order_index": 18.0,
            "type": "fill_gap",
            "question": "The old design was _____ for new users.",
            "correct_answer": "confusing",
            "explanation": '"Confusing" means difficult to understand.',
            "translations": {
                "es": {"question": "The old design was _____ for new users."}
            },
        },
        {
            "order_index": 19.0,
            "type": "listen_and_repeat",
            "correct_answer": "We removed the sidebar because users did not use it.",
            "translations": {},
        },
        {
            "order_index": 20.0,
            "type": "error_correction",
            "question": "We change this button because the old design was confusing.",
            "correct_answer": "We changed this button because the old design was "
            "confusing.",
            "explanation": 'Use the past simple "changed", not the base form "change".',
            "translations": {},
        },
        {
            "order_index": 21.0,
            "type": "read_aloud",
            "question": "Read aloud: moved navigation to the top",
            "content": "We moved the navigation to the top because users could not "
            "find it.",
            "correct_answer": "we moved the navigation to the top because users "
            "could not find it",
            "translations": {
                "es": {"question": "Lee en voz alta: moved navigation to the top"}
            },
        },
        {
            "order_index": 22.0,
            "type": "fill_gap",
            "question": "This was a design _____.",
            "correct_answer": "decision",
            "explanation": 'A "decision" is a choice the team made.',
            "translations": {"es": {"question": "This was a design _____."}},
        },
        {
            "order_index": 23.0,
            "type": "listen_and_fill_gap",
            "question": "We _____ the old form with a new one.",
            "content": "We replaced the old form with a new one.",
            "correct_answer": "replaced",
            "explanation": 'You hear "We replaced the old form with a new one."',
            "translations": {
                "es": {"question": "We _____ the old form with a new one."}
            },
        },
        {
            "order_index": 24.0,
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'because'.",
            "content": "The old design was confusing. We changed the button.",
            "correct_answer": "We changed the button because the old design was "
            "confusing.",
            "explanation": 'Use "because" to connect the reason and the action.',
            "translations": {
                "es": {"question": "Combina las dos oraciones usando 'because'."}
            },
        },
        {
            "order_index": 25.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: removed because too slow",
            "options": {
                "words": [
                    "because",
                    "We",
                    "it",
                    "removed",
                    "too",
                    "was",
                    "slow.",
                    "the",
                    "feature",
                ]
            },
            "correct_answer": "We removed the feature because it was too slow.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: removed "
                    "because too slow"
                }
            },
        },
        {
            "order_index": 26.0,
            "type": "error_correction",
            "question": "We moved the button because the old design is confusing.",
            "correct_answer": "We moved the button because the old design was "
            "confusing.",
            "explanation": 'Use "was" (past simple) because you are talking about '
            "the old design.",
            "translations": {},
        },
        {
            "order_index": 27.0,
            "type": "listen_and_repeat",
            "correct_answer": "We replaced the old form with a new one because it "
            "was too slow.",
            "translations": {},
        },
        {
            "order_index": 28.0,
            "type": "odd_one_out",
            "question": "Which word does NOT belong?",
            "options": {
                "options": [
                    {"key": "a", "text": "changed"},
                    {"key": "b", "text": "moved"},
                    {"key": "c", "text": "removed"},
                    {"key": "d", "text": "testing"},
                ]
            },
            "correct_answer": "testing",
            "explanation": '"Testing" is a process. The others describe changes the '
            "team made.",
            "translations": {
                "es": {
                    "question": "¿Que palabra NO pertenece?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "changed"},
                            {"key": "b", "text": "moved"},
                            {"key": "c", "text": "removed"},
                            {"key": "d", "text": "testing"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 29.0,
            "type": "matching",
            "question": "Match each word with its meaning.",
            "options": {
                "pairs": [
                    {"left": "changed", "right": "made different"},
                    {"left": "moved", "right": "put in a different place"},
                    {"left": "replaced", "right": "swapped old for new"},
                    {"left": "removed", "right": "deleted something"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "order_index": 30.0,
            "type": "reading",
            "question": "What is true about the changes in this sprint?",
            "content": "In this sprint review, the team presents three changes. "
            "First, they changed the navigation. The old navigation was "
            "confusing because it had too many options. They moved it to "
            "the top of the screen and removed three items that users "
            "did not click. Second, they replaced the old login form. "
            "The old form had five fields and users were not completing "
            "it. The new form has two fields. Third, they removed the "
            "sidebar from the dashboard. The data showed that nobody was "
            "using it. These were all design decisions based on user "
            "feedback.",
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "They removed the sidebar and "
                        "moved the navigation based "
                        "on user data",
                    },
                    {"key": "b", "text": "They added more fields to the login form"},
                    {
                        "key": "c",
                        "text": "They replaced the login form because it was too long",
                    },
                ]
            },
            "correct_answer": "a",
            "explanation": "The sidebar was removed because nobody was using it "
            "(data). The navigation was moved because it was "
            "confusing.",
            "translations": {
                "es": {
                    "question": "¿Que es cierto sobre los cambios de este sprint?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Eliminaron "
                                "la "
                                "barra "
                                "lateral "
                                "y "
                                "movieron "
                                "la "
                                "navegacion "
                                "basandose "
                                "en "
                                "datos "
                                "de "
                                "usuario",
                            },
                            {
                                "key": "b",
                                "text": "Anadieron "
                                "mas "
                                "campos "
                                "al "
                                "formulario "
                                "de "
                                "inicio "
                                "de "
                                "sesion",
                            },
                            {
                                "key": "c",
                                "text": "Reemplazaron "
                                "el "
                                "formulario "
                                "porque "
                                "era "
                                "demasiado "
                                "largo",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Presenting a feature with context": [
        {
            "order_index": 1.0,
            "type": "vocabulary",
            "question": "built",
            "options": {
                "word_type": "verb",
                "meaning": "Created or developed something.",
                "example": "We built this feature because users were "
                "dropping off at checkout.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "construir / desarrollar",
                        "meaning": "Crear o desarrollar algo.",
                    }
                }
            },
        },
        {
            "order_index": 2.0,
            "type": "vocabulary",
            "question": "dropping off",
            "options": {
                "word_type": "phrase",
                "meaning": "Leaving the flow before completing it.",
                "example": "Users were dropping off at the checkout screen.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "abandonar",
                        "meaning": "Salir del flujo antes de completarlo.",
                    }
                }
            },
        },
        {
            "order_index": 3.0,
            "type": "vocabulary",
            "question": "so that",
            "options": {
                "word_type": "phrase",
                "meaning": "Used to explain the purpose of something.",
                "example": "We added a progress bar so that the user "
                "knows how many steps are left.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "para que",
                        "meaning": "Usado para explicar el proposito de algo.",
                    }
                }
            },
        },
        {
            "order_index": 4.0,
            "type": "vocabulary",
            "question": "feedback",
            "options": {
                "word_type": "noun",
                "meaning": "Comments or reactions from users or stakeholders.",
                "example": "We built this based on user feedback.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "feedback / retroalimentacion",
                        "meaning": "Comentarios "
                        "o reacciones "
                        "de usuarios "
                        "o "
                        "stakeholders.",
                    }
                }
            },
        },
        {
            "order_index": 5.0,
            "type": "vocabulary",
            "question": "data",
            "options": {
                "word_type": "noun",
                "meaning": "Numbers or information that shows how users behave.",
                "example": "The data showed that users were confused.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "datos",
                        "meaning": "Numeros o "
                        "informacion "
                        "que muestra "
                        "como se "
                        "comportan "
                        "los "
                        "usuarios.",
                    }
                }
            },
        },
        {
            "order_index": 6.0,
            "type": "vocabulary",
            "question": "step",
            "options": {
                "word_type": "noun",
                "meaning": "One part of a multi-stage process.",
                "example": "There are three steps in this flow.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "paso",
                        "meaning": "Una parte de un proceso de varias etapas.",
                    }
                }
            },
        },
        {
            "order_index": 7.0,
            "type": "vocabulary",
            "question": "progress bar",
            "options": {
                "word_type": "noun",
                "meaning": "A visual indicator showing how far along a "
                "process the user is.",
                "example": "We added a progress bar so the user knows "
                "how many steps are left.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "barra de progreso",
                        "meaning": "Un indicador "
                        "visual que "
                        "muestra "
                        "hasta donde "
                        "ha llegado "
                        "el usuario "
                        "en un "
                        "proceso.",
                    }
                }
            },
        },
        {
            "order_index": 8.0,
            "type": "theory",
            "question": "Presenting a feature with context",
            "content": "Explain why you built the feature and what it does for "
            "the user.",
            "options": {
                "table": [
                    ["Purpose", "Example"],
                    [
                        "Why you built it",
                        "We built this because users were dropping off at checkout.",
                    ],
                    [
                        "What the data showed",
                        "The data showed that users were confused at this step.",
                    ],
                    [
                        "What it does",
                        "We added a progress bar so that the "
                        "user knows how many steps are left.",
                    ],
                    [
                        "Combining past and present",
                        "The old flow had five steps. The new flow has three.",
                    ],
                ],
                "examples": [
                    {
                        "sentence": "We built this feature "
                        "because users were "
                        "dropping off at "
                        "checkout."
                    },
                    {
                        "sentence": "We added a progress "
                        "bar so that the user "
                        "knows how many steps "
                        "are left."
                    },
                    {
                        "sentence": "Users were dropping "
                        "off at checkout, so "
                        "we added a progress "
                        "bar."
                    },
                    {"sentence": "We built this based on user feedback."},
                ],
            },
            "translations": {
                "es": {
                    "question": "Presentar una funcionalidad con contexto",
                    "content": "Explica por que construiste "
                    "la funcionalidad y que hace "
                    "para el usuario.",
                    "options": {
                        "table": [
                            ["Proposito", "Ejemplo"],
                            [
                                "Por que la construiste",
                                "We "
                                "built "
                                "this "
                                "because "
                                "users "
                                "were "
                                "dropping "
                                "off at "
                                "checkout.",
                            ],
                            [
                                "Lo que mostraron los datos",
                                "The "
                                "data "
                                "showed "
                                "that "
                                "users "
                                "were "
                                "confused "
                                "at "
                                "this "
                                "step.",
                            ],
                            [
                                "Lo que hace",
                                "We "
                                "added "
                                "a "
                                "progress "
                                "bar so "
                                "that "
                                "the "
                                "user "
                                "knows "
                                "how "
                                "many "
                                "steps "
                                "are "
                                "left.",
                            ],
                            [
                                "Combinando pasado y presente",
                                "The old flow had five steps. The new flow has three.",
                            ],
                        ]
                    },
                }
            },
        },
        {
            "order_index": 9.0,
            "type": "fill_gap",
            "question": "We _____ this feature because users were dropping off at "
            "checkout.",
            "correct_answer": "built",
            "explanation": '"Built" is the past simple of "build".',
            "translations": {
                "es": {
                    "question": "We _____ this feature "
                    "because users were "
                    "dropping off at "
                    "checkout."
                }
            },
        },
        {
            "order_index": 10.0,
            "type": "listen_and_repeat",
            "correct_answer": "We built this feature because users were dropping "
            "off at checkout.",
            "translations": {},
        },
        {
            "order_index": 11.0,
            "type": "multiple_choice",
            "question": "We added a progress bar _____ the user knows how many "
            "steps are left.",
            "options": {
                "options": [
                    {"key": "a", "text": "because"},
                    {"key": "b", "text": "and"},
                    {"key": "c", "text": "so that"},
                ]
            },
            "correct_answer": "c",
            "explanation": '"So that" expresses the purpose of the action.',
            "translations": {
                "es": {
                    "question": "We added a progress bar "
                    "_____ the user knows how "
                    "many steps are left.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "because"},
                            {"key": "b", "text": "and"},
                            {"key": "c", "text": "so that"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 12.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: built dropping off "
            "at checkout",
            "options": {
                "words": [
                    "built",
                    "We",
                    "this",
                    "because",
                    "users",
                    "dropping",
                    "were",
                    "off",
                    "checkout.",
                    "at",
                ]
            },
            "correct_answer": "We built this because users were dropping off at "
            "checkout.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: built "
                    "dropping off at "
                    "checkout"
                }
            },
        },
        {
            "order_index": 13.0,
            "type": "fill_gap",
            "question": "The data _____ that users were confused at this step.",
            "correct_answer": "showed",
            "explanation": '"Showed" is the past simple of "show".',
            "translations": {
                "es": {
                    "question": "The data _____ that users were confused at this step."
                }
            },
        },
        {
            "order_index": 14.0,
            "type": "listen_and_fill_gap",
            "question": "We added a progress bar so that the user _____ how many "
            "steps are left.",
            "content": "We added a progress bar so that the user knows how many "
            "steps are left.",
            "correct_answer": "knows",
            "explanation": 'You hear "We added a progress bar so that the user '
            'knows how many steps are left."',
            "translations": {
                "es": {
                    "question": "We added a progress bar so "
                    "that the user _____ how "
                    "many steps are left."
                }
            },
        },
        {
            "order_index": 15.0,
            "type": "read_aloud",
            "question": "Read aloud: built based on user feedback",
            "content": "We built this based on user feedback.",
            "correct_answer": "we built this based on user feedback",
            "translations": {
                "es": {"question": "Lee en voz alta: built based on user feedback"}
            },
        },
        {
            "order_index": 16.0,
            "type": "multiple_choice",
            "question": "The old flow _____ five steps. The new flow has three.",
            "options": {
                "options": [
                    {"key": "a", "text": "has"},
                    {"key": "b", "text": "had"},
                    {"key": "c", "text": "is having"},
                ]
            },
            "correct_answer": "b",
            "explanation": '"Had" (past simple) because you are describing the '
            "old flow.",
            "translations": {
                "es": {
                    "question": "The old flow _____ five "
                    "steps. The new flow has "
                    "three.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "has"},
                            {"key": "b", "text": "had"},
                            {"key": "c", "text": "is having"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 17.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: dropping off so "
            "progress bar",
            "options": {
                "words": [
                    "dropping",
                    "Users",
                    "off",
                    "were",
                    "so",
                    "we",
                    "added",
                    "bar.",
                    "a",
                    "progress",
                ]
            },
            "correct_answer": "Users were dropping off so we added a progress bar.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: dropping "
                    "off so progress bar"
                }
            },
        },
        {
            "order_index": 18.0,
            "type": "fill_gap",
            "question": "We built this _____ on user feedback.",
            "correct_answer": "based",
            "explanation": '"Based on" means using something as the foundation '
            "for a decision.",
            "translations": {
                "es": {"question": "We built this _____ on user feedback."}
            },
        },
        {
            "order_index": 19.0,
            "type": "listen_and_repeat",
            "correct_answer": "The data showed that users were confused at this step.",
            "translations": {},
        },
        {
            "order_index": 20.0,
            "type": "error_correction",
            "question": "We build this feature because users were dropping off.",
            "correct_answer": "We built this feature because users were dropping off.",
            "explanation": '"Built" is the past simple of "build". Use "built", '
            'not "build".',
            "translations": {},
        },
        {
            "order_index": 21.0,
            "type": "read_aloud",
            "question": "Read aloud: old flow had five steps",
            "content": "The old flow had five steps. The new flow has three.",
            "correct_answer": "the old flow had five steps the new flow has three",
            "translations": {
                "es": {"question": "Lee en voz alta: old flow had five steps"}
            },
        },
        {
            "order_index": 22.0,
            "type": "fill_gap",
            "question": "This feature shows the user where they _____ in the flow.",
            "correct_answer": "are",
            "explanation": '"Where they are" describes the user\'s current '
            "position in the flow.",
            "translations": {
                "es": {
                    "question": "This feature shows the "
                    "user where they _____ in "
                    "the flow."
                }
            },
        },
        {
            "order_index": 23.0,
            "type": "listen_and_fill_gap",
            "question": "Users were dropping off at checkout, _____ we added a "
            "progress bar.",
            "content": "Users were dropping off at checkout, so we added a "
            "progress bar.",
            "correct_answer": "so",
            "explanation": 'You hear "Users were dropping off at checkout, so we '
            'added a progress bar."',
            "translations": {
                "es": {
                    "question": "Users were dropping off at "
                    "checkout, _____ we added a "
                    "progress bar."
                }
            },
        },
        {
            "order_index": 24.0,
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'so'.",
            "content": "Users were dropping off. We added a progress bar.",
            "correct_answer": "Users were dropping off so we added a progress bar.",
            "explanation": 'Use "so" to connect the problem and the solution.',
            "translations": {
                "es": {"question": "Combina las dos oraciones usando 'so'."}
            },
        },
        {
            "order_index": 25.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: data showed confused "
            "at this step",
            "options": {
                "words": [
                    "showed",
                    "data",
                    "The",
                    "confused",
                    "were",
                    "users",
                    "that",
                    "step.",
                    "this",
                    "at",
                ]
            },
            "correct_answer": "The data showed that users were confused at this step.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: data "
                    "showed confused at this "
                    "step"
                }
            },
        },
        {
            "order_index": 26.0,
            "type": "error_correction",
            "question": "We added a progress bar so that the user know how many "
            "steps are left.",
            "correct_answer": "We added a progress bar so that the user knows how "
            "many steps are left.",
            "explanation": 'The subject "the user" is third person singular, so '
            'use "knows".',
            "translations": {},
        },
        {
            "order_index": 27.0,
            "type": "listen_and_repeat",
            "correct_answer": "We built this based on user feedback. The data "
            "showed users were confused.",
            "translations": {},
        },
        {
            "order_index": 28.0,
            "type": "odd_one_out",
            "question": "Which word does NOT belong?",
            "options": {
                "options": [
                    {"key": "a", "text": "built"},
                    {"key": "b", "text": "added"},
                    {"key": "c", "text": "showed"},
                    {"key": "d", "text": "branching"},
                ]
            },
            "correct_answer": "branching",
            "explanation": '"Branching" is a code process. The others describe '
            "actions taken based on data and feedback.",
            "translations": {
                "es": {
                    "question": "¿Que palabra NO pertenece?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "built"},
                            {"key": "b", "text": "added"},
                            {"key": "c", "text": "showed"},
                            {"key": "d", "text": "branching"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 29.0,
            "type": "matching",
            "question": "Match each word with its meaning.",
            "options": {
                "pairs": [
                    {"left": "built", "right": "created something new"},
                    {"left": "dropping off", "right": "leaving before completing"},
                    {"left": "so that", "right": "explains the purpose"},
                    {"left": "progress bar", "right": "shows steps remaining"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "order_index": 30.0,
            "type": "reading",
            "question": "What is true about the new checkout flow?",
            "content": "The team is presenting the new checkout flow. 'We built "
            "this feature because the data showed users were dropping "
            "off at the payment step,' the product manager says. 'The "
            "old flow had six steps. Users were confused and they were "
            "leaving before completing the purchase. We redesigned the "
            "flow. The new flow has three steps. We added a progress "
            "bar so that the user always knows where they are. We also "
            "added a summary screen at the end so the user can review "
            "their order before they confirm. We built this based on "
            "three months of user feedback and analytics data.'",
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "It has fewer steps and includes a progress bar",
                    },
                    {
                        "key": "b",
                        "text": "Users were completing the "
                        "purchase successfully with "
                        "the old flow",
                    },
                    {"key": "c", "text": "The old flow had only three steps"},
                ]
            },
            "correct_answer": "a",
            "explanation": "The new flow has three steps (down from six) and "
            "includes a progress bar and summary screen.",
            "translations": {
                "es": {
                    "question": "¿Que es cierto sobre el nuevo flujo de pago?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Tiene "
                                "menos "
                                "pasos "
                                "e "
                                "incluye "
                                "una "
                                "barra "
                                "de "
                                "progreso",
                            },
                            {
                                "key": "b",
                                "text": "Los "
                                "usuarios "
                                "completaban "
                                "la "
                                "compra "
                                "con "
                                "exito "
                                "con "
                                "el "
                                "flujo "
                                "anterior",
                            },
                            {
                                "key": "c",
                                "text": "El flujo anterior tenia solo tres pasos",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Talking about what did not make it": [
        {
            "order_index": 1.0,
            "type": "vocabulary",
            "question": "did not make it",
            "options": {
                "word_type": "phrase",
                "meaning": "Was not completed in this sprint.",
                "example": "This story did not make it into this sprint.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "no llego / no se termino",
                        "meaning": "No se completo en este sprint.",
                    }
                }
            },
        },
        {
            "order_index": 2.0,
            "type": "vocabulary",
            "question": "dependency",
            "options": {
                "word_type": "noun",
                "meaning": "Something another team or person must complete first.",
                "example": "There was a dependency on the backend team.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "dependencia",
                        "meaning": "Algo que "
                        "otro equipo "
                        "o persona "
                        "debe "
                        "completar "
                        "primero.",
                    }
                }
            },
        },
        {
            "order_index": 3.0,
            "type": "vocabulary",
            "question": "pushed",
            "options": {
                "word_type": "verb",
                "meaning": "Moved to a later sprint or date.",
                "example": "We pushed this story to the next sprint.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "aplazar / mover",
                        "meaning": "Mover a un sprint o fecha posterior.",
                    }
                }
            },
        },
        {
            "order_index": 4.0,
            "type": "vocabulary",
            "question": "scope",
            "options": {
                "word_type": "noun",
                "meaning": "The work included in a sprint or project.",
                "example": "This feature is out of scope for this sprint.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "alcance",
                        "meaning": "El trabajo incluido en un sprint o proyecto.",
                    }
                }
            },
        },
        {
            "order_index": 5.0,
            "type": "vocabulary",
            "question": "include",
            "options": {
                "word_type": "verb",
                "meaning": "To add something to a sprint or release.",
                "example": "We are going to include it in the next sprint.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "incluir",
                        "meaning": "Anadir algo a un sprint o lanzamiento.",
                    }
                }
            },
        },
        {
            "order_index": 6.0,
            "type": "vocabulary",
            "question": "ran out of",
            "options": {
                "word_type": "phrase",
                "meaning": "Did not have enough of something.",
                "example": "We ran out of time.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "quedarse sin",
                        "meaning": "No tener suficiente de algo.",
                    }
                }
            },
        },
        {
            "order_index": 7.0,
            "type": "vocabulary",
            "question": "out of scope",
            "options": {
                "word_type": "phrase",
                "meaning": "Not included in the current sprint or release.",
                "example": "This is out of scope for this sprint.",
            },
            "translations": {
                "es": {
                    "options": {
                        "word": "fuera de alcance",
                        "meaning": "No incluido en el sprint o lanzamiento actual.",
                    }
                }
            },
        },
        {
            "order_index": 8.0,
            "type": "theory",
            "question": "Talking about what did not make it",
            "content": "Use the past simple to explain what happened and 'going "
            "to' to say what comes next.",
            "options": {
                "table": [
                    ["Situation", "Example"],
                    [
                        "What did not make it",
                        "This story did not make it into this sprint.",
                    ],
                    [
                        "Reason: dependency",
                        "We did not finish because there was "
                        "a dependency on the backend team.",
                    ],
                    ["Reason: time", "We ran out of time."],
                    ["Out of scope", "This feature is out of scope for this sprint."],
                    [
                        "What happens next",
                        "We are going to include it in the next sprint.",
                    ],
                    ["What happens next", "We pushed it to sprint 13."],
                ],
                "examples": [
                    {
                        "sentence": "We did not finish "
                        "this story because "
                        "there was a "
                        "dependency on the "
                        "backend team."
                    },
                    {"sentence": "We are going to include it in the next sprint."},
                    {
                        "sentence": "This feature is out "
                        "of scope. We pushed "
                        "it to sprint 13."
                    },
                ],
            },
            "translations": {
                "es": {
                    "question": "Hablar sobre lo que no se termino",
                    "content": "Usa el pasado simple para "
                    "explicar lo que ocurrio y "
                    "'going to' para decir lo "
                    "que viene despues.",
                    "options": {
                        "table": [
                            ["Situacion", "Ejemplo"],
                            [
                                "Lo que no llego",
                                "This story did not make it into this sprint.",
                            ],
                            [
                                "Razon: dependencia",
                                "We "
                                "did "
                                "not "
                                "finish "
                                "because "
                                "there "
                                "was a "
                                "dependency "
                                "on "
                                "the "
                                "backend "
                                "team.",
                            ],
                            ["Razon: tiempo", "We ran out of time."],
                            [
                                "Fuera de alcance",
                                "This feature is out of scope for this sprint.",
                            ],
                            [
                                "Lo que viene despues",
                                "We are going to include it in the next sprint.",
                            ],
                            ["Lo que viene despues", "We pushed it to sprint 13."],
                        ]
                    },
                }
            },
        },
        {
            "order_index": 9.0,
            "type": "fill_gap",
            "question": "We did not _____ this story because there was a "
            "dependency on the backend team.",
            "correct_answer": "finish",
            "explanation": '"Did not finish" uses the past simple negative.',
            "translations": {
                "es": {
                    "question": "We did not _____ this "
                    "story because there was a "
                    "dependency on the backend "
                    "team."
                }
            },
        },
        {
            "order_index": 10.0,
            "type": "listen_and_repeat",
            "correct_answer": "We did not finish this story because there was a "
            "dependency on the backend team.",
            "translations": {},
        },
        {
            "order_index": 11.0,
            "type": "multiple_choice",
            "question": "We _____ out of time for this feature.",
            "options": {
                "options": [
                    {"key": "a", "text": "ran"},
                    {"key": "b", "text": "run"},
                    {"key": "c", "text": "running"},
                ]
            },
            "correct_answer": "a",
            "explanation": '"Ran" is the past simple of "run". "Ran out of" '
            "means did not have enough.",
            "translations": {
                "es": {
                    "question": "We _____ out of time for this feature.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "ran"},
                            {"key": "b", "text": "run"},
                            {"key": "c", "text": "running"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 12.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: going to include "
            "next sprint",
            "options": {
                "words": [
                    "going",
                    "We",
                    "include",
                    "are",
                    "to",
                    "it",
                    "next",
                    "in",
                    "sprint.",
                    "the",
                ]
            },
            "correct_answer": "We are going to include it in the next sprint.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: going "
                    "to include next sprint"
                }
            },
        },
        {
            "order_index": 13.0,
            "type": "fill_gap",
            "question": "This feature is out of _____ for this sprint.",
            "correct_answer": "scope",
            "explanation": '"Out of scope" means not included in the current sprint.',
            "translations": {
                "es": {"question": "This feature is out of _____ for this sprint."}
            },
        },
        {
            "order_index": 14.0,
            "type": "listen_and_fill_gap",
            "question": "We _____ this story to the next sprint.",
            "content": "We pushed this story to the next sprint.",
            "correct_answer": "pushed",
            "explanation": 'You hear "We pushed this story to the next sprint."',
            "translations": {
                "es": {"question": "We _____ this story to the next sprint."}
            },
        },
        {
            "order_index": 15.0,
            "type": "read_aloud",
            "question": "Read aloud: ran out of time pick it up",
            "content": "We ran out of time. We are going to pick it up in the "
            "next sprint.",
            "correct_answer": "we ran out of time we are going to pick it up in "
            "the next sprint",
            "translations": {
                "es": {"question": "Lee en voz alta: ran out of time pick it up"}
            },
        },
        {
            "order_index": 16.0,
            "type": "multiple_choice",
            "question": "We are going to _____ it in the next sprint.",
            "options": {
                "options": [
                    {"key": "a", "text": "push"},
                    {"key": "b", "text": "include"},
                    {"key": "c", "text": "finish"},
                ]
            },
            "correct_answer": "b",
            "explanation": '"Include" means to add something to the next sprint.',
            "translations": {
                "es": {
                    "question": "We are going to _____ it in the next sprint.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "push"},
                            {"key": "b", "text": "include"},
                            {"key": "c", "text": "finish"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 17.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: story did not make "
            "it into",
            "options": {
                "words": [
                    "not",
                    "This",
                    "this",
                    "did",
                    "make",
                    "sprint.",
                    "into",
                    "story",
                    "it",
                ]
            },
            "correct_answer": "This story did not make it into this sprint.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: story "
                    "did not make it into"
                }
            },
        },
        {
            "order_index": 18.0,
            "type": "fill_gap",
            "question": "There was a _____ on the backend team.",
            "correct_answer": "dependency",
            "explanation": 'A "dependency" is something another team must '
            "complete first.",
            "translations": {
                "es": {"question": "There was a _____ on the backend team."}
            },
        },
        {
            "order_index": 19.0,
            "type": "listen_and_repeat",
            "correct_answer": "This feature is out of scope for this sprint.",
            "translations": {},
        },
        {
            "order_index": 20.0,
            "type": "error_correction",
            "question": "We did not finished this story because there was a "
            "dependency.",
            "correct_answer": "We did not finish this story because there was a "
            "dependency.",
            "explanation": 'After "did not", use the base verb: "finish", not '
            '"finished".',
            "translations": {},
        },
        {
            "order_index": 21.0,
            "type": "read_aloud",
            "question": "Read aloud: dependency on the backend team",
            "content": "We did not finish this story because there was a "
            "dependency on the backend team.",
            "correct_answer": "we did not finish this story because there was a "
            "dependency on the backend team",
            "translations": {
                "es": {"question": "Lee en voz alta: dependency on the backend team"}
            },
        },
        {
            "order_index": 22.0,
            "type": "fill_gap",
            "question": "We _____ it to sprint 13.",
            "correct_answer": "pushed",
            "explanation": '"Pushed" means moved to a later sprint.',
            "translations": {"es": {"question": "We _____ it to sprint 13."}},
        },
        {
            "order_index": 23.0,
            "type": "listen_and_fill_gap",
            "question": "We are going to _____ it after the release.",
            "content": "We are going to pick it up after the release.",
            "correct_answer": "pick up",
            "explanation": 'You hear "We are going to pick it up after the release."',
            "translations": {
                "es": {"question": "We are going to _____ it after the release."}
            },
        },
        {
            "order_index": 24.0,
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'because'.",
            "content": "We did not finish this story. There was a dependency.",
            "correct_answer": "We did not finish this story because there was a "
            "dependency on the backend team.",
            "explanation": 'Use "because" to connect what happened and why.',
            "translations": {
                "es": {"question": "Combina las dos oraciones usando 'because'."}
            },
        },
        {
            "order_index": 25.0,
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: out of scope for "
            "this sprint",
            "options": {
                "words": [
                    "scope",
                    "This",
                    "of",
                    "feature",
                    "out",
                    "is",
                    "sprint.",
                    "for",
                    "this",
                ]
            },
            "correct_answer": "This feature is out of scope for this sprint.",
            "translations": {
                "es": {
                    "question": "Reordena para formar una "
                    "oracion correcta: out of "
                    "scope for this sprint"
                }
            },
        },
        {
            "order_index": 26.0,
            "type": "error_correction",
            "question": "We are going to included it in the next sprint.",
            "correct_answer": "We are going to include it in the next sprint.",
            "explanation": 'After "going to", use the base verb: "include", not '
            '"included".',
            "translations": {},
        },
        {
            "order_index": 27.0,
            "type": "listen_and_repeat",
            "correct_answer": "We did not finish this story. We are going to "
            "include it in the next sprint.",
            "translations": {},
        },
        {
            "order_index": 28.0,
            "type": "odd_one_out",
            "question": "Which word does NOT belong?",
            "options": {
                "options": [
                    {"key": "a", "text": "dependency"},
                    {"key": "b", "text": "scope"},
                    {"key": "c", "text": "pushed"},
                    {"key": "d", "text": "modal"},
                ]
            },
            "correct_answer": "modal",
            "explanation": '"Modal" is a UI element. The others describe sprint '
            "planning concepts.",
            "translations": {
                "es": {
                    "question": "¿Que palabra NO pertenece?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "dependency"},
                            {"key": "b", "text": "scope"},
                            {"key": "c", "text": "pushed"},
                            {"key": "d", "text": "modal"},
                        ]
                    },
                }
            },
        },
        {
            "order_index": 29.0,
            "type": "matching",
            "question": "Match each phrase with its meaning.",
            "options": {
                "pairs": [
                    {"left": "did not make it", "right": "not completed"},
                    {"left": "dependency", "right": "needs another team"},
                    {"left": "out of scope", "right": "not included"},
                    {"left": "pushed", "right": "moved to later"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada frase con su significado."}
            },
        },
        {
            "order_index": 30.0,
            "type": "reading",
            "question": "What is true about the two stories that did not make it?",
            "content": "In the sprint 12 review, the team has eight stories. Six "
            "stories are complete. Two stories did not make it. The "
            "first story did not make it because there was a "
            "dependency on the data team. The data team did not "
            "finish the API in time. The team is going to include "
            "this story in sprint 13. The second story did not make "
            "it because the team ran out of time. It is a large story "
            "with five subtasks. It is out of scope for this sprint. "
            "The team is going to pick it up at the beginning of the "
            "next sprint.",
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "Both stories did not make it because of dependencies",
                    },
                    {
                        "key": "b",
                        "text": "One story ran out of time "
                        "and both go to the next "
                        "sprint",
                    },
                    {"key": "c", "text": "The team completed all eight stories"},
                ]
            },
            "correct_answer": "b",
            "explanation": "One story had a dependency; the other ran out of "
            "time. Both are going to the next sprint.",
            "translations": {
                "es": {
                    "question": "¿Que es cierto sobre las "
                    "dos historias que no se "
                    "terminaron?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Ambas "
                                "historias "
                                "no "
                                "se "
                                "terminaron "
                                "por "
                                "dependencias",
                            },
                            {
                                "key": "b",
                                "text": "Una "
                                "se "
                                "quedo "
                                "sin "
                                "tiempo "
                                "y "
                                "ambas "
                                "van "
                                "al "
                                "siguiente "
                                "sprint",
                            },
                            {
                                "key": "c",
                                "text": "El equipo completo las ocho historias",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Responding to stakeholder feedback": [
        {
            "type": "vocabulary",
            "question": "point",
            "content": "point",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "point",
                "definition": "a specific idea or issue someone raises",
                "example": "That's a good point. We should fix that.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "point",
                    "content": "observación / punto",
                    "options": {
                        "definition": "una idea "
                        "o "
                        "problema "
                        "específico "
                        "que "
                        "alguien "
                        "menciona",
                        "example": "That's a good point. We should fix that.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "look into",
            "content": "look into",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "look into",
                "definition": "to investigate or check something",
                "example": "We will look into that issue.",
                "part_of_speech": "phrasal verb",
            },
            "translations": {
                "es": {
                    "question": "look into",
                    "content": "investigar / revisar",
                    "options": {
                        "definition": "investigar o revisar algo",
                        "example": "We will look into that issue.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "concern",
            "content": "concern",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "concern",
                "definition": "a worry or problem someone mentions",
                "example": "That's a valid concern. Let's address it.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "concern",
                    "content": "preocupación / inquietud",
                    "options": {
                        "definition": "una "
                        "preocupación "
                        "o "
                        "problema "
                        "que "
                        "alguien "
                        "menciona",
                        "example": "That's a valid concern. Let's address it.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "note",
            "content": "note (something)",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "note",
                "definition": "to acknowledge or record something said",
                "example": "I'll note that for the next sprint.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "note",
                    "content": "tomar nota / registrar",
                    "options": {
                        "definition": "reconocer o registrar algo dicho",
                        "example": "I'll note that for the next sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "expected",
            "content": "expected",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "expected",
                "definition": "what was planned or assumed to happen",
                "example": "The behavior was not what we expected.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "expected",
                    "content": "esperado / previsto",
                    "options": {
                        "definition": "lo que se planeó o supuso que ocurriría",
                        "example": "The behavior was not what we expected.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "address",
            "content": "address (an issue)",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "address",
                "definition": "to deal with or respond to a problem",
                "example": "We need to address the performance issue.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "address",
                    "content": "abordar / tratar (un problema)",
                    "options": {
                        "definition": "tratar o responder a un problema",
                        "example": "We need to address the performance issue.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "valid",
            "content": "valid",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "valid",
                "definition": "reasonable or acceptable",
                "example": "That's a valid concern. Thank you for raising it.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "valid",
                    "content": "válido / legítimo",
                    "options": {
                        "definition": "razonable o aceptable",
                        "example": "That's a valid concern. Thank you for raising it.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "How to respond to stakeholder feedback",
            "content": "When a stakeholder raises a concern, use these phrases "
            "to respond professionally.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "That's a valid point. We will look into it.",
                        "note": "Acknowledge, then commit to action.",
                    },
                    {
                        "sentence": "I'll note that for the next sprint.",
                        "note": "Useful when you cannot act immediately.",
                    },
                    {
                        "sentence": "Thanks for raising "
                        "that concern. We "
                        "plan to address it.",
                        "note": "Formal and polite response.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Cómo responder al feedback de los stakeholders",
                    "content": "Cuando un stakeholder "
                    "menciona una preocupación, "
                    "usa estas frases para "
                    "responder de forma "
                    "profesional.",
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'That's a valid point.'",
            "content": "That's a valid point.",
            "correct_answer": "That's a valid point.",
            "order_index": 9,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'We will look into it.'",
            "content": "We will look into it.",
            "correct_answer": "We will look into it.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Thanks for raising that concern.'",
            "content": "Thanks for raising that concern.",
            "correct_answer": "Thanks for raising that concern.",
            "order_index": 11,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "That's a ___ point. We should look into it.",
            "content": "That's a valid point. We should look into it.",
            "correct_answer": "valid",
            "order_index": 12,
            "options": {},
            "translations": {
                "es": {"question": "That's a ___ point. We should look into it."}
            },
        },
        {
            "type": "fill_gap",
            "question": "We will ___ into that issue after the review.",
            "content": "We will look into that issue after the review.",
            "correct_answer": "look",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "We will ___ into that issue after the review."}
            },
        },
        {
            "type": "fill_gap",
            "question": "I'll ___ that for the next sprint.",
            "content": "I'll note that for the next sprint.",
            "correct_answer": "note",
            "order_index": 14,
            "options": {},
            "translations": {"es": {"question": "I'll ___ that for the next sprint."}},
        },
        {
            "type": "fill_gap",
            "question": "We need to ___ the performance concern.",
            "content": "We need to address the performance concern.",
            "correct_answer": "address",
            "order_index": 15,
            "options": {},
            "translations": {
                "es": {"question": "We need to ___ the performance concern."}
            },
        },
        {
            "type": "multiple_choice",
            "question": "A stakeholder says the loading time is too slow. What "
            "is the best response?",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "That is not our problem."},
                    {
                        "key": "b",
                        "text": "That's a valid concern. We will look into it.",
                    },
                    {"key": "c", "text": "We finished the sprint on time."},
                ]
            },
            "translations": {
                "es": {
                    "question": "Un stakeholder dice que "
                    "el tiempo de carga es muy "
                    "lento. ¿Cuál es la mejor "
                    "respuesta?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "That is not our problem."},
                            {
                                "key": "b",
                                "text": "That's a valid concern. We will look into it.",
                            },
                            {"key": "c", "text": "We finished the sprint on time."},
                        ]
                    },
                }
            },
        },
        {
            "type": "multiple_choice",
            "question": "Which phrase means you will investigate the issue?",
            "content": None,
            "correct_answer": "a",
            "order_index": 17,
            "options": {
                "options": [
                    {"key": "a", "text": "We will look into it."},
                    {"key": "b", "text": "We will close it."},
                    {"key": "c", "text": "We will skip it."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué frase significa que investigarás el problema?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "We will look into it."},
                            {"key": "b", "text": "We will close it."},
                            {"key": "c", "text": "We will skip it."},
                        ]
                    },
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "Thanks for raising that ___.",
            "content": "Thanks for raising that concern.",
            "correct_answer": "concern",
            "order_index": 18,
            "options": {},
            "translations": {"es": {"question": "Thanks for raising that ___."}},
        },
        {
            "type": "listen_and_fill_gap",
            "question": "The behavior was not what we ___.",
            "content": "The behavior was not what we expected.",
            "correct_answer": "expected",
            "order_index": 19,
            "options": {},
            "translations": {"es": {"question": "The behavior was not what we ___."}},
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: valid concern",
            "content": None,
            "correct_answer": "That's a valid concern.",
            "order_index": 20,
            "options": {"words": ["concern.", "a", "That's", "valid"]},
            "translations": {
                "es": {"question": "Reorder to make a correct sentence: valid concern"}
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: look into it",
            "content": None,
            "correct_answer": "We will look into it.",
            "order_index": 21,
            "options": {"words": ["into", "will", "it.", "We", "look"]},
            "translations": {
                "es": {"question": "Reorder to make a correct sentence: look into it"}
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: note that",
            "content": None,
            "correct_answer": "I'll note that for the next sprint.",
            "order_index": 22,
            "options": {
                "words": ["sprint.", "for", "next", "I'll", "that", "the", "note"]
            },
            "translations": {
                "es": {"question": "Reorder to make a correct sentence: note that"}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'We plan to address it.'",
            "content": "We plan to address it.",
            "correct_answer": "We plan to address it.",
            "order_index": 23,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I'll note that for the next sprint.'",
            "content": "I'll note that for the next sprint.",
            "correct_answer": "I'll note that for the next sprint.",
            "order_index": 24,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "That's a vallid concern.",
            "content": "That's a valid concern.",
            "correct_answer": "That's a valid concern.",
            "order_index": 25,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "We will look in it.",
            "content": "We will look into it.",
            "correct_answer": "We will look into it.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'and': 'That's a valid "
            "point. We will look into it.'",
            "content": None,
            "correct_answer": "That's a valid point and we will look into it.",
            "order_index": 27,
            "options": {},
            "translations": {
                "es": {
                    "question": "Combina las dos oraciones "
                    "usando 'and': 'That's a "
                    "valid point. We will look "
                    "into it.'"
                }
            },
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to responding to feedback?",
            "content": "valid, concern, address, deploy",
            "correct_answer": "deploy",
            "order_index": 28,
            "options": {"words": ["valid", "concern", "address", "deploy"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está "
                    "relacionada con responder "
                    "al feedback?",
                    "content": "valid, concern, address, deploy",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each phrase to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "look into", "right": "investigate"},
                    {"left": "valid", "right": "acceptable"},
                    {"left": "address", "right": "deal with"},
                    {"left": "note", "right": "record"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada frase con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What does the team promise to do?",
            "content": "At the sprint review, a stakeholder says the export "
            "button is hard to find. The team responds: 'That's a "
            "valid concern. We will look into it and address it in "
            "the next sprint.'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "They promise to remove the export button."},
                    {
                        "key": "b",
                        "text": "They promise to look into "
                        "the issue and address it "
                        "next sprint.",
                    },
                    {
                        "key": "c",
                        "text": "They promise to close the sprint immediately.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué promete hacer el equipo?",
                    "content": "En la sprint review, un "
                    "stakeholder dice que el "
                    "botón de exportar es "
                    "difícil de encontrar. El "
                    "equipo responde: 'That's a "
                    "valid concern. We will "
                    "look into it and address "
                    "it in the next sprint.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Prometen eliminar el botón de exportar.",
                            },
                            {
                                "key": "b",
                                "text": "Prometen "
                                "investigar "
                                "el "
                                "problema "
                                "y "
                                "abordarlo "
                                "en "
                                "el "
                                "próximo "
                                "sprint.",
                            },
                            {
                                "key": "c",
                                "text": "Prometen cerrar el sprint de inmediato.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Explaining a bug found in the review": [
        {
            "type": "vocabulary",
            "question": "found",
            "content": "found (a bug)",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "found",
                "definition": "discovered something unexpected",
                "example": "We found a bug during testing.",
                "part_of_speech": "verb (past)",
            },
            "translations": {
                "es": {
                    "question": "found",
                    "content": "encontramos / descubrimos (un bug)",
                    "options": {
                        "definition": "descubrimos algo inesperado",
                        "example": "We found a bug during testing.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "only happens",
            "content": "only happens",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "only happens",
                "definition": "occurs exclusively in specific conditions",
                "example": "It only happens when the user is not logged in.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "only happens",
                    "content": "solo ocurre / solo pasa",
                    "options": {
                        "definition": "ocurre "
                        "exclusivamente "
                        "en "
                        "condiciones "
                        "específicas",
                        "example": "It only happens when the user is not logged in.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "reproduce",
            "content": "reproduce (a bug)",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "reproduce",
                "definition": "to make a bug happen again intentionally",
                "example": "We can reproduce it every time on Safari.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "reproduce",
                    "content": "reproducir (un bug)",
                    "options": {
                        "definition": "hacer "
                        "que un "
                        "bug "
                        "ocurra "
                        "de "
                        "nuevo "
                        "intencionalmente",
                        "example": "We can reproduce it every time on Safari.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "impact",
            "content": "impact",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "impact",
                "definition": "the effect or consequence of a bug",
                "example": "The impact is low because only a few users are affected.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "impact",
                    "content": "impacto / efecto",
                    "options": {
                        "definition": "el efecto o consecuencia de un bug",
                        "example": "The "
                        "impact is "
                        "low "
                        "because "
                        "only a "
                        "few users "
                        "are "
                        "affected.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "fix",
            "content": "fix (a bug)",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "fix",
                "definition": "to repair or resolve a problem in the code",
                "example": "We will fix it in the next sprint.",
                "part_of_speech": "verb / noun",
            },
            "translations": {
                "es": {
                    "question": "fix",
                    "content": "arreglar / corrección",
                    "options": {
                        "definition": "reparar o resolver un problema en el código",
                        "example": "We will fix it in the next sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "affects",
            "content": "affects",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "affects",
                "definition": "has a negative impact on something or someone",
                "example": "It affects users who export large files.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "affects",
                    "content": "afecta",
                    "options": {
                        "definition": "tiene un impacto negativo en algo o alguien",
                        "example": "It affects users who export large files.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "workaround",
            "content": "workaround",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "workaround",
                "definition": "a temporary solution while the real fix is pending",
                "example": "There is a workaround: use the CSV export instead.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "workaround",
                    "content": "solución temporal / alternativa",
                    "options": {
                        "definition": "una "
                        "solución "
                        "temporal "
                        "mientras "
                        "se "
                        "espera "
                        "el "
                        "arreglo "
                        "real",
                        "example": "There is a workaround: use the CSV export instead.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "How to explain a bug in a sprint review",
            "content": "Use these phrases to describe a bug clearly during a review.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "We found a bug during the demo.",
                        "note": "Simple way to introduce the issue.",
                    },
                    {
                        "sentence": "It only happens when the user is on mobile.",
                        "note": "Describe the specific condition.",
                    },
                    {
                        "sentence": "The impact is low, "
                        "but we will fix it "
                        "next sprint.",
                        "note": "Reassure the audience.",
                    },
                    {
                        "sentence": "There is a workaround for now.",
                        "note": "Offer a temporary solution.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Cómo explicar un bug en una sprint review",
                    "content": "Usa estas frases para "
                    "describir un bug "
                    "claramente durante una "
                    "revisión.",
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'We found a bug during the demo.'",
            "content": "We found a bug during the demo.",
            "correct_answer": "We found a bug during the demo.",
            "order_index": 9,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The impact is low.'",
            "content": "The impact is low.",
            "correct_answer": "The impact is low.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'There is a workaround for now.'",
            "content": "There is a workaround for now.",
            "correct_answer": "There is a workaround for now.",
            "order_index": 11,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "We ___ a bug during the demo.",
            "content": "We found a bug during the demo.",
            "correct_answer": "found",
            "order_index": 12,
            "options": {},
            "translations": {"es": {"question": "We ___ a bug during the demo."}},
        },
        {
            "type": "fill_gap",
            "question": "It only ___ when the user is not logged in.",
            "content": "It only happens when the user is not logged in.",
            "correct_answer": "happens",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "It only ___ when the user is not logged in."}
            },
        },
        {
            "type": "fill_gap",
            "question": "The ___ is low because very few users are affected.",
            "content": "The impact is low because very few users are affected.",
            "correct_answer": "impact",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {
                    "question": "The ___ is low because very few users are affected."
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "There is a ___ for now: use the old export button.",
            "content": "There is a workaround for now: use the old export button.",
            "correct_answer": "workaround",
            "order_index": 15,
            "options": {},
            "translations": {
                "es": {"question": "There is a ___ for now: use the old export button."}
            },
        },
        {
            "type": "multiple_choice",
            "question": "What does 'workaround' mean?",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "A permanent fix for the bug."},
                    {
                        "key": "b",
                        "text": "A temporary solution while the real fix is pending.",
                    },
                    {"key": "c", "text": "A way to close the ticket."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué significa 'workaround'?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Una solución permanente para el bug.",
                            },
                            {
                                "key": "b",
                                "text": "Una "
                                "solución "
                                "temporal "
                                "mientras "
                                "se "
                                "espera "
                                "el "
                                "arreglo "
                                "real.",
                            },
                            {"key": "c", "text": "Una forma de cerrar el ticket."},
                        ]
                    },
                }
            },
        },
        {
            "type": "multiple_choice",
            "question": "Which phrase describes who is affected by a bug?",
            "content": None,
            "correct_answer": "c",
            "order_index": 17,
            "options": {
                "options": [
                    {"key": "a", "text": "We can reproduce it."},
                    {"key": "b", "text": "We found a bug."},
                    {"key": "c", "text": "It affects users who export large files."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué frase describe a quién afecta un bug?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "We can reproduce it."},
                            {"key": "b", "text": "We found a bug."},
                            {
                                "key": "c",
                                "text": "It affects users who export large files.",
                            },
                        ]
                    },
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "We can ___ it every time on Safari.",
            "content": "We can reproduce it every time on Safari.",
            "correct_answer": "reproduce",
            "order_index": 18,
            "options": {},
            "translations": {"es": {"question": "We can ___ it every time on Safari."}},
        },
        {
            "type": "listen_and_fill_gap",
            "question": "It ___ users who export large files.",
            "content": "It affects users who export large files.",
            "correct_answer": "affects",
            "order_index": 19,
            "options": {},
            "translations": {
                "es": {"question": "It ___ users who export large files."}
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: found a bug",
            "content": None,
            "correct_answer": "We found a bug during the demo.",
            "order_index": 20,
            "options": {"words": ["bug", "demo.", "We", "during", "a", "found", "the"]},
            "translations": {
                "es": {"question": "Reorder to make a correct sentence: found a bug"}
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: only happens",
            "content": None,
            "correct_answer": "It only happens when the user is not logged in.",
            "order_index": 21,
            "options": {
                "words": [
                    "not",
                    "in.",
                    "It",
                    "the",
                    "only",
                    "logged",
                    "when",
                    "user",
                    "is",
                    "happens",
                ]
            },
            "translations": {
                "es": {"question": "Reorder to make a correct sentence: only happens"}
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: workaround for now",
            "content": None,
            "correct_answer": "There is a workaround for now.",
            "order_index": 22,
            "options": {"words": ["now.", "is", "There", "workaround", "for", "a"]},
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: workaround for now"
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'We will fix it in the next sprint.'",
            "content": "We will fix it in the next sprint.",
            "correct_answer": "We will fix it in the next sprint.",
            "order_index": 23,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'The impact is low, but we will fix it.'",
            "content": "The impact is low, but we will fix it.",
            "correct_answer": "The impact is low, but we will fix it.",
            "order_index": 24,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "We finded a bug during the demo.",
            "content": "We found a bug during the demo.",
            "correct_answer": "We found a bug during the demo.",
            "order_index": 25,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "There is a workarond for now.",
            "content": "There is a workaround for now.",
            "correct_answer": "There is a workaround for now.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'but': 'The impact is "
            "low. We will fix it next sprint.'",
            "content": None,
            "correct_answer": "The impact is low, but we will fix it next sprint.",
            "order_index": 27,
            "options": {},
            "translations": {
                "es": {
                    "question": "Combina las dos "
                    "oraciones usando 'but': "
                    "'The impact is low. We "
                    "will fix it next "
                    "sprint.'"
                }
            },
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to describing a bug?",
            "content": "found, reproduce, workaround, deploy",
            "correct_answer": "deploy",
            "order_index": 28,
            "options": {"words": ["found", "reproduce", "workaround", "deploy"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está "
                    "relacionada con "
                    "describir un bug?",
                    "content": "found, reproduce, workaround, deploy",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "reproduce", "right": "make the bug happen again"},
                    {"left": "impact", "right": "the effect of the bug"},
                    {"left": "fix", "right": "resolve the problem"},
                    {"left": "workaround", "right": "temporary solution"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What does the team offer while the fix is pending?",
            "content": "During the sprint review, the team explains: 'We found "
            "a bug. It only happens when the user is on a slow "
            "connection. The impact is low and we can reproduce it. "
            "We opened a ticket and there is a workaround: users "
            "can refresh the page.'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "They offer to close the ticket."},
                    {"key": "b", "text": "They offer a workaround: refresh the page."},
                    {"key": "c", "text": "They offer to remove the feature."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué ofrece el equipo mientras se espera el arreglo?",
                    "content": "Durante la sprint "
                    "review, el equipo "
                    "explica: 'We found a "
                    "bug. It only happens "
                    "when the user is on a "
                    "slow connection. The "
                    "impact is low and we can "
                    "reproduce it. We opened "
                    "a ticket and there is a "
                    "workaround: users can "
                    "refresh the page.'",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Ofrecen cerrar el ticket."},
                            {
                                "key": "b",
                                "text": "Ofrecen un workaround: refrescar la página.",
                            },
                            {"key": "c", "text": "Ofrecen eliminar la funcionalidad."},
                        ]
                    },
                }
            },
        },
    ],
    "Talking about the next sprint": [
        {
            "type": "vocabulary",
            "question": "pick up",
            "content": "pick up",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "pick up",
                "definition": "to start working on a new task or ticket",
                "example": "We will pick up the payment flow next sprint.",
                "part_of_speech": "phrasal verb",
            },
            "translations": {
                "es": {
                    "question": "pick up",
                    "content": "tomar / empezar (una tarea)",
                    "options": {
                        "definition": "empezar a trabajar en una nueva tarea o ticket",
                        "example": "We will pick up the payment flow next sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "carry over",
            "content": "carry over",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "carry over",
                "definition": "to move an unfinished task to the next sprint",
                "example": "We will carry over two stories to the next sprint.",
                "part_of_speech": "phrasal verb",
            },
            "translations": {
                "es": {
                    "question": "carry over",
                    "content": "trasladar / pasar al siguiente sprint",
                    "options": {
                        "definition": "mover una "
                        "tarea no "
                        "terminada al "
                        "siguiente "
                        "sprint",
                        "example": "We will carry over two stories to the next sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "focus on",
            "content": "focus on",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "focus on",
                "definition": "to concentrate effort on a specific area",
                "example": "Next sprint we will focus on performance.",
                "part_of_speech": "phrasal verb",
            },
            "translations": {
                "es": {
                    "question": "focus on",
                    "content": "enfocarse en",
                    "options": {
                        "definition": "concentrar el esfuerzo en un área específica",
                        "example": "Next sprint we will focus on performance.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "goal",
            "content": "goal",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "goal",
                "definition": "the main objective for the sprint",
                "example": "The goal of the next sprint is to improve the "
                "checkout flow.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "goal",
                    "content": "objetivo / meta",
                    "options": {
                        "definition": "el objetivo principal del sprint",
                        "example": "The goal of the "
                        "next sprint is "
                        "to improve the "
                        "checkout "
                        "flow.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "capacity",
            "content": "capacity",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "capacity",
                "definition": "the amount of work the team can handle in a sprint",
                "example": "Our capacity is lower next sprint because of holidays.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "capacity",
                    "content": "capacidad (del equipo)",
                    "options": {
                        "definition": "la cantidad "
                        "de trabajo "
                        "que el equipo "
                        "puede manejar "
                        "en un sprint",
                        "example": "Our capacity is "
                        "lower next "
                        "sprint because "
                        "of holidays.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "tentative",
            "content": "tentative",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "tentative",
                "definition": "not confirmed, subject to change",
                "example": "The release date is tentative.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "tentative",
                    "content": "tentativo / provisional",
                    "options": {
                        "definition": "no confirmado, sujeto a cambios",
                        "example": "The release date is tentative.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "aim",
            "content": "aim to",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "aim",
                "definition": "to intend or plan to do something",
                "example": "We aim to ship the feature by end of month.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "aim",
                    "content": "apuntar a / tener como objetivo",
                    "options": {
                        "definition": "tener la intención de hacer algo",
                        "example": "We aim to ship the feature by end of month.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Phrases for talking about the next sprint",
            "content": "Use these expressions to explain the team's plans for the "
            "upcoming sprint.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "We will carry over two "
                        "stories to the next "
                        "sprint.",
                        "note": "For unfinished work.",
                    },
                    {
                        "sentence": "Next sprint, we will "
                        "focus on performance "
                        "improvements.",
                        "note": "For stating the sprint theme.",
                    },
                    {
                        "sentence": "Our capacity is lower because of the holiday.",
                        "note": "For explaining constraints.",
                    },
                    {
                        "sentence": "We aim to ship the new "
                        "dashboard by the end of "
                        "the sprint.",
                        "note": "For setting expectations.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Frases para hablar del próximo sprint",
                    "content": "Usa estas expresiones para "
                    "explicar los planes del equipo "
                    "para el próximo sprint.",
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'We will carry over two stories.'",
            "content": "We will carry over two stories.",
            "correct_answer": "We will carry over two stories.",
            "order_index": 9,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Next sprint, we will focus on "
            "performance.'",
            "content": "Next sprint, we will focus on performance.",
            "correct_answer": "Next sprint, we will focus on performance.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'We aim to ship the feature by end of "
            "sprint.'",
            "content": "We aim to ship the feature by end of sprint.",
            "correct_answer": "We aim to ship the feature by end of sprint.",
            "order_index": 11,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "We will ___ over two stories to the next sprint.",
            "content": "We will carry over two stories to the next sprint.",
            "correct_answer": "carry",
            "order_index": 12,
            "options": {},
            "translations": {
                "es": {"question": "We will ___ over two stories to the next sprint."}
            },
        },
        {
            "type": "fill_gap",
            "question": "Next sprint, we will ___ on the payment flow.",
            "content": "Next sprint, we will focus on the payment flow.",
            "correct_answer": "focus",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "Next sprint, we will ___ on the payment flow."}
            },
        },
        {
            "type": "fill_gap",
            "question": "The ___ of the next sprint is to improve checkout.",
            "content": "The goal of the next sprint is to improve checkout.",
            "correct_answer": "goal",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "The ___ of the next sprint is to improve checkout."}
            },
        },
        {
            "type": "fill_gap",
            "question": "Our ___ is lower next sprint because of holidays.",
            "content": "Our capacity is lower next sprint because of holidays.",
            "correct_answer": "capacity",
            "order_index": 15,
            "options": {},
            "translations": {
                "es": {"question": "Our ___ is lower next sprint because of holidays."}
            },
        },
        {
            "type": "multiple_choice",
            "question": "Which phrase means to move unfinished work to the next "
            "sprint?",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "pick up"},
                    {"key": "b", "text": "carry over"},
                    {"key": "c", "text": "focus on"},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué frase significa mover "
                    "trabajo no terminado al "
                    "siguiente sprint?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "pick up"},
                            {"key": "b", "text": "carry over"},
                            {"key": "c", "text": "focus on"},
                        ]
                    },
                }
            },
        },
        {
            "type": "multiple_choice",
            "question": "What does 'tentative' mean in 'The release date is "
            "tentative'?",
            "content": None,
            "correct_answer": "a",
            "order_index": 17,
            "options": {
                "options": [
                    {"key": "a", "text": "Not confirmed, may change."},
                    {"key": "b", "text": "Already shipped."},
                    {"key": "c", "text": "Cancelled."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué significa 'tentative' en "
                    "'The release date is "
                    "tentative'?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "No confirmado, puede cambiar."},
                            {"key": "b", "text": "Ya enviado."},
                            {"key": "c", "text": "Cancelado."},
                        ]
                    },
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "We will ___ up the payment flow next sprint.",
            "content": "We will pick up the payment flow next sprint.",
            "correct_answer": "pick",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "We will ___ up the payment flow next sprint."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "We ___ to ship the feature by end of sprint.",
            "content": "We aim to ship the feature by end of sprint.",
            "correct_answer": "aim",
            "order_index": 19,
            "options": {},
            "translations": {
                "es": {"question": "We ___ to ship the feature by end of sprint."}
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: carry over stories",
            "content": None,
            "correct_answer": "We will carry over two stories to the next sprint.",
            "order_index": 20,
            "options": {
                "words": [
                    "sprint.",
                    "stories",
                    "the",
                    "carry",
                    "We",
                    "two",
                    "next",
                    "to",
                    "over",
                    "will",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: carry over stories"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: focus on payment flow",
            "content": None,
            "correct_answer": "Next sprint, we will focus on the payment flow.",
            "order_index": 21,
            "options": {
                "words": [
                    "flow.",
                    "sprint,",
                    "on",
                    "Next",
                    "will",
                    "payment",
                    "the",
                    "focus",
                    "we",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: focus on payment "
                    "flow"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: goal of next sprint",
            "content": None,
            "correct_answer": "The goal of the next sprint is to improve checkout.",
            "order_index": 22,
            "options": {
                "words": [
                    "checkout.",
                    "sprint",
                    "The",
                    "next",
                    "is",
                    "of",
                    "improve",
                    "the",
                    "goal",
                    "to",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: goal of next "
                    "sprint"
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Our capacity is lower next sprint because of "
            "holidays.'",
            "content": "Our capacity is lower next sprint because of holidays.",
            "correct_answer": "Our capacity is lower next sprint because of holidays.",
            "order_index": 23,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'The release date is tentative.'",
            "content": "The release date is tentative.",
            "correct_answer": "The release date is tentative.",
            "order_index": 24,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "We will carry on two stories to the next sprint.",
            "content": "We will carry over two stories to the next sprint.",
            "correct_answer": "We will carry over two stories to the next sprint.",
            "order_index": 25,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "We aim to ship the feature by end of sprint.",
            "content": "We aim to ship the feature by end of sprint.",
            "correct_answer": "We aim to ship the feature by end of sprint.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'because': 'Our capacity is "
            "lower. We have holidays.'",
            "content": None,
            "correct_answer": "Our capacity is lower because we have holidays.",
            "order_index": 27,
            "options": {},
            "translations": {
                "es": {
                    "question": "Combina las dos oraciones "
                    "usando 'because': 'Our "
                    "capacity is lower. We have "
                    "holidays.'"
                }
            },
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to planning the next sprint?",
            "content": "goal, capacity, carry over, standup",
            "correct_answer": "standup",
            "order_index": 28,
            "options": {"words": ["goal", "capacity", "carry over", "standup"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está "
                    "relacionada con planear el "
                    "próximo sprint?",
                    "content": "goal, capacity, carry over, standup",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each phrase to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "carry over", "right": "move to next sprint"},
                    {"left": "pick up", "right": "start a new task"},
                    {"left": "aim to", "right": "intend to"},
                    {"left": "tentative", "right": "not confirmed"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada frase con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is the team's plan for the next sprint?",
            "content": "At the end of the sprint review, the team says: 'We will "
            "carry over two stories and focus on the payment flow. Our "
            "capacity is a bit lower next sprint because of a holiday, but "
            "we aim to ship the new checkout by end of sprint. The release "
            "date is tentative.'",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "They plan to carry over two "
                        "stories and focus on the "
                        "payment flow.",
                    },
                    {
                        "key": "b",
                        "text": "They plan to cancel the sprint due to holidays.",
                    },
                    {"key": "c", "text": "They plan to focus on bug fixes only."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Cuál es el plan del equipo para el próximo sprint?",
                    "content": "Al final de la sprint review, "
                    "el equipo dice: 'We will carry "
                    "over two stories and focus on "
                    "the payment flow. Our capacity "
                    "is a bit lower next sprint "
                    "because of a holiday, but we "
                    "aim to ship the new checkout by "
                    "end of sprint. The release date "
                    "is tentative.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Planean "
                                "trasladar "
                                "dos "
                                "historias "
                                "y "
                                "enfocarse "
                                "en "
                                "el "
                                "flujo "
                                "de "
                                "pago.",
                            },
                            {
                                "key": "b",
                                "text": "Planean "
                                "cancelar "
                                "el "
                                "sprint "
                                "por "
                                "las "
                                "vacaciones.",
                            },
                            {
                                "key": "c",
                                "text": "Planean enfocarse solo en corrección de bugs.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Demoing with narration": [
        {
            "type": "vocabulary",
            "question": "clicking",
            "content": "clicking",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "clicking",
                "definition": "pressing a button or link with the mouse",
                "example": "I'm clicking the Save button now.",
                "part_of_speech": "verb (present participle)",
            },
            "translations": {
                "es": {
                    "question": "clicking",
                    "content": "haciendo clic",
                    "options": {
                        "definition": "presionando un botón o enlace con el ratón",
                        "example": "I'm clicking the Save button now.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "opening",
            "content": "opening",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "opening",
                "definition": "navigating to or launching a page or modal",
                "example": "I'm opening the settings page.",
                "part_of_speech": "verb (present participle)",
            },
            "translations": {
                "es": {
                    "question": "opening",
                    "content": "abriendo",
                    "options": {
                        "definition": "navegando a o lanzando una página o modal",
                        "example": "I'm opening the settings page.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "loading",
            "content": "loading",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "loading",
                "definition": "fetching data and rendering it on the screen",
                "example": "The data is loading from the server.",
                "part_of_speech": "verb (present participle)",
            },
            "translations": {
                "es": {
                    "question": "loading",
                    "content": "cargando",
                    "options": {
                        "definition": "obteniendo datos y mostrándolos en la pantalla",
                        "example": "The data is loading from the server.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "redirecting",
            "content": "redirecting",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "redirecting",
                "definition": "automatically sending the user to a different page",
                "example": "After login, the app is redirecting to the dashboard.",
                "part_of_speech": "verb (present participle)",
            },
            "translations": {
                "es": {
                    "question": "redirecting",
                    "content": "redireccionando",
                    "options": {
                        "definition": "enviando "
                        "automáticamente al "
                        "usuario a otra "
                        "página",
                        "example": "After login, the app is "
                        "redirecting to the "
                        "dashboard.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "entering",
            "content": "entering",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "entering",
                "definition": "typing text into a field",
                "example": "I'm entering the search term now.",
                "part_of_speech": "verb (present participle)",
            },
            "translations": {
                "es": {
                    "question": "entering",
                    "content": "ingresando / escribiendo",
                    "options": {
                        "definition": "escribiendo texto en un campo",
                        "example": "I'm entering the search term now.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "notice",
            "content": "notice",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "notice",
                "definition": "to draw attention to something visible on screen",
                "example": "Notice how the table updates automatically.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "notice",
                    "content": "notar / fijarse en",
                    "options": {
                        "definition": "llamar la atención "
                        "sobre algo visible "
                        "en pantalla",
                        "example": "Notice how the table updates automatically.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "walk through",
            "content": "walk through",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "walk through",
                "definition": "to demonstrate or explain step by step",
                "example": "I'm going to walk through the new flow.",
                "part_of_speech": "phrasal verb",
            },
            "translations": {
                "es": {
                    "question": "walk through",
                    "content": "recorrer / mostrar paso a paso",
                    "options": {
                        "definition": "demostrar o explicar paso a paso",
                        "example": "I'm going to walk through the new flow.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "How to narrate a demo",
            "content": "When demoing a feature, narrate each action using the present "
            "continuous so stakeholders can follow along.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "I'm going to walk through the new checkout flow.",
                        "note": "Introduce the demo.",
                    },
                    {
                        "sentence": "I'm clicking the checkout button now.",
                        "note": "Narrate each action in real time.",
                    },
                    {
                        "sentence": "Notice how the page is loading the order summary.",
                        "note": "Draw attention to key moments.",
                    },
                    {
                        "sentence": "After this, the app is "
                        "redirecting to the confirmation "
                        "screen.",
                        "note": "Explain what happens next.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Cómo narrar una demo",
                    "content": "Al hacer una demo de una "
                    "funcionalidad, narra cada acción en "
                    "presente continuo para que los "
                    "stakeholders puedan seguirla.",
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I'm clicking the checkout button now.'",
            "content": "I'm clicking the checkout button now.",
            "correct_answer": "I'm clicking the checkout button now.",
            "order_index": 9,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Notice how the page is loading.'",
            "content": "Notice how the page is loading.",
            "correct_answer": "Notice how the page is loading.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I'm going to walk through the new flow.'",
            "content": "I'm going to walk through the new flow.",
            "correct_answer": "I'm going to walk through the new flow.",
            "order_index": 11,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "I'm going to ___ through the new checkout flow.",
            "content": "I'm going to walk through the new checkout flow.",
            "correct_answer": "walk",
            "order_index": 12,
            "options": {},
            "translations": {
                "es": {"question": "I'm going to ___ through the new checkout flow."}
            },
        },
        {
            "type": "fill_gap",
            "question": "___ how the table updates automatically.",
            "content": "Notice how the table updates automatically.",
            "correct_answer": "Notice",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "___ how the table updates automatically."}
            },
        },
        {
            "type": "fill_gap",
            "question": "The app is ___ to the dashboard after login.",
            "content": "The app is redirecting to the dashboard after login.",
            "correct_answer": "redirecting",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "The app is ___ to the dashboard after login."}
            },
        },
        {
            "type": "fill_gap",
            "question": "I'm ___ my username in the field.",
            "content": "I'm entering my username in the field.",
            "correct_answer": "entering",
            "order_index": 15,
            "options": {},
            "translations": {"es": {"question": "I'm ___ my username in the field."}},
        },
        {
            "type": "multiple_choice",
            "question": "Which phrase introduces the start of a demo?",
            "content": None,
            "correct_answer": "c",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "We found a bug."},
                    {"key": "b", "text": "The sprint is done."},
                    {"key": "c", "text": "I'm going to walk through the new flow."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué frase introduce el inicio de una demo?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "We found a bug."},
                            {"key": "b", "text": "The sprint is done."},
                            {
                                "key": "c",
                                "text": "I'm going to walk through the new flow.",
                            },
                        ]
                    },
                }
            },
        },
        {
            "type": "multiple_choice",
            "question": "A developer says 'Notice how the page is loading the data.' What is "
            "happening?",
            "content": None,
            "correct_answer": "a",
            "order_index": 17,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "They are drawing attention to the loading state.",
                    },
                    {"key": "b", "text": "They are reporting an error."},
                    {"key": "c", "text": "They are asking a question."},
                ]
            },
            "translations": {
                "es": {
                    "question": "Un desarrollador dice 'Notice how the "
                    "page is loading the data.' ¿Qué está "
                    "pasando?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Está "
                                "llamando "
                                "la "
                                "atención "
                                "sobre "
                                "el "
                                "estado "
                                "de "
                                "carga.",
                            },
                            {"key": "b", "text": "Está reportando un error."},
                            {"key": "c", "text": "Está haciendo una pregunta."},
                        ]
                    },
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I'm ___ the settings page now.",
            "content": "I'm opening the settings page now.",
            "correct_answer": "opening",
            "order_index": 18,
            "options": {},
            "translations": {"es": {"question": "I'm ___ the settings page now."}},
        },
        {
            "type": "listen_and_fill_gap",
            "question": "The data is ___ from the server.",
            "content": "The data is loading from the server.",
            "correct_answer": "loading",
            "order_index": 19,
            "options": {},
            "translations": {"es": {"question": "The data is ___ from the server."}},
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: walk through the flow",
            "content": None,
            "correct_answer": "I'm going to walk through the new flow.",
            "order_index": 20,
            "options": {
                "words": [
                    "going",
                    "new",
                    "I'm",
                    "the",
                    "flow.",
                    "walk",
                    "to",
                    "through",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "walk through the flow"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: clicking the button",
            "content": None,
            "correct_answer": "I'm clicking the checkout button now.",
            "order_index": 21,
            "options": {
                "words": ["now.", "button", "checkout", "clicking", "the", "I'm"]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "clicking the button"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: notice how it updates",
            "content": None,
            "correct_answer": "Notice how the table updates automatically.",
            "order_index": 22,
            "options": {
                "words": ["automatically.", "table", "Notice", "the", "how", "updates"]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "notice how it updates"
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'After login, the app is redirecting to the dashboard.'",
            "content": "After login, the app is redirecting to the dashboard.",
            "correct_answer": "After login, the app is redirecting to the dashboard.",
            "order_index": 23,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I'm entering the search term now.'",
            "content": "I'm entering the search term now.",
            "correct_answer": "I'm entering the search term now.",
            "order_index": 24,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I'm walk through the new checkout flow.",
            "content": "I'm walking through the new checkout flow.",
            "correct_answer": "I'm walking through the new checkout flow.",
            "order_index": 25,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "Notice how the page is load the data.",
            "content": "Notice how the page is loading the data.",
            "correct_answer": "Notice how the page is loading the data.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'and': 'I'm clicking the button. "
            "The page is loading.'",
            "content": None,
            "correct_answer": "I'm clicking the button and the page is loading.",
            "order_index": 27,
            "options": {},
            "translations": {
                "es": {
                    "question": "Combina las dos oraciones usando "
                    "'and': 'I'm clicking the button. The "
                    "page is loading.'"
                }
            },
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT describe a live action during a demo?",
            "content": "clicking, loading, entering, planning",
            "correct_answer": "planning",
            "order_index": 28,
            "options": {"words": ["clicking", "loading", "entering", "planning"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO describe una acción "
                    "en vivo durante una demo?",
                    "content": "clicking, loading, entering, planning",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each action to what it describes.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "clicking", "right": "pressing a button"},
                    {"left": "entering", "right": "typing in a field"},
                    {"left": "redirecting", "right": "going to another page"},
                    {"left": "loading", "right": "fetching data"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada acción con lo que describe."}
            },
        },
        {
            "type": "reading",
            "question": "What does the developer do during the demo?",
            "content": "During the sprint review, a developer demos the new feature: 'I'm "
            "going to walk through the new onboarding flow. I'm clicking the Get "
            "Started button. Notice how the page is loading the user's data. Now "
            "the app is redirecting to the dashboard. I'm entering the team name "
            "in the field.'",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "The developer narrates each action "
                        "while demoing the flow.",
                    },
                    {
                        "key": "b",
                        "text": "The developer reads a list of bugs "
                        "found in the sprint.",
                    },
                    {
                        "key": "c",
                        "text": "The developer explains the next sprint plan.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué hace el desarrollador durante la demo?",
                    "content": "Durante la sprint review, un "
                    "desarrollador hace la demo de la nueva "
                    "funcionalidad: 'I'm going to walk "
                    "through the new onboarding flow. I'm "
                    "clicking the Get Started button. "
                    "Notice how the page is loading the "
                    "user's data. Now the app is "
                    "redirecting to the dashboard. I'm "
                    "entering the team name in the field.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "El "
                                "desarrollador "
                                "narra "
                                "cada "
                                "acción "
                                "mientras "
                                "hace la "
                                "demo "
                                "del "
                                "flujo.",
                            },
                            {
                                "key": "b",
                                "text": "El "
                                "desarrollador "
                                "lee una "
                                "lista "
                                "de bugs "
                                "encontrados "
                                "en el "
                                "sprint.",
                            },
                            {
                                "key": "c",
                                "text": "El "
                                "desarrollador "
                                "explica "
                                "el plan "
                                "del "
                                "próximo "
                                "sprint.",
                            },
                        ]
                    },
                }
            },
        },
    ],
}


# ---------------------------------------------------------------------------
# A2 — Sprint Planning (appended)
# ---------------------------------------------------------------------------

DATA["Sprint Planning"] = {
    "Estimating stories": [
        {
            "type": "vocabulary",
            "question": "estimate",
            "content": "estimate",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "estimate",
                "definition": "To give a number that represents the complexity of a "
                "story.",
                "example": "I think this is a three.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "estimate",
                    "content": "estimar",
                    "options": {
                        "definition": "Dar un número que "
                        "representa la "
                        "complejidad de una "
                        "historia.",
                        "example": "I think this is a three.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "complexity",
            "content": "complexity",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "complexity",
                "definition": "How difficult or involved a story is.",
                "example": "The complexity of this story is high.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "complexity",
                    "content": "complejidad",
                    "options": {
                        "definition": "Qué tan difícil o elaborada es una historia.",
                        "example": "The complexity of this story is high.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "story points",
            "content": "story points",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "story points",
                "definition": "Units used to measure the complexity of a story.",
                "example": "I think this is five story points.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "story points",
                    "content": "puntos de historia",
                    "options": {
                        "definition": "Unidades usadas para "
                        "medir la complejidad de "
                        "una historia.",
                        "example": "I think this is five story points.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "split",
            "content": "split",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "split",
                "definition": "To divide a large story into smaller ones.",
                "example": "Can we split this story into two?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "split",
                    "content": "dividir",
                    "options": {
                        "definition": "Dividir una historia "
                        "grande en historias más "
                        "pequeñas.",
                        "example": "Can we split this story into two?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "bigger than",
            "content": "bigger than",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "bigger than",
                "definition": "More complex than expected.",
                "example": "I think this is bigger than a three.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "bigger than",
                    "content": "más grande que",
                    "options": {
                        "definition": "Más complejo de lo esperado.",
                        "example": "I think this is bigger than a three.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "similar",
            "content": "similar",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "similar",
                "definition": "Like something the team did before.",
                "example": "Did we do something similar before?",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "similar",
                    "content": "similar / parecido",
                    "options": {
                        "definition": "Parecido a algo que el equipo hizo antes.",
                        "example": "Did we do something similar before?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "agree",
            "content": "agree",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "agree",
                "definition": "To have the same opinion as someone else.",
                "example": "I agree with Carlos. I think this is a five.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "agree",
                    "content": "estar de acuerdo",
                    "options": {
                        "definition": "Tener la misma opinión que otra persona.",
                        "example": "I agree with Carlos. I think this is a five.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "not sure",
            "content": "not sure",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "word": "not sure",
                "definition": "Not certain about something.",
                "example": "I am not sure. I need more information.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "not sure",
                    "content": "no estoy seguro",
                    "options": {
                        "definition": "No estar seguro de algo.",
                        "example": "I am not sure. I need more information.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Estimating stories: giving and justifying your estimate",
            "content": "Use these phrases during sprint planning to give your estimate and "
            "explain your reasoning.",
            "correct_answer": "understood",
            "order_index": 9,
            "options": {
                "examples": [
                    {
                        "sentence": "I think this is a three.",
                        "note": "Giving an estimate.",
                    },
                    {
                        "sentence": "I think this is five story points.",
                        "note": "Giving an estimate with units.",
                    },
                    {
                        "sentence": "I think this is bigger because there "
                        "is a dependency on the backend.",
                        "note": "Justifying your estimate.",
                    },
                    {
                        "sentence": "This is similar to something we did "
                        "in sprint 10. That was a five.",
                        "note": "Justifying by comparison.",
                    },
                    {
                        "sentence": "I am not sure. I need more information.",
                        "note": "Asking for more information before estimating.",
                    },
                    {
                        "sentence": "I agree with Carlos. I think this is a five.",
                        "note": "Agreeing with a teammate's estimate.",
                    },
                    {
                        "sentence": "Can we split this story? It is too big.",
                        "note": "Suggesting a split when the story is too large.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Estimar historias: dar y justificar tu estimación",
                    "content": "Usa estas frases durante la sprint "
                    "planning para dar tu estimación y explicar "
                    "tu razonamiento.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I think this is _____ than a three.",
            "content": "I think this is bigger than a three.",
            "correct_answer": "bigger",
            "order_index": 10,
            "options": {},
            "translations": {"es": {"question": "I think this is _____ than a three."}},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I think this is a three.'",
            "content": "I think this is a three.",
            "correct_answer": "I think this is a three.",
            "order_index": 11,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Can we _____ this story? It is too big for one sprint.",
            "content": None,
            "correct_answer": "b",
            "order_index": 12,
            "options": {
                "options": [
                    {"key": "a", "text": "break"},
                    {"key": "b", "text": "split"},
                    {"key": "c", "text": "cut"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Can we _____ this story? It is too big "
                    "for one sprint.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "break"},
                            {"key": "b", "text": "split"},
                            {"key": "c", "text": "cut"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: five story points",
            "content": None,
            "correct_answer": "I think this is five story points.",
            "order_index": 13,
            "options": {
                "words": ["think", "I", "this", "five", "is", "story", "points."]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: five story points"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I am not _____. I need more information.",
            "content": "I am not sure. I need more information.",
            "correct_answer": "sure",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "I am not _____. I need more information."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I _____ with Carlos. I think this is a five.",
            "content": "I agree with Carlos. I think this is a five.",
            "correct_answer": "agree",
            "order_index": 15,
            "options": {},
            "translations": {
                "es": {"question": "I _____ with Carlos. I think this is a five."}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Did we do something similar before?'",
            "content": "Did we do something similar before?",
            "correct_answer": "Did we do something similar before?",
            "order_index": 16,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I think this is bigger because there is a _____ on the backend.",
            "content": None,
            "correct_answer": "a",
            "order_index": 17,
            "options": {
                "options": [
                    {"key": "a", "text": "dependency"},
                    {"key": "b", "text": "blocker"},
                    {"key": "c", "text": "requirement"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I think this is bigger because there is a "
                    "_____ on the backend.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "dependency"},
                            {"key": "b", "text": "blocker"},
                            {"key": "c", "text": "requirement"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: not sure, need more information",
            "content": None,
            "correct_answer": "I am not sure. I need more information.",
            "order_index": 18,
            "options": {
                "words": [
                    "sure.",
                    "not",
                    "I",
                    "am",
                    "need",
                    "I",
                    "more",
                    "information.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: not "
                    "sure, need more information"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This is _____ to something we did in sprint 10.",
            "content": "This is similar to something we did in sprint 10.",
            "correct_answer": "similar",
            "order_index": 19,
            "options": {},
            "translations": {
                "es": {"question": "This is _____ to something we did in sprint 10."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I think this is bigger than that. There is a "
            "dependency on the backend.'",
            "content": "I think this is bigger than that. There is a dependency on the backend.",
            "correct_answer": "I think this is bigger than that. There is a dependency on the "
            "backend.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I think this is more big than a three.",
            "content": "I think this is bigger than a three.",
            "correct_answer": "I think this is bigger than a three.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I agree with Carlos. I think this is a five.'",
            "content": "I agree with Carlos. I think this is a five.",
            "correct_answer": "I agree with Carlos. I think this is a five.",
            "order_index": 22,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "The _____ of this story is high.",
            "content": "The complexity of this story is high.",
            "correct_answer": "complexity",
            "order_index": 23,
            "options": {},
            "translations": {"es": {"question": "The _____ of this story is high."}},
        },
        {
            "type": "listen_and_fill_gap",
            "question": "Can we _____ this story? It is too big.",
            "content": "Can we split this story? It is too big.",
            "correct_answer": "split",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {"question": "Can we _____ this story? It is too big."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Justify the estimate. Combine: 'This story is a five. There is a "
            "dependency on the backend.'",
            "content": None,
            "correct_answer": "I think this is a five because there is a dependency on the "
            "backend.",
            "order_index": 25,
            "options": {},
            "translations": {
                "es": {
                    "question": "Justifica la estimación. Combina: 'This "
                    "story is a five. There is a dependency on "
                    "the backend.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: too big for one sprint",
            "content": None,
            "correct_answer": "This is too big for one sprint.",
            "order_index": 26,
            "options": {"words": ["big", "This", "too", "is", "one", "for", "sprint."]},
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: too "
                    "big for one sprint"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "I am agree with Carlos.",
            "content": "I agree with Carlos.",
            "correct_answer": "I agree with Carlos.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Can we split this story? It is too big for one "
            "sprint.'",
            "content": "Can we split this story? It is too big for one sprint.",
            "correct_answer": "Can we split this story? It is too big for one sprint.",
            "order_index": 28,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to estimating a story?",
            "content": "estimate, split, agree, deploy",
            "correct_answer": "deploy",
            "order_index": 29,
            "options": {"words": ["estimate", "split", "agree", "deploy"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está relacionada con "
                    "estimar una historia?",
                    "content": "estimate, split, agree, deploy",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 30,
            "options": {
                "pairs": [
                    {"left": "estimate", "right": "give a complexity number"},
                    {"left": "split", "right": "divide into smaller stories"},
                    {"left": "story points", "right": "complexity units"},
                    {"left": "similar", "right": "like something done before"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the estimation conversation?",
            "content": "The team is in sprint planning. The scrum master reads the first story. "
            "'This story is about adding a new filter to the dashboard.' Carlos "
            "thinks for a moment. 'I think this is a five. There is a dependency on "
            "the backend team and I am not sure the API is ready.' Ana disagrees. 'I "
            "think this is a three. We did something similar in sprint 9. That was a "
            "three.' 'I agree with Ana,' Maria says. 'But I need more information "
            "about the backend dependency before I commit.' The scrum master asks the "
            "product manager. 'The API is ready,' the product manager says. 'In that "
            "case I agree with Ana,' Carlos says. 'This is a three.'",
            "correct_answer": "a",
            "order_index": 31,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "Carlos initially thinks the story is a "
                        "five because of a backend dependency.",
                    },
                    {"key": "b", "text": "The team agrees it is a five at the end."},
                    {
                        "key": "c",
                        "text": "Ana thinks the story is too complex to estimate.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre la conversación de estimación?",
                    "content": "El equipo está en la sprint planning. El "
                    "scrum master lee la primera historia. "
                    "'Esta historia trata sobre agregar un "
                    "nuevo filtro al dashboard.' Carlos piensa "
                    "un momento. 'Creo que esto es un cinco. "
                    "Hay una dependencia con el equipo de "
                    "backend y no estoy seguro de que la API "
                    "esté lista.' Ana no está de acuerdo. 'Creo "
                    "que es un tres. Hicimos algo similar en el "
                    "sprint 9. Eso fue un tres.' 'Estoy de "
                    "acuerdo con Ana,' dice Maria. 'Pero "
                    "necesito más información sobre la "
                    "dependencia del backend antes de "
                    "comprometerme.' El scrum master le "
                    "pregunta al product manager. 'La API está "
                    "lista,' dice el product manager. 'En ese "
                    "caso, estoy de acuerdo con Ana,' dice "
                    "Carlos. 'Esto es un tres.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Carlos "
                                "inicialmente "
                                "cree que la "
                                "historia es "
                                "un cinco "
                                "por una "
                                "dependencia "
                                "del "
                                "backend.",
                            },
                            {
                                "key": "b",
                                "text": "El equipo acuerda que es un cinco al final.",
                            },
                            {
                                "key": "c",
                                "text": "Ana piensa "
                                "que la "
                                "historia es "
                                "demasiado "
                                "compleja "
                                "para "
                                "estimar.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Committing to scope": [
        {
            "type": "vocabulary",
            "question": "capacity",
            "content": "capacity",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "capacity",
                "definition": "The amount of work the team can handle in a sprint.",
                "example": "I think we have capacity for six story points.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "capacity",
                    "content": "capacidad (del equipo)",
                    "options": {
                        "definition": "La cantidad de trabajo "
                        "que el equipo puede "
                        "manejar en un sprint.",
                        "example": "I think we have capacity for six story points.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "commit",
            "content": "commit (to a scope)",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "commit",
                "definition": "To formally agree to complete something in the sprint.",
                "example": "I am comfortable committing to these three stories.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "commit",
                    "content": "comprometerse (con un alcance)",
                    "options": {
                        "definition": "Acordar formalmente "
                        "completar algo en el "
                        "sprint.",
                        "example": "I am comfortable "
                        "committing to these three "
                        "stories.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "prioritize",
            "content": "prioritize",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "prioritize",
                "definition": "To decide what is most important.",
                "example": "I think we should prioritize the login feature.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "prioritize",
                    "content": "priorizar",
                    "options": {
                        "definition": "Decidir qué es más importante.",
                        "example": "I think we should prioritize the login feature.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "comfortable",
            "content": "comfortable",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "comfortable",
                "definition": "Confident and willing to agree to something.",
                "example": "I am comfortable committing to this.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "comfortable",
                    "content": "cómodo / con confianza",
                    "options": {
                        "definition": "Seguro y dispuesto a comprometerse con algo.",
                        "example": "I am comfortable committing to this.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "realistic",
            "content": "realistic",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "realistic",
                "definition": "Possible to achieve given the time and resources.",
                "example": "I do not think this is realistic for one sprint.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "realistic",
                    "content": "realista",
                    "options": {
                        "definition": "Posible de lograr dado "
                        "el tiempo y los "
                        "recursos.",
                        "example": "I do not think this is realistic for one sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "push back",
            "content": "push back",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "push back",
                "definition": "To politely disagree or resist taking on more work.",
                "example": "I need to push back on this. We do not have capacity.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "push back",
                    "content": "resistirse / poner resistencia",
                    "options": {
                        "definition": "Desacuerdo educado o "
                        "resistencia a asumir "
                        "más trabajo.",
                        "example": "I need to push back on "
                        "this. We do not have "
                        "capacity.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "if",
            "content": "if",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "if",
                "definition": "Used to describe a condition and its consequence.",
                "example": "If we include this story, we are not going to finish the "
                "payment flow.",
                "part_of_speech": "conjunction",
            },
            "translations": {
                "es": {
                    "question": "if",
                    "content": "si",
                    "options": {
                        "definition": "Usado para describir "
                        "una condición y su "
                        "consecuencia.",
                        "example": "If we include this story, "
                        "we are not going to finish "
                        "the payment flow.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Committing to scope: negotiating what goes into the sprint",
            "content": "Use these phrases during sprint planning to discuss what the team can "
            "commit to.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "I think we have capacity for six story points.",
                        "note": "Saying what you can commit to.",
                    },
                    {
                        "sentence": "I am comfortable committing to "
                        "these three stories.",
                        "note": "Confirming your commitment.",
                    },
                    {
                        "sentence": "I need to push back on this. We do "
                        "not have capacity.",
                        "note": "Pushing back politely.",
                    },
                    {
                        "sentence": "I do not think this is realistic for one sprint.",
                        "note": "Explaining the limit.",
                    },
                    {
                        "sentence": "If we include this story, we are "
                        "not going to finish the payment "
                        "flow.",
                        "note": "Explaining consequences with 'if'.",
                    },
                    {
                        "sentence": "I think we should prioritize the login feature.",
                        "note": "Suggesting an alternative.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Comprometerse con el alcance: negociar "
                    "qué entra en el sprint",
                    "content": "Usa estas frases durante la sprint "
                    "planning para hablar sobre a qué puede "
                    "comprometerse el equipo.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I think we have _____ for six story points.",
            "content": "I think we have capacity for six story points.",
            "correct_answer": "capacity",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "I think we have _____ for six story points."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I am comfortable committing to these three "
            "stories.'",
            "content": "I am comfortable committing to these three stories.",
            "correct_answer": "I am comfortable committing to these three stories.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I do not think this is _____ for one sprint.",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "possible"},
                    {"key": "b", "text": "realistic"},
                    {"key": "c", "text": "comfortable"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I do not think this is _____ for one sprint.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "possible"},
                            {"key": "b", "text": "realistic"},
                            {"key": "c", "text": "comfortable"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: if we include this story",
            "content": None,
            "correct_answer": "If we include this story, we are not going to finish the payment "
            "flow.",
            "order_index": 12,
            "options": {
                "words": [
                    "If",
                    "we",
                    "include",
                    "this",
                    "story,",
                    "we",
                    "are",
                    "not",
                    "going",
                    "to",
                    "finish",
                    "the",
                    "payment",
                    "flow.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: if "
                    "we include this story"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I think we should _____ the login feature.",
            "content": "I think we should prioritize the login feature.",
            "correct_answer": "prioritize",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "I think we should _____ the login feature."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I need to push _____ on this. We do not have capacity.",
            "content": "I need to push back on this. We do not have capacity.",
            "correct_answer": "back",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {
                    "question": "I need to push _____ on this. We do not have capacity."
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I do not think we can finish this in one sprint.'",
            "content": "I do not think we can finish this in one sprint.",
            "correct_answer": "I do not think we can finish this in one sprint.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "If we take this on, we are going to _____ more time.",
            "content": None,
            "correct_answer": "c",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "want"},
                    {"key": "b", "text": "have"},
                    {"key": "c", "text": "need"},
                ]
            },
            "translations": {
                "es": {
                    "question": "If we take this on, we are going to _____ more time.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "want"},
                            {"key": "b", "text": "have"},
                            {"key": "c", "text": "need"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: comfortable committing to these "
            "stories",
            "content": None,
            "correct_answer": "I am comfortable committing to these three stories.",
            "order_index": 17,
            "options": {
                "words": [
                    "comfortable",
                    "I",
                    "committing",
                    "am",
                    "these",
                    "to",
                    "three",
                    "stories.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "comfortable committing to these "
                    "stories"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "Can we _____ this to the next sprint?",
            "content": "Can we move this to the next sprint?",
            "correct_answer": "move",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "Can we _____ this to the next sprint?"}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'If we include this story, we are not going to "
            "finish the payment flow.'",
            "content": "If we include this story, we are not going to finish the payment flow.",
            "correct_answer": "If we include this story, we are not going to finish the payment "
            "flow.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I am comfortable to commit to these three stories.",
            "content": "I am comfortable committing to these three stories.",
            "correct_answer": "I am comfortable committing to these three stories.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I think we should prioritize the login feature. Can we "
            "move this to the next sprint?'",
            "content": "I think we should prioritize the login feature. Can we move this to the "
            "next sprint?",
            "correct_answer": "I think we should prioritize the login feature. Can we move this "
            "to the next sprint?",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "I do not think this is _____ for one sprint.",
            "content": "I do not think this is realistic for one sprint.",
            "correct_answer": "realistic",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {"question": "I do not think this is _____ for one sprint."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I think we have _____ for six story points.",
            "content": "I think we have capacity for six story points.",
            "correct_answer": "capacity",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "I think we have _____ for six story points."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Combine the two sentences using 'if': 'We include this story. We do "
            "not finish the payment flow.'",
            "content": None,
            "correct_answer": "If we include this story, we are not going to finish the payment "
            "flow.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Combina las dos oraciones usando 'if': "
                    "'We include this story. We do not finish "
                    "the payment flow.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: push back on this",
            "content": None,
            "correct_answer": "I need to push back on this.",
            "order_index": 25,
            "options": {"words": ["back", "push", "I", "to", "need", "on", "this."]},
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: push back on this"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "I do not think we can to finish this in one sprint.",
            "content": "I do not think we can finish this in one sprint.",
            "correct_answer": "I do not think we can finish this in one sprint.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I need to push back on this. We do not have "
            "capacity for this story.'",
            "content": "I need to push back on this. We do not have capacity for this story.",
            "correct_answer": "I need to push back on this. We do not have capacity for this "
            "story.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to scope negotiation?",
            "content": "capacity, commit, prioritize, debugging",
            "correct_answer": "debugging",
            "order_index": 28,
            "options": {"words": ["capacity", "commit", "prioritize", "debugging"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está relacionada con la "
                    "negociación de alcance?",
                    "content": "capacity, commit, prioritize, debugging",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each phrase to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "capacity", "right": "how much work the team can do"},
                    {"left": "commit", "right": "agree to complete"},
                    {"left": "prioritize", "right": "decide what is most important"},
                    {"left": "push back", "right": "politely resist"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada frase con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the scope conversation?",
            "content": "The team is deciding what goes into sprint 13. The product manager "
            "wants to include eight stories. The team has capacity for six story "
            "points. 'I need to push back on this,' Carlos says. 'If we include all "
            "eight stories, we are not going to finish the payment flow. That is our "
            "main goal this sprint.' 'I agree,' Ana says. 'I do not think this is "
            "realistic. I am comfortable committing to these five stories, but not "
            "all eight.' 'Can we move the last three to the next sprint?' Maria "
            "asks. 'I think we should prioritize the payment flow and the login "
            "feature.' The product manager agrees. 'OK. Let us commit to the five "
            "stories and move the rest to sprint 14.'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "The team commits to all eight stories."},
                    {
                        "key": "b",
                        "text": "Carlos pushes back because adding all "
                        "eight stories would mean not finishing "
                        "the payment flow.",
                    },
                    {
                        "key": "c",
                        "text": "The product manager insists the team "
                        "takes all eight stories.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre la conversación de alcance?",
                    "content": "El equipo está decidiendo qué entra en el "
                    "sprint 13. El product manager quiere "
                    "incluir ocho historias. El equipo tiene "
                    "capacidad para seis story points. "
                    "'Necesito resistirme a esto,' dice "
                    "Carlos. 'Si incluimos las ocho historias, "
                    "no vamos a terminar el flujo de pago. Ese "
                    "es nuestro objetivo principal este "
                    "sprint.' 'Estoy de acuerdo,' dice Ana. "
                    "'No creo que esto sea realista. Estoy "
                    "cómoda comprometiéndome con estas cinco "
                    "historias, pero no con las ocho.' "
                    "'¿Podemos mover las últimas tres al "
                    "siguiente sprint?' pregunta Maria. 'Creo "
                    "que deberíamos priorizar el flujo de pago "
                    "y la funcionalidad de login.' El product "
                    "manager acepta. 'OK. Comprometámonos con "
                    "las cinco historias y movamos el resto al "
                    "sprint 14.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "El equipo "
                                "se "
                                "compromete "
                                "con las "
                                "ocho "
                                "historias.",
                            },
                            {
                                "key": "b",
                                "text": "Carlos se "
                                "resiste "
                                "porque "
                                "incluir "
                                "las ocho "
                                "historias "
                                "significaría "
                                "no "
                                "terminar "
                                "el flujo "
                                "de pago.",
                            },
                            {
                                "key": "c",
                                "text": "El product "
                                "manager "
                                "insiste en "
                                "que el "
                                "equipo "
                                "tome las "
                                "ocho "
                                "historias.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Asking about requirements before the sprint starts": [
        {
            "type": "vocabulary",
            "question": "acceptance criteria",
            "content": "acceptance criteria",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "acceptance criteria",
                "definition": "The specific "
                "conditions a story "
                "must meet to be "
                "complete.",
                "example": "What is the acceptance criteria for this story?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "acceptance criteria",
                    "content": "criterios de aceptación",
                    "options": {
                        "definition": "Las "
                        "condiciones "
                        "específicas "
                        "que "
                        "una "
                        "historia "
                        "debe "
                        "cumplir "
                        "para "
                        "completarse.",
                        "example": "What is the acceptance criteria for this story?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "edge case",
            "content": "edge case",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "edge case",
                "definition": "An unusual situation the feature must also handle.",
                "example": "What happens in this edge case?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "edge case",
                    "content": "caso borde / caso límite",
                    "options": {
                        "definition": "Una "
                        "situación "
                        "inusual "
                        "que "
                        "la "
                        "funcionalidad "
                        "también "
                        "debe "
                        "manejar.",
                        "example": "What happens in this edge case?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "permission",
            "content": "permission",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "permission",
                "definition": "The access rights a user has.",
                "example": "What happens if the user does not have permission?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "permission",
                    "content": "permiso",
                    "options": {
                        "definition": "Los derechos de acceso que tiene un usuario.",
                        "example": "What happens if the user does not have permission?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "cover",
            "content": "cover",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "cover",
                "definition": "To include something in the scope of a story.",
                "example": "Does this story cover the backend or just the frontend?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "cover",
                    "content": "cubrir / incluir (en el alcance)",
                    "options": {
                        "definition": "Incluir algo en el alcance de una historia.",
                        "example": "Does "
                        "this "
                        "story "
                        "cover "
                        "the "
                        "backend "
                        "or "
                        "just "
                        "the "
                        "frontend?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "before we start",
            "content": "before we start",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "before we start",
                "definition": "Prior to beginning work on the story.",
                "example": "I need more information before we start.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "before we start",
                    "content": "antes de empezar",
                    "options": {
                        "definition": "Antes de comenzar a trabajar en la historia.",
                        "example": "I need more information before we start.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "unclear",
            "content": "unclear",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "unclear",
                "definition": "Not easy to understand or interpret.",
                "example": "The requirements are unclear.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "unclear",
                    "content": "poco claro / confuso",
                    "options": {
                        "definition": "Difícil de entender o interpretar.",
                        "example": "The requirements are unclear.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "assumption",
            "content": "assumption",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "assumption",
                "definition": "Something you believe to be true without confirmation.",
                "example": "I am making an assumption here. Can we confirm this?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "assumption",
                    "content": "suposición",
                    "options": {
                        "definition": "Algo que crees que es verdad sin confirmación.",
                        "example": "I "
                        "am "
                        "making "
                        "an "
                        "assumption "
                        "here. "
                        "Can "
                        "we "
                        "confirm "
                        "this?",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Asking about requirements before the sprint starts",
            "content": "Use these questions to clarify a story "
            "before the team commits to it.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "What is the acceptance criteria for this story?",
                        "note": "Asking about acceptance criteria.",
                    },
                    {
                        "sentence": "Does "
                        "this "
                        "story "
                        "cover "
                        "the "
                        "backend "
                        "or "
                        "just "
                        "the "
                        "frontend?",
                        "note": "Asking about scope.",
                    },
                    {
                        "sentence": "What "
                        "happens "
                        "if "
                        "the "
                        "user "
                        "does "
                        "not "
                        "have "
                        "permission?",
                        "note": "Asking about an edge case.",
                    },
                    {
                        "sentence": "The "
                        "requirements "
                        "are "
                        "unclear. "
                        "I "
                        "need "
                        "more "
                        "information "
                        "before "
                        "we "
                        "start.",
                        "note": "Flagging unclear requirements.",
                    },
                    {
                        "sentence": "I am "
                        "making "
                        "an "
                        "assumption "
                        "here. "
                        "Can "
                        "we "
                        "confirm "
                        "this?",
                        "note": "Flagging an assumption.",
                    },
                    {
                        "sentence": "I "
                        "cannot "
                        "estimate "
                        "this "
                        "until "
                        "I "
                        "understand "
                        "the "
                        "requirements.",
                        "note": "Blocking estimation until requirements are clear.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Preguntar "
                    "sobre los "
                    "requisitos "
                    "antes de "
                    "comenzar "
                    "el sprint",
                    "content": "Usa estas "
                    "preguntas "
                    "para "
                    "aclarar "
                    "una "
                    "historia "
                    "antes de "
                    "que el "
                    "equipo se "
                    "comprometa "
                    "con "
                    "ella.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "What is the acceptance _____ for this story?",
            "content": "What is the acceptance criteria for this story?",
            "correct_answer": "criteria",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "What is the acceptance _____ for this story?"}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'What is the "
            "acceptance criteria for this story?'",
            "content": "What is the acceptance criteria for this story?",
            "correct_answer": "What is the acceptance criteria for this story?",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Does this story _____ the backend or just the frontend?",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "include"},
                    {"key": "b", "text": "cover"},
                    {"key": "c", "text": "have"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Does this "
                    "story "
                    "_____ the "
                    "backend "
                    "or just "
                    "the "
                    "frontend?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "include"},
                            {"key": "b", "text": "cover"},
                            {"key": "c", "text": "have"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: add "
            "acceptance criteria before the sprint",
            "content": None,
            "correct_answer": "Can we add acceptance criteria "
            "before the sprint starts?",
            "order_index": 12,
            "options": {
                "words": [
                    "we",
                    "Can",
                    "add",
                    "criteria",
                    "acceptance",
                    "before",
                    "sprint",
                    "the",
                    "starts?",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder "
                    "to make a "
                    "correct "
                    "sentence: "
                    "add "
                    "acceptance "
                    "criteria "
                    "before "
                    "the "
                    "sprint"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The requirements are _____. I need more information.",
            "content": "The requirements are unclear. I need more information.",
            "correct_answer": "unclear",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {
                    "question": "The requirements are _____. I need more information."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "What happens if the user does not have _____?",
            "content": "What happens if the user does not have permission?",
            "correct_answer": "permission",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "What happens if the user does not have _____?"}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I cannot estimate this "
            "until I understand the requirements.'",
            "content": "I cannot estimate this until I understand the requirements.",
            "correct_answer": "I cannot estimate this until I "
            "understand the requirements.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I am making an _____ here. Can we confirm this?",
            "content": None,
            "correct_answer": "a",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "assumption"},
                    {"key": "b", "text": "estimate"},
                    {"key": "c", "text": "opinion"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I am making an _____ here. Can we confirm this?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "assumption"},
                            {"key": "b", "text": "estimate"},
                            {"key": "c", "text": "opinion"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: "
            "user does not have permission",
            "content": None,
            "correct_answer": "What happens if the user does not have permission?",
            "order_index": 17,
            "options": {
                "words": [
                    "happens",
                    "What",
                    "user",
                    "the",
                    "if",
                    "does",
                    "not",
                    "have",
                    "permission?",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder "
                    "to make a "
                    "correct "
                    "sentence: "
                    "user does "
                    "not have "
                    "permission"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I need more information _____ we start.",
            "content": "I need more information before we start.",
            "correct_answer": "before",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "I need more information _____ we start."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The requirements "
            "are unclear. I need more information "
            "before we start.'",
            "content": "The requirements are unclear. I need "
            "more information before we start.",
            "correct_answer": "The requirements are unclear. I "
            "need more information before we "
            "start.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "What is the acceptance criteria's for this story?",
            "content": "What is the acceptance criteria for this story?",
            "correct_answer": "What is the acceptance criteria for this story?",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Does this story cover the "
            "backend or just the frontend?'",
            "content": "Does this story cover the backend or just the frontend?",
            "correct_answer": "Does this story cover the backend or just the frontend?",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "I am making an _____ here. Can we confirm this?",
            "content": "I am making an assumption here. Can we confirm this?",
            "correct_answer": "assumption",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {"question": "I am making an _____ here. Can we confirm this?"}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I cannot _____ this until I understand the requirements.",
            "content": "I cannot estimate this until I understand the requirements.",
            "correct_answer": "estimate",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {
                    "question": "I cannot "
                    "_____ "
                    "this "
                    "until I "
                    "understand "
                    "the "
                    "requirements."
                }
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Rewrite using 'unclear' and add a "
            "follow-up question: 'The requirements "
            "are not clear.'",
            "content": None,
            "correct_answer": "The requirements are unclear. Can "
            "we add acceptance criteria before "
            "the sprint starts?",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Reescribe "
                    "usando "
                    "'unclear' "
                    "y agrega "
                    "una "
                    "pregunta "
                    "de "
                    "seguimiento: "
                    "'The "
                    "requirements "
                    "are not "
                    "clear.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: is the design ready?",
            "content": None,
            "correct_answer": "Is the design ready for this?",
            "order_index": 25,
            "options": {"words": ["design", "Is", "ready", "the", "for", "this?"]},
            "translations": {
                "es": {
                    "question": "Reorder "
                    "to make a "
                    "correct "
                    "sentence: "
                    "is the "
                    "design "
                    "ready?"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "What happens if the user don't have permission?",
            "content": "What happens if the user does not have permission?",
            "correct_answer": "What happens if the user does not have permission?",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I am making an "
            "assumption here. Can we confirm this "
            "before we start?'",
            "content": "I am making an assumption here. Can we "
            "confirm this before we start?",
            "correct_answer": "I am making an assumption here. "
            "Can we confirm this before we "
            "start?",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to clarifying requirements?",
            "content": "acceptance criteria, edge case, assumption, standup",
            "correct_answer": "standup",
            "order_index": 28,
            "options": {
                "words": ["acceptance criteria", "edge case", "assumption", "standup"]
            },
            "translations": {
                "es": {
                    "question": "¿Cuál "
                    "palabra "
                    "NO está "
                    "relacionada "
                    "con "
                    "aclarar "
                    "requisitos?",
                    "content": "acceptance criteria, edge case, assumption, standup",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each term to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {
                        "left": "acceptance criteria",
                        "right": "conditions to complete the story",
                    },
                    {"left": "edge case", "right": "unusual situation to handle"},
                    {"left": "cover", "right": "include in scope"},
                    {"left": "assumption", "right": "believed without confirmation"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada término con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about Ana's questions?",
            "content": "The team is in sprint planning. The "
            "scrum master reads a story about a new "
            "permission system. Ana reads the "
            "description. 'The requirements are "
            "unclear,' she says. 'I have a few "
            "questions before we start. First, does "
            "this story cover the backend or just the "
            "frontend?' 'Both,' the product manager "
            "says. 'OK. And what happens if the user "
            "does not have permission? Do we show an "
            "error or redirect them?' 'Show an "
            "error,' he says. 'Is the design ready "
            "for this?' 'Not yet. It is coming "
            "tomorrow.' 'I cannot estimate this until "
            "I see the design,' Ana says. 'I am also "
            "making an assumption that the API is "
            "ready. Can we confirm that?' 'The API is "
            "ready,' the tech lead says. 'Good. Can "
            "we add acceptance criteria to this "
            "ticket before the sprint starts? Right "
            "now it is not clear enough to start.'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "She says the requirements are clear."},
                    {
                        "key": "b",
                        "text": "She asks "
                        "about the "
                        "design "
                        "before "
                        "committing "
                        "to an "
                        "estimate.",
                    },
                    {"key": "c", "text": "She says the API is not ready."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre las preguntas de Ana?",
                    "content": "El equipo "
                    "está en la "
                    "sprint "
                    "planning. "
                    "El scrum "
                    "master lee "
                    "una "
                    "historia "
                    "sobre un "
                    "nuevo "
                    "sistema de "
                    "permisos. "
                    "Ana lee la "
                    "descripción. "
                    "'Los "
                    "requisitos "
                    "no están "
                    "claros,' "
                    "dice. "
                    "'Tengo "
                    "algunas "
                    "preguntas "
                    "antes de "
                    "empezar. "
                    "Primero, "
                    "¿esta "
                    "historia "
                    "cubre el "
                    "backend o "
                    "solo el "
                    "frontend?' "
                    "'Ambos,' "
                    "dice el "
                    "product "
                    "manager. "
                    "'OK. ¿Y "
                    "qué pasa "
                    "si el "
                    "usuario no "
                    "tiene "
                    "permiso? "
                    "¿Mostramos "
                    "un error o "
                    "lo "
                    "redireccionamos?' "
                    "'Mostrar "
                    "un error,' "
                    "dice él. "
                    "'¿Está el "
                    "diseño "
                    "listo para "
                    "esto?' "
                    "'Todavía "
                    "no. Llega "
                    "mañana.' "
                    "'No puedo "
                    "estimar "
                    "esto hasta "
                    "que vea el "
                    "diseño,' "
                    "dice Ana. "
                    "'También "
                    "estoy "
                    "haciendo "
                    "una "
                    "suposición "
                    "de que la "
                    "API está "
                    "lista. "
                    "¿Podemos "
                    "confirmar "
                    "eso?' 'La "
                    "API está "
                    "lista,' "
                    "dice el "
                    "tech lead. "
                    "'Bien. "
                    "¿Podemos "
                    "agregar "
                    "criterios "
                    "de "
                    "aceptación "
                    "a este "
                    "ticket "
                    "antes de "
                    "que "
                    "empiece el "
                    "sprint? "
                    "Ahora "
                    "mismo no "
                    "está lo "
                    "suficientemente "
                    "claro para "
                    "empezar.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Dice que los requisitos están claros.",
                            },
                            {
                                "key": "b",
                                "text": "Pregunta "
                                "sobre "
                                "el "
                                "diseño "
                                "antes "
                                "de "
                                "comprometerse "
                                "con "
                                "una "
                                "estimación.",
                            },
                            {"key": "c", "text": "Dice que la API no está lista."},
                        ]
                    },
                }
            },
        },
    ],
}


# ---------------------------------------------------------------------------
# A2 — Sprint Retrospective (appended)
# ---------------------------------------------------------------------------

DATA["Sprint Retrospective"] = {
    "What went well": [
        {
            "type": "vocabulary",
            "question": "went well",
            "content": "went well",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "went well",
                "definition": "Something that was successful or positive.",
                "example": "The deployment went well this sprint.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "went well",
                    "content": "salió bien / fue bien",
                    "options": {
                        "definition": "Algo que fue exitoso o positivo.",
                        "example": "The deployment went well this sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "collaboration",
            "content": "collaboration",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "collaboration",
                "definition": "Working together effectively with others.",
                "example": "The collaboration with the backend team went well.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "collaboration",
                    "content": "colaboración",
                    "options": {
                        "definition": "Trabajar juntos de manera efectiva con otros.",
                        "example": "The collaboration with the backend team went well.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "smooth",
            "content": "smooth",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "smooth",
                "definition": "Without problems or difficulties.",
                "example": "The release was smooth.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "smooth",
                    "content": "sin problemas / fluido",
                    "options": {
                        "definition": "Sin problemas ni dificultades.",
                        "example": "The release was smooth.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "improved",
            "content": "improved",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "improved",
                "definition": "Got better compared to before.",
                "example": "Our communication improved this sprint.",
                "part_of_speech": "verb (past)",
            },
            "translations": {
                "es": {
                    "question": "improved",
                    "content": "mejoró",
                    "options": {
                        "definition": "Mejoró en comparación con antes.",
                        "example": "Our communication improved this sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "highlight",
            "content": "highlight",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "highlight",
                "definition": "The best or most positive moment.",
                "example": "The highlight of this sprint was the successful deployment.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "highlight",
                    "content": "lo mejor / el punto destacado",
                    "options": {
                        "definition": "El momento mejor o más positivo.",
                        "example": "The highlight of this sprint "
                        "was the successful "
                        "deployment.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "proud of",
            "content": "proud of",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "proud of",
                "definition": "Feeling good about something you or the team achieved.",
                "example": "I am proud of what we delivered this sprint.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "proud of",
                    "content": "orgulloso de",
                    "options": {
                        "definition": "Sentirse bien por algo que "
                        "tú o el equipo lograron.",
                        "example": "I am proud of what we delivered this sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "appreciated",
            "content": "appreciated",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "appreciated",
                "definition": "Recognized and valued something someone did.",
                "example": "I appreciated the support from the backend team.",
                "part_of_speech": "verb (past)",
            },
            "translations": {
                "es": {
                    "question": "appreciated",
                    "content": "aprecié / valoré",
                    "options": {
                        "definition": "Reconoció y valoró algo que alguien hizo.",
                        "example": "I appreciated the support from the backend team.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Talking about what went well: giving positive feedback politely",
            "content": "Use these phrases in a retrospective to describe successes and give credit "
            "to the team.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "The deployment went well this sprint.",
                        "note": "Describing what went well.",
                    },
                    {
                        "sentence": "The collaboration with the backend team "
                        "was smooth.",
                        "note": "Describing teamwork.",
                    },
                    {
                        "sentence": "Our communication improved compared to "
                        "last sprint.",
                        "note": "Comparing to a previous sprint.",
                    },
                    {
                        "sentence": "I appreciated the support from the backend team.",
                        "note": "Giving credit to another team.",
                    },
                    {
                        "sentence": "I am proud of what we delivered this sprint.",
                        "note": "Expressing pride in the team's work.",
                    },
                    {
                        "sentence": "This sprint was better than the last one.",
                        "note": "Comparing sprints.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Hablar de lo que salió bien: dar feedback "
                    "positivo con cortesía",
                    "content": "Usa estas frases en una retrospectiva para "
                    "describir los éxitos y reconocer al equipo.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The deployment _____ well this sprint.",
            "content": "The deployment went well this sprint.",
            "correct_answer": "went",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "The deployment _____ well this sprint."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The deployment went well this sprint.'",
            "content": "The deployment went well this sprint.",
            "correct_answer": "The deployment went well this sprint.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "The collaboration with the backend team was _____.",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "difficult"},
                    {"key": "b", "text": "smooth"},
                    {"key": "c", "text": "slow"},
                ]
            },
            "translations": {
                "es": {
                    "question": "The collaboration with the backend team was _____.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "difficult"},
                            {"key": "b", "text": "smooth"},
                            {"key": "c", "text": "slow"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: collaboration went well",
            "content": None,
            "correct_answer": "The collaboration went well this sprint.",
            "order_index": 12,
            "options": {
                "words": ["well", "The", "went", "this", "collaboration", "sprint."]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "collaboration went well"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I am _____ of what we delivered this sprint.",
            "content": "I am proud of what we delivered this sprint.",
            "correct_answer": "proud",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "I am _____ of what we delivered this sprint."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I _____ the support from the backend team.",
            "content": "I appreciated the support from the backend team.",
            "correct_answer": "appreciated",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "I _____ the support from the backend team."}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I think the team did a great job with the release.'",
            "content": "I think the team did a great job with the release.",
            "correct_answer": "I think the team did a great job with the release.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Our communication _____ compared to last sprint.",
            "content": None,
            "correct_answer": "a",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "improved"},
                    {"key": "b", "text": "went"},
                    {"key": "c", "text": "changed"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Our communication _____ compared to last sprint.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "improved"},
                            {"key": "b", "text": "went"},
                            {"key": "c", "text": "changed"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: better than the last one",
            "content": None,
            "correct_answer": "This sprint was better than the last one.",
            "order_index": 17,
            "options": {
                "words": [
                    "sprint",
                    "This",
                    "better",
                    "was",
                    "than",
                    "last",
                    "one.",
                    "the",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: better "
                    "than the last one"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The release was _____. There were no problems.",
            "content": "The release was smooth. There were no problems.",
            "correct_answer": "smooth",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "The release was _____. There were no problems."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I appreciated the support from the backend team.'",
            "content": "I appreciated the support from the backend team.",
            "correct_answer": "I appreciated the support from the backend team.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "The deployment went good this sprint.",
            "content": "The deployment went well this sprint.",
            "correct_answer": "The deployment went well this sprint.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Our communication improved compared to last sprint.'",
            "content": "Our communication improved compared to last sprint.",
            "correct_answer": "Our communication improved compared to last sprint.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "The _____ of this sprint was the successful deployment.",
            "content": "The highlight of this sprint was the successful deployment.",
            "correct_answer": "highlight",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "The _____ of this sprint was the successful "
                    "deployment."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "This sprint was _____ than the last one.",
            "content": "This sprint was better than the last one.",
            "correct_answer": "better",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "This sprint was _____ than the last one."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Give credit to the team. Rewrite: 'The deployment was successful.'",
            "content": None,
            "correct_answer": "I think the team did a great job with the deployment.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Dale crédito al equipo. Reescribe: 'The "
                    "deployment was successful.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: proud of what we delivered",
            "content": None,
            "correct_answer": "I am proud of what we delivered this sprint.",
            "order_index": 25,
            "options": {
                "words": [
                    "proud",
                    "I",
                    "what",
                    "am",
                    "of",
                    "delivered",
                    "we",
                    "sprint.",
                    "this",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: proud of "
                    "what we delivered"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "I am pride of what we delivered.",
            "content": "I am proud of what we delivered.",
            "correct_answer": "I am proud of what we delivered.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I am proud of what we delivered this sprint. The "
            "collaboration was smooth.'",
            "content": "I am proud of what we delivered this sprint. The collaboration was smooth.",
            "correct_answer": "I am proud of what we delivered this sprint. The collaboration was "
            "smooth.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT describe a positive outcome?",
            "content": "smooth, improved, appreciated, blocked",
            "correct_answer": "blocked",
            "order_index": 28,
            "options": {"words": ["smooth", "improved", "appreciated", "blocked"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO describe un resultado positivo?",
                    "content": "smooth, improved, appreciated, blocked",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "went well", "right": "was successful"},
                    {"left": "smooth", "right": "without problems"},
                    {"left": "improved", "right": "got better"},
                    {"left": "highlight", "right": "best moment"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about what went well in sprint 12?",
            "content": "The team is in the sprint 12 retrospective. The scrum master asks what went "
            "well. Carlos speaks first. 'I think the collaboration with the backend team "
            "went well this sprint. We communicated better than before and there were no "
            "blockers.' Ana agrees. 'The deployment was smooth. In sprint 11 we had three "
            "deployment issues. This sprint we had zero. I am proud of that.' Maria adds: "
            "'I appreciated the support from the QA team. They reviewed our PRs quickly "
            "and that helped us deliver on time. I think the highlight of this sprint was "
            "the successful release. This sprint was better than the last one.' The scrum "
            "master writes everything down.",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "The deployment was smoother than in sprint 11.",
                    },
                    {
                        "key": "b",
                        "text": "Carlos says the backend team was slow to respond.",
                    },
                    {
                        "key": "c",
                        "text": "Ana is disappointed with the sprint results.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre lo que salió bien en el "
                    "sprint 12?",
                    "content": "El equipo está en la retrospectiva del sprint "
                    "12. El scrum master pregunta qué salió bien. "
                    "Carlos habla primero. 'Creo que la "
                    "colaboración con el equipo de backend fue bien "
                    "este sprint. Nos comunicamos mejor que antes y "
                    "no hubo bloqueos.' Ana está de acuerdo. 'El "
                    "deployment fue fluido. En el sprint 11 tuvimos "
                    "tres problemas de deployment. Este sprint "
                    "tuvimos cero. Estoy orgullosa de eso.' Maria "
                    "agrega: 'Aprecié el apoyo del equipo de QA. "
                    "Revisaron nuestros PRs rápidamente y eso nos "
                    "ayudó a entregar a tiempo. Creo que lo mejor "
                    "de este sprint fue el lanzamiento exitoso. "
                    "Este sprint fue mejor que el anterior.' El "
                    "scrum master anota todo.",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "El deployment "
                                "fue más fluido "
                                "que en el "
                                "sprint 11.",
                            },
                            {
                                "key": "b",
                                "text": "Carlos dice que "
                                "el equipo de "
                                "backend tardó "
                                "en responder.",
                            },
                            {
                                "key": "c",
                                "text": "Ana está "
                                "decepcionada "
                                "con los "
                                "resultados del "
                                "sprint.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "What did not go well": [
        {
            "type": "vocabulary",
            "question": "issue",
            "content": "issue",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "issue",
                "definition": "A problem that affected the team or the work.",
                "example": "There was an issue with the deployment process.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "issue",
                    "content": "problema / incidencia",
                    "options": {
                        "definition": "Un problema que afectó al equipo o al trabajo.",
                        "example": "There was an issue with the deployment process.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "underestimated",
            "content": "underestimated",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "underestimated",
                "definition": "Gave a lower estimate than the actual complexity.",
                "example": "We underestimated this story.",
                "part_of_speech": "verb (past)",
            },
            "translations": {
                "es": {
                    "question": "underestimated",
                    "content": "subestimamos",
                    "options": {
                        "definition": "Dimos una estimación "
                        "más baja que la "
                        "complejidad real.",
                        "example": "We underestimated this story.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "overloaded",
            "content": "overloaded",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "overloaded",
                "definition": "Had too much work to handle.",
                "example": "The team was overloaded this sprint.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "overloaded",
                    "content": "sobrecargado",
                    "options": {
                        "definition": "Tenía demasiado trabajo para manejar.",
                        "example": "The team was overloaded this sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "unclear",
            "content": "unclear",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "unclear",
                "definition": "Not easy to understand.",
                "example": "The requirements were unclear at the beginning of the "
                "sprint.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "unclear",
                    "content": "poco claro",
                    "options": {
                        "definition": "Difícil de entender.",
                        "example": "The requirements were "
                        "unclear at the beginning "
                        "of the sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "communication breakdown",
            "content": "communication breakdown",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "communication breakdown",
                "definition": "A failure in communication between people or teams.",
                "example": "There was a communication breakdown with the design team.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "communication breakdown",
                    "content": "falla de comunicación",
                    "options": {
                        "definition": "Un fallo en la "
                        "comunicación entre "
                        "personas o equipos.",
                        "example": "There was a communication "
                        "breakdown with the design "
                        "team.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "missed",
            "content": "missed (a deadline)",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "missed",
                "definition": "Failed to achieve or complete something.",
                "example": "We missed the deadline for the payment feature.",
                "part_of_speech": "verb (past)",
            },
            "translations": {
                "es": {
                    "question": "missed",
                    "content": "no cumplimos / no llegamos (a una fecha)",
                    "options": {
                        "definition": "No logramos alcanzar o completar algo.",
                        "example": "We missed the deadline for the payment feature.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "could have",
            "content": "could have",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "could have",
                "definition": "Something that was possible but did not happen.",
                "example": "We could have communicated better.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "could have",
                    "content": "podríamos haber",
                    "options": {
                        "definition": "Algo que era posible pero no ocurrió.",
                        "example": "We could have communicated better.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Talking about what did not go well: critiquing politely",
            "content": "Use these phrases in a retrospective to describe problems without "
            "blaming individuals.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "There was an issue with the deployment process.",
                        "note": "Describing a problem without blaming anyone.",
                    },
                    {
                        "sentence": "The requirements were unclear at "
                        "the beginning of the sprint.",
                        "note": "Naming the cause, not the person.",
                    },
                    {
                        "sentence": "We underestimated this story.",
                        "note": "Taking team responsibility.",
                    },
                    {
                        "sentence": "We could have communicated better.",
                        "note": "Reflecting on what could have been different.",
                    },
                    {
                        "sentence": "I feel like the communication was "
                        "not as clear as it could have "
                        "been.",
                        "note": "Softening criticism with 'I feel like'.",
                    },
                    {
                        "sentence": "In my opinion we took on too much this sprint.",
                        "note": "Giving a personal opinion politely.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Hablar de lo que no salió bien: criticar con cortesía",
                    "content": "Usa estas frases en una retrospectiva "
                    "para describir problemas sin culpar a "
                    "nadie en particular.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "We _____ the deadline for the payment feature.",
            "content": "We missed the deadline for the payment feature.",
            "correct_answer": "missed",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "We _____ the deadline for the payment feature."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'There was an issue with the deployment process.'",
            "content": "There was an issue with the deployment process.",
            "correct_answer": "There was an issue with the deployment process.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I think we _____ this story. It was more complex than we thought.",
            "content": None,
            "correct_answer": "a",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "underestimated"},
                    {"key": "b", "text": "overestimated"},
                    {"key": "c", "text": "missed"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I think we _____ this story. It was "
                    "more complex than we thought.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "underestimated"},
                            {"key": "b", "text": "overestimated"},
                            {"key": "c", "text": "missed"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: issue with the deployment process",
            "content": None,
            "correct_answer": "There was an issue with the deployment process.",
            "order_index": 12,
            "options": {
                "words": [
                    "issue",
                    "There",
                    "an",
                    "was",
                    "the",
                    "with",
                    "deployment",
                    "process.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "issue with the deployment process"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The requirements were _____ at the beginning of the sprint.",
            "content": "The requirements were unclear at the beginning of the sprint.",
            "correct_answer": "unclear",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {
                    "question": "The requirements were _____ at the "
                    "beginning of the sprint."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "We _____ have communicated better.",
            "content": "We could have communicated better.",
            "correct_answer": "could",
            "order_index": 14,
            "options": {},
            "translations": {"es": {"question": "We _____ have communicated better."}},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'In my opinion we took on too much this sprint.'",
            "content": "In my opinion we took on too much this sprint.",
            "correct_answer": "In my opinion we took on too much this sprint.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I feel like the communication _____ as clear as it could have been.",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "is not"},
                    {"key": "b", "text": "was not"},
                    {"key": "c", "text": "are not"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I feel like the communication _____ as "
                    "clear as it could have been.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "is not"},
                            {"key": "b", "text": "was not"},
                            {"key": "c", "text": "are not"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: I think we underestimated this "
            "story",
            "content": None,
            "correct_answer": "I think we underestimated this story.",
            "order_index": 17,
            "options": {
                "words": ["underestimated", "we", "this", "think", "I", "story."]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: I "
                    "think we underestimated this story"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "There was a communication _____ with the design team.",
            "content": "There was a communication breakdown with the design team.",
            "correct_answer": "breakdown",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {
                    "question": "There was a communication _____ with the design team."
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I think we had some issues with the process.'",
            "content": "I think we had some issues with the process.",
            "correct_answer": "I think we had some issues with the process.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "We missed the deadline because we underestimate the story.",
            "content": "We missed the deadline because we underestimated the story.",
            "correct_answer": "We missed the deadline because we underestimated the story.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'The requirements were unclear at the beginning of the "
            "sprint.'",
            "content": "The requirements were unclear at the beginning of the sprint.",
            "correct_answer": "The requirements were unclear at the beginning of the sprint.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "The team was _____ this sprint. We had too many stories.",
            "content": "The team was overloaded this sprint. We had too many stories.",
            "correct_answer": "overloaded",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "The team was _____ this sprint. We had "
                    "too many stories."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I feel like the communication _____ not as clear as it could have "
            "been.",
            "content": "I feel like the communication was not as clear as it could have been.",
            "correct_answer": "was",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {
                    "question": "I feel like the communication _____ not "
                    "as clear as it could have been."
                }
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Soften the criticism. Rewrite: 'The communication was bad.'",
            "content": None,
            "correct_answer": "I feel like the communication was not as clear as it could have "
            "been.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Suaviza la crítica. Reescribe: 'The "
                    "communication was bad.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: could have communicated better",
            "content": None,
            "correct_answer": "We could have communicated better.",
            "order_index": 25,
            "options": {"words": ["could", "We", "have", "better.", "communicated"]},
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "could have communicated better"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "The requirements were unclear at the begin of the sprint.",
            "content": "The requirements were unclear at the beginning of the sprint.",
            "correct_answer": "The requirements were unclear at the beginning of the sprint.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'We underestimated this story. It was more complex "
            "than we thought.'",
            "content": "We underestimated this story. It was more complex than we thought.",
            "correct_answer": "We underestimated this story. It was more complex than we "
            "thought.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT describe a problem?",
            "content": "underestimated, missed, overloaded, smooth",
            "correct_answer": "smooth",
            "order_index": 28,
            "options": {"words": ["underestimated", "missed", "overloaded", "smooth"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO describe un problema?",
                    "content": "underestimated, missed, overloaded, smooth",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "underestimated", "right": "gave too low an estimate"},
                    {"left": "missed", "right": "failed to achieve"},
                    {"left": "overloaded", "right": "too much work"},
                    {
                        "left": "communication breakdown",
                        "right": "failure to communicate",
                    },
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about what did not go well?",
            "content": "The scrum master asks what did not go well in sprint 12. Maria speaks "
            "first. 'I think we underestimated two stories. The payment flow was "
            "more complex than we thought and we missed the deadline.' Carlos "
            "agrees. 'There was also a communication breakdown with the design "
            "team. The requirements were unclear at the beginning of the sprint and "
            "we lost two days waiting for clarification.' Ana adds: 'In my opinion "
            "the team was overloaded this sprint. We committed to ten story points "
            "but we only have capacity for eight. We could have pushed back on that "
            "in planning. I feel like the communication with the product manager "
            "was not as clear as it could have been.' The scrum master notes "
            "everything down.",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "The team underestimated the complexity "
                        "of the payment flow.",
                    },
                    {
                        "key": "b",
                        "text": "The design team communicated clearly "
                        "from the beginning.",
                    },
                    {
                        "key": "c",
                        "text": "Carlos says the team never had blockers this sprint.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre lo que no salió bien?",
                    "content": "El scrum master pregunta qué no salió "
                    "bien en el sprint 12. Maria habla "
                    "primero. 'Creo que subestimamos dos "
                    "historias. El flujo de pago fue más "
                    "complejo de lo que pensábamos y no "
                    "cumplimos con la fecha límite.' Carlos "
                    "está de acuerdo. 'También hubo una falla "
                    "de comunicación con el equipo de diseño. "
                    "Los requisitos no estaban claros al "
                    "comienzo del sprint y perdimos dos días "
                    "esperando aclaraciones.' Ana agrega: 'En "
                    "mi opinión el equipo estaba sobrecargado "
                    "este sprint. Nos comprometimos con diez "
                    "story points pero solo tenemos capacidad "
                    "para ocho. Podríamos haber resistido eso "
                    "en la planning. Siento que la "
                    "comunicación con el product manager no "
                    "fue tan clara como podría haber sido.' "
                    "El scrum master anota todo.",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "El equipo "
                                "subestimó "
                                "la "
                                "complejidad "
                                "del flujo "
                                "de pago.",
                            },
                            {
                                "key": "b",
                                "text": "El equipo "
                                "de diseño "
                                "comunicó "
                                "claramente "
                                "desde el "
                                "principio.",
                            },
                            {
                                "key": "c",
                                "text": "Carlos "
                                "dice que "
                                "el equipo "
                                "no tuvo "
                                "bloqueos "
                                "este "
                                "sprint.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "What the team is going to change next sprint": [
        {
            "type": "vocabulary",
            "question": "action item",
            "content": "action item",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "action item",
                "definition": "A specific thing the team commits to doing differently.",
                "example": "The action item is to add "
                "acceptance criteria before the "
                "sprint starts.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "action item",
                    "content": "punto de acción",
                    "options": {
                        "definition": "Algo "
                        "específico "
                        "a "
                        "lo "
                        "que "
                        "el "
                        "equipo "
                        "se "
                        "compromete "
                        "a "
                        "hacer "
                        "de "
                        "manera "
                        "diferente.",
                        "example": "The "
                        "action "
                        "item "
                        "is "
                        "to "
                        "add "
                        "acceptance "
                        "criteria "
                        "before "
                        "the "
                        "sprint "
                        "starts.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "improve",
            "content": "improve",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "improve",
                "definition": "To make something better than before.",
                "example": "We are going to improve our estimation process.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "improve",
                    "content": "mejorar",
                    "options": {
                        "definition": "Hacer algo mejor que antes.",
                        "example": "We are going to improve our estimation process.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "introduce",
            "content": "introduce",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "introduce",
                "definition": "To bring in something new to the process.",
                "example": "We are going to introduce a daily check-in.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "introduce",
                    "content": "introducir",
                    "options": {
                        "definition": "Incorporar algo nuevo al proceso.",
                        "example": "We are going to introduce a daily check-in.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "avoid",
            "content": "avoid",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "avoid",
                "definition": "To prevent something from happening again.",
                "example": "We are going to avoid taking on more than our capacity.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "avoid",
                    "content": "evitar",
                    "options": {
                        "definition": "Prevenir que algo ocurra de nuevo.",
                        "example": "We "
                        "are "
                        "going "
                        "to "
                        "avoid "
                        "taking "
                        "on "
                        "more "
                        "than "
                        "our "
                        "capacity.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "make sure",
            "content": "make sure",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "make sure",
                "definition": "To ensure something happens.",
                "example": "We are going to make sure the "
                "requirements are clear before "
                "we start.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "make sure",
                    "content": "asegurarse de",
                    "options": {
                        "definition": "Garantizar que algo ocurra.",
                        "example": "We "
                        "are "
                        "going "
                        "to "
                        "make "
                        "sure "
                        "the "
                        "requirements "
                        "are "
                        "clear "
                        "before "
                        "we "
                        "start.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "going forward",
            "content": "going forward",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "going forward",
                "definition": "From now on, in future sprints.",
                "example": "Going forward we are going to communicate earlier.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "going forward",
                    "content": "de ahora en adelante",
                    "options": {
                        "definition": "De ahora en adelante, en futuros sprints.",
                        "example": "Going forward we are going to communicate earlier.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "propose",
            "content": "propose",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "propose",
                "definition": "To suggest something formally.",
                "example": "I propose we add a mid-sprint check-in.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "propose",
                    "content": "proponer",
                    "options": {
                        "definition": "Sugerir algo de forma formal.",
                        "example": "I propose we add a mid-sprint check-in.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Proposing changes: giving opinions and suggestions politely",
            "content": "Use these phrases in a retrospective to "
            "propose concrete changes for the next sprint.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "I think we should improve our estimation process.",
                        "note": "Proposing a change politely.",
                    },
                    {
                        "sentence": "I propose we add a mid-sprint check-in.",
                        "note": "A more formal way to propose.",
                    },
                    {
                        "sentence": "We are "
                        "going to "
                        "make sure "
                        "the "
                        "requirements "
                        "are clear "
                        "before we "
                        "start.",
                        "note": "Committing to a change.",
                    },
                    {
                        "sentence": "Going "
                        "forward we "
                        "are going "
                        "to avoid "
                        "taking on "
                        "more than "
                        "our "
                        "capacity.",
                        "note": "Framing as a going-forward rule.",
                    },
                    {
                        "sentence": "The action "
                        "item is to "
                        "add "
                        "acceptance "
                        "criteria "
                        "before the "
                        "sprint "
                        "starts.",
                        "note": "Naming the specific action item.",
                    },
                    {
                        "sentence": "Does everyone agree with this?",
                        "note": "Asking for agreement.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Proponer "
                    "cambios: dar "
                    "opiniones y "
                    "sugerencias con "
                    "cortesía",
                    "content": "Usa estas frases "
                    "en una "
                    "retrospectiva "
                    "para proponer "
                    "cambios "
                    "concretos para "
                    "el próximo "
                    "sprint.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "We are going to _____ our estimation process.",
            "content": "We are going to improve our estimation process.",
            "correct_answer": "improve",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "We are going to _____ our estimation process."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Going forward we are "
            "going to avoid taking on more than our "
            "capacity.'",
            "content": "Going forward we are going to avoid taking on "
            "more than our capacity.",
            "correct_answer": "Going forward we are going to avoid "
            "taking on more than our capacity.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I _____ we add a mid-sprint check-in.",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "suggest"},
                    {"key": "b", "text": "propose"},
                    {"key": "c", "text": "think"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I _____ we add a mid-sprint check-in.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "suggest"},
                            {"key": "b", "text": "propose"},
                            {"key": "c", "text": "think"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: make sure "
            "requirements are clear",
            "content": None,
            "correct_answer": "We are going to make sure the "
            "requirements are clear before we start.",
            "order_index": 12,
            "options": {
                "words": [
                    "going",
                    "We",
                    "make",
                    "are",
                    "to",
                    "sure",
                    "requirements",
                    "the",
                    "clear",
                    "are",
                    "before",
                    "start.",
                    "we",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make "
                    "a correct "
                    "sentence: make "
                    "sure "
                    "requirements "
                    "are clear"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The action _____ is to add acceptance "
            "criteria before the sprint starts.",
            "content": "The action item is to add acceptance criteria "
            "before the sprint starts.",
            "correct_answer": "item",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {
                    "question": "The action "
                    "_____ is to add "
                    "acceptance "
                    "criteria before "
                    "the sprint "
                    "starts."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "_____ forward we are going to communicate earlier.",
            "content": "Going forward we are going to communicate earlier.",
            "correct_answer": "Going",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "_____ forward we are going to communicate earlier."}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I think we should improve our "
            "estimation process.'",
            "content": "I think we should improve our estimation process.",
            "correct_answer": "I think we should improve our estimation process.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Does everyone _____ with this action item?",
            "content": None,
            "correct_answer": "a",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "agree"},
                    {"key": "b", "text": "accept"},
                    {"key": "c", "text": "confirm"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Does everyone _____ with this action item?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "agree"},
                            {"key": "b", "text": "accept"},
                            {"key": "c", "text": "confirm"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: introduce "
            "a daily check-in",
            "content": None,
            "correct_answer": "We are going to introduce a daily check-in.",
            "order_index": 17,
            "options": {
                "words": [
                    "introduce",
                    "We",
                    "going",
                    "are",
                    "to",
                    "daily",
                    "a",
                    "check-in.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make "
                    "a correct "
                    "sentence: "
                    "introduce a "
                    "daily "
                    "check-in"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "We are going to _____ taking on more than our capacity.",
            "content": "We are going to avoid taking on more than our capacity.",
            "correct_answer": "avoid",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {
                    "question": "We are going to "
                    "_____ taking on "
                    "more than our "
                    "capacity."
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The action item is to add "
            "acceptance criteria before the sprint "
            "starts.'",
            "content": "The action item is to add acceptance criteria "
            "before the sprint starts.",
            "correct_answer": "The action item is to add acceptance "
            "criteria before the sprint starts.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I propose to add a mid-sprint check-in.",
            "content": "I propose we add a mid-sprint check-in.",
            "correct_answer": "I propose we add a mid-sprint check-in.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Is this realistic for next sprint?'",
            "content": "Is this realistic for next sprint?",
            "correct_answer": "Is this realistic for next sprint?",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "I _____ we communicate earlier with the design team.",
            "content": "I suggest we communicate earlier with the design team.",
            "correct_answer": "suggest",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "I _____ we communicate earlier with the design team."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "We are going to _____ a daily check-in.",
            "content": "We are going to introduce a daily check-in.",
            "correct_answer": "introduce",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "We are going to _____ a daily check-in."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Turn this into a going-forward action item: "
            "'We communicate late with the design team.'",
            "content": None,
            "correct_answer": "Going forward we are going to "
            "communicate earlier with the design "
            "team.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Convierte esto "
                    "en un punto de "
                    "acción: 'We "
                    "communicate "
                    "late with the "
                    "design "
                    "team.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: action "
            "item for next sprint",
            "content": None,
            "correct_answer": "Our action item for next sprint is to "
            "communicate earlier.",
            "order_index": 25,
            "options": {
                "words": [
                    "action",
                    "Our",
                    "next",
                    "item",
                    "sprint",
                    "for",
                    "is",
                    "communicate",
                    "to",
                    "earlier.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make "
                    "a correct "
                    "sentence: "
                    "action item for "
                    "next sprint"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "Going forward we are going to avoided taking on too much.",
            "content": "Going forward we are going to avoid taking on too much.",
            "correct_answer": "Going forward we are going to avoid taking on too much.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I propose we add a "
            "mid-sprint check-in. What do you think about "
            "this?'",
            "content": "I propose we add a mid-sprint check-in. What "
            "do you think about this?",
            "correct_answer": "I propose we add a mid-sprint check-in. "
            "What do you think about this?",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT describe a process change?",
            "content": "improve, introduce, avoid, estimate",
            "correct_answer": "estimate",
            "order_index": 28,
            "options": {"words": ["improve", "introduce", "avoid", "estimate"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO describe un cambio de proceso?",
                    "content": "improve, introduce, avoid, estimate",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each phrase to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "action item", "right": "specific commitment to change"},
                    {"left": "going forward", "right": "from now on"},
                    {"left": "propose", "right": "suggest formally"},
                    {"left": "make sure", "right": "ensure something happens"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada frase con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the team's action items?",
            "content": "The scrum master asks the team what they are "
            "going to change next sprint. Carlos goes "
            "first. 'I propose we add a definition of ready "
            "for each story. Going forward we are going to "
            "make sure the requirements are clear before "
            "the sprint starts. This is our action item for "
            "sprint 13.' Ana agrees. 'I also think we "
            "should improve our estimation process. We "
            "underestimated two stories this sprint. I "
            "suggest we do a quick review of complex "
            "stories before we commit.' Maria adds: 'We are "
            "going to avoid taking on more than our "
            "capacity. I think eight story points is our "
            "limit. Does everyone agree with this?' "
            "Everyone nods. 'One more thing,' the scrum "
            "master says. 'We are going to introduce a "
            "mid-sprint check-in on Wednesdays. Is this "
            "realistic for next sprint?' 'Yes,' the team "
            "says.",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "They are going to introduce a mid-sprint check-in.",
                    },
                    {
                        "key": "b",
                        "text": "They are going "
                        "to increase "
                        "their capacity "
                        "to twelve story "
                        "points.",
                    },
                    {
                        "key": "c",
                        "text": "Ana says the "
                        "estimation "
                        "process worked "
                        "well this "
                        "sprint.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre los puntos de acción del equipo?",
                    "content": "El scrum master "
                    "pregunta al "
                    "equipo qué van a "
                    "cambiar el "
                    "próximo sprint. "
                    "Carlos va "
                    "primero. "
                    "'Propongo que "
                    "agreguemos una "
                    "definición de "
                    "listo para cada "
                    "historia. De "
                    "ahora en "
                    "adelante vamos a "
                    "asegurarnos de "
                    "que los "
                    "requisitos estén "
                    "claros antes de "
                    "que empiece el "
                    "sprint. Este es "
                    "nuestro punto de "
                    "acción para el "
                    "sprint 13.' Ana "
                    "está de acuerdo. "
                    "'También creo "
                    "que deberíamos "
                    "mejorar nuestro "
                    "proceso de "
                    "estimación. "
                    "Subestimamos dos "
                    "historias este "
                    "sprint. Sugiero "
                    "que hagamos una "
                    "revisión rápida "
                    "de las historias "
                    "complejas antes "
                    "de "
                    "comprometernos.' "
                    "Maria agrega: "
                    "'Vamos a evitar "
                    "asumir más de "
                    "nuestra "
                    "capacidad. Creo "
                    "que ocho story "
                    "points es "
                    "nuestro límite. "
                    "¿Todos están de "
                    "acuerdo con "
                    "esto?' Todos "
                    "asienten. 'Una "
                    "cosa más,' dice "
                    "el scrum master. "
                    "'Vamos a "
                    "introducir un "
                    "check-in a mitad "
                    "de sprint los "
                    "miércoles. ¿Es "
                    "esto realista "
                    "para el próximo "
                    "sprint?' 'Sí,' "
                    "dice el equipo.",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Van "
                                "a "
                                "introducir "
                                "un "
                                "check-in "
                                "a "
                                "mitad "
                                "de "
                                "sprint.",
                            },
                            {
                                "key": "b",
                                "text": "Van "
                                "a "
                                "aumentar "
                                "su "
                                "capacidad "
                                "a "
                                "doce "
                                "story "
                                "points.",
                            },
                            {
                                "key": "c",
                                "text": "Ana "
                                "dice "
                                "que "
                                "el "
                                "proceso "
                                "de "
                                "estimación "
                                "funcionó "
                                "bien "
                                "este "
                                "sprint.",
                            },
                        ]
                    },
                }
            },
        },
    ],
}


# ---------------------------------------------------------------------------
# A2 — Backlog Refinement (appended)
# ---------------------------------------------------------------------------

DATA["Backlog Refinement"] = {
    "Reading and clarifying tickets": [
        {
            "type": "vocabulary",
            "question": "ticket",
            "content": "ticket",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "ticket",
                "definition": "A unit of work described in a card in the backlog.",
                "example": "This ticket is not clear enough to start.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "ticket",
                    "content": "ticket",
                    "options": {
                        "definition": "Una unidad "
                        "de trabajo "
                        "descrita en "
                        "una tarjeta "
                        "del backlog.",
                        "example": "This ticket is not clear enough to start.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "description",
            "content": "description",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "description",
                "definition": "The text that explains what a ticket is about.",
                "example": "The description of this ticket is too short.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "description",
                    "content": "descripción",
                    "options": {
                        "definition": "El texto que explica de qué trata un ticket.",
                        "example": "The description of this ticket is too short.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "clarify",
            "content": "clarify",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "clarify",
                "definition": "To make something clearer or easier to understand.",
                "example": "Can we clarify this ticket before it enters the sprint?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "clarify",
                    "content": "aclarar",
                    "options": {
                        "definition": "Hacer algo más claro o fácil de entender.",
                        "example": "Can we clarify "
                        "this ticket "
                        "before it "
                        "enters the "
                        "sprint?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "vague",
            "content": "vague",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "vague",
                "definition": "Not clear or specific enough.",
                "example": "This description is vague. I do not know where to start.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "vague",
                    "content": "vago / poco específico",
                    "options": {
                        "definition": "No suficientemente claro o específico.",
                        "example": "This "
                        "description is "
                        "vague. I do not "
                        "know where to "
                        "start.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "missing",
            "content": "missing",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "missing",
                "definition": "Not present when it should be.",
                "example": "The acceptance criteria are missing.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "missing",
                    "content": "faltante / ausente",
                    "options": {
                        "definition": "No está presente cuando debería estarlo.",
                        "example": "The acceptance criteria are missing.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "ready",
            "content": "ready",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "ready",
                "definition": "Clear and detailed enough to start working on.",
                "example": "This ticket is not ready for the sprint.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "ready",
                    "content": "listo",
                    "options": {
                        "definition": "Suficientemente "
                        "claro y "
                        "detallado "
                        "para empezar "
                        "a trabajar.",
                        "example": "This ticket is not ready for the sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "context",
            "content": "context",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "context",
                "definition": "Background information that helps understand a ticket.",
                "example": "I need more context before I can work on this.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "context",
                    "content": "contexto",
                    "options": {
                        "definition": "Información "
                        "de fondo que "
                        "ayuda a "
                        "entender un "
                        "ticket.",
                        "example": "I need more context before I can work on this.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Reading and clarifying tickets: what to look for and what "
            "to ask",
            "content": "Use these phrases in backlog refinement to flag unclear "
            "tickets and ask for the information you need.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "This ticket is not clear enough to start.",
                        "note": "Flagging a ticket that is not ready.",
                    },
                    {
                        "sentence": "The description is "
                        "vague. I do not know "
                        "where to start.",
                        "note": "Explaining the problem.",
                    },
                    {
                        "sentence": "The acceptance criteria are missing.",
                        "note": "Naming what is missing.",
                    },
                    {
                        "sentence": "Can we clarify this before it enters the sprint?",
                        "note": "Asking for clarification.",
                    },
                    {
                        "sentence": "I need more context before I can work on this.",
                        "note": "Asking for background information.",
                    },
                    {
                        "sentence": "I think this ticket needs acceptance criteria.",
                        "note": "Suggesting what to add.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Leer y aclarar tickets: qué buscar y qué preguntar",
                    "content": "Usa estas frases en el backlog "
                    "refinement para señalar "
                    "tickets poco claros y pedir la "
                    "información que necesitas.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This ticket is not _____ enough to start.",
            "content": "This ticket is not clear enough to start.",
            "correct_answer": "clear",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "This ticket is not _____ enough to start."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'This ticket is not clear enough to "
            "start.'",
            "content": "This ticket is not clear enough to start.",
            "correct_answer": "This ticket is not clear enough to start.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "The description is _____. I do not know where to start.",
            "content": None,
            "correct_answer": "c",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "short"},
                    {"key": "b", "text": "missing"},
                    {"key": "c", "text": "vague"},
                ]
            },
            "translations": {
                "es": {
                    "question": "The description is _____. I "
                    "do not know where to start.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "short"},
                            {"key": "b", "text": "missing"},
                            {"key": "c", "text": "vague"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: clarify this before it "
            "enters the sprint",
            "content": None,
            "correct_answer": "Can we clarify this before it enters the sprint?",
            "order_index": 12,
            "options": {
                "words": [
                    "clarify",
                    "Can",
                    "we",
                    "this",
                    "before",
                    "enters",
                    "it",
                    "sprint?",
                    "the",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: clarify this before "
                    "it enters the sprint"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The acceptance criteria are _____.",
            "content": "The acceptance criteria are missing.",
            "correct_answer": "missing",
            "order_index": 13,
            "options": {},
            "translations": {"es": {"question": "The acceptance criteria are _____."}},
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I need more _____ before I can work on this.",
            "content": "I need more context before I can work on this.",
            "correct_answer": "context",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "I need more _____ before I can work on this."}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'This ticket is not ready for the sprint.'",
            "content": "This ticket is not ready for the sprint.",
            "correct_answer": "This ticket is not ready for the sprint.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I think this ticket _____ acceptance criteria.",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "wants"},
                    {"key": "b", "text": "needs"},
                    {"key": "c", "text": "has"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I think this ticket _____ acceptance criteria.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "wants"},
                            {"key": "b", "text": "needs"},
                            {"key": "c", "text": "has"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: description is vague, "
            "do not know where to start",
            "content": None,
            "correct_answer": "The description is vague. I do not know where to start.",
            "order_index": 17,
            "options": {
                "words": [
                    "description",
                    "The",
                    "vague.",
                    "is",
                    "not",
                    "I",
                    "know",
                    "where",
                    "do",
                    "start.",
                    "to",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: description is "
                    "vague, do not know where to "
                    "start"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "Can we add more _____ to this ticket?",
            "content": "Can we add more context to this ticket?",
            "correct_answer": "context",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "Can we add more _____ to this ticket?"}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The acceptance criteria are missing. "
            "Can we add them before the sprint?'",
            "content": "The acceptance criteria are missing. Can we add them before "
            "the sprint?",
            "correct_answer": "The acceptance criteria are missing. Can we add them "
            "before the sprint?",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "This ticket is not ready to the sprint.",
            "content": "This ticket is not ready for the sprint.",
            "correct_answer": "This ticket is not ready for the sprint.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Can we add a description to this ticket? It is "
            "too vague.'",
            "content": "Can we add a description to this ticket? It is too vague.",
            "correct_answer": "Can we add a description to this ticket? It is too "
            "vague.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "What is the expected _____ of this ticket?",
            "content": "What is the expected outcome of this ticket?",
            "correct_answer": "outcome",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {"question": "What is the expected _____ of this ticket?"}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "The _____ of this ticket is too short.",
            "content": "The description of this ticket is too short.",
            "correct_answer": "description",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "The _____ of this ticket is too short."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Flag the problem and suggest a fix: 'The ticket has no "
            "acceptance criteria.'",
            "content": None,
            "correct_answer": "The acceptance criteria are missing. Can we add them "
            "before the sprint starts?",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Señala el problema y sugiere "
                    "una solución: 'The ticket has "
                    "no acceptance criteria.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: ticket needs acceptance "
            "criteria",
            "content": None,
            "correct_answer": "I think this ticket needs acceptance criteria.",
            "order_index": 25,
            "options": {
                "words": [
                    "needs",
                    "I",
                    "this",
                    "think",
                    "ticket",
                    "criteria.",
                    "acceptance",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: ticket needs "
                    "acceptance criteria"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "Can we clarify this ticket before it enter the sprint?",
            "content": "Can we clarify this ticket before it enters the sprint?",
            "correct_answer": "Can we clarify this ticket before it enters the sprint?",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The description is vague. I need more "
            "context before I can work on this.'",
            "content": "The description is vague. I need more context before I can "
            "work on this.",
            "correct_answer": "The description is vague. I need more context before "
            "I can work on this.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT describe a ticket problem?",
            "content": "vague, missing, ready, smooth",
            "correct_answer": "smooth",
            "order_index": 28,
            "options": {"words": ["vague", "missing", "ready", "smooth"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO describe un problema con un ticket?",
                    "content": "vague, missing, ready, smooth",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "vague", "right": "not specific enough"},
                    {"left": "missing", "right": "not present"},
                    {"left": "context", "right": "background information"},
                    {"left": "clarify", "right": "make clearer"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the ticket?",
            "content": "The team is in backlog refinement. The scrum master opens "
            "the first ticket. The title is 'Improve the dashboard.' "
            "There is no description and no acceptance criteria. 'This "
            "ticket is not ready for the sprint,' Ana says. 'The "
            "description is vague. I do not know where to start. What "
            "does improve mean exactly? Are we talking about performance, "
            "design, or new features?' The product manager looks at the "
            "ticket. 'You are right. I need to add more context.' 'Can we "
            "also add acceptance criteria?' Carlos asks. 'I need to know "
            "what done looks like for this ticket.' 'I agree,' Maria "
            "says. 'This ticket is missing too much information. Can we "
            "clarify it before it enters the sprint?'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "The ticket has a clear description."},
                    {
                        "key": "b",
                        "text": "The team agrees the ticket is "
                        "not ready for the sprint.",
                    },
                    {
                        "key": "c",
                        "text": "The product manager knows exactly what to improve.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre el ticket?",
                    "content": "El equipo está en el backlog "
                    "refinement. El scrum master "
                    "abre el primer ticket. El "
                    "título es 'Mejorar el "
                    "dashboard.' No hay descripción "
                    "ni criterios de aceptación. "
                    "'Este ticket no está listo "
                    "para el sprint,' dice Ana. 'La "
                    "descripción es vaga. No sé por "
                    "dónde empezar. ¿Qué significa "
                    "mejorar exactamente? ¿Estamos "
                    "hablando de rendimiento, "
                    "diseño o nuevas "
                    "funcionalidades?' El product "
                    "manager mira el ticket. "
                    "'Tienes razón. Necesito "
                    "agregar más contexto.' "
                    "'¿Podemos también agregar "
                    "criterios de aceptación?' "
                    "pregunta Carlos. 'Necesito "
                    "saber cómo se ve el done para "
                    "este ticket.' 'De acuerdo,' "
                    "dice Maria. 'A este ticket le "
                    "falta mucha información. "
                    "¿Podemos aclararlo antes de "
                    "que entre al sprint?'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "El ticket tiene una descripción clara.",
                            },
                            {
                                "key": "b",
                                "text": "El "
                                "equipo "
                                "acuerda "
                                "que "
                                "el "
                                "ticket "
                                "no "
                                "está "
                                "listo "
                                "para "
                                "el "
                                "sprint.",
                            },
                            {
                                "key": "c",
                                "text": "El "
                                "product "
                                "manager "
                                "sabe "
                                "exactamente "
                                "qué "
                                "mejorar.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Asking about acceptance criteria": [
        {
            "type": "vocabulary",
            "question": "acceptance criteria",
            "content": "acceptance criteria",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "acceptance criteria",
                "definition": "The specific conditions a story must "
                "meet to be complete.",
                "example": "What are the acceptance criteria for this story?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "acceptance criteria",
                    "content": "criterios de aceptación",
                    "options": {
                        "definition": "Las "
                        "condiciones "
                        "específicas "
                        "que una "
                        "historia "
                        "debe "
                        "cumplir "
                        "para "
                        "completarse.",
                        "example": "What are the acceptance criteria for this story?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "condition",
            "content": "condition",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "condition",
                "definition": "A specific requirement that must be true.",
                "example": "One condition is that the user sees a "
                "confirmation message.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "condition",
                    "content": "condición",
                    "options": {
                        "definition": "Un requisito específico que debe ser verdadero.",
                        "example": "One condition "
                        "is that the "
                        "user sees a "
                        "confirmation "
                        "message.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "scenario",
            "content": "scenario",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "scenario",
                "definition": "A specific situation the feature must handle.",
                "example": "What is the scenario when the user is not logged in?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "scenario",
                    "content": "escenario",
                    "options": {
                        "definition": "Una "
                        "situación "
                        "específica "
                        "que la "
                        "funcionalidad "
                        "debe "
                        "manejar.",
                        "example": "What is the "
                        "scenario when "
                        "the user is "
                        "not logged "
                        "in?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "pass",
            "content": "pass (a story)",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "pass",
                "definition": "To meet all the acceptance criteria.",
                "example": "This story passes when the user sees the "
                "confirmation screen.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "pass",
                    "content": "pasar / cumplir los criterios",
                    "options": {
                        "definition": "Cumplir todos los criterios de aceptación.",
                        "example": "This story "
                        "passes when "
                        "the user sees "
                        "the "
                        "confirmation "
                        "screen.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "fail",
            "content": "fail (a story)",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "fail",
                "definition": "To not meet one or more acceptance criteria.",
                "example": "This story fails if the form submits without validation.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "fail",
                    "content": "fallar / no cumplir los criterios",
                    "options": {
                        "definition": "No cumplir uno o más criterios de aceptación.",
                        "example": "This story "
                        "fails if the "
                        "form submits "
                        "without "
                        "validation.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "cover",
            "content": "cover",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "cover",
                "definition": "To include a specific case in the acceptance criteria.",
                "example": "Does the acceptance criteria cover the mobile view?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "cover",
                    "content": "cubrir / incluir (un caso)",
                    "options": {
                        "definition": "Incluir un "
                        "caso "
                        "específico "
                        "en los "
                        "criterios "
                        "de "
                        "aceptación.",
                        "example": "Does the "
                        "acceptance "
                        "criteria "
                        "cover the "
                        "mobile "
                        "view?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "edge case",
            "content": "edge case",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "edge case",
                "definition": "An unusual or extreme situation the "
                "feature must also handle.",
                "example": "What is the edge case when the user has no "
                "internet connection?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "edge case",
                    "content": "caso borde / caso límite",
                    "options": {
                        "definition": "Una "
                        "situación "
                        "inusual o "
                        "extrema "
                        "que la "
                        "funcionalidad "
                        "también "
                        "debe "
                        "manejar.",
                        "example": "What is the "
                        "edge case "
                        "when the user "
                        "has no "
                        "internet "
                        "connection?",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Asking about acceptance criteria: making sure the story "
            "is well defined",
            "content": "Use these phrases to ask about acceptance criteria and "
            "check that all scenarios are covered.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "What are the acceptance criteria for this story?",
                        "note": "Asking for the criteria.",
                    },
                    {
                        "sentence": "What does done look like for this ticket?",
                        "note": "Alternative way to ask.",
                    },
                    {
                        "sentence": "What is the scenario "
                        "when the user is not "
                        "logged in?",
                        "note": "Asking about a specific scenario.",
                    },
                    {
                        "sentence": "Does the acceptance "
                        "criteria cover the "
                        "mobile view?",
                        "note": "Checking coverage.",
                    },
                    {
                        "sentence": "This story passes when "
                        "the user sees the "
                        "confirmation screen.",
                        "note": "Describing a passing condition.",
                    },
                    {
                        "sentence": "This story fails if "
                        "the form submits "
                        "without validation.",
                        "note": "Describing a failing condition.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Preguntar sobre los "
                    "criterios de aceptación: "
                    "asegurarse de que la "
                    "historia está bien definida",
                    "content": "Usa estas frases para "
                    "preguntar sobre los "
                    "criterios de aceptación y "
                    "verificar que todos los "
                    "escenarios están "
                    "cubiertos.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "What are the acceptance _____ for this story?",
            "content": "What are the acceptance criteria for this story?",
            "correct_answer": "criteria",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "What are the acceptance _____ for this story?"}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'What are the acceptance criteria for "
            "this story?'",
            "content": "What are the acceptance criteria for this story?",
            "correct_answer": "What are the acceptance criteria for this story?",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "How do we know when this story is _____?",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "done"},
                    {"key": "b", "text": "complete"},
                    {"key": "c", "text": "ready"},
                ]
            },
            "translations": {
                "es": {
                    "question": "How do we know when this story is _____?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "done"},
                            {"key": "b", "text": "complete"},
                            {"key": "c", "text": "ready"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: does the acceptance "
            "criteria cover the mobile view",
            "content": None,
            "correct_answer": "Does the acceptance criteria cover the mobile view?",
            "order_index": 12,
            "options": {
                "words": [
                    "does",
                    "the",
                    "criteria",
                    "acceptance",
                    "cover",
                    "mobile",
                    "the",
                    "view?",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: does the "
                    "acceptance criteria cover "
                    "the mobile view"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This story _____ when the user sees the confirmation screen.",
            "content": "This story passes when the user sees the confirmation screen.",
            "correct_answer": "passes",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {
                    "question": "This story _____ when the "
                    "user sees the confirmation "
                    "screen."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "What is the _____ when the user is not logged in?",
            "content": "What is the scenario when the user is not logged in?",
            "correct_answer": "scenario",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "What is the _____ when the user is not logged in?"}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'What does done look like for this ticket?'",
            "content": "What does done look like for this ticket?",
            "correct_answer": "What does done look like for this ticket?",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "This story _____ if the form submits without validation.",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "passes"},
                    {"key": "b", "text": "fails"},
                    {"key": "c", "text": "stops"},
                ]
            },
            "translations": {
                "es": {
                    "question": "This story _____ if the "
                    "form submits without "
                    "validation.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "passes"},
                            {"key": "b", "text": "fails"},
                            {"key": "c", "text": "stops"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: what happens if the "
            "form is empty",
            "content": None,
            "correct_answer": "What happens if the form is empty?",
            "order_index": 17,
            "options": {
                "words": ["happens", "What", "if", "form", "the", "empty?", "is"]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: what happens if "
                    "the form is empty"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "Is the error state _____ in the acceptance criteria?",
            "content": "Is the error state included in the acceptance criteria?",
            "correct_answer": "included",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {
                    "question": "Is the error state _____ in the acceptance criteria?"
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'This story fails if the form submits "
            "without validation.'",
            "content": "This story fails if the form submits without validation.",
            "correct_answer": "This story fails if the form submits without "
            "validation.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "What are the acceptance criteria's for this story?",
            "content": "What are the acceptance criteria for this story?",
            "correct_answer": "What are the acceptance criteria for this story?",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Does the acceptance criteria cover the "
            "mobile view?'",
            "content": "Does the acceptance criteria cover the mobile view?",
            "correct_answer": "Does the acceptance criteria cover the mobile view?",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "What is the _____ case when the user has no internet "
            "connection?",
            "content": "What is the edge case when the user has no internet "
            "connection?",
            "correct_answer": "edge",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "What is the _____ case when "
                    "the user has no internet "
                    "connection?"
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "This story _____ when the user sees the confirmation screen.",
            "content": "This story passes when the user sees the confirmation screen.",
            "correct_answer": "passes",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {
                    "question": "This story _____ when the "
                    "user sees the confirmation "
                    "screen."
                }
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Turn the statement into a question: 'The acceptance "
            "criteria do not cover the mobile view.'",
            "content": None,
            "correct_answer": "Does the acceptance criteria cover the mobile view?",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Convierte la afirmación en "
                    "pregunta: 'The acceptance "
                    "criteria do not cover the "
                    "mobile view.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: is the error state "
            "included in the acceptance criteria",
            "content": None,
            "correct_answer": "Is the error state included in the acceptance criteria?",
            "order_index": 25,
            "options": {
                "words": [
                    "the",
                    "Is",
                    "acceptance",
                    "error",
                    "included",
                    "state",
                    "in",
                    "the",
                    "criteria?",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct "
                    "sentence: is the error "
                    "state included in the "
                    "acceptance criteria"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "How we know when this story is complete?",
            "content": "How do we know when this story is complete?",
            "correct_answer": "How do we know when this story is complete?",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'What is the edge case when the user "
            "has no internet connection?'",
            "content": "What is the edge case when the user has no internet "
            "connection?",
            "correct_answer": "What is the edge case when the user has no internet "
            "connection?",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to acceptance criteria?",
            "content": "passes, fails, covers, estimates",
            "correct_answer": "estimates",
            "order_index": 28,
            "options": {"words": ["passes", "fails", "covers", "estimates"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está "
                    "relacionada con los "
                    "criterios de aceptación?",
                    "content": "passes, fails, covers, estimates",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "passes", "right": "meets all criteria"},
                    {"left": "fails", "right": "does not meet criteria"},
                    {"left": "edge case", "right": "unusual situation"},
                    {"left": "scenario", "right": "specific situation to handle"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the acceptance criteria for the login "
            "story?",
            "content": "The team is reviewing a story about a new login form. "
            "'What are the acceptance criteria for this story?' Ana "
            "asks. The product manager reads them. 'The user can log in "
            "with an email and password. The user sees an error if the "
            "password is wrong.' 'Does the acceptance criteria cover "
            "the mobile view?' Carlos asks. 'Not yet,' the product "
            "manager says. 'Can we add that? This story fails if the "
            "mobile view is broken.' 'What is the edge case when the "
            "user has no internet connection?' Maria asks. 'Good "
            "point,' the product manager says. 'We need to add that "
            "too. And what is the scenario when the user is already "
            "logged in? Does the acceptance criteria cover that?' 'No,' "
            "the product manager says. 'I am going to update the ticket "
            "before the sprint starts.'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "The mobile view is already "
                        "covered in the acceptance "
                        "criteria.",
                    },
                    {
                        "key": "b",
                        "text": "The product manager agrees "
                        "to update the ticket before "
                        "the sprint starts.",
                    },
                    {
                        "key": "c",
                        "text": "The team decides the "
                        "acceptance criteria are "
                        "complete.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre los "
                    "criterios de aceptación de "
                    "la historia de login?",
                    "content": "El equipo está revisando una "
                    "historia sobre un nuevo "
                    "formulario de login. "
                    "'¿Cuáles son los criterios "
                    "de aceptación para esta "
                    "historia?' pregunta Ana. El "
                    "product manager los lee. 'El "
                    "usuario puede iniciar sesión "
                    "con un email y contraseña. "
                    "El usuario ve un error si la "
                    "contraseña es incorrecta.' "
                    "'¿Los criterios de "
                    "aceptación cubren la vista "
                    "móvil?' pregunta Carlos. "
                    "'Todavía no,' dice el "
                    "product manager. '¿Podemos "
                    "agregar eso? Esta historia "
                    "falla si la vista móvil está "
                    "rota.' '¿Cuál es el caso "
                    "borde cuando el usuario no "
                    "tiene conexión a internet?' "
                    "pregunta Maria. 'Buen "
                    "punto,' dice el product "
                    "manager. 'También "
                    "necesitamos agregar eso. ¿Y "
                    "cuál es el escenario cuando "
                    "el usuario ya está "
                    "autenticado? ¿Los criterios "
                    "de aceptación cubren eso?' "
                    "'No,' dice el product "
                    "manager. 'Voy a actualizar "
                    "el ticket antes de que "
                    "empiece el sprint.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "La "
                                "vista "
                                "móvil "
                                "ya "
                                "está "
                                "cubierta "
                                "en "
                                "los "
                                "criterios "
                                "de "
                                "aceptación.",
                            },
                            {
                                "key": "b",
                                "text": "El "
                                "product "
                                "manager "
                                "acepta "
                                "actualizar "
                                "el "
                                "ticket "
                                "antes "
                                "de "
                                "que "
                                "empiece "
                                "el "
                                "sprint.",
                            },
                            {
                                "key": "c",
                                "text": "El "
                                "equipo "
                                "decide "
                                "que "
                                "los "
                                "criterios "
                                "de "
                                "aceptación "
                                "están "
                                "completos.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Splitting stories": [
        {
            "type": "vocabulary",
            "question": "split",
            "content": "split (a story)",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "split",
                "definition": "To divide a large story into smaller ones.",
                "example": "I think we should split this story into two.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "split",
                    "content": "dividir (una historia)",
                    "options": {
                        "definition": "Dividir una historia "
                        "grande en historias más "
                        "pequeñas.",
                        "example": "I think we should split this story into two.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "chunk",
            "content": "chunk",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "chunk",
                "definition": "A smaller piece of a larger story.",
                "example": "We can deliver this in two chunks.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "chunk",
                    "content": "parte / trozo",
                    "options": {
                        "definition": "Una parte más pequeña de "
                        "una historia más grande.",
                        "example": "We can deliver this in two chunks.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "independent",
            "content": "independent",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "independent",
                "definition": "Can be completed without depending on another story.",
                "example": "Each story should be independent.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "independent",
                    "content": "independiente",
                    "options": {
                        "definition": "Puede completarse sin "
                        "depender de otra "
                        "historia.",
                        "example": "Each story should be independent.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "deliverable",
            "content": "deliverable",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "deliverable",
                "definition": "Something the team can complete and ship.",
                "example": "The first chunk is a deliverable on its own.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "deliverable",
                    "content": "entregable",
                    "options": {
                        "definition": "Algo que el equipo puede completar y entregar.",
                        "example": "The first chunk is a deliverable on its own.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "vertical slice",
            "content": "vertical slice",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "vertical slice",
                "definition": "A piece of work that covers the full stack from "
                "frontend to backend.",
                "example": "We can split this into vertical slices.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "vertical slice",
                    "content": "corte vertical",
                    "options": {
                        "definition": "Un trozo de trabajo que "
                        "cubre toda la pila de "
                        "frontend a backend.",
                        "example": "We can split this into vertical slices.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "too broad",
            "content": "too broad",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "too broad",
                "definition": "Covers too many things to complete in one sprint.",
                "example": "This story is too broad. We need to split it.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "too broad",
                    "content": "demasiado amplio",
                    "options": {
                        "definition": "Cubre demasiadas cosas "
                        "para completarse en un "
                        "sprint.",
                        "example": "This story is too broad. We need to split it.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "scope",
            "content": "scope",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "scope",
                "definition": "The work included in a story or sprint.",
                "example": "The scope of this story is too large.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "scope",
                    "content": "alcance",
                    "options": {
                        "definition": "El trabajo incluido en una historia o sprint.",
                        "example": "The scope of this story is too large.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Splitting stories: when and how to divide large stories",
            "content": "Use these phrases in backlog refinement to identify stories that need "
            "splitting and describe how to split them.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "This story is too broad. We need to split it.",
                        "note": "Identifying a story that needs splitting.",
                    },
                    {
                        "sentence": "The scope of this story is too large "
                        "for one sprint.",
                        "note": "Explaining why it needs splitting.",
                    },
                    {
                        "sentence": "We can split this into the frontend "
                        "and the backend.",
                        "note": "Suggesting how to split.",
                    },
                    {
                        "sentence": "I think we should split this into two "
                        "vertical slices.",
                        "note": "Suggesting vertical slices.",
                    },
                    {
                        "sentence": "Each story should be independent.",
                        "note": "Describing a good split.",
                    },
                    {
                        "sentence": "The first chunk is a deliverable on its own.",
                        "note": "Confirming the split makes sense.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Dividir historias: cuándo y cómo dividir "
                    "historias grandes",
                    "content": "Usa estas frases en el backlog refinement "
                    "para identificar historias que necesitan "
                    "dividirse y describir cómo hacerlo.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This story is too _____. We need to split it.",
            "content": "This story is too broad. We need to split it.",
            "correct_answer": "broad",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "This story is too _____. We need to split it."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'This story is too broad. We need to split it.'",
            "content": "This story is too broad. We need to split it.",
            "correct_answer": "This story is too broad. We need to split it.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I think this is _____ one story.",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "less than"},
                    {"key": "b", "text": "more than"},
                    {"key": "c", "text": "exactly"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I think this is _____ one story.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "less than"},
                            {"key": "b", "text": "more than"},
                            {"key": "c", "text": "exactly"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: split this into the frontend and the "
            "backend",
            "content": None,
            "correct_answer": "We can split this into the frontend and the backend.",
            "order_index": 12,
            "options": {
                "words": [
                    "split",
                    "We",
                    "this",
                    "can",
                    "into",
                    "frontend",
                    "the",
                    "and",
                    "backend.",
                    "the",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: split "
                    "this into the frontend and the backend"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "The _____ of this story is too large for one sprint.",
            "content": "The scope of this story is too large for one sprint.",
            "correct_answer": "scope",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {
                    "question": "The _____ of this story is too large for one sprint."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "Each story should be _____.",
            "content": "Each story should be independent.",
            "correct_answer": "independent",
            "order_index": 14,
            "options": {},
            "translations": {"es": {"question": "Each story should be _____."}},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Can we deliver the first story without the second?'",
            "content": "Can we deliver the first story without the second?",
            "correct_answer": "Can we deliver the first story without the second?",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "The first chunk is a _____ on its own.",
            "content": None,
            "correct_answer": "c",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "story"},
                    {"key": "b", "text": "task"},
                    {"key": "c", "text": "deliverable"},
                ]
            },
            "translations": {
                "es": {
                    "question": "The first chunk is a _____ on its own.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "story"},
                            {"key": "b", "text": "task"},
                            {"key": "c", "text": "deliverable"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: does this split make sense",
            "content": None,
            "correct_answer": "Does this split make sense?",
            "order_index": 17,
            "options": {"words": ["split", "Does", "this", "make", "sense?"]},
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: does "
                    "this split make sense"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "We can deliver this in two _____.",
            "content": "We can deliver this in two chunks.",
            "correct_answer": "chunks",
            "order_index": 18,
            "options": {},
            "translations": {"es": {"question": "We can deliver this in two _____."}},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'The first story covers the UI. The second story "
            "covers the API.'",
            "content": "The first story covers the UI. The second story covers the API.",
            "correct_answer": "The first story covers the UI. The second story covers the API.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I think we should to split this story into two.",
            "content": "I think we should split this story into two.",
            "correct_answer": "I think we should split this story into two.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'The scope of this story is too large for one sprint.'",
            "content": "The scope of this story is too large for one sprint.",
            "correct_answer": "The scope of this story is too large for one sprint.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "I think we should split this into two vertical _____.",
            "content": "I think we should split this into two vertical slices.",
            "correct_answer": "slices",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "I think we should split this into two vertical _____."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "The first _____ is a deliverable on its own.",
            "content": "The first chunk is a deliverable on its own.",
            "correct_answer": "chunk",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "The first _____ is a deliverable on its own."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Suggest a split: 'This story is large. It covers the frontend and the "
            "backend.'",
            "content": None,
            "correct_answer": "This story is too broad. I think we should split it into the "
            "frontend and the backend.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Sugiere una división: 'This story is "
                    "large. It covers the frontend and the "
                    "backend.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: each story should be independent",
            "content": None,
            "correct_answer": "Each story should be independent.",
            "order_index": 25,
            "options": {"words": ["story", "Each", "independent.", "should", "be"]},
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: each "
                    "story should be independent"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "The scope of this stories is too large for one sprint.",
            "content": "The scope of this story is too large for one sprint.",
            "correct_answer": "The scope of this story is too large for one sprint.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I think we should split this into two vertical "
            "slices. Does this split make sense?'",
            "content": "I think we should split this into two vertical slices. Does this split "
            "make sense?",
            "correct_answer": "I think we should split this into two vertical slices. Does this "
            "split make sense?",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to splitting stories?",
            "content": "split, chunk, deliverable, retrospective",
            "correct_answer": "retrospective",
            "order_index": 28,
            "options": {"words": ["split", "chunk", "deliverable", "retrospective"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está relacionada con "
                    "dividir historias?",
                    "content": "split, chunk, deliverable, retrospective",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "split", "right": "divide into smaller parts"},
                    {"left": "chunk", "right": "a smaller piece"},
                    {"left": "independent", "right": "does not depend on another"},
                    {"left": "vertical slice", "right": "covers the full stack"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the story splitting conversation?",
            "content": "The team is reviewing a large story about a new user profile page. 'The "
            "scope of this story is too large for one sprint,' Carlos says. 'It covers "
            "the UI, the API, and the database changes. I think this is more than one "
            "story.' 'I agree,' Ana says. 'I think we should split it into three "
            "vertical slices. The first story covers the UI. The second covers the "
            "API. The third covers the database changes.' 'Does this split make "
            "sense?' the scrum master asks. 'Yes,' Maria says. 'Each story is "
            "independent. We can deliver the first story without the second. The UI "
            "story is a deliverable on its own — we can show it to the stakeholders "
            "with mock data.' 'I agree,' Carlos says. 'And we can deliver the chunks "
            "in separate sprints.'",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "The team agrees the story is too large for "
                        "one sprint.",
                    },
                    {"key": "b", "text": "The team decides not to split the story."},
                    {
                        "key": "c",
                        "text": "The team decides the stories are not independent.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre la conversación de "
                    "división de historias?",
                    "content": "El equipo está revisando una historia "
                    "grande sobre una nueva página de perfil de "
                    "usuario. 'El alcance de esta historia es "
                    "demasiado grande para un sprint,' dice "
                    "Carlos. 'Cubre la UI, la API y los cambios "
                    "en la base de datos. Creo que esto es más "
                    "de una historia.' 'De acuerdo,' dice Ana. "
                    "'Creo que deberíamos dividirla en tres "
                    "cortes verticales. La primera historia "
                    "cubre la UI. La segunda cubre la API. La "
                    "tercera cubre los cambios en la base de "
                    "datos.' '¿Tiene sentido esta división?' "
                    "pregunta el scrum master. 'Sí,' dice Maria. "
                    "'Cada historia es independiente. Podemos "
                    "entregar la primera historia sin la "
                    "segunda. La historia de UI es un entregable "
                    "por sí sola, podemos mostrársela a los "
                    "stakeholders con datos de prueba.' 'De "
                    "acuerdo,' dice Carlos. 'Y podemos entregar "
                    "los trozos en sprints separados.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "El equipo "
                                "acuerda que "
                                "la historia "
                                "es demasiado "
                                "grande para "
                                "un sprint.",
                            },
                            {
                                "key": "b",
                                "text": "El equipo decide no dividir la historia.",
                            },
                            {
                                "key": "c",
                                "text": "El equipo "
                                "decide que "
                                "las "
                                "historias no "
                                "son "
                                "independientes.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Estimating complexity": [
        {
            "type": "vocabulary",
            "question": "straightforward",
            "content": "straightforward",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "straightforward",
                "definition": "Simple and easy to understand or implement.",
                "example": "This story is more straightforward than the last one.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "straightforward",
                    "content": "sencillo / directo",
                    "options": {
                        "definition": "Simple y fácil de entender o implementar.",
                        "example": "This story is more "
                        "straightforward than the "
                        "last one.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "complex",
            "content": "complex",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "complex",
                "definition": "Difficult and involving many parts.",
                "example": "This is the most complex story in the backlog.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "complex",
                    "content": "complejo",
                    "options": {
                        "definition": "Difícil e involucra muchas partes.",
                        "example": "This is the most complex story in the backlog.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "effort",
            "content": "effort",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "effort",
                "definition": "The amount of work required to complete something.",
                "example": "This story requires more effort than we thought.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "effort",
                    "content": "esfuerzo",
                    "options": {
                        "definition": "La cantidad de "
                        "trabajo requerida "
                        "para completar algo.",
                        "example": "This story requires more effort than we thought.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "risky",
            "content": "risky",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "risky",
                "definition": "Likely to cause problems or uncertainty.",
                "example": "This story is riskier than the others.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "risky",
                    "content": "arriesgado",
                    "options": {
                        "definition": "Con probabilidad de "
                        "causar problemas o "
                        "incertidumbre.",
                        "example": "This story is riskier than the others.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "comparable",
            "content": "comparable",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "comparable",
                "definition": "Similar in size or complexity to something else.",
                "example": "This story is comparable to the one we did in sprint 10.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "comparable",
                    "content": "comparable",
                    "options": {
                        "definition": "Similar en tamaño o complejidad a otra cosa.",
                        "example": "This story is comparable "
                        "to the one we did in "
                        "sprint 10.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "trivial",
            "content": "trivial",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "trivial",
                "definition": "Very simple and requiring very little effort.",
                "example": "This is the most trivial story in the sprint.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "trivial",
                    "content": "trivial / muy sencillo",
                    "options": {
                        "definition": "Muy simple y requiere muy poco esfuerzo.",
                        "example": "This is the most trivial story in the sprint.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "uncertain",
            "content": "uncertain",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "uncertain",
                "definition": "Not clear or predictable.",
                "example": "This story is more uncertain than we expected.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "uncertain",
                    "content": "incierto",
                    "options": {
                        "definition": "No es claro o predecible.",
                        "example": "This story is more uncertain than we expected.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Comparatives and superlatives for estimation",
            "content": "Use comparatives to compare two stories and superlatives to compare "
            "one story to all others.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "table": [
                    ["Adjective", "Comparative", "Superlative"],
                    [
                        "straightforward",
                        "more straightforward",
                        "the most straightforward",
                    ],
                    ["complex", "more complex", "the most complex"],
                    ["risky", "riskier", "the riskiest"],
                    ["simple", "simpler", "the simplest"],
                    ["large", "larger", "the largest"],
                ],
                "examples": [
                    {
                        "sentence": "This story is more complex than the last one.",
                        "note": "Comparative: comparing two stories.",
                    },
                    {
                        "sentence": "This is the most complex story in the backlog.",
                        "note": "Superlative: comparing one story to all others.",
                    },
                    {
                        "sentence": "This story is comparable to the "
                        "one we did in sprint 9.",
                        "note": "Comparing to a past story.",
                    },
                    {
                        "sentence": "This is riskier than it looks.",
                        "note": "Informal superlative warning.",
                    },
                ],
            },
            "translations": {
                "es": {
                    "question": "Comparativos y superlativos para la estimación",
                    "content": "Usa comparativos para comparar dos "
                    "historias y superlativos para comparar "
                    "una historia con todas las demás.",
                    "options": {
                        "table": [
                            ["Adjetivo", "Comparativo", "Superlativo"],
                            [
                                "straightforward",
                                "more straightforward",
                                "the most straightforward",
                            ],
                            ["complex", "more complex", "the most complex"],
                            ["risky", "riskier", "the riskiest"],
                            ["simple", "simpler", "the simplest"],
                            ["large", "larger", "the largest"],
                        ]
                    },
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This story is more _____ than the last one.",
            "content": "This story is more complex than the last one.",
            "correct_answer": "complex",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "This story is more _____ than the last one."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'This is the most complex story in the backlog.'",
            "content": "This is the most complex story in the backlog.",
            "correct_answer": "This is the most complex story in the backlog.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "This story is _____ than it looks.",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "more risk"},
                    {"key": "b", "text": "riskier"},
                    {"key": "c", "text": "most risky"},
                ]
            },
            "translations": {
                "es": {
                    "question": "This story is _____ than it looks.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "more risk"},
                            {"key": "b", "text": "riskier"},
                            {"key": "c", "text": "most risky"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: most straightforward ticket we "
            "have",
            "content": None,
            "correct_answer": "This is the most straightforward ticket we have.",
            "order_index": 12,
            "options": {
                "words": [
                    "most",
                    "This",
                    "the",
                    "is",
                    "straightforward",
                    "ticket",
                    "we",
                    "have.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "most straightforward ticket we have"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This story requires more _____ than we thought.",
            "content": "This story requires more effort than we thought.",
            "correct_answer": "effort",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "This story requires more _____ than we thought."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "This story is _____ to the one we did in sprint 9.",
            "content": "This story is comparable to the one we did in sprint 9.",
            "correct_answer": "comparable",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "This story is _____ to the one we did in sprint 9."}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'This is the least risky story this sprint.'",
            "content": "This is the least risky story this sprint.",
            "correct_answer": "This is the least risky story this sprint.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "This story is _____ than the payment feature.",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "less effort"},
                    {"key": "b", "text": "less complex"},
                    {"key": "c", "text": "least complex"},
                ]
            },
            "translations": {
                "es": {
                    "question": "This story is _____ than the payment feature.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "less effort"},
                            {"key": "b", "text": "less complex"},
                            {"key": "c", "text": "least complex"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: more complex than the last one",
            "content": None,
            "correct_answer": "This story is more complex than the last one.",
            "order_index": 17,
            "options": {
                "words": [
                    "complex",
                    "This",
                    "more",
                    "is",
                    "story",
                    "than",
                    "last",
                    "the",
                    "one.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "more complex than the last one"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This is the most _____ story in the sprint.",
            "content": "This is the most uncertain story in the sprint.",
            "correct_answer": "uncertain",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "This is the most _____ story in the sprint."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'This story is more straightforward than the "
            "login feature.'",
            "content": "This story is more straightforward than the login feature.",
            "correct_answer": "This story is more straightforward than the login feature.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "This is the most riskiest story in the backlog.",
            "content": "This is the riskiest story in the backlog.",
            "correct_answer": "This is the riskiest story in the backlog.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'This story requires more effort than we thought.'",
            "content": "This story requires more effort than we thought.",
            "correct_answer": "This story requires more effort than we thought.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "This is the _____ story in the sprint. It is a one.",
            "content": "This is the simplest story in the sprint. It is a one.",
            "correct_answer": "simplest",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "This is the _____ story in the sprint. It is a one."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "This story is _____ than it looks.",
            "content": "This story is riskier than it looks.",
            "correct_answer": "riskier",
            "order_index": 23,
            "options": {},
            "translations": {"es": {"question": "This story is _____ than it looks."}},
        },
        {
            "type": "sentence_transformation",
            "question": "Use a superlative: 'This story is complex. The payment story is more "
            "complex.'",
            "content": None,
            "correct_answer": "The payment story is the most complex story in the sprint.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Usa un superlativo: 'This story is "
                    "complex. The payment story is more "
                    "complex.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: comparable to the story we did "
            "in sprint 9",
            "content": None,
            "correct_answer": "This is comparable to the story we did in sprint 9.",
            "order_index": 25,
            "options": {
                "words": [
                    "comparable",
                    "This",
                    "the",
                    "is",
                    "to",
                    "we",
                    "story",
                    "did",
                    "sprint",
                    "in",
                    "9.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "comparable to the story we did in "
                    "sprint 9"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "This story is more straightforwarder than the last one.",
            "content": "This story is more straightforward than the last one.",
            "correct_answer": "This story is more straightforward than the last one.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'This is the most complex story in the backlog. "
            "It is riskier than it looks.'",
            "content": "This is the most complex story in the backlog. It is riskier than it "
            "looks.",
            "correct_answer": "This is the most complex story in the backlog. It is riskier "
            "than it looks.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT describe complexity?",
            "content": "complex, straightforward, risky, blocked",
            "correct_answer": "blocked",
            "order_index": 28,
            "options": {"words": ["complex", "straightforward", "risky", "blocked"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO describe complejidad?",
                    "content": "complex, straightforward, risky, blocked",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "straightforward", "right": "simple to implement"},
                    {"left": "complex", "right": "difficult with many parts"},
                    {"left": "risky", "right": "likely to cause problems"},
                    {"left": "trivial", "right": "very simple"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about the estimation session?",
            "content": "The team is estimating four stories in backlog refinement. The first "
            "story is about adding a tooltip to the dashboard. 'This is the most "
            "straightforward ticket we have,' Carlos says. 'I think this is a "
            "one.' The second story is about integrating a new payment provider. "
            "'This is the most complex story in the backlog,' Ana says. 'It is "
            "riskier than it looks. There are a lot of edge cases. I think this is "
            "an eight.' The third story is comparable to something the team did in "
            "sprint 9. 'This requires less effort than the payment story,' Maria "
            "says. 'It is more straightforward. I think this is a three.' The "
            "fourth story has unclear requirements. 'This is the most uncertain "
            "story this sprint,' Carlos says. 'I think we need more information "
            "before we estimate it.'",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "The tooltip story is the most straightforward ticket.",
                    },
                    {
                        "key": "b",
                        "text": "The payment integration is less "
                        "complex than the third story.",
                    },
                    {
                        "key": "c",
                        "text": "The team agrees the fourth story is a three.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre la sesión de estimación?",
                    "content": "El equipo está estimando cuatro "
                    "historias en el backlog refinement. La "
                    "primera historia es sobre agregar un "
                    "tooltip al dashboard. 'Este es el "
                    "ticket más sencillo que tenemos,' dice "
                    "Carlos. 'Creo que es un uno.' La "
                    "segunda historia es sobre integrar un "
                    "nuevo proveedor de pagos. 'Esta es la "
                    "historia más compleja del backlog,' "
                    "dice Ana. 'Es más arriesgada de lo que "
                    "parece. Hay muchos casos borde. Creo "
                    "que es un ocho.' La tercera historia es "
                    "comparable a algo que el equipo hizo en "
                    "el sprint 9. 'Esta requiere menos "
                    "esfuerzo que la historia de pagos,' "
                    "dice Maria. 'Es más sencilla. Creo que "
                    "es un tres.' La cuarta historia tiene "
                    "requisitos poco claros. 'Esta es la "
                    "historia más incierta de este sprint,' "
                    "dice Carlos. 'Creo que necesitamos más "
                    "información antes de estimarla.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "La "
                                "historia "
                                "del "
                                "tooltip "
                                "es el "
                                "ticket "
                                "más "
                                "sencillo.",
                            },
                            {
                                "key": "b",
                                "text": "La "
                                "integración "
                                "de pagos "
                                "es menos "
                                "compleja "
                                "que la "
                                "tercera "
                                "historia.",
                            },
                            {
                                "key": "c",
                                "text": "El "
                                "equipo "
                                "acuerda "
                                "que la "
                                "cuarta "
                                "historia "
                                "es un "
                                "tres.",
                            },
                        ]
                    },
                }
            },
        },
    ],
}


# ---------------------------------------------------------------------------
# A2 — Feedback (appended)
# ---------------------------------------------------------------------------

DATA["Feedback"] = {
    "Giving feedback on a PR": [
        {
            "type": "vocabulary",
            "question": "extract",
            "content": "extract",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "extract",
                "definition": "To move code into a separate function or module.",
                "example": "You should extract this into a helper function.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "extract",
                    "content": "extraer",
                    "options": {
                        "definition": "Mover código a una función o módulo separado.",
                        "example": "You should extract this into a helper function.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "rename",
            "content": "rename",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "rename",
                "definition": "To give something a clearer name.",
                "example": "Can you rename this variable? It is not clear.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "rename",
                    "content": "renombrar",
                    "options": {
                        "definition": "Dar un nombre más claro a algo.",
                        "example": "Can you rename this variable? It is not clear.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "cleaner",
            "content": "cleaner",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "cleaner",
                "definition": "Easier to read and better structured.",
                "example": "This could be cleaner.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "cleaner",
                    "content": "más limpio / mejor estructurado",
                    "options": {
                        "definition": "Más fácil de leer y mejor estructurado.",
                        "example": "This could be cleaner.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "though",
            "content": "though",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "though",
                "definition": "Used to add a contrasting point politely.",
                "example": "This looks good. You could simplify this part though.",
                "part_of_speech": "adverb",
            },
            "translations": {
                "es": {
                    "question": "though",
                    "content": "aunque / sin embargo (al final de la frase)",
                    "options": {
                        "definition": "Usado para agregar "
                        "un punto de "
                        "contraste de manera "
                        "educada.",
                        "example": "This looks good. You "
                        "could simplify this "
                        "part though.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "unit test",
            "content": "unit test",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "unit test",
                "definition": "A test that checks one specific part of the code.",
                "example": "You have to add a unit test for this.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "unit test",
                    "content": "prueba unitaria",
                    "options": {
                        "definition": "Una prueba que "
                        "verifica una parte "
                        "específica del "
                        "código.",
                        "example": "You have to add a unit test for this.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "redundant",
            "content": "redundant",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "redundant",
                "definition": "Not necessary because it already exists somewhere else.",
                "example": "This function is redundant. You should remove it.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "redundant",
                    "content": "redundante",
                    "options": {
                        "definition": "No es necesario porque ya existe en otro lugar.",
                        "example": "This function is redundant. You should remove it.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "consistent",
            "content": "consistent",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "consistent",
                "definition": "Following the same pattern or style throughout.",
                "example": "This naming is not consistent with the rest of the "
                "codebase.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "consistent",
                    "content": "consistente",
                    "options": {
                        "definition": "Sigue el mismo "
                        "patrón o estilo en "
                        "todo el código.",
                        "example": "This naming is not "
                        "consistent with the "
                        "rest of the "
                        "codebase.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Giving feedback on a PR: should, could, have to, can",
            "content": "Use different modal verbs to signal how important your feedback is.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "You should extract this into a helper function.",
                        "note": "'Should' is a soft recommendation.",
                    },
                    {
                        "sentence": "This could be cleaner.",
                        "note": "'Could' is even softer, almost a suggestion.",
                    },
                    {
                        "sentence": "You have to add a unit test for this.",
                        "note": "'Have to' signals an obligation.",
                    },
                    {
                        "sentence": "Can you rename this variable? It is not clear.",
                        "note": "'Can you' offers an alternative politely.",
                    },
                    {
                        "sentence": "This looks good. You could "
                        "simplify this part though.",
                        "note": "Soften with positive feedback "
                        "first, then use 'though' at the "
                        "end.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Dar feedback en una PR: should, could, have to, can",
                    "content": "Usa diferentes verbos modales para "
                    "indicar qué tan importante es tu "
                    "feedback.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "You _____ extract this into a helper function.",
            "content": "You should extract this into a helper function.",
            "correct_answer": "should",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "You _____ extract this into a helper function."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'You should extract this into a helper "
            "function.'",
            "content": "You should extract this into a helper function.",
            "correct_answer": "You should extract this into a helper function.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "This _____ be cleaner. Can you refactor it?",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "should"},
                    {"key": "b", "text": "could"},
                    {"key": "c", "text": "has to"},
                ]
            },
            "translations": {
                "es": {
                    "question": "This _____ be cleaner. Can you refactor it?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "should"},
                            {"key": "b", "text": "could"},
                            {"key": "c", "text": "has to"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: can you rename this variable, "
            "it is not clear",
            "content": None,
            "correct_answer": "Can you rename this variable? It is not clear.",
            "order_index": 12,
            "options": {
                "words": [
                    "rename",
                    "Can",
                    "this",
                    "you",
                    "variable?",
                    "It",
                    "is",
                    "not",
                    "clear.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "can you rename this variable, it is "
                    "not clear"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "You have to add a _____ test for this.",
            "content": "You have to add a unit test for this.",
            "correct_answer": "unit",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "You have to add a _____ test for this."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "This looks good. You _____ simplify this part though.",
            "content": "This looks good. You could simplify this part though.",
            "correct_answer": "could",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {
                    "question": "This looks good. You _____ simplify this part though."
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'You have to fix this before we merge.'",
            "content": "You have to fix this before we merge.",
            "correct_answer": "You have to fix this before we merge.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "You _____ remove this function. It is redundant.",
            "content": None,
            "correct_answer": "b",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "could"},
                    {"key": "b", "text": "should"},
                    {"key": "c", "text": "have"},
                ]
            },
            "translations": {
                "es": {
                    "question": "You _____ remove this function. It is redundant.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "could"},
                            {"key": "b", "text": "should"},
                            {"key": "c", "text": "have"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: this looks good, you could "
            "simplify this part though",
            "content": None,
            "correct_answer": "This looks good. You could simplify this part though.",
            "order_index": 17,
            "options": {
                "words": [
                    "good.",
                    "This",
                    "looks",
                    "could",
                    "You",
                    "this",
                    "simplify",
                    "though.",
                    "part",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "this looks good, you could simplify "
                    "this part though"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This naming is not _____ with the rest of the codebase.",
            "content": "This naming is not consistent with the rest of the codebase.",
            "correct_answer": "consistent",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {
                    "question": "This naming is not _____ with the "
                    "rest of the codebase."
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'You have to add a unit test for this.'",
            "content": "You have to add a unit test for this.",
            "correct_answer": "You have to add a unit test for this.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "You should to extract this into a helper function.",
            "content": "You should extract this into a helper function.",
            "correct_answer": "You should extract this into a helper function.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'This could be cleaner. You should rename this "
            "variable.'",
            "content": "This could be cleaner. You should rename this variable.",
            "correct_answer": "This could be cleaner. You should rename this variable.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "Great work overall. You _____ add a unit test though.",
            "content": "Great work overall. You should add a unit test though.",
            "correct_answer": "should",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {
                    "question": "Great work overall. You _____ add a unit test though."
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "You have to _____ this before we merge.",
            "content": "You have to fix this before we merge.",
            "correct_answer": "fix",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "You have to _____ this before we merge."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Write this as PR feedback: 'This function is redundant.'",
            "content": None,
            "correct_answer": "You should remove this function. It is redundant.",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Escribe esto como feedback de PR: "
                    "'This function is redundant.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: you have to fix this before we "
            "merge",
            "content": None,
            "correct_answer": "You have to fix this before we merge.",
            "order_index": 25,
            "options": {
                "words": ["have", "You", "to", "this", "fix", "we", "before", "merge."]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "you have to fix this before we "
                    "merge"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "This could to be cleaner.",
            "content": "This could be cleaner.",
            "correct_answer": "This could be cleaner.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Great work overall. You should add a unit test "
            "though.'",
            "content": "Great work overall. You should add a unit test though.",
            "correct_answer": "Great work overall. You should add a unit test though.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to PR feedback actions?",
            "content": "extract, rename, simplify, deploy",
            "correct_answer": "deploy",
            "order_index": 28,
            "options": {"words": ["extract", "rename", "simplify", "deploy"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO está relacionada "
                    "con acciones de feedback en una PR?",
                    "content": "extract, rename, simplify, deploy",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each modal verb to its strength.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "should", "right": "soft recommendation"},
                    {"left": "could", "right": "gentle suggestion"},
                    {"left": "have to", "right": "obligation"},
                    {"left": "can you", "right": "offering an alternative"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada verbo modal con su nivel de fuerza."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about Ana's PR review?",
            "content": "Ana is reviewing Carlos's PR. She writes four comments. First: "
            "'This function is too long. You should extract this logic into a "
            "helper function.' Second: 'Can you rename this variable? userX is "
            "not clear. You should use something more descriptive.' Third: 'This "
            "looks good overall. You could simplify this part though — there are "
            "three lines that do the same thing.' Fourth: 'You have to add a "
            "unit test for this function before we merge. This is a requirement "
            "for all new functions.' Carlos reads the comments. He agrees with "
            "three of them. He has a question about the fourth.",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "She uses have to for the unit test "
                        "because it is a requirement.",
                    },
                    {"key": "b", "text": "She only gives negative feedback."},
                    {
                        "key": "c",
                        "text": "She tells Carlos the whole function "
                        "must be rewritten.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre la revisión de PR de Ana?",
                    "content": "Ana está revisando la PR de Carlos. "
                    "Escribe cuatro comentarios. Primero: "
                    "'Esta función es demasiado larga. "
                    "Deberías extraer esta lógica en una "
                    "función auxiliar.' Segundo: '¿Puedes "
                    "renombrar esta variable? userX no es "
                    "claro. Deberías usar algo más "
                    "descriptivo.' Tercero: 'Esto se ve "
                    "bien en general. Podrías simplificar "
                    "esta parte, aunque hay tres líneas "
                    "que hacen lo mismo.' Cuarto: 'Tienes "
                    "que agregar una prueba unitaria para "
                    "esta función antes de hacer el merge. "
                    "Este es un requisito para todas las "
                    "funciones nuevas.' Carlos lee los "
                    "comentarios. Está de acuerdo con tres "
                    "de ellos. Tiene una pregunta sobre el "
                    "cuarto.",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Usa "
                                "have "
                                "to "
                                "para "
                                "la "
                                "prueba "
                                "unitaria "
                                "porque "
                                "es un "
                                "requisito.",
                            },
                            {"key": "b", "text": "Solo da feedback negativo."},
                            {
                                "key": "c",
                                "text": "Le "
                                "dice a "
                                "Carlos "
                                "que "
                                "toda "
                                "la "
                                "función "
                                "debe "
                                "reescribirse.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Receiving feedback without shutting down": [
        {
            "type": "vocabulary",
            "question": "acknowledge",
            "content": "acknowledge",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "acknowledge",
                "definition": "To show that you heard and understood the feedback.",
                "example": "I understand. Thank you for the feedback.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "acknowledge",
                    "content": "reconocer / acusar recibo",
                    "options": {
                        "definition": "Mostrar "
                        "que "
                        "escuchaste "
                        "y "
                        "entendiste "
                        "el "
                        "feedback.",
                        "example": "I understand. Thank you for the feedback.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "clarify",
            "content": "clarify",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "clarify",
                "definition": "To ask for more information about the feedback.",
                "example": "Could you clarify what you mean?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "clarify",
                    "content": "aclarar",
                    "options": {
                        "definition": "Pedir más información sobre el feedback.",
                        "example": "Could you clarify what you mean?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "rewrite",
            "content": "rewrite",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "rewrite",
                "definition": "To write something again from the beginning.",
                "example": "Do I have to rewrite the whole function?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "rewrite",
                    "content": "reescribir",
                    "options": {
                        "definition": "Escribir algo de nuevo desde el principio.",
                        "example": "Do I have to rewrite the whole function?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "defensive",
            "content": "defensive",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "defensive",
                "definition": "Reacting to criticism by "
                "protecting yourself instead of "
                "listening.",
                "example": "Try not to be defensive when you receive feedback.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "defensive",
                    "content": "a la defensiva",
                    "options": {
                        "definition": "Reaccionar "
                        "a "
                        "la "
                        "crítica "
                        "protegiéndote "
                        "en "
                        "lugar "
                        "de "
                        "escuchar.",
                        "example": "Try not to be defensive when you receive feedback.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "priority",
            "content": "priority",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "priority",
                "definition": "How urgent the feedback is.",
                "example": "Should I fix this now or is it low priority?",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "priority",
                    "content": "prioridad",
                    "options": {
                        "definition": "Qué tan urgente es el feedback.",
                        "example": "Should I fix this now or is it low priority?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "follow up",
            "content": "follow up",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "follow up",
                "definition": "To do something after the initial conversation.",
                "example": "Should I open a ticket to follow up on this?",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "follow up",
                    "content": "dar seguimiento",
                    "options": {
                        "definition": "Hacer algo después de la conversación inicial.",
                        "example": "Should I open a ticket to follow up on this?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "address",
            "content": "address (feedback)",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "address",
                "definition": "To deal with the feedback and act on it.",
                "example": "I am going to address this in the next commit.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "address",
                    "content": "atender / abordar (el feedback)",
                    "options": {
                        "definition": "Ocuparse del feedback y actuar en consecuencia.",
                        "example": "I am going to address this in the next commit.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Receiving feedback: acknowledging, clarifying, and responding",
            "content": "Use these phrases to respond to feedback "
            "professionally without getting defensive.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "I understand. Thank you for the feedback.",
                        "note": "Acknowledging the feedback.",
                    },
                    {
                        "sentence": "I see what you mean.",
                        "note": "Short acknowledgement.",
                    },
                    {
                        "sentence": "Could you give me an example of what you mean?",
                        "note": "Asking for clarification.",
                    },
                    {
                        "sentence": "Do I have to "
                        "rewrite the "
                        "whole function "
                        "or just this "
                        "part?",
                        "note": "Asking about the scope of the fix.",
                    },
                    {
                        "sentence": "I am going to address this in the next commit.",
                        "note": "Committing to action.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Recibir feedback: reconocer, aclarar y responder",
                    "content": "Usa estas frases "
                    "para responder al "
                    "feedback de forma "
                    "profesional sin "
                    "ponerte a la "
                    "defensiva.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I _____. Thank you for the feedback.",
            "content": "I understand. Thank you for the feedback.",
            "correct_answer": "understand",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {"question": "I _____. Thank you for the feedback."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I understand. Thank you for "
            "the feedback.'",
            "content": "I understand. Thank you for the feedback.",
            "correct_answer": "I understand. Thank you for the feedback.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Could you _____ what you mean by cleaner?",
            "content": None,
            "correct_answer": "a",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "clarify"},
                    {"key": "b", "text": "explain"},
                    {"key": "c", "text": "tell"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Could you _____ what you mean by cleaner?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "clarify"},
                            {"key": "b", "text": "explain"},
                            {"key": "c", "text": "tell"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: could you "
            "give me an example of what you mean",
            "content": None,
            "correct_answer": "Could you give me an example of what you mean?",
            "order_index": 12,
            "options": {
                "words": [
                    "give",
                    "Could",
                    "me",
                    "you",
                    "example",
                    "an",
                    "of",
                    "mean?",
                    "you",
                    "what",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a "
                    "correct sentence: "
                    "could you give me "
                    "an example of what "
                    "you mean"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "Should I fix this _____ or after the PR is approved?",
            "content": "Should I fix this now or after the PR is approved?",
            "correct_answer": "now",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {
                    "question": "Should I fix this _____ or after the PR is approved?"
                }
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "Do I have to _____ the whole function or just this part?",
            "content": "Do I have to rewrite the whole function or just this part?",
            "correct_answer": "rewrite",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {
                    "question": "Do I have to _____ "
                    "the whole function "
                    "or just this "
                    "part?"
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I see what you mean. I am going to fix that.'",
            "content": "I see what you mean. I am going to fix that.",
            "correct_answer": "I see what you mean. I am going to fix that.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Should I _____ a new ticket for this?",
            "content": None,
            "correct_answer": "c",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "make"},
                    {"key": "b", "text": "create"},
                    {"key": "c", "text": "open"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Should I _____ a new ticket for this?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "make"},
                            {"key": "b", "text": "create"},
                            {"key": "c", "text": "open"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: I am going to "
            "address this in the next commit",
            "content": None,
            "correct_answer": "I am going to address this in the next commit.",
            "order_index": 17,
            "options": {
                "words": [
                    "going",
                    "I",
                    "address",
                    "am",
                    "to",
                    "this",
                    "next",
                    "in",
                    "the",
                    "commit.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a "
                    "correct sentence: I "
                    "am going to address "
                    "this in the next "
                    "commit"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I am not sure I _____. Could you explain that?",
            "content": "I am not sure I understand. Could you explain that?",
            "correct_answer": "understand",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "I am not sure I _____. Could you explain that?"}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Could you give me an example "
            "of what you mean?'",
            "content": "Could you give me an example of what you mean?",
            "correct_answer": "Could you give me an example of what you mean?",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "Could you to clarify what you mean?",
            "content": "Could you clarify what you mean?",
            "correct_answer": "Could you clarify what you mean?",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Should I fix this now or is it low priority?'",
            "content": "Should I fix this now or is it low priority?",
            "correct_answer": "Should I fix this now or is it low priority?",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "That makes _____. I am going to fix that.",
            "content": "That makes sense. I am going to fix that.",
            "correct_answer": "sense",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {"question": "That makes _____. I am going to fix that."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "Should I _____ a ticket to follow up on this?",
            "content": "Should I open a ticket to follow up on this?",
            "correct_answer": "open",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "Should I _____ a ticket to follow up on this?"}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Ask for clarification politely: 'I do not "
            "understand the feedback.'",
            "content": None,
            "correct_answer": "I am not sure I understand. Could you give "
            "me an example of what you mean?",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Pide aclaración de "
                    "forma educada: 'I "
                    "do not understand "
                    "the feedback.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: do I have to "
            "rewrite the whole function",
            "content": None,
            "correct_answer": "Do I have to rewrite the whole function?",
            "order_index": 25,
            "options": {
                "words": [
                    "have",
                    "Do",
                    "rewrite",
                    "I",
                    "to",
                    "whole",
                    "the",
                    "function?",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a "
                    "correct sentence: "
                    "do I have to "
                    "rewrite the whole "
                    "function"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "I am going to address this on the next commit.",
            "content": "I am going to address this in the next commit.",
            "correct_answer": "I am going to address this in the next commit.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Do I have to rewrite the "
            "whole function or just this part?'",
            "content": "Do I have to rewrite the whole function or just this part?",
            "correct_answer": "Do I have to rewrite the whole function or "
            "just this part?",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to responding to feedback?",
            "content": "acknowledge, clarify, address, estimate",
            "correct_answer": "estimate",
            "order_index": 28,
            "options": {"words": ["acknowledge", "clarify", "address", "estimate"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO "
                    "está relacionada "
                    "con responder al "
                    "feedback?",
                    "content": "acknowledge, clarify, address, estimate",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "acknowledge", "right": "show you heard the feedback"},
                    {"left": "clarify", "right": "ask for more information"},
                    {"left": "address", "right": "act on the feedback"},
                    {
                        "left": "follow up",
                        "right": "do something after the conversation",
                    },
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about Carlos's response to the feedback?",
            "content": "Carlos is in a code review meeting with his tech "
            "lead. The tech lead says the authentication "
            "function is too complex and not consistent with "
            "the rest of the codebase. Carlos listens. 'I see "
            "what you mean,' he says. 'Could you give me an "
            "example of what you mean by consistent? I want to "
            "make sure I understand.' The tech lead shows him "
            "an example. 'That makes sense,' Carlos says. "
            "'Should I fix this now or after the PR is "
            "approved?' 'Fix it before we merge,' the tech lead "
            "says. 'Do I have to rewrite the whole function or "
            "just the validation part?' 'Just the validation "
            "part,' the tech lead says. 'OK. I am going to "
            "address this in the next commit. Should I open a "
            "ticket to track this?' 'No, just fix it in this "
            "PR,' the tech lead says.",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {
                        "key": "a",
                        "text": "He asks for clarification before he starts fixing.",
                    },
                    {
                        "key": "b",
                        "text": "He gets defensive and disagrees with the tech lead.",
                    },
                    {"key": "c", "text": "He says he will rewrite the whole function."},
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad "
                    "sobre la respuesta "
                    "de Carlos al "
                    "feedback?",
                    "content": "Carlos está en una "
                    "reunión de revisión "
                    "de código con su "
                    "tech lead. El tech "
                    "lead dice que la "
                    "función de "
                    "autenticación es "
                    "demasiado compleja y "
                    "no es consistente "
                    "con el resto del "
                    "código. Carlos "
                    "escucha. 'Entiendo "
                    "lo que quieres "
                    "decir,' dice. "
                    "'¿Podrías darme un "
                    "ejemplo de lo que "
                    "quieres decir con "
                    "consistente? Quiero "
                    "asegurarme de "
                    "entender.' El tech "
                    "lead le muestra un "
                    "ejemplo. 'Tiene "
                    "sentido,' dice "
                    "Carlos. '¿Debo "
                    "arreglarlo ahora o "
                    "después de que se "
                    "apruebe la PR?' "
                    "'Arréglalo antes del "
                    "merge,' dice el tech "
                    "lead. '¿Tengo que "
                    "reescribir toda la "
                    "función o solo la "
                    "parte de "
                    "validación?' 'Solo "
                    "la parte de "
                    "validación,' dice el "
                    "tech lead. 'OK. Voy "
                    "a atender esto en el "
                    "próximo commit. "
                    "¿Debo abrir un "
                    "ticket para hacer "
                    "seguimiento?' 'No, "
                    "solo arréglalo en "
                    "esta PR,' dice el "
                    "tech lead.",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Pide aclaración antes de empezar a arreglar.",
                            },
                            {
                                "key": "b",
                                "text": "Se "
                                "pone "
                                "a "
                                "la "
                                "defensiva "
                                "y "
                                "no "
                                "está "
                                "de "
                                "acuerdo "
                                "con "
                                "el "
                                "tech "
                                "lead.",
                            },
                            {
                                "key": "c",
                                "text": "Dice que reescribirá toda la función.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Giving feedback in a 1-1": [
        {
            "type": "vocabulary",
            "question": "struggle with",
            "content": "struggle with",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "struggle with",
                "definition": "To find something difficult.",
                "example": "I think I struggle with estimation.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "struggle with",
                    "content": "tener dificultades con",
                    "options": {
                        "definition": "Encontrar algo difícil.",
                        "example": "I think I struggle with estimation.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "work on",
            "content": "work on",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "work on",
                "definition": "To improve a specific skill or area.",
                "example": "I think I should work on my estimation skills.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "work on",
                    "content": "trabajar en / mejorar",
                    "options": {
                        "definition": "Mejorar una habilidad o área específica.",
                        "example": "I think I should work on my estimation skills.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "could have",
            "content": "could have",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "could have",
                "definition": "Something that was possible but did not happen.",
                "example": "I could have communicated better with the design team.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "could have",
                    "content": "podría haber",
                    "options": {
                        "definition": "Algo que era posible pero no ocurrió.",
                        "example": "I could have "
                        "communicated better "
                        "with the design "
                        "team.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "get better at",
            "content": "get better at",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "get better at",
                "definition": "To improve in a specific area.",
                "example": "I think I have to get better at writing tests.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "get better at",
                    "content": "mejorar en",
                    "options": {
                        "definition": "Mejorar en un área específica.",
                        "example": "I think I have to get better at writing tests.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "request",
            "content": "request",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "request",
                "definition": "To formally ask for something.",
                "example": "Could you give me more feedback on my PRs?",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "request",
                    "content": "solicitar",
                    "options": {
                        "definition": "Pedir algo de manera formal.",
                        "example": "Could you give me more feedback on my PRs?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "honest",
            "content": "honest",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "honest",
                "definition": "Truthful, even when it is difficult.",
                "example": "I want to be honest about what I find difficult.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "honest",
                    "content": "honesto",
                    "options": {
                        "definition": "Sincero, incluso cuando es difícil.",
                        "example": "I want to be honest about what I find difficult.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "goal",
            "content": "goal",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "goal",
                "definition": "Something you want to achieve.",
                "example": "My goal is to improve my code review skills.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "goal",
                    "content": "objetivo / meta",
                    "options": {
                        "definition": "Algo que quieres lograr.",
                        "example": "My goal is to improve my code review skills.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Giving feedback in a 1-1: talking about your own work honestly",
            "content": "Use these phrases in a 1-1 to reflect on your own performance and "
            "ask for support.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "I think I struggle with estimation.",
                        "note": "Being honest about a difficulty.",
                    },
                    {
                        "sentence": "I could have communicated "
                        "better with the design team.",
                        "note": "Reflecting on what you could have done differently.",
                    },
                    {
                        "sentence": "I think I have to get better at writing tests.",
                        "note": "Naming an area to improve.",
                    },
                    {
                        "sentence": "My goal is to improve my code review skills.",
                        "note": "Setting a personal goal.",
                    },
                    {
                        "sentence": "Could you give me more feedback on my PRs?",
                        "note": "Asking for support.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Dar feedback en una 1-1: hablar de "
                    "tu propio trabajo con honestidad",
                    "content": "Usa estas frases en una 1-1 para "
                    "reflexionar sobre tu propio "
                    "desempeño y pedir apoyo.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I think I _____ with estimation.",
            "content": "I think I struggle with estimation.",
            "correct_answer": "struggle",
            "order_index": 9,
            "options": {},
            "translations": {"es": {"question": "I think I _____ with estimation."}},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I think I should work on my estimation "
            "skills.'",
            "content": "I think I should work on my estimation skills.",
            "correct_answer": "I think I should work on my estimation skills.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I _____ have communicated better with the design team.",
            "content": None,
            "correct_answer": "b",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "should"},
                    {"key": "b", "text": "could"},
                    {"key": "c", "text": "would"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I _____ have communicated better "
                    "with the design team.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "should"},
                            {"key": "b", "text": "could"},
                            {"key": "c", "text": "would"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: my goal is to improve my code "
            "review skills",
            "content": None,
            "correct_answer": "My goal is to improve my code review skills.",
            "order_index": 12,
            "options": {
                "words": [
                    "goal",
                    "My",
                    "improve",
                    "is",
                    "to",
                    "code",
                    "my",
                    "review",
                    "skills.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "my goal is to improve my code "
                    "review skills"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I think I have to get _____ at writing tests.",
            "content": "I think I have to get better at writing tests.",
            "correct_answer": "better",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "I think I have to get _____ at writing tests."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "_____ you give me more feedback on my PRs?",
            "content": "Could you give me more feedback on my PRs?",
            "correct_answer": "Could",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {"question": "_____ you give me more feedback on my PRs?"}
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'I could have communicated better with the design "
            "team.'",
            "content": "I could have communicated better with the design team.",
            "correct_answer": "I could have communicated better with the design team.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Should I take on more _____ stories to improve?",
            "content": None,
            "correct_answer": "c",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "easy"},
                    {"key": "b", "text": "simple"},
                    {"key": "c", "text": "complex"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Should I take on more _____ stories to improve?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "easy"},
                            {"key": "b", "text": "simple"},
                            {"key": "c", "text": "complex"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: I think I should work on my "
            "estimation skills",
            "content": None,
            "correct_answer": "I think I should work on my estimation skills.",
            "order_index": 17,
            "options": {
                "words": [
                    "think",
                    "I",
                    "should",
                    "I",
                    "work",
                    "on",
                    "estimation",
                    "my",
                    "skills.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "I think I should work on my "
                    "estimation skills"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I want to be _____ about what I find difficult.",
            "content": "I want to be honest about what I find difficult.",
            "correct_answer": "honest",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {"question": "I want to be _____ about what I find difficult."}
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I could have communicated better with the "
            "design team.'",
            "content": "I could have communicated better with the design team.",
            "correct_answer": "I could have communicated better with the design team.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I think I have to got better at writing tests.",
            "content": "I think I have to get better at writing tests.",
            "correct_answer": "I think I have to get better at writing tests.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'Could you give me more feedback on my PRs?'",
            "content": "Could you give me more feedback on my PRs?",
            "correct_answer": "Could you give me more feedback on my PRs?",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "I am _____ of how I handled the deployment.",
            "content": "I am proud of how I handled the deployment.",
            "correct_answer": "proud",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {"question": "I am _____ of how I handled the deployment."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "I think I _____ well in the sprint review.",
            "content": "I think I did well in the sprint review.",
            "correct_answer": "did",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "I think I _____ well in the sprint review."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Give honest 1-1 feedback and ask for help: 'My tests are not good "
            "enough.'",
            "content": None,
            "correct_answer": "I think I have to get better at writing tests. Could you "
            "help me with that?",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Da feedback honesto en una 1-1 y "
                    "pide ayuda: 'My tests are not good "
                    "enough.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: could you help me with my "
            "estimation skills",
            "content": None,
            "correct_answer": "Could you help me with my estimation skills?",
            "order_index": 25,
            "options": {
                "words": [
                    "Could",
                    "you",
                    "help",
                    "me",
                    "with",
                    "my",
                    "estimation",
                    "skills?",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a correct sentence: "
                    "could you help me with my "
                    "estimation skills"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "I could have communicate better with the design team.",
            "content": "I could have communicated better with the design team.",
            "correct_answer": "I could have communicated better with the design team.",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'My goal is to improve my code review skills. "
            "Could you give me more feedback on my PRs?'",
            "content": "My goal is to improve my code review skills. Could you give me "
            "more feedback on my PRs?",
            "correct_answer": "My goal is to improve my code review skills. Could you give "
            "me more feedback on my PRs?",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which phrase does NOT relate to personal development?",
            "content": "struggle with, get better at, work on, split",
            "correct_answer": "split",
            "order_index": 28,
            "options": {
                "words": ["struggle with", "get better at", "work on", "split"]
            },
            "translations": {
                "es": {
                    "question": "¿Cuál frase NO está relacionada con "
                    "el desarrollo personal?",
                    "content": "struggle with, get better at, work on, split",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each phrase to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "struggle with", "right": "find difficult"},
                    {"left": "get better at", "right": "improve in an area"},
                    {
                        "left": "could have",
                        "right": "something possible that did not happen",
                    },
                    {"left": "goal", "right": "something you want to achieve"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada frase con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about Maria's 1-1?",
            "content": "Maria is in her monthly 1-1 with her engineering manager. 'How do "
            "you think the sprint went?' he asks. 'I think I did well in the "
            "sprint review,' Maria says. 'I am proud of how I presented the new "
            "feature. But I want to be honest — I think I struggle with "
            "estimation. I underestimated two stories this sprint. I could have "
            "asked for help earlier.' 'What do you think you should do about "
            "that?' her manager asks. 'I think I should work on breaking down "
            "complex stories before I estimate them. My goal is to improve my "
            "estimation skills before the end of the quarter. Could you give me "
            "more feedback on my estimates in planning? And should I take on "
            "more complex stories to improve?' 'Yes,' he says. 'That is a good "
            "plan.'",
            "correct_answer": "b",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "She only talks about what went well."},
                    {
                        "key": "b",
                        "text": "She identifies estimation as an area to improve.",
                    },
                    {
                        "key": "c",
                        "text": "She says she never made any mistakes this sprint.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre la 1-1 de Maria?",
                    "content": "Maria está en su 1-1 mensual con su "
                    "manager de ingeniería. '¿Cómo crees "
                    "que fue el sprint?' pregunta él. "
                    "'Creo que lo hice bien en la sprint "
                    "review,' dice Maria. 'Estoy "
                    "orgullosa de cómo presenté la nueva "
                    "funcionalidad. Pero quiero ser "
                    "honesta: creo que tengo dificultades "
                    "con la estimación. Subestimé dos "
                    "historias este sprint. Podría haber "
                    "pedido ayuda antes.' '¿Qué crees que "
                    "deberías hacer al respecto?' "
                    "pregunta su manager. 'Creo que "
                    "debería trabajar en desglosar "
                    "historias complejas antes de "
                    "estimarlas. Mi objetivo es mejorar "
                    "mis habilidades de estimación antes "
                    "de que termine el trimestre. "
                    "¿Podrías darme más feedback sobre "
                    "mis estimaciones en la planning? ¿Y "
                    "debería tomar más historias "
                    "complejas para mejorar?' 'Sí,' dice "
                    "él. 'Ese es un buen plan.'",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Solo habla de lo que salió bien."},
                            {
                                "key": "b",
                                "text": "Identifica "
                                "la "
                                "estimación "
                                "como "
                                "un "
                                "área "
                                "a "
                                "mejorar.",
                            },
                            {
                                "key": "c",
                                "text": "Dice que no cometió ningún error este sprint.",
                            },
                        ]
                    },
                }
            },
        },
    ],
    "Giving feedback to a colleague politely": [
        {
            "type": "vocabulary",
            "question": "raise",
            "content": "raise (a concern)",
            "correct_answer": "understood",
            "order_index": 1,
            "options": {
                "word": "raise",
                "definition": "To bring up a topic or concern.",
                "example": "I want to raise something about our branching strategy.",
                "part_of_speech": "verb",
            },
            "translations": {
                "es": {
                    "question": "raise",
                    "content": "plantear / mencionar (una preocupación)",
                    "options": {
                        "definition": "Sacar un tema o preocupación a la conversación.",
                        "example": "I want "
                        "to "
                        "raise "
                        "something "
                        "about "
                        "our "
                        "branching "
                        "strategy.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "agree on",
            "content": "agree on",
            "correct_answer": "understood",
            "order_index": 2,
            "options": {
                "word": "agree on",
                "definition": "To reach a shared decision about something.",
                "example": "Could we agree on a branching strategy?",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "agree on",
                    "content": "ponerse de acuerdo en",
                    "options": {
                        "definition": "Llegar a una decisión compartida sobre algo.",
                        "example": "Could we agree on a branching strategy?",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "causing",
            "content": "causing",
            "correct_answer": "understood",
            "order_index": 3,
            "options": {
                "word": "causing",
                "definition": "Producing a problem or effect.",
                "example": "This is causing conflicts in the main branch.",
                "part_of_speech": "verb (present participle)",
            },
            "translations": {
                "es": {
                    "question": "causing",
                    "content": "causando",
                    "options": {
                        "definition": "Produciendo un problema o efecto.",
                        "example": "This is causing conflicts in the main branch.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "earlier",
            "content": "earlier",
            "correct_answer": "understood",
            "order_index": 4,
            "options": {
                "word": "earlier",
                "definition": "Before something happens or gets worse.",
                "example": "I think we have to communicate "
                "earlier when there is a blocker.",
                "part_of_speech": "adverb",
            },
            "translations": {
                "es": {
                    "question": "earlier",
                    "content": "antes / más temprano",
                    "options": {
                        "definition": "Antes de que algo ocurra o empeore.",
                        "example": "I "
                        "think "
                        "we "
                        "have "
                        "to "
                        "communicate "
                        "earlier "
                        "when "
                        "there "
                        "is a "
                        "blocker.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "available",
            "content": "available",
            "correct_answer": "understood",
            "order_index": 5,
            "options": {
                "word": "available",
                "definition": "Free and willing to help.",
                "example": "You could ask for help earlier. I am always available.",
                "part_of_speech": "adjective",
            },
            "translations": {
                "es": {
                    "question": "available",
                    "content": "disponible",
                    "options": {
                        "definition": "Libre y dispuesto a ayudar.",
                        "example": "You "
                        "could "
                        "ask "
                        "for "
                        "help "
                        "earlier. "
                        "I am "
                        "always "
                        "available.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "impact",
            "content": "impact",
            "correct_answer": "understood",
            "order_index": 6,
            "options": {
                "word": "impact",
                "definition": "The effect something has on the team or the work.",
                "example": "This is having an impact on the rest of the team.",
                "part_of_speech": "noun",
            },
            "translations": {
                "es": {
                    "question": "impact",
                    "content": "impacto",
                    "options": {
                        "definition": "El "
                        "efecto "
                        "que "
                        "algo "
                        "tiene "
                        "en "
                        "el "
                        "equipo "
                        "o "
                        "el "
                        "trabajo.",
                        "example": "This is having an impact on the rest of the team.",
                    },
                }
            },
        },
        {
            "type": "vocabulary",
            "question": "going forward",
            "content": "going forward",
            "correct_answer": "understood",
            "order_index": 7,
            "options": {
                "word": "going forward",
                "definition": "From now on, in future situations.",
                "example": "Going forward I think we should communicate earlier.",
                "part_of_speech": "phrase",
            },
            "translations": {
                "es": {
                    "question": "going forward",
                    "content": "de ahora en adelante",
                    "options": {
                        "definition": "De ahora en adelante, en situaciones futuras.",
                        "example": "Going "
                        "forward "
                        "I "
                        "think "
                        "we "
                        "should "
                        "communicate "
                        "earlier.",
                    },
                }
            },
        },
        {
            "type": "theory",
            "question": "Giving feedback to a colleague: politely and "
            "without damaging the relationship",
            "content": "Use these phrases to raise concerns with a "
            "colleague in a constructive way.",
            "correct_answer": "understood",
            "order_index": 8,
            "options": {
                "examples": [
                    {
                        "sentence": "I want to raise "
                        "something about "
                        "our branching "
                        "strategy.",
                        "note": "Introducing the topic without blaming.",
                    },
                    {
                        "sentence": "Could we agree "
                        "on a branching "
                        "strategy? It is "
                        "causing "
                        "conflicts.",
                        "note": "Making a suggestion and explaining the impact.",
                    },
                    {
                        "sentence": "You could ask "
                        "for help "
                        "earlier. I am "
                        "always "
                        "available.",
                        "note": "Offering an alternative gently.",
                    },
                    {
                        "sentence": "This is having an impact on the rest of the team.",
                        "note": "Describing the impact without blaming.",
                    },
                    {
                        "sentence": "Going forward I "
                        "think we should "
                        "communicate "
                        "earlier.",
                        "note": "Framing as a going-forward change.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "Dar feedback a un "
                    "compañero: con "
                    "cortesía y sin dañar "
                    "la relación",
                    "content": "Usa estas frases para "
                    "plantear "
                    "preocupaciones a un "
                    "compañero de manera "
                    "constructiva.",
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "I want to _____ something about our branching strategy.",
            "content": "I want to raise something about our branching strategy.",
            "correct_answer": "raise",
            "order_index": 9,
            "options": {},
            "translations": {
                "es": {
                    "question": "I want to _____ "
                    "something about our "
                    "branching "
                    "strategy."
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I think you should talk to the "
            "product manager before starting this.'",
            "content": "I think you should talk to the product manager "
            "before starting this.",
            "correct_answer": "I think you should talk to the product "
            "manager before starting this.",
            "order_index": 10,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "Could we _____ on a branching strategy? It is "
            "causing conflicts.",
            "content": None,
            "correct_answer": "a",
            "order_index": 11,
            "options": {
                "options": [
                    {"key": "a", "text": "agree"},
                    {"key": "b", "text": "decide"},
                    {"key": "c", "text": "commit"},
                ]
            },
            "translations": {
                "es": {
                    "question": "Could we _____ on a "
                    "branching strategy? "
                    "It is causing "
                    "conflicts.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "agree"},
                            {"key": "b", "text": "decide"},
                            {"key": "c", "text": "commit"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: going forward "
            "I think we should communicate earlier",
            "content": None,
            "correct_answer": "Going forward I think we should communicate earlier.",
            "order_index": 12,
            "options": {
                "words": [
                    "forward",
                    "Going",
                    "think",
                    "I",
                    "we",
                    "should",
                    "communicate",
                    "earlier.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a "
                    "correct sentence: "
                    "going forward I "
                    "think we should "
                    "communicate "
                    "earlier"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "This is _____ conflicts in the main branch.",
            "content": "This is causing conflicts in the main branch.",
            "correct_answer": "causing",
            "order_index": 13,
            "options": {},
            "translations": {
                "es": {"question": "This is _____ conflicts in the main branch."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "You could ask for help _____. I am always available.",
            "content": "You could ask for help earlier. I am always available.",
            "correct_answer": "earlier",
            "order_index": 14,
            "options": {},
            "translations": {
                "es": {
                    "question": "You could ask for help _____. I am always available."
                }
            },
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'This is having an impact on the rest "
            "of the team.'",
            "content": "This is having an impact on the rest of the team.",
            "correct_answer": "This is having an impact on the rest of the team.",
            "order_index": 15,
            "options": {},
            "translations": {},
        },
        {
            "type": "multiple_choice",
            "question": "I think we _____ to communicate earlier when there "
            "is a blocker.",
            "content": None,
            "correct_answer": "c",
            "order_index": 16,
            "options": {
                "options": [
                    {"key": "a", "text": "should"},
                    {"key": "b", "text": "could"},
                    {"key": "c", "text": "have"},
                ]
            },
            "translations": {
                "es": {
                    "question": "I think we _____ to "
                    "communicate earlier "
                    "when there is a "
                    "blocker.",
                    "options": {
                        "options": [
                            {"key": "a", "text": "should"},
                            {"key": "b", "text": "could"},
                            {"key": "c", "text": "have"},
                        ]
                    },
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: I want to "
            "raise something about our branching strategy",
            "content": None,
            "correct_answer": "I want to raise something about our branching strategy.",
            "order_index": 17,
            "options": {
                "words": [
                    "raise",
                    "I",
                    "want",
                    "something",
                    "to",
                    "about",
                    "branching",
                    "our",
                    "strategy.",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a "
                    "correct sentence: I "
                    "want to raise "
                    "something about our "
                    "branching "
                    "strategy"
                }
            },
        },
        {
            "type": "fill_gap",
            "question": "Going _____ I think we should agree on this as a team.",
            "content": "Going forward I think we should agree on this as a team.",
            "correct_answer": "forward",
            "order_index": 18,
            "options": {},
            "translations": {
                "es": {
                    "question": "Going _____ I think we should agree on this as a team."
                }
            },
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'Could we agree on a branching "
            "strategy? It is causing conflicts.'",
            "content": "Could we agree on a branching strategy? It is "
            "causing conflicts.",
            "correct_answer": "Could we agree on a branching strategy? It "
            "is causing conflicts.",
            "order_index": 19,
            "options": {},
            "translations": {},
        },
        {
            "type": "error_correction",
            "question": "I think you should to talk to the product manager "
            "before starting this.",
            "content": "I think you should talk to the product manager "
            "before starting this.",
            "correct_answer": "I think you should talk to the product "
            "manager before starting this.",
            "order_index": 20,
            "options": {},
            "translations": {},
        },
        {
            "type": "read_aloud",
            "question": "Read aloud: 'You could ask for help earlier. I am "
            "always available.'",
            "content": "You could ask for help earlier. I am always available.",
            "correct_answer": "You could ask for help earlier. I am always available.",
            "order_index": 21,
            "options": {},
            "translations": {},
        },
        {
            "type": "fill_gap",
            "question": "When this happens it _____ everyone down.",
            "content": "When this happens it slows everyone down.",
            "correct_answer": "slows",
            "order_index": 22,
            "options": {},
            "translations": {
                "es": {"question": "When this happens it _____ everyone down."}
            },
        },
        {
            "type": "listen_and_fill_gap",
            "question": "This is having an _____ on the rest of the team.",
            "content": "This is having an impact on the rest of the team.",
            "correct_answer": "impact",
            "order_index": 23,
            "options": {},
            "translations": {
                "es": {"question": "This is having an _____ on the rest of the team."}
            },
        },
        {
            "type": "sentence_transformation",
            "question": "Give polite colleague feedback: 'We do not "
            "communicate blockers early enough.'",
            "content": None,
            "correct_answer": "I think we have to communicate earlier when "
            "there is a blocker. Going forward could we "
            "agree on this as a team?",
            "order_index": 24,
            "options": {},
            "translations": {
                "es": {
                    "question": "Da feedback educado "
                    "a un compañero: 'We "
                    "do not communicate "
                    "blockers early "
                    "enough.'"
                }
            },
        },
        {
            "type": "reorder_words",
            "question": "Reorder to make a correct sentence: this is having "
            "an impact on the rest of the team",
            "content": None,
            "correct_answer": "This is having an impact on the rest of the team.",
            "order_index": 25,
            "options": {
                "words": [
                    "having",
                    "This",
                    "impact",
                    "is",
                    "an",
                    "on",
                    "rest",
                    "team.",
                    "the",
                    "of",
                    "the",
                ]
            },
            "translations": {
                "es": {
                    "question": "Reorder to make a "
                    "correct sentence: "
                    "this is having an "
                    "impact on the rest "
                    "of the team"
                }
            },
        },
        {
            "type": "error_correction",
            "question": "Could we to agree on a branching strategy?",
            "content": "Could we agree on a branching strategy?",
            "correct_answer": "Could we agree on a branching strategy?",
            "order_index": 26,
            "options": {},
            "translations": {},
        },
        {
            "type": "listen_and_repeat",
            "question": "Listen and repeat: 'I want to raise something. I "
            "think we have to communicate earlier when there is "
            "a blocker.'",
            "content": "I want to raise something. I think we have to "
            "communicate earlier when there is a blocker.",
            "correct_answer": "I want to raise something. I think we have "
            "to communicate earlier when there is a "
            "blocker.",
            "order_index": 27,
            "options": {},
            "translations": {},
        },
        {
            "type": "odd_one_out",
            "question": "Which word does NOT relate to giving feedback to a colleague?",
            "content": "raise, agree on, causing, estimate",
            "correct_answer": "estimate",
            "order_index": 28,
            "options": {"words": ["raise", "agree on", "causing", "estimate"]},
            "translations": {
                "es": {
                    "question": "¿Cuál palabra NO "
                    "está relacionada con "
                    "dar feedback a un "
                    "compañero?",
                    "content": "raise, agree on, causing, estimate",
                }
            },
        },
        {
            "type": "matching",
            "question": "Match each word to its meaning.",
            "content": None,
            "correct_answer": "understood",
            "order_index": 29,
            "options": {
                "pairs": [
                    {"left": "raise", "right": "bring up a concern"},
                    {"left": "agree on", "right": "reach a shared decision"},
                    {"left": "causing", "right": "producing a problem"},
                    {"left": "going forward", "right": "from now on"},
                ]
            },
            "translations": {
                "es": {"question": "Relaciona cada palabra con su significado."}
            },
        },
        {
            "type": "reading",
            "question": "What is true about Ana's feedback to Carlos?",
            "content": "Ana wants to give Carlos some feedback. She finds a "
            "moment after the standup. 'I want to raise "
            "something,' she says. 'I think we have to talk "
            "about our branching strategy. In the last two "
            "sprints there have been a lot of merge conflicts. I "
            "think this is causing problems for the whole team.' "
            "Carlos listens. 'I agree,' he says. 'What do you "
            "suggest?' 'Could we agree on a strategy before the "
            "next sprint starts?' Ana says. 'Going forward I "
            "think we should all branch from the same base and "
            "communicate when we are working on the same files.' "
            "'That makes sense,' Carlos says. 'I also want to "
            "mention something else. When you have a blocker, "
            "could you raise it earlier? I think we have to "
            "communicate blockers as soon as they appear. You "
            "could ask me for help — I am always available. When "
            "we communicate late it has an impact on the whole "
            "team.' 'You are right,' Carlos says. 'I will do "
            "that going forward.'",
            "correct_answer": "a",
            "order_index": 30,
            "options": {
                "options": [
                    {"key": "a", "text": "She raises two separate concerns."},
                    {"key": "b", "text": "Carlos disagrees with Ana's feedback."},
                    {
                        "key": "c",
                        "text": "She tells Carlos his work is not good enough.",
                    },
                ]
            },
            "translations": {
                "es": {
                    "question": "¿Qué es verdad sobre el feedback de Ana a Carlos?",
                    "content": "Ana quiere darle "
                    "feedback a Carlos. "
                    "Encuentra un momento "
                    "después del standup. "
                    "'Quiero plantear "
                    "algo,' dice. 'Creo "
                    "que tenemos que "
                    "hablar sobre nuestra "
                    "estrategia de "
                    "branching. En los "
                    "últimos dos sprints "
                    "hubo muchos "
                    "conflictos de merge. "
                    "Creo que esto está "
                    "causando problemas a "
                    "todo el equipo.' "
                    "Carlos escucha. "
                    "'Estoy de acuerdo,' "
                    "dice. '¿Qué "
                    "sugieres?' "
                    "'¿Podríamos ponernos "
                    "de acuerdo en una "
                    "estrategia antes de "
                    "que empiece el "
                    "próximo sprint?' dice "
                    "Ana. 'De ahora en "
                    "adelante creo que "
                    "todos deberíamos "
                    "hacer branch desde la "
                    "misma base y "
                    "comunicar cuando "
                    "estamos trabajando en "
                    "los mismos archivos.' "
                    "'Tiene sentido,' dice "
                    "Carlos. 'También "
                    "quiero mencionar algo "
                    "más. Cuando tienes un "
                    "bloqueo, ¿podrías "
                    "plantearlo antes? "
                    "Creo que tenemos que "
                    "comunicar los "
                    "bloqueos tan pronto "
                    "como aparecen. "
                    "Podrías pedirme "
                    "ayuda, siempre estoy "
                    "disponible. Cuando "
                    "comunicamos tarde "
                    "tiene un impacto en "
                    "todo el equipo.' "
                    "'Tienes razón,' dice "
                    "Carlos. 'Lo haré de "
                    "ahora en adelante.'",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Plantea dos preocupaciones separadas.",
                            },
                            {
                                "key": "b",
                                "text": "Carlos "
                                "no "
                                "está "
                                "de "
                                "acuerdo "
                                "con "
                                "el "
                                "feedback "
                                "de "
                                "Ana.",
                            },
                            {
                                "key": "c",
                                "text": "Le "
                                "dice "
                                "a "
                                "Carlos "
                                "que "
                                "su "
                                "trabajo "
                                "no "
                                "es "
                                "suficientemente "
                                "bueno.",
                            },
                        ]
                    },
                }
            },
        },
    ],
}

# ---------------------------------------------------------------------------
# Dialog exercises appended
# ---------------------------------------------------------------------------

DATA["Daily standup"]["Current tasks"].append(
    {
        "order_index": 22.0,
        "type": "dialog",
        "question": "What is Jordan going to do after the review?",
        "correct_answer": "Start the new feature.",
        "options": {
            "speakers": ["Alex", "Jordan"],
            "lines": [
                {
                    "speaker": "Alex",
                    "text": "Good morning. I am currently working on the login page.",
                },
                {"speaker": "Jordan", "text": "I am reviewing a PR right now."},
                {
                    "speaker": "Alex",
                    "text": "What are you going to work on after that?",
                },
                {"speaker": "Jordan", "text": "I am going to start the new feature."},
            ],
            "options": [
                {"key": "a", "text": "Start the new feature."},
                {"key": "b", "text": "Work on the login page."},
                {"key": "c", "text": "Fix a blocker."},
            ],
        },
        "translations": {
            "es": {"question": "¿Qué va a hacer Jordan después de la revisión?"}
        },
    }
)

DATA["Sprint Review"]["Responding to stakeholder feedback"].append(
    {
        "order_index": 31.0,
        "type": "dialog",
        "question": "Why was the feature delayed?",
        "correct_answer": "There was a performance issue.",
        "options": {
            "speakers": ["Stakeholder", "Dev"],
            "lines": [
                {
                    "speaker": "Stakeholder",
                    "text": "Can you explain why this feature was delayed?",
                },
                {
                    "speaker": "Dev",
                    "text": "Yes. We found a performance issue at the end of the sprint. We fixed it, "
                    "but it took more time than we estimated.",
                },
                {
                    "speaker": "Stakeholder",
                    "text": "I see. Will it be ready for production next week?",
                },
                {
                    "speaker": "Dev",
                    "text": "Yes. We are planning to deploy it on Thursday.",
                },
            ],
            "options": [
                {"key": "a", "text": "There was a performance issue."},
                {"key": "b", "text": "The stakeholder requested changes."},
                {"key": "c", "text": "The team ran out of time."},
            ],
        },
        "translations": {"es": {"question": "¿Por qué se retrasó la funcionalidad?"}},
    }
)

DATA["Feedback"]["Giving feedback on a PR"].append(
    {
        "order_index": 31.0,
        "type": "dialog",
        "question": "What does Alex say Jordan has to do?",
        "correct_answer": "Add a unit test.",
        "options": {
            "speakers": ["Alex", "Jordan"],
            "lines": [
                {
                    "speaker": "Alex",
                    "text": "I reviewed your PR. The logic looks good. You should extract this into a "
                    "helper function though.",
                },
                {"speaker": "Jordan", "text": "OK. Should I do that now?"},
                {
                    "speaker": "Alex",
                    "text": "Yes. You also have to add a unit test for this function. That is a "
                    "requirement.",
                },
                {
                    "speaker": "Jordan",
                    "text": "I am going to address that in the next commit.",
                },
            ],
            "options": [
                {"key": "a", "text": "Add a unit test."},
                {"key": "b", "text": "Rename a variable."},
                {"key": "c", "text": "Rewrite the function."},
            ],
        },
        "translations": {
            "es": {"question": "¿Qué dice Alex que Jordan tiene que hacer?"}
        },
    }
)

DATA["Feedback"]["Receiving feedback without shutting down"].append(
    {
        "order_index": 31.0,
        "type": "dialog",
        "question": "What does Jordan do when they receive the feedback?",
        "correct_answer": "They ask for clarification.",
        "options": {
            "speakers": ["Alex", "Jordan"],
            "lines": [
                {
                    "speaker": "Alex",
                    "text": "Your authentication function is not consistent with the rest of the "
                    "codebase.",
                },
                {
                    "speaker": "Jordan",
                    "text": "I see. Could you clarify what you mean by consistent?",
                },
                {
                    "speaker": "Alex",
                    "text": "Sure. The function should follow the same pattern as the user module.",
                },
                {
                    "speaker": "Jordan",
                    "text": "That makes sense. Do I have to rewrite the whole function?",
                },
                {
                    "speaker": "Alex",
                    "text": "No, just this part. You can address it in the next commit.",
                },
                {"speaker": "Jordan", "text": "OK. I am going to fix that today."},
            ],
            "options": [
                {"key": "a", "text": "They ask for clarification."},
                {"key": "b", "text": "They get defensive and disagree."},
                {"key": "c", "text": "They ignore the feedback."},
            ],
        },
        "translations": {
            "es": {"question": "¿Qué hace Jordan cuando recibe el feedback?"}
        },
    }
)
