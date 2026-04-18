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
                        "content": "Buenos días. Este es un resumen del daily standup del equipo de checkout. Maria está trabajando en la nueva pantalla de pago. Está corrigiendo un bug en el formulario. Carlos está revisando dos pull requests. También está probando el nuevo modal. Ana no está trabajando en una nueva funcionalidad hoy. Está depurando un problema en el flujo de autenticación. Hay un bloqueo. Carlos está esperando una revisión del equipo de backend.",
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
                        "content": "Este es el standup del equipo de frontend. Hoy Maria va a terminar la pantalla de pago. También va a abrir un ticket para un nuevo bug. Carlos va a tomar dos nuevas historias del backlog. Va a empezar por la funcionalidad de búsqueda. Ana va a mover tres tickets a in review. El equipo va a hacer el deploy de la nueva versión el viernes. No hay bloqueos hoy.",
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
                        "content": "Este es el standup del equipo de frontend. Hoy Maria va a terminar la pantalla de pago. También va a abrir un ticket para un nuevo bug. Carlos va a tomar dos nuevas historias del backlog. Va a empezar por la funcionalidad de búsqueda. Ana va a mover tres tickets a in review. El equipo va a hacer el deploy de la nueva versión el viernes. No hay bloqueos hoy.",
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
                        "content": "Este es el standup del equipo de frontend. Hoy Maria va a terminar la pantalla de pago. También va a abrir un ticket para un nuevo bug. Carlos va a tomar dos nuevas historias del backlog. Va a empezar por la funcionalidad de búsqueda. Ana va a mover tres tickets a in review. El equipo va a hacer el deploy de la nueva versión el viernes. No hay bloqueos hoy.",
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
                        "content": "Ayer fue un día ocupado para el equipo. Maria terminó la nueva pantalla de pago. También corrigió dos bugs en el flujo de checkout. Carlos revisó tres pull requests y hizo merge de una. Encontró un bug en la navegación y abrió un ticket para ello. Ana desplegó la nueva funcionalidad de notificaciones en staging. No desplegó en producción. Hubo un problema. El script de deploy no funcionó. Ana lo arregló por la tarde.",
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
                        "content": "Buenos días. Este es el standup del equipo de backend. Carlos está trabajando en el ticket 54. Hay un bug en el código de autenticación y está trabajando en una solución. Maria está esperando una revisión del equipo de frontend. Está trabajando en la integración de la API. Hay un problema con la conexión a la base de datos. Ana está en una reunión con el equipo de producto ahora mismo. Va a unirse al standup en cinco minutos. Hay dos bloqueos en este sprint.",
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
}
