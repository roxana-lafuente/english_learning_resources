"""Exercise data for CEFR level A1."""

from app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Greetings and Introductions": {
        "Greetings": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "hello",
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/hello%20-%20male%20-%20in.MP3",
                "options": {
                    "word_type": "interjection",
                    "meaning": "Use hello to greet someone.",
                    "example": "Hello, I am your new colleague.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hola",
                            "meaning": "Usa hello para saludar a alguien.",
                            "example": "Hello, I am your new colleague.",
                        }
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "content": "Hello.",
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/hello%20-%20male%20-%20in.MP3",
                "correct_answer": "hello",
                "explanation": '"Hello" is a standard greeting in English.',
                "translations": {
                    "es": {"question": "Escucha y repite."},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/hi%20-%20female%20-%20arg.mp3",
                "question": "hi",
                "options": {
                    "word_type": "interjection",
                    "meaning": "Use hi as an informal greeting.",
                    "example": "Hi, nice to meet you!",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hola",
                            "meaning": "Usa hi para saludar de forma informal.",
                            "example": "Hi, nice to meet you!",
                        }
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.WRITE_SYNONYM,
                "hint": "",
                "question": "Write a synonym for 'hi'.",
                "correct_answer": "hello",
                "explanation": "'Hi' and 'hello' are both common greetings in English.",
                "translations": {
                    "es": {"question": "Escribe un sinónimo de 'hi'."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20morning%20%20-%20female%20-%20arg.mp3",
                "question": "good morning",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good morning to greet someone in the morning.",
                    "example": "Good morning! Ready for the standup?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenos días",
                            "meaning": "Usa good morning para saludar por la mañana.",
                            "example": "Good morning! Ready for the standup?",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20morning%20%20-%20female%20-%20arg.mp3",
                "question": "Good ______",
                "content": "Good morning.",
                "correct_answer": "morning",
                "explanation": '"Good morning" is a greeting used earlier in the day.',
                "translations": {
                    "es": {"question": "Good ______"},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20afternoon%20-%20female%20-%20arg.mp3",
                "question": "good afternoon",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good afternoon to greet someone after midday.",
                    "example": "Good afternoon! Let's start the meeting.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenas tardes",
                            "meaning": "Usa good afternoon para saludar después del mediodía.",
                            "example": "Good afternoon! Let's start the meeting.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20afternoon%20-%20female%20-%20arg.mp3",
                "question": "Complete the greeting: Good ______",
                "content": "Good afternoon.",
                "correct_answer": "afternoon",
                "explanation": "Used in the middle of the day.",
                "translations": {"es": {"question": "Completa el saludo: Good ______"}},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REORDER,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20morning%20%20-%20female%20-%20arg.mp3",
                "content": "Good morning.",
                "options": {"words": ["morning", "Good"]},
                "correct_answer": "Good morning",
                "explanation": '"Good morning" is a greeting used earlier in the day.',
                "translations": {
                    "es": {"question": "Escucha y ordena las palabras correctamente."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20evening%20-%20female%20-%20arg.mp3",
                "question": "good evening",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good evening to greet someone in the evening.",
                    "example": "Good evening! Thanks for joining the late call.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenas tardes",
                            "meaning": "Usa good evening para saludar al caer la tarde.",
                            "example": "Good evening! Thanks for joining the late call.",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "Good evening.",
                "correct_answer": "good evening",
                "explanation": '"Good evening" is a greeting used in the evening.',
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20night%20-%20female%20-%20arg.mp3",
                "question": "good night",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good night to say goodbye at night or before sleeping.",
                    "example": "Good night! See you tomorrow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenas noches",
                            "meaning": "Usa good night para despedirte por la noche.",
                            "example": "Good night! See you tomorrow.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/bye%20-%20female%20-%20arg.mp3",
                "question": "bye",
                "options": {
                    "word_type": "interjection",
                    "meaning": "Use bye to say goodbye informally.",
                    "example": "Bye! Talk to you tomorrow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "adiós",
                            "meaning": "Usa bye para despedirte de forma informal.",
                            "example": "Bye! Talk to you tomorrow.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.WRITE_OPPOSITE,
                "hint": "",
                "question": "What is the opposite of 'hello'?",
                "correct_answer": "bye|bye bye|goodbye|good bye",
                "explanation": "Common ways to say goodbye in English: bye, bye bye, goodbye.",
                "translations": {
                    "es": {"question": "¿Cuál es el opuesto de 'hello'?"},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20-%20female%20-%20arg.mp3",
                "question": "see",
                "options": {
                    "word_type": "verb",
                    "meaning": "To use your eyes to look at something or someone.",
                    "example": "See you in the next meeting.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ver",
                            "meaning": "Usar los ojos para mirar algo o a alguien.",
                            "example": "See you in the next meeting.",
                        }
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/you%20-%20female%20-%20arg.mp3",
                "question": "you",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use 'you' to talk to one person or more than one person.",
                    "example": "You review the code.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "tú / vosotros / ustedes",
                            "meaning": "Se usa 'you' para hablar con una persona o con varias.",
                            "example": "You review the code.",
                        }
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20you%20-%20female%20-%20arg.mp3",
                "question": "see you",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use see you to say goodbye casually.",
                    "example": "See you at the next sprint review!",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "nos vemos",
                            "meaning": "Usa see you para despedirte de forma casual.",
                            "example": "See you at the next sprint review!",
                        }
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/later%20-%20female%20-%20arg.mp3",
                "question": "later",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use 'later' to talk about a future time, often in farewells.",
                    "example": "See you later.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "más tarde",
                            "meaning": "Usa 'later' para hablar de un momento en el futuro, en despedidas.",
                            "example": "See you later.",
                        }
                    },
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20you%20later%20-%20female%20-%20arg.mp3",
                "question": "see you later",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use see you later to say you will meet again soon.",
                    "example": "See you later at the team lunch!",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hasta luego",
                            "meaning": "Usa see you later para decir que te verás pronto.",
                            "example": "See you later at the team lunch!",
                        }
                    },
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/tomorrow%20-%20female%20-%20arg.mp3",
                "question": "tomorrow",
                "options": {
                    "word_type": "adverb",
                    "meaning": "The day after today.",
                    "example": "The meeting is tomorrow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mañana",
                            "meaning": "El día después de hoy.",
                            "example": "The meeting is tomorrow.",
                        }
                    },
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20you%20tomorrow%20-%20female%20-%20arg.mp3",
                "question": "see you tomorrow",
                "options": {
                    "word_type": "phrase",
                    "meaning": "A farewell. It means you will meet the person again tomorrow.",
                    "example": "Bye, see you tomorrow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hasta mañana",
                            "meaning": "Despedida. Significa que verás a la persona mañana.",
                            "example": "Bye, see you tomorrow.",
                        }
                    },
                },
            },
            {
                "order_index": 14.2,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "hello"},
                        {"key": "b", "text": "hi"},
                        {"key": "c", "text": "bye"},
                        {"key": "d", "text": "hey"},
                    ]
                },
                "correct_answer": "bye",
                "explanation": "'Bye' is a farewell.",
                "translations": {"es": {"question": "¿Qué palabra NO pertenece?"}},
            },
            {
                "order_index": 21.5,
                "type": ExerciseType.MATCHING,
                "question": "Match the greeting with the correct situation.",
                "options": {
                    "pairs": [
                        {"left": "Hello", "right": "Greeting"},
                        {"left": "Bye", "right": "Farewell"},
                        {"left": "Good morning", "right": "Greeting"},
                        {"left": "Bye bye", "right": "Farewell"},
                    ]
                },
            },
            {
                "order_index": 12.8,
                "type": ExerciseType.THEORY,
                "question": "Greetings vs Farewells",
                "content": "A ***greeting*** starts a conversation.\nA ***farewell*** ends a conversation.",
                "options": {
                    "examples": [
                        {"sentence": "Hello, I join the meeting. (Greeting)"},
                        {"sentence": "Goodbye, see you tomorrow. (Farewell)"},
                    ]
                },
                "explanation": "Use greetings at the start and farewells at the end.",
                "translations": {
                    "es": {
                        "question": "Saludos y despedidas",
                        "content": "Un ***saludo*** empieza una conversación. Una ***despedida*** la termina.",
                    }
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["Good", "morning"]},
                "correct_answer": "Good morning",
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/am%20-%20female%20-%20arg.mp3",
                "question": "AM",
                "options": {
                    "word_type": "abbreviation",
                    "meaning": "Time before midday.",
                    "example": "I start work at 8 AM.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "a. m.",
                            "meaning": "Tiempo antes del mediodía.",
                            "example": "I start work at 8 AM.",
                        }
                    },
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/pm%20-%20female%20-%20arg.mp3",
                "question": "PM",
                "options": {
                    "word_type": "abbreviation",
                    "meaning": "Time after midday.",
                    "example": "The demo is at 4 PM.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "p. m.",
                            "meaning": "Tiempo después del mediodía.",
                            "example": "The demo is at 4 PM.",
                        }
                    },
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.MATCHING,
                "question": "Match greeting with situation.",
                "options": {
                    "pairs": [
                        {"left": "Good morning", "right": "9 AM"},
                        {"left": "Good afternoon", "right": "3 PM"},
                        {"left": "Good evening", "right": "8 PM"},
                    ]
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.THEORY,
                "question": "Formal vs informal greetings",
                "content": "***Good morning*** is more formal than ***hello***. Use it in meetings, emails, or with people you do not know well.",
                "options": {
                    "examples": [
                        {"sentence": "Good morning, I join the meeting."},
                        {"sentence": "Hello, I fix the bug."},
                    ]
                },
                "explanation": "Use 'Good morning' in formal work situations. Use 'hello' in neutral or informal situations.",
                "translations": {
                    "es": {
                        "question": "Saludos formales e informales",
                        "content": "***Good morning*** es más formal que ***hello***. Úsalo en reuniones, emails o con personas que no conoces bien.",
                    }
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one does NOT belong?",
                "options": ["Good morning", "See you later", "Hi"],
                "correct_answer": "See you later",
                "explanation": "'See you later' is used to say goodbye, while 'Good morning' and 'Hi' are greetings.",
                "translations": {
                    "es": {
                        "question": "¿Cuál NO pertenece?",
                        "explanation": "'See you later' se usa para despedirse, mientras que 'Good morning' y 'Hi' son saludos.",
                    }
                },
            },
            {
                "order_index": 13.5,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/bye%20bye%20-%20female%20-%20arg.mp3",
                "content": "Bye bye.",
                "correct_answer": "bye bye",
                "explanation": '"Bye bye" is an informal farewell.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'Bye bye.'"},
                },
            },
            {
                "order_index": 17.5,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20you%20tomorrow%20-%20female%20-%20arg.mp3",
                "content": "See you.",
                "correct_answer": "see you",
                "explanation": '"See you" is a casual farewell.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'See you.'"},
                },
            },
            {
                "order_index": 19.5,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20you%20later%20-%20female%20-%20arg.mp3",
                "content": "See you later.",
                "correct_answer": "see you later",
                "explanation": '"See you later" means you will meet again soon.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'See you later.'"},
                },
            },
            {
                "order_index": 10.5,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20evening%20-%20female%20-%20arg.mp3",
                "content": "Good evening.",
                "correct_answer": "good evening",
                "explanation": '"Good evening" is used to greet someone in the evening.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'Good evening.'"},
                },
            },
            {
                "order_index": 11.5,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20night%20-%20female%20-%20arg.mp3",
                "content": "Good night.",
                "correct_answer": "good night",
                "explanation": '"Good night" is used to say goodbye at night.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'Good night.'"},
                },
            },
            {
                "order_index": 17.8,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/bye%20bye%20-%20female%20-%20arg.mp3",
                "question": "Bye ______",
                "content": "Bye bye.",
                "correct_answer": "bye",
                "explanation": '"Bye bye" is an informal farewell.',
                "translations": {
                    "es": {"question": "Bye ______"},
                },
            },
            {
                "order_index": 19.7,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/see%20you%20later%20-%20female%20-%20arg.mp3",
                "question": "See you ______",
                "content": "See you later.",
                "correct_answer": "later",
                "explanation": '"See you later" means you will meet again soon.',
                "translations": {
                    "es": {"question": "See you ______"},
                },
            },
            {
                "order_index": 14.5,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/good%20evening%20-%20female%20-%20arg.mp3",
                "question": "______ evening",
                "content": "Good evening.",
                "correct_answer": "Good",
                "explanation": '"Good evening" is used to greet someone in the evening.',
                "translations": {
                    "es": {"question": "______ evening"},
                },
            },
            {
                "order_index": 22.5,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["you", "later", "See"]},
                "correct_answer": "See you later",
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.MATCHING,
                "question": "Is it a greeting or a farewell?",
                "options": {
                    "pairs": [
                        {"left": "Good morning", "right": "Greeting"},
                        {"left": "Good afternoon", "right": "Greeting"},
                        {"left": "Bye bye", "right": "Farewell"},
                        {"left": "See you", "right": "Farewell"},
                    ]
                },
                "translations": {"es": {"question": "¿Es un saludo o una despedida?"}},
            },
            {
                "order_index": 25.5,
                "type": ExerciseType.WRITE_OPPOSITE,
                "hint": "",
                "question": "What is the opposite of 'AM'?",
                "correct_answer": "PM",
                "explanation": "AM is before midday. PM is after midday.",
                "translations": {
                    "es": {"question": "¿Cuál es el opuesto de 'AM'?"},
                },
            },
            {
                "order_index": 20.5,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "tomorow",
                "correct_answer": "tomorrow",
                "explanation": '"Tomorrow" has a double r: t-o-m-o-r-r-o-w.',
                "translations": {},
            },
            {
                "order_index": 9.5,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "afternon",
                "correct_answer": "afternoon",
                "explanation": '"Afternoon" is spelled a-f-t-e-r-n-o-o-n.',
                "translations": {},
            },
            {
                "order_index": 14.8,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "evning",
                "correct_answer": "evening",
                "explanation": '"Evening" is spelled e-v-e-n-i-n-g.',
                "translations": {},
            },
            {
                "order_index": 19.9,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "se you later",
                "correct_answer": "see you later",
                "explanation": '"See" is spelled with two e\'s: s-e-e.',
                "translations": {},
            },
            {
                "order_index": 8.5,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "helo",
                "correct_answer": "hello",
                "explanation": '"Hello" has a double l: h-e-l-l-o.',
                "translations": {},
            },
        ],
        "Your team": [
            {
                "order_index": -30.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/i%20-%20female%20-%20arg.mp3",
                "question": "I",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use I to talk about yourself.",
                    "example": "I am a developer.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "yo",
                            "meaning": "Usa I para hablar de ti mismo.",
                            "example": "I am a developer.",
                        }
                    },
                },
            },
            {
                "order_index": -29.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/i%20-%20female%20-%20arg.mp3",
                "content": "I",
                "correct_answer": "I",
                "explanation": '"I" is the first person singular pronoun.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'I'."},
                },
            },
            {
                "order_index": -29.0,
                "type": ExerciseType.VOCABULARY,
                "question": "you",
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/you%20-%20female%20-%20arg.mp3",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use you to talk to one person or a group.",
                    "example": "You are on my team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "tú",
                            "meaning": "Usa you para hablar con una persona o un grupo.",
                            "example": "You are on my team.",
                        }
                    },
                },
            },
            {
                "order_index": -28.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/you%20-%20female%20-%20arg.mp3",
                "content": "You",
                "correct_answer": "you",
                "explanation": '"You" is used to address one person or a group.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'You'."},
                },
            },
            {
                "order_index": -28.4,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Correct the spelling: 'yu'",
                "content": "yu",
                "correct_answer": "you",
                "explanation": 'The correct spelling is "you", not "yu".',
                "translations": {
                    "es": {"question": "Corrige la ortografía: 'yu'"},
                },
            },
            {
                "order_index": -28.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/he%20-%20female%20-%20arg.mp3",
                "question": "he",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use he to talk about one man.",
                    "example": "He is my manager.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "él",
                            "meaning": "Usa he para hablar de un hombre.",
                            "example": "He is my manager.",
                        }
                    },
                },
            },
            {
                "order_index": -27.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/he%20-%20female%20-%20arg.mp3",
                "content": "He",
                "correct_answer": "he",
                "explanation": '"He" is used for one man.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'He'."},
                },
            },
            {
                "order_index": -27.4,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Correct the spelling: 'hee'",
                "content": "hee",
                "correct_answer": "he",
                "explanation": 'The correct spelling is "he", not "hee".',
                "translations": {
                    "es": {"question": "Corrige la ortografía: 'hee'"},
                },
            },
            {
                "order_index": -27.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/she%20-%20female%20-%20arg.mp3",
                "question": "she",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use she to talk about one woman.",
                    "example": "She is a designer.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ella",
                            "meaning": "Usa she para hablar de una mujer.",
                            "example": "She is a designer.",
                        }
                    },
                },
            },
            {
                "order_index": -26.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/she%20-%20female%20-%20arg.mp3",
                "content": "She",
                "correct_answer": "she",
                "explanation": '"She" is used for one woman.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'She'."},
                },
            },
            {
                "order_index": -26.4,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Correct the spelling: 'shi'",
                "content": "shi",
                "correct_answer": "she",
                "explanation": 'The correct spelling is "she", not "shi".',
                "translations": {
                    "es": {"question": "Corrige la ortografía: 'shi'"},
                },
            },
            {
                "order_index": -26.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/it%20-%20female%20-%20arg.mp3",
                "question": "it",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use it to talk about a thing or an idea.",
                    "example": "It is a good app.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "eso",
                            "meaning": "Usa it para hablar de una cosa o una idea.",
                            "example": "It is a good app.",
                        }
                    },
                },
            },
            {
                "order_index": -25.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/it%20-%20female%20-%20arg.mp3",
                "content": "It",
                "correct_answer": "it",
                "explanation": '"It" is used for a thing or an idea.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'It'."},
                },
            },
            {
                "order_index": -25.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/we%20-%20female%20-%20arg.mp3",
                "question": "we",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use we to talk about yourself and other people.",
                    "example": "We work together.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "nosotros",
                            "meaning": "Usa we para hablar de ti mismo y otras personas.",
                            "example": "We work together.",
                        }
                    },
                },
            },
            {
                "order_index": -24.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/we%20-%20female%20-%20arg.mp3",
                "content": "We",
                "correct_answer": "we",
                "explanation": '"We" is used for yourself and other people.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'We'."},
                },
            },
            {
                "order_index": -24.4,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Correct the spelling: 'wi'",
                "content": "wi",
                "correct_answer": "we",
                "explanation": 'The correct spelling is "we", not "wi".',
                "translations": {
                    "es": {"question": "Corrige la ortografía: 'wi'"},
                },
            },
            {
                "order_index": -24.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/they%20-%20female%20-%20arg.mp3",
                "question": "they",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use they to talk about more than one person or thing.",
                    "example": "They are in a meeting.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ellos",
                            "meaning": "Usa they para hablar de más de una persona o cosa.",
                            "example": "They are in a meeting.",
                        }
                    },
                },
            },
            {
                "order_index": -23.7,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/they%20-%20female%20-%20arg.mp3",
                "content": "They",
                "correct_answer": "they",
                "explanation": '"They" is used for more than one person or thing.',
                "translations": {
                    "es": {"question": "Escucha y repite: 'They'."},
                },
            },
            {
                "order_index": -23.4,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Correct the spelling: 'dey'",
                "content": "dey",
                "correct_answer": "they",
                "explanation": 'The correct spelling is "they", not "dey".',
                "translations": {
                    "es": {"question": "Corrige la ortografía: 'dey'"},
                },
            },
            {
                "order_index": -23.39,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/person%20-%20female%20-%20arg.mp3",
                "question": "person",
                "options": {
                    "word_type": "noun",
                    "meaning": "A single human being — one, not more than one.",
                    "example": "She is one person.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "persona",
                            "meaning": "Un ser humano: uno, no más de uno.",
                            "example": "She is one person.",
                        }
                    }
                },
            },
            {
                "order_index": -23.3,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/group%20-%20female%20-%20arg.mp3",
                "question": "group",
                "options": {
                    "word_type": "noun",
                    "meaning": "More than one person or thing together.",
                    "example": "They are a group.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "grupo",
                            "meaning": "Más de una persona o cosa juntas.",
                            "example": "They are a group.",
                        }
                    }
                },
            },
            {
                "order_index": -23.2,
                "type": ExerciseType.THEORY,
                "question": "Person or group?",
                "content": (
                    "Some pronouns are for one person. Others are for a group.\n\n"
                    "One person: I, you, he, she, it\n"
                    "Group: we, you, they\n\n"
                    "Note: 'you' can mean one person or a group in English."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "¿Persona o grupo?",
                        "content": (
                            "Algunos pronombres son para una persona. Otros son para un grupo.\n\n"
                            "Una persona: I, you, he, she, it\n"
                            "Grupo: we, you, they\n\n"
                            "Nota: 'you' puede referirse a una persona o un grupo en inglés."
                        ),
                    }
                },
            },
            {
                "order_index": -22.5,
                "type": ExerciseType.MATCHING,
                "question": "Match each pronoun with person or group.",
                "options": {
                    "pairs": [
                        {"left": "he", "right": "1 person"},
                        {"left": "she", "right": "1 person"},
                        {"left": "we", "right": "group"},
                        {"left": "they", "right": "group"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada pronombre con persona o grupo.",
                    }
                },
            },
            {
                "order_index": -22.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/man%20-%20female%20-%20arg.mp3",
                "question": "man",
                "options": {
                    "word_type": "noun",
                    "meaning": "A man is an adult male person.",
                    "example": "The man is my manager.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hombre",
                            "meaning": "Un hombre es una persona adulta de sexo masculino.",
                            "example": "The man is my manager.",
                        }
                    },
                },
            },
            {
                "order_index": -21.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/woman%20-%20female%20-%20arg.mp3",
                "question": "woman",
                "options": {
                    "word_type": "noun",
                    "meaning": "A woman is an adult female person.",
                    "example": "The woman is a designer.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mujer",
                            "meaning": "Una mujer es una persona adulta de sexo femenino.",
                            "example": "The woman is a designer.",
                        }
                    },
                },
            },
            {
                "order_index": -20.0,
                "type": ExerciseType.MATCHING,
                "question": "Match the description with the correct word.",
                "options": {
                    "pairs": [
                        {"left": "Man", "right": "he"},
                        {"left": "Woman", "right": "she"},
                    ]
                },
            },
            {
                "order_index": -19.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/thing%20-%20female%20-%20arg.mp3",
                "question": "thing",
                "options": {
                    "word_type": "noun",
                    "meaning": "A thing is an object, idea, or anything you do not name specifically.",
                    "example": "This thing is not working.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "cosa",
                            "meaning": "Una cosa es un objeto, idea o algo que no nombras específicamente.",
                            "example": "This thing is not working.",
                        }
                    }
                },
            },
            {
                "order_index": -18.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which word do you use to talk about a thing?",
                "options": ["it", "they", "we"],
                "correct_answer": "a",
                "explanation": "Use 'it' to talk about a thing or idea.",
            },
            {
                "order_index": -17.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which word do you use to talk about one man?",
                "options": ["he", "she", "they"],
                "correct_answer": "a",
                "explanation": "Use 'he' to talk about one man.",
                "translations": {
                    "es": {
                        "question": "¿Qué palabra usas para hablar de un hombre?",
                    }
                },
            },
            {
                "order_index": -16.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one does NOT belong?",
                "options": ["he", "she", "it", "we"],
                "correct_answer": "we",
                "explanation": "'We' is used for a group that includes you. The others are for one person or thing.",
            },
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/team%20-%20female%20-%20arg.mp3",
                "question": "team",
                "options": {
                    "word_type": "noun",
                    "meaning": "A team is a group of people who work together.",
                    "example": "Our team is working on a new feature.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "equipo",
                            "meaning": "Un team es un grupo de personas que trabajan juntas.",
                            "example": "Our team is working on a new feature.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/colleague%20-%20female%20-%20arg.mp3",
                "question": "colleague",
                "options": {
                    "word_type": "noun",
                    "meaning": "A colleague is a person you work with.",
                    "example": "My colleague helps me with code.",
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Your colleague is named Alex. He is a man. Which pronoun do you use?",
                "options": {
                    "options": [
                        {"key": "a", "text": "he"},
                        {"key": "b", "text": "she"},
                        {"key": "c", "text": "they"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Alex is a gender-neutral name. Since he is a man, we use "he".',
                "translations": {
                    "es": {
                        "question": "Tu colega se llama Alex. Es un hombre. ¿Qué pronombre usas?"
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Your colleague is named Sam. She is a woman. Which pronoun do you use?",
                "options": {
                    "options": [
                        {"key": "a", "text": "he"},
                        {"key": "b", "text": "she"},
                        {"key": "c", "text": "they"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Sam is a gender-neutral name. Since she is a woman, we use "she".',
                "translations": {
                    "es": {
                        "question": "Tu colega se llama Sam. Es una mujer. ¿Qué pronombre usas?"
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Your colleagues are named Laura and Carlos. Which pronoun do you use for both of them together?",
                "options": {
                    "options": [
                        {"key": "a", "text": "he"},
                        {"key": "b", "text": "she"},
                        {"key": "c", "text": "they"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'When talking about more than one person, always use "they".',
                "translations": {
                    "es": {
                        "question": "Tus colegas se llaman Laura y Carlos. ¿Qué pronombre usas para los dos juntos?"
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "You and your colleague are fixing the same bug together. Which pronoun do you use for both of you?",
                "options": {
                    "options": [
                        {"key": "a", "text": "they"},
                        {"key": "b", "text": "we"},
                        {"key": "c", "text": "he"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "we" when you include yourself in the group.',
                "translations": {
                    "es": {
                        "question": "Tú y tu colega están arreglando el mismo error juntos. ¿Qué pronombre usas para los dos?"
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "pronoun",
                "question": "_____ are in a meeting. (Ana and Luis)",
                "correct_answer": "They",
                "explanation": "Use 'they' for more than one person.",
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/software_developer%20-%20female%20-%20arg.mp3",
                "question": "software developer",
                "options": {
                    "word_type": "noun",
                    "meaning": "A software developer writes code to build applications.",
                    "example": "The software developer writes code every day.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "desarrollador de software",
                            "meaning": "Un software developer escribe código para crear aplicaciones.",
                            "example": "The software developer writes code every day.",
                        }
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "softwere developer",
                "correct_answer": "software developer",
                "explanation": "'Software' is spelled s-o-f-t-w-a-r-e.",
                "translations": {
                    "es": {"question": "softwere developer"},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/frontend%20-%20female%20-%20arg.mp3",
                "question": "frontend",
                "options": {
                    "word_type": "noun",
                    "meaning": "Frontend is the part of the app that users see.",
                    "example": "The frontend shows the UI.",
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/backend%20-%20female%20-%20arg.mp3",
                "question": "backend",
                "options": {
                    "word_type": "noun",
                    "meaning": "Backend is the part of the app that works on the server.",
                    "example": "The backend processes data.",
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/manager%20-%20female%20-%20arg.mp3",
                "question": "manager",
                "options": {
                    "word_type": "noun",
                    "meaning": "A manager is a person who leads a team.",
                    "example": "The manager works with the team.",
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/product_manager%20-%20female%20-%20arg.mp3",
                "question": "product manager",
                "options": {
                    "word_type": "noun",
                    "meaning": "A product manager decides what to build and when.",
                    "example": "The product manager works with the team to plan features.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "gerente de producto",
                            "meaning": "El product manager decide qué construir y cuándo.",
                            "example": "The product manager works with the team to plan features.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "produt manager",
                "correct_answer": "product manager",
                "explanation": "'Product' is spelled p-r-o-d-u-c-t.",
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one does NOT belong?",
                "options": [
                    "Backend developer",
                    "Frontend developer",
                    "Product manager",
                ],
                "correct_answer": "Product manager",
                "explanation": "Frontend and backend developers write code. A product manager does not write code.",
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/design%20-%20female%20-%20arg.mp3",
                "question": "design",
                "options": {
                    "word_type": "verb",
                    "meaning": "To design means to plan how something looks or works.",
                    "example": "I design an app.",
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/ux_designer%20-%20female%20-%20arg.mp3",
                "question": "UX designer",
                "options": {
                    "word_type": "noun",
                    "meaning": "A UX designer creates the look and feel of the product.",
                    "example": "The UX designer creates mockups in Figma.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "diseñador UX",
                            "meaning": "El UX designer crea la apariencia y experiencia del producto.",
                            "example": "The UX designer creates mockups in Figma.",
                        }
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "UX desiner",
                "correct_answer": "UX designer",
                "explanation": "'Designer' is spelled d-e-s-i-g-n-e-r.",
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/machine%20-%20female%20-%20arg.mp3",
                "question": "machine",
                "options": {
                    "word_type": "noun",
                    "meaning": "A machine is a device that does work.",
                    "example": "A computer is a machine.",
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/learn%20-%20female%20-%20arg.mp3",
                "question": "learn",
                "options": {
                    "word_type": "verb",
                    "meaning": "To learn means to get knowledge or a new skill.",
                    "example": "I learn English.",
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/engineer%20-%20female%20-%20arg.mp3",
                "question": "engineer",
                "options": {
                    "word_type": "noun",
                    "meaning": "An engineer is a person who builds or creates systems.",
                    "example": "The engineer works on the system.",
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/machine_learning_engineer%20-%20female%20-%20arg.mp3",
                "question": "machine learning engineer",
                "options": {
                    "word_type": "noun",
                    "meaning": "A machine learning engineer works with models and data.",
                    "example": "The machine learning engineer builds models.",
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/data%20-%20female%20-%20arg.mp3",
                "question": "data",
                "options": {
                    "word_type": "noun",
                    "meaning": "Data is information used by a computer.",
                    "example": "The app uses data.",
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/data_scientist%20-%20female%20-%20arg.mp3",
                "question": "data scientist",
                "options": {
                    "word_type": "noun",
                    "meaning": "A data scientist works with data to find insights.",
                    "example": "The data scientist analyzes data.",
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.MATCHING,
                "question": "Match the words to build roles.",
                "options": {
                    "pairs": [
                        {"left": "Frontend", "right": "developer"},
                        {"left": "Backend", "right": "developer"},
                        {"left": "Engineering", "right": "manager"},
                        {"left": "Data", "right": "scientist"},
                    ]
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/quality%20-%20female%20-%20arg.mp3",
                "question": "quality",
                "options": {
                    "word_type": "noun",
                    "meaning": "Quality is how good something is.",
                    "example": "The app has good quality.",
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/quality_assurance%20-%20female%20-%20arg.mp3",
                "question": "Quality Assurance",
                "options": {
                    "word_type": "noun",
                    "meaning": "A QA tests the software to find bugs before release.",
                    "example": "The QA tests the app and reports bugs.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "QA",
                            "meaning": "El QA prueba el software para encontrar errores antes del lanzamiento.",
                            "example": "The QA tests the app and reports bugs.",
                        }
                    },
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "QA enginer",
                "correct_answer": "QA engineer",
                "explanation": "'Engineer' is spelled e-n-g-i-n-e-e-r.",
            },
            {
                "order_index": 29.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/boss%20-%20female%20-%20arg.mp3",
                "question": "boss",
                "options": {
                    "word_type": "noun",
                    "meaning": "A boss is the person who is in charge of you at work.",
                    "example": "My boss gives me tasks.",
                },
            },
            {
                "order_index": 30.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/engineering_manager%20-%20female%20-%20arg.mp3",
                "question": "engineering manager",
                "options": {
                    "word_type": "noun",
                    "meaning": "An engineering manager leads the dev team and supports its members.",
                    "example": "The engineering manager is in a 1:1 with a developer.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "gerente de ingeniería",
                            "meaning": "El engineering manager lidera el equipo de desarrollo y apoya a sus miembros.",
                            "example": "The engineering manager is in a 1:1 with a developer.",
                        }
                    },
                },
            },
            {
                "order_index": 31.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "engeneering manager",
                "correct_answer": "engineering manager",
                "explanation": "'Engineering' is spelled e-n-g-i-n-e-e-r-i-n-g.",
            },
            {
                "order_index": 32.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Who is NOT part of a development team?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Software developer"},
                        {"key": "b", "text": "Accountant"},
                        {"key": "c", "text": "QA engineer"},
                        {"key": "d", "text": "Product manager"},
                    ]
                },
                "correct_answer": "Accountant",
                "explanation": "An accountant works in finance, not in software development teams.",
            },
            {
                "order_index": 33.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/employee%20-%20female%20-%20arg.mp3",
                "question": "employee",
                "options": {
                    "word_type": "noun",
                    "meaning": "An employee is a person who works for a company.",
                    "example": "The employee works in a team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "empleado",
                            "meaning": "Un empleado es una persona que trabaja para una empresa.",
                            "example": "The employee works in a team.",
                        }
                    },
                },
            },
            {
                "order_index": 34.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/coworker%20-%20female%20-%20arg.mp3",
                "question": "coworker",
                "options": {
                    "word_type": "noun",
                    "meaning": "A coworker is a person you work with.",
                    "example": "My coworker is in a meeting.",
                },
            },
            {
                "order_index": 35.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/workmate%20-%20female%20-%20arg.mp3",
                "question": "workmate",
                "options": {
                    "word_type": "noun",
                    "meaning": "A workmate is a person you work with.",
                    "example": "My workmate works on the same project.",
                },
            },
            {
                "order_index": 36.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which word is similar to 'colleague'?",
                "options": ["coworker", "boss", "machine", "manager"],
                "correct_answer": "a",
                "explanation": "'Coworker', 'colleague', and 'workmate' all mean a person you work with.",
            },
            {
                "order_index": 37.0,
                "type": ExerciseType.THEORY,
                "question": "Singular and plural",
                "content": (
                    "In English, most nouns add -s to become plural.\n\n"
                    "team -> teams\n"
                    "developer -> developers\n"
                    "colleague -> colleagues\n\n"
                    "One is singular. More than one is plural."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Singular y plural",
                        "content": (
                            "En inglés, la mayoría de los sustantivos añaden -s para formar el plural.\n\n"
                            "team -> teams\n"
                            "developer -> developers\n"
                            "colleague -> colleagues\n\n"
                            "Uno es singular. Más de uno es plural."
                        ),
                    }
                },
            },
            {
                "order_index": 38.0,
                "type": ExerciseType.FILL_GAP,
                "question": "1 team, 2 _______",
                "correct_answer": "teams",
                "explanation": "Add -s to make 'team' plural: team -> teams.",
                "translations": {
                    "es": {"question": "1 team, 2 _______"},
                },
            },
            {
                "order_index": 39.0,
                "type": ExerciseType.FILL_GAP,
                "question": "2 things, 1 _______",
                "correct_answer": "thing",
                "explanation": "Remove -s to make 'things' singular: things -> thing.",
                "translations": {
                    "es": {"question": "2 things, 1 _______"},
                },
            },
            {
                "order_index": 40.0,
                "type": ExerciseType.THEORY,
                "question": "Plural for job titles",
                "content": (
                    "For job titles with more than one word, only the last word changes.\n\n"
                    "software developer -> software developers\n"
                    "frontend developer -> frontend developers\n"
                    "product manager -> product managers\n\n"
                    "The first word stays the same."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Plural para títulos de trabajo",
                        "content": (
                            "Para los títulos de trabajo con más de una palabra, solo cambia la última palabra.\n\n"
                            "software developer -> software developers\n"
                            "frontend developer -> frontend developers\n"
                            "product manager -> product managers\n\n"
                            "La primera palabra no cambia."
                        ),
                    }
                },
            },
            {
                "order_index": 41.0,
                "type": ExerciseType.FILL_GAP,
                "question": "1 frontend developer, 2 _______",
                "correct_answer": "frontend developers",
                "explanation": "Add -s to the last word: frontend developer -> frontend developers.",
                "translations": {
                    "es": {"question": "1 frontend developer, 2 _______"},
                },
            },
            {
                "order_index": 42.0,
                "type": ExerciseType.THEORY,
                "question": "Irregular plurals",
                "content": (
                    "Some words do not follow the -s rule. These are irregular plurals.\n\n"
                    "person -> people\n\n"
                    "You cannot say 'persons' in everyday English. Always use 'people'."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Plurales irregulares",
                        "content": (
                            "Algunas palabras no siguen la regla del -s. Estos son plurales irregulares.\n\n"
                            "person -> people\n\n"
                            "No se puede decir 'persons' en inglés cotidiano. Siempre usa 'people'."
                        ),
                    }
                },
            },
            {
                "order_index": 43.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its plural.",
                "options": {
                    "pairs": [
                        {"left": "person", "right": "people"},
                        {"left": "group", "right": "groups"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada palabra con su plural.",
                    }
                },
            },
            {
                "order_index": 43.5,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there%20-%20female%20-%20arg.mp3",
                "question": "there",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use 'there' to say that something exists.",
                    "example": "There is a developer on my team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "there (hay)",
                            "meaning": "Usa 'there' para decir que algo existe.",
                            "example": "There is a developer on my team.",
                        }
                    }
                },
            },
            {
                "order_index": 44.0,
                "type": ExerciseType.THEORY,
                "question": "There is and there are",
                "content": (
                    "Use 'there is' for one thing (singular).\n"
                    "Use 'there are' for more than one (plural).\n\n"
                    "there is 1 developer\n"
                    "there are 2 developers"
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "There is y there are",
                        "content": (
                            "Usa 'there is' para una cosa (singular).\n"
                            "Usa 'there are' para más de una (plural).\n\n"
                            "there is 1 developer\n"
                            "there are 2 developers"
                        ),
                    }
                },
            },
            {
                "order_index": 45.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each phrase with singular or plural.",
                "options": {
                    "pairs": [
                        {"left": "there is", "right": "singular"},
                        {"left": "there are", "right": "plural"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada frase con singular o plural.",
                    }
                },
            },
            {
                "order_index": 46.0,
                "type": ExerciseType.FILL_GAP,
                "question": "there _______ 1 developer",
                "correct_answer": "is",
                "explanation": "Use 'there is' with singular (1 person or thing).",
                "translations": {
                    "es": {"question": "there _______ 1 developer"},
                },
            },
            {
                "order_index": 47.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _______ 2 developers in my team.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "Use 'there are' with plural (2 or more).",
                "translations": {
                    "es": {
                        "question": "There _______ 2 developers en mi equipo.",
                    }
                },
            },
            {
                "order_index": 48.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite to singular.",
                "content": "There are 2 developers in my team.",
                "correct_answer": "There is 1 developer in my team.",
                "explanation": "Change 'there are' to 'there is' and use the singular form.",
                "translations": {
                    "es": {"question": "Reescribe en singular."},
                },
            },
            {
                "order_index": 49.0,
                "type": ExerciseType.MATCHING,
                "question": "Match 'there is' or 'there are' to each phrase.",
                "options": {
                    "pairs": [
                        {"left": "there is", "right": "1 product manager"},
                        {"left": "there are", "right": "2 developers"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona 'there is' o 'there are' con cada frase.",
                    }
                },
            },
            {
                "order_index": 50.0,
                "type": ExerciseType.THEORY,
                "question": "Showing ownership",
                "content": (
                    "Add 's to a name to show that something belongs to that person.\n\n"
                    "Roxana's computer\n"
                    "Carlos's team\n"
                    "the manager's laptop"
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Mostrar pertenencia",
                        "content": (
                            "Añade 's a un nombre para indicar que algo pertenece a esa persona.\n\n"
                            "Roxana's computer\n"
                            "Carlos's team\n"
                            "the manager's laptop"
                        ),
                    }
                },
            },
            {
                "order_index": 51.0,
                "type": ExerciseType.READING,
                "question": "True or false: There are 5 developers in Roxana's team.",
                "content": (
                    "Hello, I am Roxana. I am a software developer. "
                    "There are 2 developers in my team: one frontend and one backend. "
                    "I am the backend developer."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "True"},
                        {"key": "b", "text": "False"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "There are 2 developers in Roxana's team, not 5.",
                "translations": {
                    "es": {
                        "question": "Verdadero o falso: Hay 5 desarrolladores en el equipo de Roxana.",
                    }
                },
            },
        ],
        "Introductions": [
            {
                "order_index": -3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/to_be%20-%20female%20-%20arg.mp3",
                "question": "to be",
                "options": {
                    "word_type": "verb",
                    "meaning": "Use to be to describe yourself or others.",
                    "example": "I am a developer. She is my manager.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ser / estar",
                            "meaning": "Usa to be para describir a ti mismo o a otros.",
                            "example": "I am a developer. She is my manager.",
                        }
                    }
                },
            },
            {
                "order_index": -2.5,
                "type": ExerciseType.THEORY,
                "question": 'The verb "to be"',
                "content": "To introduce yourself and others, we use the verb ***to be***.",
                "options": {
                    "table": [
                        ["I", "am ('m)"],
                        ["You", "are ('re)"],
                        ["He / She / It", "is ('s)"],
                        ["We", "are ('re)"],
                        ["They", "are ('re)"],
                    ],
                    "examples": [
                        {"sentence": "I am a software developer."},
                        {"sentence": "She is our new UX designer."},
                        {"sentence": "We are pair programming today."},
                    ],
                },
                "explanation": 'Use "am" with "I", "is" with "he/she/it", and "are" with "you/we/they".',
                "translations": {
                    "es": {
                        "question": 'El verbo "ser/estar"',
                        "content": "Para presentarte y presentar a otros, usamos el verbo ***to be*** que significa ser o estar.",
                        "options": {
                            "table": [
                                ["I", "am ('m)"],
                                ["You", "are ('re)"],
                                ["He / She / It", "is ('s)"],
                                ["We", "are ('re)"],
                                ["They", "are ('re)"],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": -2.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "How do you introduce yourself?",
                "options": {
                    "options": [
                        {"key": "a", "text": "I am a software developer."},
                        {"key": "b", "text": "I are a software developer."},
                        {"key": "c", "text": "I is a software developer."},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Always use "am" with the pronoun "I".',
                "translations": {
                    "es": {"question": "¿Cómo te presentas a ti mismo?"},
                },
            },
            {
                "order_index": -1.5,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "How do you introduce a female coworker?",
                "options": {
                    "options": [
                        {"key": "a", "text": "He is our UX designer."},
                        {"key": "b", "text": "She is our UX designer."},
                        {"key": "c", "text": "They are our UX designer."},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "she" for a female person and "is" for the singular third person.',
                "translations": {
                    "es": {"question": "¿Cómo presentas a una compañera de trabajo?"},
                },
            },
            {
                "order_index": -1.0,
                "type": ExerciseType.THEORY,
                "question": 'Why is "to be" special?',
                "content": (
                    "In English, most verbs have **one form** for all pronouns.\n\n"
                    "For example: I work, you work, he works... only a small change at the end.\n\n"
                    "But ***to be*** is an exception. It has **three completely different forms** "
                    "in the present simple: ***am***, ***is***, and ***are***."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": '¿Por qué "to be" es especial?',
                        "content": (
                            "En inglés, la mayoría de los verbos tienen **una sola forma** para todos los pronombres.\n\n"
                            "Por ejemplo: I work, you work, he works... solo cambia un poco al final.\n\n"
                            "Pero ***to be*** es una excepción. Tiene **tres formas completamente diferentes** "
                            "en el presente simple: ***am***, ***is*** y ***are***."
                        ),
                    }
                },
            },
            {
                "order_index": -0.5,
                "type": ExerciseType.THEORY,
                "question": "How to remember the forms of 'to be'",
                "content": (
                    "Here is a simple way to remember:\n\n"
                    "***I*** is the only pronoun that uses ***am***. No other pronoun uses it.\n\n"
                    "***He***, ***she*** and ***it*** always use ***is***.\n\n"
                    "***You***, ***we*** and ***they*** all use ***are***."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Cómo recordar las formas de 'to be'",
                        "content": (
                            "Una forma sencilla de recordarlo:\n\n"
                            "***I*** es el único pronombre que usa ***am***. Ningún otro lo usa.\n\n"
                            "***He***, ***she*** e ***it*** siempre usan ***is***.\n\n"
                            "***You***, ***we*** y ***they*** usan todos ***are***."
                        ),
                    }
                },
            },
            {
                "order_index": 0.5,
                "type": ExerciseType.MATCHING,
                "question": "Match each pronoun with the correct form of 'to be'.",
                "options": {
                    "pairs": [
                        {"left": "I", "right": "am"},
                        {"left": "you", "right": "are"},
                        {"left": "she", "right": "is"},
                        {"left": "we", "right": "are"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada pronombre con la forma correcta de 'to be'.",
                    }
                },
            },
            {
                "order_index": 1.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "How do you introduce a male coworker?",
                "options": {
                    "options": [
                        {"key": "a", "text": "He is the engineering manager."},
                        {"key": "b", "text": "She is the engineering manager."},
                        {"key": "c", "text": "It is the engineering manager."},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "he" for a male person and "is" for the singular third person.',
                "translations": {
                    "es": {"question": "¿Cómo presentas a un compañero de trabajo?"},
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "How do you introduce other colleagues?",
                "options": {
                    "options": [
                        {"key": "a", "text": "They is on the backend team."},
                        {"key": "b", "text": "They are on the backend team."},
                        {"key": "c", "text": "They am on the backend team."},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "are" with the plural pronoun "they".',
                "translations": {
                    "es": {"question": "¿Cómo presentas a otros colegas?"},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "How do you introduce your group?",
                "options": {
                    "options": [
                        {"key": "a", "text": "We am pair programming today."},
                        {"key": "b", "text": "We is pair programming today."},
                        {"key": "c", "text": "We are pair programming today."},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Use "are" with the plural pronoun "we".',
                "translations": {
                    "es": {"question": "¿Cómo presentas a tu grupo?"},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.THEORY,
                "question": "Saying where you are from",
                "content": "Use ***I am from*** + country to say where you are from.",
                "options": {
                    "table": [
                        ["I am from Italy.", "Saying your own country"],
                        ["She is from Spain.", "Saying someone else's country"],
                        ["He is from Brazil.", "Saying someone else's country"],
                    ],
                    "examples": [
                        {"sentence": "Hi, I am Marco. I am from Italy."},
                        {"sentence": "This is Ana. She is from Spain."},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Decir de dónde eres",
                        "content": "Usa ***I am from*** + país para decir de dónde eres.",
                        "options": {
                            "table": [
                                ["I am from Italy.", "Decir tu propio país"],
                                [
                                    "She is from Spain.",
                                    "Decir el país de otra persona",
                                ],
                                [
                                    "He is from Brazil.",
                                    "Decir el país de otra persona",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.READING,
                "question": "Where is Marco from?",
                "content": "Hi, my name is Marco. I am from Italy. I am an engineer.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Marco is an engineer"},
                        {"key": "b", "text": "Marco is from Italy"},
                        {"key": "c", "text": "Marco is a man"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Marco says "I am from Italy" — that tells us where he is from.',
                "translations": {
                    "es": {"question": "¿De dónde es Marco?"},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite the sentence using 'she'.",
                "content": "I am a software engineer.",
                "correct_answer": "She is a software engineer.",
                "explanation": '"I am" becomes "she is" when changing the subject from first to third person.',
                "translations": {
                    "es": {"question": "Reescribe la oración usando 'she'."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/nice_to_meet_you%20-%20female%20-%20arg.mp3",
                "question": "nice to meet you",
                "options": {
                    "word_type": "phrase",
                    "meaning": "A polite phrase you say when you meet someone for the first time.",
                    "example": "Nice to meet you! I am the new engineering manager.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mucho gusto",
                            "meaning": "Una frase que dices cuando conoces a alguien por primera vez.",
                            "example": "Nice to meet you! I am the new engineering manager.",
                        }
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["nice", "to", "meet", "you"]},
                "correct_answer": "nice to meet you",
                "explanation": "The fixed phrase is always: nice to meet you.",
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.READING,
                "question": "Who is the new team member?",
                "content": (
                    "Engineering manager: Nice to meet you! I am the new engineering manager.\n"
                    "Product owner: Oh, nice to meet you. I am the product owner of the team."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "The engineering manager"},
                        {"key": "b", "text": "The product owner"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The engineering manager says "I am the new engineering manager", so they are the new team member.',
                "translations": {
                    "es": {
                        "question": "¿Quién es el nuevo miembro del equipo?",
                    }
                },
            },
        ],
    },
    "Asking basic information": {
        "Question words": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/where%20-%20female%20-%20arg.mp3",
                "question": "where",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use where to ask about a place or location.",
                    "example": "Where is the office?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "dónde",
                            "meaning": "Usa where para preguntar sobre un lugar o ubicación.",
                            "example": "Where is the office?",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/location%20-%20female%20-%20arg.mp3",
                "question": "location",
                "options": {
                    "word_type": "noun",
                    "meaning": "The place where something or someone is.",
                    "example": "What is the location of the office?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ubicación",
                            "meaning": "El lugar donde está algo o alguien.",
                            "example": "What is the location of the office?",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/place%20-%20female%20-%20arg.mp3",
                "question": "place",
                "options": {
                    "word_type": "noun",
                    "meaning": "An area or position, often where something happens.",
                    "example": "This is a good place to work.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lugar",
                            "meaning": "Un área o posición, a menudo donde ocurre algo.",
                            "example": "This is a good place to work.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ is the office? It is on the 3rd floor.",
                "correct_answer": "Where",
                "explanation": 'Use "Where" to ask about a location.',
                "translations": {
                    "es": {"question": "¿_____ está la oficina? Está en el 3er piso."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ is the code repository?",
                "options": {
                    "options": [
                        {"key": "a", "text": "What"},
                        {"key": "b", "text": "Where"},
                        {"key": "c", "text": "When"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "Where" to ask about a location.',
                "translations": {
                    "es": {"question": "¿_____ está el repositorio de código?"},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/when%20-%20female%20-%20arg.mp3",
                "question": "when",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use when to ask about a time.",
                    "example": "When is the meeting?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cuándo",
                            "meaning": "Usa when para preguntar sobre una hora o fecha.",
                            "example": "When is the meeting?",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/time%20-%20female%20-%20arg.mp3",
                "question": "time",
                "options": {
                    "word_type": "noun",
                    "meaning": "A point or period in the day, week, or year.",
                    "example": "What time is the meeting?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hora / tiempo",
                            "meaning": "Un momento o período en el día, la semana o el año.",
                            "example": "What time is the meeting?",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ is the standup? It is at 9am.",
                "correct_answer": "When",
                "explanation": 'Use "When" to ask about a time.',
                "translations": {
                    "es": {"question": "¿_____ es el standup? Es a las 9am."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ is the sprint review?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Who"},
                        {"key": "b", "text": "When"},
                        {"key": "c", "text": "Why"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "When" to ask about a time.',
                "translations": {
                    "es": {"question": "¿_____ es la revisión del sprint?"},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/who%20-%20female%20-%20arg.mp3",
                "question": "who",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use who to ask about a person.",
                    "example": "Who is the team lead?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "quién",
                            "meaning": "Usa who para preguntar sobre una persona.",
                            "example": "Who is the team lead?",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ is the team lead? Anna is the team lead.",
                "correct_answer": "Who",
                "explanation": 'Use "Who" to ask about a person.',
                "translations": {
                    "es": {"question": "¿_____ es el/la líder del equipo?"},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ is the frontend developer?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Who"},
                        {"key": "b", "text": "When"},
                        {"key": "c", "text": "Where"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "Who" to ask about a person.',
                "translations": {
                    "es": {"question": "¿_____ es el/la desarrollador/a frontend?"},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/what%20-%20female%20-%20arg.mp3",
                "question": "what",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use what to ask about a thing or topic.",
                    "example": "What is your name?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "qué",
                            "meaning": "Usa what para preguntar sobre una cosa o un tema.",
                            "example": "What is your name?",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ is the time? It is 10am.",
                "correct_answer": "What",
                "explanation": 'Use "What" to ask about a thing.',
                "translations": {
                    "es": {"question": "¿_____ hora es? Son las 10am."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ is the project about?",
                "options": {
                    "options": [
                        {"key": "a", "text": "What"},
                        {"key": "b", "text": "Where"},
                        {"key": "c", "text": "Who"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "What" to ask about a topic.',
                "translations": {
                    "es": {"question": "¿_____ trata el proyecto?"},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/why%20-%20female%20-%20arg.mp3",
                "question": "why",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use why to ask about a reason.",
                    "example": "Why is the build failing?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "por qué",
                            "meaning": "Usa why para preguntar sobre una razón.",
                            "example": "Why is the build failing?",
                        }
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/reason%20-%20female%20-%20arg.mp3",
                "question": "reason",
                "options": {
                    "word_type": "noun",
                    "meaning": "The cause or explanation for something.",
                    "example": "What is the reason for the delay?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "razón / motivo",
                            "meaning": "La causa o explicación de algo.",
                            "example": "What is the reason for the delay?",
                        }
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ is the meeting cancelled? Because of a blocker.",
                "correct_answer": "Why",
                "explanation": 'Use "Why" to ask about a reason.',
                "translations": {
                    "es": {"question": "¿_____ se cancela la reunión? Por un bloqueo."},
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ is the build failing?",
                "options": {
                    "options": [
                        {"key": "a", "text": "When"},
                        {"key": "b", "text": "Why"},
                        {"key": "c", "text": "Who"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "Why" to ask about a reason.',
                "translations": {
                    "es": {"question": "¿_____ está fallando el build?"},
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/how%20-%20female%20-%20arg.mp3",
                "question": "how",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use how to ask about the way something is done.",
                    "example": "How do you run the tests?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cómo",
                            "meaning": "Usa how para preguntar sobre la manera en que se hace algo.",
                            "example": "How do you run the tests?",
                        }
                    },
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/way%20-%20female%20-%20arg.mp3",
                "question": "way",
                "options": {
                    "word_type": "noun",
                    "meaning": "A method or manner of doing something.",
                    "example": "What is the best way to run the tests?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "manera / forma",
                            "meaning": "Un método o manera de hacer algo.",
                            "example": "What is the best way to run the tests?",
                        }
                    },
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ are you? I am fine, thank you.",
                "correct_answer": "How",
                "explanation": '"How are you?" is a common question to ask how someone is feeling.',
                "translations": {
                    "es": {"question": "¿_____ estás? Estoy bien, gracias."},
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ do you run the tests?",
                "options": {
                    "options": [
                        {"key": "a", "text": "How"},
                        {"key": "b", "text": "Who"},
                        {"key": "c", "text": "What"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "How" to ask about the way something is done.',
                "translations": {
                    "es": {"question": "¿_____ ejecutas los tests?"},
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/which%20-%20female%20-%20arg.mp3",
                "question": "which",
                "options": {
                    "word_type": "question word",
                    "meaning": "Use which to ask someone to choose between options.",
                    "example": "Which project are you working on?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cuál",
                            "meaning": "Usa which para pedir que alguien elija entre opciones.",
                            "example": "Which project are you working on?",
                        }
                    },
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/choice%20-%20female%20-%20arg.mp3",
                "question": "choice",
                "options": {
                    "word_type": "noun",
                    "meaning": "The act of selecting one option from several.",
                    "example": "Which is your choice: Python or JavaScript?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "elección / opción",
                            "meaning": "El acto de seleccionar una opción entre varias.",
                            "example": "Which is your choice: Python or JavaScript?",
                        }
                    },
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.FILL_GAP,
                "question": "_____ project are you working on? The new one.",
                "correct_answer": "Which",
                "explanation": 'Use "Which" to ask someone to choose between options.',
                "translations": {
                    "es": {"question": "¿_____ proyecto? El nuevo."},
                },
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ team are you in?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Which"},
                        {"key": "b", "text": "Why"},
                        {"key": "c", "text": "When"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "Which" to choose between options.',
                "translations": {
                    "es": {"question": "¿_____ equipo eres?"},
                },
            },
            {
                "order_index": 28.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each question word to what it asks about.",
                "options": {
                    "pairs": [
                        {"left": "What", "right": "thing or topic"},
                        {"left": "Where", "right": "place"},
                        {"left": "When", "right": "time"},
                        {"left": "Who", "right": "person"},
                        {"left": "Why", "right": "reason"},
                        {"left": "How", "right": "way or manner"},
                        {"left": "Which", "right": "choice"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada palabra interrogativa con lo que pregunta."
                    },
                },
            },
        ],
        "Onboarding": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/welcome%20-%20female%20-%20arg.mp3",
                "question": "welcome",
                "options": {
                    "word_type": "adjective / exclamation",
                    "meaning": "Used to greet someone who has just arrived.",
                    "example": "Welcome to the team!",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "bienvenido/a",
                            "meaning": "Se usa para saludar a alguien que acaba de llegar.",
                            "example": "Welcome to the team!",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/welcome_to_the_team_sentence.mp3",
                "correct_answer": "Welcome to the team!",
                "translations": {},
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/happy%20-%20female%20-%20arg.mp3",
                "question": "happy",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Feeling or showing pleasure or satisfaction.",
                    "example": "We are happy to have you here.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "feliz / contento/a",
                            "meaning": "Sentir o mostrar placer o satisfacción.",
                            "example": "We are happy to have you here.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/here%20-%20female%20-%20arg.mp3",
                "question": "here",
                "options": {
                    "word_type": "adverb",
                    "meaning": "In or at this place.",
                    "example": "I am happy to be here.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "aquí",
                            "meaning": "En este lugar.",
                            "example": "I am happy to be here.",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.THEORY,
                "question": "The verb to be: affirmative",
                "content": "Use **am**, **is**, or **are** to say what something is or where it is. Use **there is** for one thing and **there are** for more than one.",
                "options": {
                    "table": [
                        ["Subject", "Verb", "Example"],
                        ["I", "am", "I am the new developer."],
                        ["You / We / They", "are", "We are happy to have you here."],
                        ["He / She / It", "is", "She is the manager."],
                        ["There + one", "is", "There is one manager."],
                        ["There + many", "are", "There are 3 developers."],
                    ],
                    "examples": [
                        {"sentence": "I am happy to be here.", "note": "I + am"},
                        {"sentence": "They are a great team.", "note": "They + are"},
                        {
                            "sentence": "There are 5 developers.",
                            "note": "there are + plural",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "El verbo to be: afirmativo",
                        "content": "Usa **am**, **is** o **are** para decir qué es o dónde está algo. Usa **there is** para una cosa y **there are** para más de una.",
                        "options": {
                            "table": [
                                ["Sujeto", "Verbo", "Ejemplo"],
                                ["I", "am", "I am the new developer."],
                                [
                                    "You / We / They",
                                    "are",
                                    "We are happy to have you here.",
                                ],
                                ["He / She / It", "is", "She is the manager."],
                                ["There + uno", "is", "There is one manager."],
                                ["There + varios", "are", "There are 3 developers."],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ happy to be here.",
                "correct_answer": "am",
                "explanation": 'Use "am" with the subject "I".',
                "translations": {
                    "es": {"question": "I _____ feliz de estar aquí."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "We _____ happy to have you here.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "are"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Use "are" with "we".',
                "translations": {
                    "es": {"question": "We _____ felices de tenerte aquí."},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ 3 backend developers and 2 frontend developers.",
                "correct_answer": "are",
                "explanation": 'Use "are" after "there" when the noun is plural.',
                "translations": {
                    "es": {
                        "question": "There _____ 3 desarrolladores de backend y 2 de frontend."
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _____ one product manager.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "are"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "is" after "there" with a singular noun.',
                "translations": {
                    "es": {"question": "There _____ un product manager."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/onboarding%20-%20female%20-%20arg.mp3",
                "question": "onboarding",
                "options": {
                    "word_type": "noun",
                    "meaning": "The process of introducing a new person to a team or project.",
                    "example": "The onboarding is two weeks.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "incorporación",
                            "meaning": "El proceso de introducir a una nueva persona en un equipo o proyecto.",
                            "example": "The onboarding is two weeks.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/the_onboarding_is_two_weeks_sentence.mp3",
                "correct_answer": "The onboarding is two weeks.",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/project%20-%20female%20-%20arg.mp3",
                "question": "project",
                "options": {
                    "word_type": "noun",
                    "meaning": "A planned piece of work with a goal.",
                    "example": "There is a new project.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "proyecto",
                            "meaning": "Un trabajo planificado con un objetivo.",
                            "example": "There is a new project.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ a new project.",
                "correct_answer": "is",
                "explanation": 'Use "is" after "there" with one thing (singular).',
                "translations": {
                    "es": {"question": "There _____ un nuevo proyecto."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READING,
                "question": "Who is the new team member talking to?",
                "content": "Welcome to the team! We are happy to have you here. You are the new QA engineer of the team. There are 3 backend developers and 2 frontend developers. I am the engineering manager of the team and hey! That is Susan, the product manager. Let's say hi!",
                "options": {
                    "options": [
                        {"key": "a", "text": "Susan"},
                        {"key": "b", "text": "A developer"},
                        {"key": "c", "text": "The engineering manager"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'The speaker says "I am the engineering manager of the team".',
                "translations": {
                    "es": {
                        "question": "¿Con quién habla el nuevo miembro del equipo?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Susan"},
                                {"key": "b", "text": "Un desarrollador"},
                                {"key": "c", "text": "El engineering manager"},
                            ]
                        },
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "The verb to be: negative",
                "content": "Add **not** after am/is/are to make a negative sentence.",
                "options": {
                    "table": [
                        ["Subject", "Negative", "Example"],
                        ["I", "am not", "I am not the manager."],
                        ["You / We / They", "are not", "They are not developers."],
                        ["He / She / It", "is not", "She is not here."],
                    ],
                    "examples": [
                        {"sentence": "I am not the team lead.", "note": "am not"},
                        {"sentence": "She is not here today.", "note": "is not"},
                        {"sentence": "They are not developers.", "note": "are not"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "El verbo to be: negativo",
                        "content": "Añade **not** después de am/is/are para hacer una oración negativa.",
                        "options": {
                            "table": [
                                ["Sujeto", "Negativo", "Ejemplo"],
                                ["I", "am not", "I am not the manager."],
                                [
                                    "You / We / They",
                                    "are not",
                                    "They are not developers.",
                                ],
                                ["He / She / It", "is not", "She is not here."],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ not the engineering manager.",
                "correct_answer": "am",
                "explanation": 'Negative of "I am" is "I am not".',
                "translations": {
                    "es": {"question": "I _____ not el engineering manager."},
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "She _____ the QA engineer.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is not"},
                        {"key": "b", "text": "are not"},
                        {"key": "c", "text": "am not"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "is not" with he/she/it.',
                "translations": {
                    "es": {"question": "She _____ la ingeniera de QA."},
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.THEORY,
                "question": "The verb to be: questions",
                "content": "To ask a question, put **am/is/are** before the subject. Add a question word at the start for information questions.",
                "options": {
                    "table": [
                        ["Type", "Form", "Example"],
                        ["Yes/No", "Are you...?", "Are you the new QA engineer?"],
                        ["Yes/No", "Is she...?", "Is she the manager?"],
                        ["Yes/No", "Is there...?", "Is there a project?"],
                        ["Yes/No", "Are there...?", "Are there any developers?"],
                        ["Information", "Who is...?", "Who is the team lead?"],
                        ["Information", "Where is...?", "Where is the documentation?"],
                    ],
                    "examples": [
                        {"sentence": "Are you a developer?", "note": "yes/no question"},
                        {
                            "sentence": "Is there a product manager?",
                            "note": "is there + singular",
                        },
                        {
                            "sentence": "Where is the code?",
                            "note": "information question",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "El verbo to be: preguntas",
                        "content": "Para hacer una pregunta, coloca **am/is/are** antes del sujeto. Añade una palabra interrogativa al principio para preguntas de información.",
                        "options": {
                            "table": [
                                ["Tipo", "Forma", "Ejemplo"],
                                [
                                    "Sí/No",
                                    "Are you...?",
                                    "Are you the new QA engineer?",
                                ],
                                ["Sí/No", "Is she...?", "Is she the manager?"],
                                ["Sí/No", "Is there...?", "Is there a project?"],
                                ["Sí/No", "Are there...?", "Are there any developers?"],
                                ["Información", "Who is...?", "Who is the team lead?"],
                                [
                                    "Información",
                                    "Where is...?",
                                    "Where is the documentation?",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/where_is_the_code_documentation_sentence.mp3",
                "correct_answer": "Where is the code documentation?",
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ the new team member?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Who is"},
                        {"key": "b", "text": "Who are"},
                        {"key": "c", "text": "What is"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "Who is" to ask about a person (singular).',
                "translations": {
                    "es": {"question": "_____ el nuevo miembro del equipo?"},
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Who _____ the new team member?",
                "correct_answer": "is",
                "explanation": 'Use "is" with a singular subject in a who question.',
                "translations": {
                    "es": {"question": "Who _____ el nuevo miembro del equipo?"},
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {
                    "words": ["Who", "is", "the", "new", "team", "member", "?"]
                },
                "correct_answer": "Who is the new team member ?",
                "explanation": "Question word + is + subject.",
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _____ 5 developers in the team.",
                "options": {
                    "options": [
                        {"key": "a", "text": "am"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "are"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Use "are" after "there" with a plural noun.',
                "translations": {
                    "es": {"question": "There _____ 5 desarrolladores en el equipo."},
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ one engineering manager.",
                "correct_answer": "is",
                "explanation": 'Use "is" after "there" with a singular noun.',
                "translations": {
                    "es": {"question": "There _____ un engineering manager."},
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {
                    "words": [
                        "There",
                        "are",
                        "5",
                        "developers",
                        "in",
                        "the",
                        "team",
                        ".",
                    ]
                },
                "correct_answer": "There are 5 developers in the team .",
                "explanation": '"There are" + plural noun + location.',
            },
        ],
        "Meeting the new colleague": [
            {
                "order_index": 2.0,
                "type": ExerciseType.THEORY,
                "question": 'Forming questions with the verb "to be"',
                "content": "To form a yes/no or information question with ***to be***, swap the subject and the verb.",
                "options": {
                    "table": [
                        ["Statement", "Question"],
                        ["You are Anna.", "Are you Anna?"],
                        ["She is a developer.", "Is she a developer?"],
                        ["Your name is Laura.", "What is your name?"],
                    ],
                    "examples": [
                        {
                            "sentence": "What is your name?",
                            "note": "Information question",
                        },
                        {
                            "sentence": "Are you from Italy?",
                            "note": "Yes/no question",
                        },
                        {
                            "sentence": "Is she on your team?",
                            "note": "Yes/no question",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": 'Cómo formar preguntas con el verbo "to be"',
                        "content": "Para formar una pregunta con ***to be***, intercambia el sujeto y el verbo.",
                        "options": {
                            "table": [
                                ["Afirmación", "Pregunta"],
                                ["You are Anna.", "Are you Anna?"],
                                ["She is a developer.", "Is she a developer?"],
                                ["Your name is Laura.", "What is your name?"],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["What", "your", "name", "is", "?"]},
                "correct_answer": "What is your name ?",
                "explanation": 'Question word + verb "to be" + subject.',
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "nice to meet you",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Say nice to meet you when you are introduced to someone for the first time.",
                    "example": "Hi, I am Anna. Nice to meet you!",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "encantado/a de conocerte",
                            "meaning": "Di nice to meet you cuando te presentan a alguien por primera vez.",
                            "example": "Hi, I am Anna. Nice to meet you!",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "____ is your name? My name is Laura.",
                "correct_answer": "What",
                "explanation": 'Use "What" to ask for information — here, someone\'s name.',
                "translations": {
                    "es": {"question": "____ es tu nombre? Mi nombre es Laura."},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/new%20-%20female%20-%20arg.mp3",
                "question": "new",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Use new to describe someone or something that has just arrived or started.",
                    "example": "Anna is the new developer on our team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "nuevo/a",
                            "meaning": "Usa new para describir a alguien o algo que acaba de llegar o empezar.",
                            "example": "Anna is the new developer on our team.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.READING,
                "question": "What is true about Anna?",
                "content": "Hi team, nice to meet you. I am Anna from Argentina.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Anna is from Argentina"},
                        {"key": "b", "text": "Anna works with you"},
                        {"key": "c", "text": "Anna is a developer"},
                    ]
                },
                "correct_answer": "a,b",
                "explanation": "Anna says she is from Argentina (a) and she is talking to her new team, so she works with them (b). She never mentions her role, so (c) is not confirmed.",
                "translations": {
                    "es": {"question": "¿Qué es verdad sobre Anna?"},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ are you from? I am from Spain.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Where"},
                        {"key": "b", "text": "How long"},
                        {"key": "c", "text": "How much"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "Where" to ask about a place or origin.',
                "translations": {
                    "es": {
                        "question": "_____ eres? Soy de España.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Where"},
                                {"key": "b", "text": "How long"},
                                {"key": "c", "text": "How much"},
                            ]
                        },
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.THEORY,
                "question": "This, that, these, those",
                "content": "Use **this is** and **these are** for things that are close. Use **that is** and **those are** for things that are far away.\n\n**This** and **that** are singular. **These** and **those** are plural.",
                "options": {
                    "table": [
                        ["", "Singular", "Plural"],
                        ["Close", "This is my laptop.", "These are my files."],
                        [
                            "Far",
                            "That is the server room.",
                            "Those are the meeting rooms.",
                        ],
                    ],
                    "examples": [
                        {"sentence": "This is my desk.", "note": "close, singular"},
                        {
                            "sentence": "These are my colleagues.",
                            "note": "close, plural",
                        },
                        {"sentence": "That is the manager.", "note": "far, singular"},
                        {
                            "sentence": "Those are the new developers.",
                            "note": "far, plural",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "This, that, these, those",
                        "content": "Usa **this is** y **these are** para cosas cercanas. Usa **that is** y **those are** para cosas lejanas.\n\n**This** y **that** son singulares. **These** y **those** son plurales.",
                        "options": {
                            "table": [
                                ["", "Singular", "Plural"],
                                ["Cerca", "This is my laptop.", "These are my files."],
                                [
                                    "Lejos",
                                    "That is the server room.",
                                    "Those are the meeting rooms.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 9.5,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/close%20-%20female%20-%20arg.mp3",
                "question": "close",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Near in distance. Use this and these for things that are close.",
                    "example": "This is my desk. It is close.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cerca / cercano",
                            "meaning": "Próximo en distancia. Usa this y these para cosas cercanas.",
                            "example": "This is my desk. It is close.",
                        }
                    },
                },
            },
            {
                "order_index": 9.6,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/far%20-%20female%20-%20arg.mp3",
                "question": "far",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Not near in distance. Use that and those for things that are far.",
                    "example": "That is the server room. It is far.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lejos / lejano",
                            "meaning": "No próximo en distancia. Usa that y those para cosas lejanas.",
                            "example": "That is the server room. It is far.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/what_is_your_name_sentence.mp3",
                "correct_answer": "What is your name?",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each expression to the correct noun.",
                "options": {
                    "pairs": [
                        {"left": "That is", "right": "the computer"},
                        {"left": "Those are", "right": "the computers"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada expresión con el sustantivo correcto.",
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Welcome to the team! This _____ your desk.",
                "correct_answer": "is",
                "explanation": 'Use "is" with "this" — singular and close.',
                "translations": {
                    "es": {"question": "¡Bienvenido al equipo! This _____ your desk."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word to close or far.",
                "options": {
                    "pairs": [
                        {"left": "this", "right": "close"},
                        {"left": "these", "right": "close"},
                        {"left": "that", "right": "far"},
                        {"left": "those", "right": "far"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada palabra con cerca o lejos.",
                        "options": {
                            "pairs": [
                                {"left": "this", "right": "cerca"},
                                {"left": "these", "right": "cerca"},
                                {"left": "that", "right": "lejos"},
                                {"left": "those", "right": "lejos"},
                            ]
                        },
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each expression to its meaning.",
                "options": {
                    "pairs": [
                        {"left": "There is", "right": "one thing exists"},
                        {"left": "There are", "right": "multiple things exist"},
                        {"left": "This is", "right": "one thing, close"},
                        {"left": "These are", "right": "multiple things, close"},
                        {"left": "That is", "right": "one thing, far"},
                        {"left": "Those are", "right": "multiple things, far"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada expresión con su significado.",
                        "options": {
                            "pairs": [
                                {"left": "There is", "right": "existe una cosa"},
                                {"left": "There are", "right": "existen varias cosas"},
                                {"left": "This is", "right": "una cosa, cerca"},
                                {"left": "These are", "right": "varias cosas, cerca"},
                                {"left": "That is", "right": "una cosa, lejos"},
                                {"left": "Those are", "right": "varias cosas, lejos"},
                            ]
                        },
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/know%20-%20female%20-%20arg.mp3",
                "question": "know",
                "options": {
                    "word_type": "verb",
                    "meaning": "To have information about someone or something in your mind.",
                    "example": "Do you know her? Yes, I know Anna.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "conocer / saber",
                            "meaning": "Tener información sobre alguien o algo en tu mente.",
                            "example": "Do you know her? Yes, I know Anna.",
                        }
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.READING,
                "question": "Who is Anna?",
                "content": "Look! That is Anna. She is the machine learning engineer of the team. Do you know her?",
                "options": {
                    "options": [
                        {"key": "a", "text": "The machine learning engineer"},
                        {"key": "b", "text": "The data scientist"},
                        {"key": "c", "text": "The data engineer"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "She is the machine learning engineer of the team."',
                "translations": {
                    "es": {
                        "question": "¿Quién es Anna?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "La machine learning engineer"},
                                {"key": "b", "text": "La data scientist"},
                                {"key": "c", "text": "La data engineer"},
                            ]
                        },
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_are_2_developers_in_the_team_sentence%20-%20female%20-%20arg.mp3",
                "content": "There are 2 developers in the team.",
                "correct_answer": "There are 2 developers in the team.",
                "explanation": 'Use "There are" with a plural noun.',
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "I work as a machine learning engineer.",
                "correct_answer": "I work as a machine learning engineer",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
        ],
        "Present simple": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple: affirmative",
                "content": "Use the present simple to talk about routines and facts.\n\nFor ***he / she / it***, add ***-s*** to the verb.",
                "options": {
                    "table": [
                        ["Subject", "Verb: work"],
                        ["I / You / We / They", "work"],
                        ["He / She / It", "works"],
                    ],
                    "examples": [
                        {"sentence": "I work on the backend.", "note": "I — no -s"},
                        {
                            "sentence": "She works on the frontend.",
                            "note": "She — add -s",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Presente simple: afirmativo",
                        "content": "Usa el presente simple para hablar de rutinas y hechos.\n\nCon ***he / she / it***, añade ***-s*** al verbo.",
                        "options": {
                            "table": [
                                ["Sujeto", "Verbo: work"],
                                ["I / You / We / They", "work"],
                                ["He / She / It", "works"],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.FILL_GAP,
                "question": "She _____ (write) code every day.",
                "correct_answer": "writes",
                "explanation": "He/she/it: add -s to the verb.",
                "translations": {
                    "es": {"question": "Ella _____ código todos los días."},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "He work on the backend.",
                "correct_answer": "He works on the backend.",
                "explanation": "He/she/it takes the -s form: works.",
                "hint": "he/she/it + verb + s",
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple: negative",
                "content": "To make a negative sentence, use ***don't*** (I / you / we / they) or ***doesn't*** (he / she / it) before the base verb.\n\nThe base verb has no ***-s*** after doesn't.",
                "options": {
                    "table": [
                        ["Subject", "Negative form"],
                        ["I / You / We / They", "don't + verb"],
                        ["He / She / It", "doesn't + verb"],
                    ],
                    "examples": [
                        {"sentence": "I don't work on weekends.", "note": "I — don't"},
                        {
                            "sentence": "She doesn't work on weekends.",
                            "note": "She — doesn't",
                        },
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Presente simple: negativo",
                        "content": "Para hacer una frase negativa, usa ***don't*** (I / you / we / they) o ***doesn't*** (he / she / it) antes del verbo en infinitivo.\n\nEl verbo va sin ***-s*** después de doesn't.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma negativa"],
                                ["I / You / We / They", "don't + verbo"],
                                ["He / She / It", "doesn't + verbo"],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I _____ know where the documentation is.",
                "correct_answer": "don't",
                "explanation": "I + don't + base verb.",
                "translations": {
                    "es": {"question": "Yo _____ sé dónde está la documentación."},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "She _____ work on the frontend team.",
                "correct_answer": "doesn't",
                "explanation": "She + doesn't + base verb (no -s on the verb).",
                "translations": {
                    "es": {"question": "Ella _____ trabaja en el equipo de frontend."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "He don't work on the frontend.",
                "correct_answer": "He doesn't work on the frontend.",
                "explanation": "He/she/it uses doesn't, not don't.",
                "hint": "he/she/it + doesn't",
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple: questions",
                "content": "To form a yes/no question, put ***Do*** or ***Does*** before the subject.\n\nUse ***Do*** with I / you / we / they and ***Does*** with he / she / it.\n\nThe verb always stays in the base form — no ***-s*** after Does.",
                "options": {
                    "table": [
                        ["Subject", "Question form", "Example"],
                        [
                            "I / You / We / They",
                            "Do + subject + verb?",
                            "Do you work from home?",
                        ],
                        [
                            "He / She / It",
                            "Does + subject + verb?",
                            "Does she work on the backend?",
                        ],
                    ],
                    "examples": [
                        {"sentence": "Do you work from home?", "note": "You — Do"},
                        {
                            "sentence": "Does she work on the frontend?",
                            "note": "She — Does",
                        },
                        {"sentence": "Do they have a blocker?", "note": "They — Do"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Presente simple: preguntas",
                        "content": "Para formar una pregunta, pon ***Do*** o ***Does*** antes del sujeto.\n\nUsa ***Do*** con I / you / we / they y ***Does*** con he / she / it.\n\nEl verbo siempre va en infinitivo, sin ***-s*** después de Does.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma de pregunta", "Ejemplo"],
                                [
                                    "I / You / We / They",
                                    "Do + sujeto + verbo?",
                                    "Do you work from home?",
                                ],
                                [
                                    "He / She / It",
                                    "Does + sujeto + verbo?",
                                    "Does she work on the backend?",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ you work from home?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Do"},
                        {"key": "b", "text": "Does"},
                        {"key": "c", "text": "Are"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "With you, use Do to form a question.",
                "translations": {
                    "es": {"question": "_____ trabajas desde casa?"},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ she work on the backend?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Do"},
                        {"key": "b", "text": "Does"},
                        {"key": "c", "text": "Is"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "With she/he/it, use Does to form a question.",
                "translations": {
                    "es": {"question": "_____ ella trabaja en el backend?"},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Where _____ she work? She works at a software company.",
                "correct_answer": "does",
                "explanation": "Use does in questions with he/she/it.",
                "translations": {
                    "es": {
                        "question": "¿Dónde _____ trabaja ella? Trabaja en una empresa de software."
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["Do", "you", "work", "from", "home", "?"]},
                "correct_answer": "Do you work from home ?",
                "explanation": "Do + you + base verb.",
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.THEORY,
                "question": "There is and there are: questions",
                "content": "To ask a question with ***there is*** or ***there are***, swap the order: put ***is*** or ***are*** before ***there***.\n\nUse ***Is there*** for singular and ***Are there*** for plural.",
                "options": {
                    "table": [
                        ["Statement", "Question"],
                        ["There is a developer.", "Is there a developer?"],
                        ["There are two blockers.", "Are there two blockers?"],
                    ],
                    "examples": [
                        {"sentence": "Is there a team lead?"},
                        {"sentence": "Are there any blockers today?"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "There is y there are: preguntas",
                        "content": "Para hacer una pregunta con ***there is*** o ***there are***, invierte el orden: pon ***is*** o ***are*** antes de ***there***.\n\nUsa ***Is there*** para singular y ***Are there*** para plural.",
                        "options": {
                            "table": [
                                ["Afirmación", "Pregunta"],
                                ["There is a developer.", "Is there a developer?"],
                                ["There are two blockers.", "Are there two blockers?"],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ a blocker today?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Is there"},
                        {"key": "b", "text": "Are there"},
                        {"key": "c", "text": "There is"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "One blocker is singular, so use Is there.",
                "translations": {
                    "es": {"question": "_____ un bloqueo hoy?"},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ any developers available?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Is there"},
                        {"key": "b", "text": "Are there"},
                        {"key": "c", "text": "There are"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "Developers is plural, so use Are there.",
                "translations": {
                    "es": {"question": "_____ desarrolladores disponibles?"},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each question to the correct form.",
                "options": {
                    "pairs": [
                        {"left": "Is there a developer?", "right": "singular"},
                        {"left": "Are there two blockers?", "right": "plural"},
                        {"left": "Is there a team lead?", "right": "singular"},
                        {"left": "Are there any questions?", "right": "plural"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Relaciona cada pregunta con su forma correcta."
                    },
                },
            },
        ],
        "Interacting with colleagues": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "new",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Use new to describe someone or something that has just arrived or started.",
                    "example": "Anna is the new developer on our team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "nuevo/a",
                            "meaning": "Usa new para describir a alguien o algo que acaba de llegar o empezar.",
                            "example": "Anna is the new developer on our team.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "_____ you the new product manager? No, that's Sam. I'm the new frontend developer.",
                "correct_answer": "Are",
                "explanation": 'Use "Are" to form a yes/no question with "you".',
                "translations": {
                    "es": {
                        "question": "_____ usted el nuevo product manager? No, ese es Sam. Soy el nuevo desarrollador frontend."
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {
                    "words": [
                        "What's",
                        "the",
                        "name",
                        "of",
                        "the",
                        "new",
                        "UX",
                        "designer",
                        "?",
                    ]
                },
                "correct_answer": "What's the name of the new UX designer ?",
                "explanation": "Question word + verb + subject for an information question.",
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "know",
                "options": {
                    "word_type": "verb",
                    "meaning": "To have information or be aware of something.",
                    "example": "I don't know where the documentation is.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "saber / conocer",
                            "meaning": "Tener información o ser consciente de algo.",
                            "example": "I don't know where the documentation is.",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/yes%20-%20female%20-%20arg.mp3",
                "question": "yes",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use yes to give a positive answer.",
                    "example": "Yes, I know how to use Git.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "sí",
                            "meaning": "Usa yes para dar una respuesta positiva.",
                            "example": "Yes, I know how to use Git.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/no%20-%20female%20-%20arg.mp3",
                "question": "no",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use no to give a negative answer.",
                    "example": "No, I haven't pushed the changes yet.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "no",
                            "meaning": "Usa no para dar una respuesta negativa.",
                            "example": "No, I haven't pushed the changes yet.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.READING,
                "question": "Does the new developer know where the documentation is?",
                "content": "Hey, I am the new developer. I'm from Barcelona. Where is the documentation?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The developer asks "Where is the documentation?" — they do not know where it is.',
                "translations": {
                    "es": {
                        "question": "¿Sabe el nuevo desarrollador dónde está la documentación?"
                    },
                },
            },
        ],
    },
    "Talking about your work": {
        "Developer work": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/code%20-%20female%20-%20arg.mp3",
                "question": "code",
                "options": {
                    "word_type": "noun / verb",
                    "meaning": "The instructions written in a programming language.",
                    "example": "I write code to build web applications.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "código / programar",
                            "meaning": "Las instrucciones escritas en un lenguaje de programación.",
                            "example": "Escribo código para crear aplicaciones web.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/write%20-%20female%20-%20arg.mp3",
                "question": "write",
                "options": {
                    "word_type": "verb",
                    "meaning": "To create text or code.",
                    "example": "We write documentation for our users.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "escribir",
                            "meaning": "Crear texto o código.",
                            "example": "Escribimos documentación para nuestros usuarios.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which sentence is correct for a software developer?",
                "options": {
                    "options": [
                        {"key": "a", "text": "I am a software developer."},
                        {"key": "b", "text": "I is a software developer."},
                        {"key": "c", "text": "I be a software developer."},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "am" with the first person pronoun "I".',
                "translations": {
                    "es": {
                        "question": "¿Qué frase es correcta para un desarrollador de software?"
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "How do you say you code?",
                "options": {
                    "options": [
                        {"key": "a", "text": "I writes code."},
                        {"key": "b", "text": "I write code."},
                        {"key": "c", "text": "I writing code."},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The present simple for "I" is "write".',
                "translations": {
                    "es": {"question": "¿Cómo dices que programas?"},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["She", "is", "a", "software", "developer"]},
                "correct_answer": "She is a software developer",
                "explanation": "Subject + Verb + Article + Noun phrase.",
            },
            {
                "order_index": 2.5,
                "type": ExerciseType.THEORY,
                "question": "Articles: a and an",
                "content": (
                    "Use 'a' before words that start with a consonant sound.\n"
                    "Use 'an' before words that start with a vowel sound.\n\n"
                    "a developer\n"
                    "a company\n"
                    "a bug\n\n"
                    "an engineer\n"
                    "an app\n"
                    "an update"
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Artículos: a y an",
                        "content": (
                            "Usa 'a' delante de palabras que empiezan con sonido consonante.\n"
                            "Usa 'an' delante de palabras que empiezan con sonido vocálico.\n\n"
                            "a developer\n"
                            "a company\n"
                            "a bug\n\n"
                            "an engineer\n"
                            "an app\n"
                            "an update"
                        ),
                    }
                },
            },
            {
                "order_index": 4.5,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": 'Rewrite using "he": "I write code."',
                "content": "I write code.",
                "correct_answer": "He writes code.",
                "explanation": (
                    "In the third person singular (he/she/it), add -s to the verb: "
                    '"write" -> "writes".'
                ),
                "translations": {
                    "es": {"question": 'Reescribe usando "he": "I write code."'},
                },
            },
            {
                "order_index": 5.1,
                "type": ExerciseType.FILL_GAP,
                "question": "Artificial Intelligence _____ (write) code.",
                "correct_answer": "writes",
                "explanation": (
                    "For third person singular (he/she/it/AI), add -s to the verb: "
                    '"write" -> "writes".'
                ),
                "translations": {
                    "es": {"question": "AI _____ (write) código."},
                },
            },
            {
                "order_index": 5.2,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/find%20-%20female%20-%20arg.mp3",
                "question": "find",
                "options": {
                    "word_type": "verb",
                    "meaning": "To discover or locate something.",
                    "example": "I find bugs in the code every day.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "encontrar",
                            "meaning": "Descubrir o localizar algo.",
                            "example": "Encuentro errores en el código todos los días.",
                        }
                    },
                },
            },
            {
                "order_index": 5.3,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/in%20-%20female%20-%20arg.mp3",
                "question": "in",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used to show that something is inside or part of something.",
                    "example": "There is a bug in the code.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "en",
                            "meaning": "Usado para mostrar que algo está dentro o forma parte de algo.",
                            "example": "Hay un error en el código.",
                        }
                    },
                },
            },
            {
                "order_index": 5.4,
                "type": ExerciseType.FILL_GAP,
                "question": "A QA engineer _____ (find) bugs in the code.",
                "correct_answer": "finds",
                "explanation": (
                    "For third person singular (he/she/it/a QA engineer), add -s to the verb: "
                    '"find" -> "finds".'
                ),
                "translations": {
                    "es": {
                        "question": "Un QA engineer _____ (find) bugs en el código."
                    },
                },
            },
            {
                "order_index": 5.5,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Look Sarah, there is a _____ in the code!",
                "options": {
                    "options": [
                        {"key": "a", "text": "bug"},
                        {"key": "b", "text": "solution"},
                        {"key": "c", "text": "line"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Bug" means an error in the code.',
                "translations": {
                    "es": {"question": "Mira Sarah, hay _____ en el código!"},
                },
            },
            {
                "order_index": 5.6,
                "type": ExerciseType.FILL_GAP,
                "question": "I code _____ Python.",
                "correct_answer": "in",
                "hint": "Use a preposition.",
                "explanation": (
                    'Use "in" with programming languages: "I code in Python", '
                    '"I code in JavaScript".'
                ),
                "translations": {
                    "es": {"question": "Escribo código _____ Python."},
                },
            },
            {
                "order_index": 5.7,
                "type": ExerciseType.FILL_GAP,
                "question": "I am _____ the Infra team.",
                "correct_answer": "in",
                "hint": "Use a preposition.",
                "explanation": (
                    'Use "in" to say which team you belong to: '
                    '"I am in the Infra team", "I am in the backend team".'
                ),
                "translations": {
                    "es": {"question": "Estoy _____ el equipo de Infra."},
                },
            },
            {
                "order_index": 5.8,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ do you do?",
                "options": {
                    "options": [
                        {"key": "a", "text": "What"},
                        {"key": "b", "text": "Where"},
                        {"key": "c", "text": "When"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"What do you do?" is the standard question to ask about someone\'s job.',
                "translations": {
                    "es": {"question": "_____ haces?"},
                },
            },
            {
                "order_index": 5.9,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/add%20-%20female%20-%20arg.mp3",
                "question": "add",
                "options": {
                    "word_type": "verb",
                    "meaning": "To include something or put something together.",
                    "example": "I add a new feature to the app.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "añadir / agregar",
                            "meaning": "Incluir algo o juntar cosas.",
                            "example": "Añado una nueva funcionalidad a la aplicación.",
                        }
                    },
                },
            },
            {
                "order_index": 5.95,
                "type": ExerciseType.READING,
                "question": "What does the function do?",
                "content": "This function adds 2 numbers. Isn't that cool?",
                "options": {
                    "options": [
                        {"key": "a", "text": "It adds 2 numbers."},
                        {"key": "b", "text": "He adds 2 numbers."},
                        {"key": "c", "text": "Those add 2 numbers."},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "this function adds 2 numbers".',
                "translations": {
                    "es": {"question": "¿Qué hace la función?"},
                },
            },
            {
                "order_index": 5.98,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/at%20-%20female%20-%20arg.mp3",
                "question": "at",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used to indicate a location or place where someone works or is.",
                    "example": "I work at a software company.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "en",
                            "meaning": "Usado para indicar un lugar donde alguien trabaja o está.",
                            "example": "Trabajo en una empresa de software.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["We", "work", "at", "a", "software", "company"]},
                "correct_answer": "We work at a software company",
                "explanation": "Subject + Verb + Preposition + Noun phrase.",
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/manage%20-%20female%20-%20arg.mp3",
                "question": "manage",
                "options": {
                    "word_type": "verb",
                    "meaning": "To be responsible for a team or project.",
                    "example": "She manages the backend team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "gestionar / liderar",
                            "meaning": "Ser responsable de un equipo o proyecto.",
                            "example": "Ella gestiona el equipo de backend.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.READING,
                "question": "Who do you contact?",
                "content": (
                    "Mark manages the infra team. "
                    "Sarah manages the security team. "
                    "There is a security threat."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "Sarah"},
                        {"key": "b", "text": "Mark"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "Sarah manages the security team, so she is the right person to contact.",
                "translations": {
                    "es": {"question": "¿A quién contactas?"},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/timeline%20-%20female%20-%20arg.mp3",
                "question": "timeline",
                "options": {
                    "word_type": "noun",
                    "meaning": "A schedule that shows when tasks or events will happen.",
                    "example": "The timeline for this feature is two weeks.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cronograma / timeline",
                            "meaning": "Un calendario que muestra cuándo ocurrirán las tareas o eventos.",
                            "example": "El cronograma para esta funcionalidad es de dos semanas.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/agree%20-%20female%20-%20arg.mp3",
                "question": "agree",
                "options": {
                    "word_type": "verb",
                    "meaning": "To have the same opinion as someone else.",
                    "example": "I agree with your plan.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "estar de acuerdo",
                            "meaning": "Tener la misma opinión que otra persona.",
                            "example": "Estoy de acuerdo con tu plan.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": (
                    "I don't agree with the timeline, "
                    "this feature _____ important. Where is the product manager?"
                ),
                "correct_answer": "is not",
                "explanation": (
                    'Use "is not" (or "isn\'t") with third person singular (this feature): '
                    '"This feature is not important."'
                ),
                "translations": {
                    "es": {
                        "question": (
                            "No estoy de acuerdo con el timeline, "
                            "esta funcionalidad _____ importante. ¿Dónde está el product manager?"
                        )
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/talk%20-%20female%20-%20arg.mp3",
                "question": "talk",
                "options": {
                    "word_type": "verb",
                    "meaning": "To say words; to have a conversation.",
                    "example": "I talk to my manager every week.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hablar",
                            "meaning": "Decir palabras; tener una conversación.",
                            "example": "Hablo con mi manager todas las semanas.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.THEORY,
                "question": "talk to",
                "content": (
                    '"Talk to" means to have a conversation with someone.\n\n'
                    "Use: talk to + person\n\n"
                    "Talk to your manager.\n"
                    "Talk to a colleague.\n"
                    "Talk to the new engineer."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "talk to",
                        "content": (
                            '"Talk to" significa tener una conversación con alguien.\n\n'
                            "Uso: talk to + persona\n\n"
                            "Talk to your manager.\n"
                            "Talk to a colleague.\n"
                            "Talk to the new engineer."
                        ),
                    }
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "Talk to the new engineer about her onboarding.",
                "correct_answer": "Talk to the new engineer about her onboarding",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/the_timeline_looks_good_sentence%20-%20female%20-%20arg.mp3",
                "content": "The timeline looks good.",
                "correct_answer": "The timeline looks good.",
                "translations": {},
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/pr%20-%20female%20-%20arg.mp3",
                "question": "PR",
                "options": {
                    "word_type": "noun (abbreviation)",
                    "meaning": "Pull Request. A request to merge code changes into the main codebase, usually reviewed by teammates.",
                    "example": "I opened a PR for the new login feature.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "PR (Pull Request)",
                            "meaning": "Pull Request. Una solicitud para fusionar cambios de código en la base de código principal, normalmente revisada por compañeros.",
                            "example": "Abrí una PR para la nueva funcionalidad de login.",
                        }
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/review%20-%20female%20-%20arg.mp3",
                "question": "review",
                "options": {
                    "word_type": "noun / verb",
                    "meaning": "To check and evaluate code or work; the process of doing so.",
                    "example": "I review code every day.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "revisar / revisión",
                            "meaning": "Comprobar y evaluar código o trabajo; el proceso de hacerlo.",
                            "example": "Reviso código todos los días.",
                        }
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/developers_review_prs_daily_sentence.mp3",
                "correct_answer": "Developers review PRs daily.",
                "translations": {},
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/lgtm%20-%20female%20-%20arg.mp3",
                "question": "LGTM",
                "options": {
                    "word_type": "abbreviation",
                    "meaning": "Looks good to me. Used in code reviews to approve a Pull Request.",
                    "example": 'The developer left a comment on the PR: "LGTM!"',
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "LGTM",
                            "meaning": "Looks good to me. Se usa en revisiones de código para aprobar una Pull Request.",
                            "example": 'El desarrollador dejó un comentario en la PR: "LGTM!"',
                        }
                    },
                },
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READING,
                "question": "What does LGTM mean?",
                "content": (
                    "There is a new message in the Pull Request. It says: LGTM."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "Looks great to me"},
                        {"key": "b", "text": "Looks good to me"},
                        {"key": "c", "text": "Looks gross to me"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'LGTM stands for "Looks good to me". It is used to approve a Pull Request.',
                "translations": {
                    "es": {"question": "¿Qué significa LGTM?"},
                },
            },
            {
                "order_index": 21.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/approve%20-%20female%20-%20arg.mp3",
                "question": "approve",
                "options": {
                    "word_type": "verb",
                    "meaning": "To officially accept or agree that something is good enough.",
                    "example": "She approved the Pull Request.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "aprobar",
                            "meaning": "Aceptar oficialmente o estar de acuerdo con que algo es suficientemente bueno.",
                            "example": "Ella aprobó la Pull Request.",
                        }
                    },
                },
            },
            {
                "order_index": 22.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/disapprove%20-%20female%20-%20arg.mp3",
                "question": "disapprove",
                "options": {
                    "word_type": "verb",
                    "meaning": "To reject or indicate that something is not acceptable.",
                    "example": "The tech lead disapproved the PR because the tests were missing.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "desaprobar / rechazar",
                            "meaning": "Rechazar o indicar que algo no es aceptable.",
                            "example": "El tech lead rechazó la PR porque faltaban los tests.",
                        }
                    },
                },
            },
            {
                "order_index": 23.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "You have a new message in your Pull Request: LGTM. What does it mean?",
                "options": {
                    "options": [
                        {"key": "a", "text": "The PR is approved."},
                        {"key": "b", "text": "The PR is not approved."},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'LGTM means "Looks good to me", so the reviewer approves the PR.',
                "translations": {
                    "es": {
                        "question": "Tienes un nuevo mensaje en tu Pull Request: LGTM. ¿Qué significa?"
                    },
                },
            },
            {
                "order_index": 24.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/rollout%20-%20female%20-%20arg.mp3",
                "question": "rollout",
                "options": {
                    "word_type": "noun",
                    "meaning": "The process of deploying a new version of software to users.",
                    "example": "The rollout is scheduled for Friday at 5pm.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "despliegue / rollout",
                            "meaning": "El proceso de desplegar una nueva versión del software a los usuarios.",
                            "example": "El despliegue está programado para el viernes a las 5pm.",
                        }
                    },
                },
            },
            {
                "order_index": 25.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/ship_it%20-%20female%20-%20arg.mp3",
                "question": "ship it",
                "options": {
                    "word_type": "expression",
                    "meaning": "An informal expression meaning: deploy or release the code now.",
                    "example": '"The feature is ready. Ship it!"',
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ship it",
                            "meaning": "Una expresión informal que significa: despliega o lanza el código ahora.",
                            "example": '"La funcionalidad está lista. Ship it!"',
                        }
                    },
                },
            },
            {
                "order_index": 26.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "Ship it!",
                "translations": {},
            },
            {
                "order_index": 27.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_is_a_rollout_at_5pm_sentence%20-%20female%20-%20arg.mp3",
                "content": "There is a rollout at 5pm.",
                "correct_answer": "There is a rollout at 5pm.",
                "translations": {},
            },
        ],
        "Talking to colleagues": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "question": "colleague",
                "options": {
                    "word_type": "noun",
                    "meaning": "A person you work with.",
                    "example": "Sarah is my colleague — we are on the same team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "colega",
                            "meaning": "Una persona con la que trabajas.",
                            "example": "Sarah es mi colega, estamos en el mismo equipo.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "question": "workmate",
                "options": {
                    "word_type": "noun",
                    "meaning": "An informal word for a person you work with.",
                    "example": "Tom is my workmate — we share the same desk area.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "compañero de trabajo",
                            "meaning": "Una palabra informal para una persona con la que trabajas.",
                            "example": "Tom es mi compañero de trabajo, compartimos la misma área de trabajo.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I am a software engineer. Sarah is a UX designer, ____ is my colleague.",
                "correct_answer": "she",
                "explanation": 'Use "she" to refer to a woman (Sarah) as the subject of a sentence.',
                "translations": {
                    "es": {
                        "question": "Soy un ingeniero de software. Sarah es diseñadora UX, ____ es mi colega."
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["Sarah", "is", "my", "workmate"]},
                "correct_answer": "Sarah is my workmate",
                "explanation": "Subject + Verb + Possessive + Noun + Name.",
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.READING,
                "question": "What is Laura's job?",
                "content": "Hello, I am Laura. I am a developer. I work in a small team. My manager is Tom.",
                "options": {
                    "options": [
                        {"key": "a", "text": "She is a UX designer"},
                        {"key": "b", "text": "She is a manager"},
                        {"key": "c", "text": "She is a developer"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'Laura says "I am a developer" — that is her job.',
                "translations": {
                    "es": {"question": "¿Cuál es el trabajo de Laura?"},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each role to what they do.",
                "options": {
                    "pairs": [
                        {"left": "backend developer", "right": "writes code"},
                        {"left": "product manager", "right": "creates tasks in Trello"},
                        {
                            "left": "machine learning engineer",
                            "right": "works with data",
                        },
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada rol con lo que hace."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/think%20-%20female%20-%20arg.mp3",
                "question": "think",
                "options": {
                    "word_type": "verb",
                    "meaning": "To believe or have an opinion about something.",
                    "example": "I think there is a bug in the code.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "creer / pensar",
                            "meaning": "Creer o tener una opinión sobre algo.",
                            "example": "Creo que hay un error en el código.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.READING,
                "question": "Is there a bug in the login code?",
                "content": "I think there is a bug in the login function.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                        {"key": "c", "text": "Maybe"},
                    ]
                },
                "correct_answer": "c",
                "explanation": (
                    '"I think" means you are not sure. The answer is maybe.'
                ),
                "translations": {
                    "es": {"question": "¿Hay un error en el código de login?"},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.THEORY,
                "question": "The article: the",
                "content": (
                    "Use 'the' when you talk about something specific.\n\n"
                    "the login function (a specific function we know)\n"
                    "the team (our specific team)\n"
                    "the bug (the specific bug we are talking about)\n\n"
                    "Use 'a' when you mention something for the first time "
                    "or it is not specific.\n\n"
                    "a function (any function)\n"
                    "a team (any team)\n"
                    "a bug (any bug)"
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "El artículo: the",
                        "content": (
                            "Usa 'the' cuando hablas de algo específico.\n\n"
                            "the login function (una función específica que conocemos)\n"
                            "the team (nuestro equipo específico)\n"
                            "the bug (el error específico del que estamos hablando)\n\n"
                            "Usa 'a' cuando mencionas algo por primera vez "
                            "o no es específico.\n\n"
                            "a function (cualquier función)\n"
                            "a team (cualquier equipo)\n"
                            "a bug (cualquier error)"
                        ),
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I think there is _____ bug in the login function.",
                "correct_answer": "a",
                "hint": 'Use "a" or "the".',
                "explanation": (
                    'Use "a" because it is the first time you mention the bug. '
                    "It is not a specific bug yet."
                ),
                "translations": {
                    "es": {
                        "question": "Creo que hay _____ bug en la función de login."
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.MATCHING,
                "question": "Match the article to the phrase.",
                "options": {
                    "pairs": [
                        {"left": "the", "right": "the login function"},
                        {"left": "a", "right": "a function"},
                    ]
                },
                "explanation": (
                    'Use "the" for the specific function you already know. '
                    'Use "a" for any function, not a specific one.'
                ),
                "translations": {
                    "es": {"question": "Relaciona el artículo con la frase."},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/fix%20-%20female%20-%20arg.mp3",
                "question": "fix",
                "options": {
                    "word_type": "verb",
                    "meaning": "To solve a problem or repair something.",
                    "example": "I fix bugs in the code.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "arreglar / corregir",
                            "meaning": "Resolver un problema o reparar algo.",
                            "example": "Corrijo errores en el código.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple: spelling exceptions",
                "content": (
                    "For he/she/it, most verbs add -s.\n\n"
                    "write -> writes\n"
                    "find -> finds\n\n"
                    "Verbs ending in -x, -ch, -sh, -ss, or -o add -es.\n\n"
                    "fix -> fixes\n"
                    "watch -> watches\n"
                    "push -> pushes"
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Presente simple: excepciones de ortografía",
                        "content": (
                            "Para he/she/it, la mayoría de verbos añaden -s.\n\n"
                            "write -> writes\n"
                            "find -> finds\n\n"
                            "Los verbos que terminan en -x, -ch, -sh, -ss, o -o añaden -es.\n\n"
                            "fix -> fixes\n"
                            "watch -> watches\n"
                            "push -> pushes"
                        ),
                    }
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/the_frontend_developer_fixes_the_bug_sentence.mp3",
                "correct_answer": "The frontend developer fixes the bug.",
                "translations": {},
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MATCHING,
                "question": "Match the verb to the correct object.",
                "options": {
                    "pairs": [
                        {"left": "talk to", "right": "a colleague"},
                        {"left": "talk about", "right": "the bug"},
                        {"left": "fix", "right": "the code"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona el verbo con el objeto correcto."},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.THEORY,
                "question": "the vs a: in context",
                "content": (
                    "First mention: use 'a'.\n"
                    "Second mention (specific): use 'the'.\n\n"
                    "There is a bug in the code.\n"
                    "The bug is in the login function.\n\n"
                    "I am on a team.\n"
                    "The team meets on Monday."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "the vs a: en contexto",
                        "content": (
                            "Primera mención: usa 'a'.\n"
                            "Segunda mención (específico): usa 'the'.\n\n"
                            "There is a bug in the code.\n"
                            "The bug is in the login function.\n\n"
                            "I am on a team.\n"
                            "The team meets on Monday."
                        ),
                    }
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/decide%20-%20female%20-%20arg.mp3",
                "question": "decide",
                "options": {
                    "word_type": "verb",
                    "meaning": "To make a choice or reach a conclusion.",
                    "example": "The product manager decides the priorities.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "decidir",
                            "meaning": "Tomar una decisión o llegar a una conclusión.",
                            "example": "El product manager decide las prioridades.",
                        }
                    },
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.READING,
                "question": "Who decides when the solution is not clear?",
                "content": (
                    "The QA engineer finds a bug and the developers fix it. "
                    "When the solution is not clear, the product manager decides what to do."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "The QA engineer"},
                        {"key": "b", "text": "The developers"},
                        {"key": "c", "text": "The product manager"},
                    ]
                },
                "correct_answer": "c",
                "explanation": 'The text says "the product manager decides what to do".',
                "translations": {
                    "es": {
                        "question": "¿Quién decide cuando la solución no está clara?"
                    },
                },
            },
        ],
        "The office": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/office%20-%20female%20-%20arg.mp3",
                "question": "office",
                "options": {
                    "word_type": "noun",
                    "meaning": "A room or building where people work.",
                    "example": "Our office is in the city center.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "oficina",
                            "meaning": "Una habitación o edificio donde la gente trabaja.",
                            "example": "Nuestra oficina está en el centro de la ciudad.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/desk%20-%20female%20-%20arg.mp3",
                "question": "desk",
                "options": {
                    "word_type": "noun",
                    "meaning": "A piece of furniture that you sit at to work.",
                    "example": "My desk is always clean.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "escritorio",
                            "meaning": "Un mueble en el que te sientas para trabajar.",
                            "example": "Mi escritorio siempre está limpio.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/computer%20-%20female%20-%20arg.mp3",
                "question": "computer",
                "options": {
                    "word_type": "noun",
                    "meaning": "An electronic machine used for working and coding.",
                    "example": "I use my computer to write software.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "computadora",
                            "meaning": "Una máquina electrónica utilizada para trabajar y programar.",
                            "example": "Uso mi computadora para escribir software.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.THEORY,
                "question": "Articles: A, An, The",
                "content": "Articles are words that come before nouns to show if they are specific or general.",
                "options": {
                    "table": [
                        [
                            "A",
                            "Use before words starting with a consonant (e.g., a desk).",
                        ],
                        [
                            "An",
                            "Use before words starting with a vowel (e.g., an office).",
                        ],
                        [
                            "The",
                            "Use for specific things known to everyone (e.g., the computer).",
                        ],
                    ],
                    "examples": [
                        {"sentence": "I work at a desk."},
                        {"sentence": "She has an office."},
                        {"sentence": "The computer is fast."},
                    ],
                },
                "explanation": 'Use "a" or "an" for general things and "the" for specific ones.',
                "translations": {
                    "es": {
                        "question": "Artículos: A, An, The",
                        "content": "Los artículos son palabras que van antes de los sustantivos para mostrar si son específicos o generales.",
                        "options": {
                            "table": [
                                [
                                    "A",
                                    "Usa antes de palabras que comienzan con consonante.",
                                ],
                                [
                                    "An",
                                    "Usa antes de palabras que comienzan con vocal.",
                                ],
                                [
                                    "The",
                                    "Usa para cosas específicas conocidas por todos.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I write code in the _____________",
                "options": {
                    "options": [
                        {"key": "a", "text": "developer"},
                        {"key": "b", "text": "code"},
                        {"key": "c", "text": "computer"},
                    ]
                },
                "correct_answer": "c",
                "explanation": "You use a computer to write code.",
                "translations": {
                    "es": {"question": "Escribo código en la _____________"},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["I", "at", "my", "work", "desk"]},
                "correct_answer": "I work at my desk",
                "explanation": 'In English, we usually say "at my desk".',
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one is NOT something you find in an office?",
                "options": {
                    "options": [
                        {"key": "a", "text": "desk"},
                        {"key": "b", "text": "computer"},
                        {"key": "c", "text": "dog"},
                    ]
                },
                "correct_answer": "dog",
                "explanation": "A dog is an animal, not a typical piece of office equipment.",
                "translations": {
                    "es": {
                        "question": "¿Cuál NO es algo que encuentras en una oficina?"
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I _____________ a software developer.",
                "correct_answer": "am",
                "explanation": 'Use "am" with the pronoun "I".',
                "translations": {
                    "es": {
                        "question": "Yo _____________ un desarrollador de software."
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is many desks in the office.",
                "correct_answer": "There are many desks in the office.",
                "explanation": (
                    '"Many desks" is plural, so use "are": '
                    '"There are many desks in the office."'
                ),
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": 'Rewrite in the singular: "There are many developers in the meeting room."',
                "content": "There are many developers in the meeting room.",
                "correct_answer": "There is one developer in the meeting room.",
                "explanation": (
                    'Change "are" to "is", "many" to "one", '
                    'and use the singular noun: "developer".'
                ),
                "translations": {
                    "es": {
                        "question": (
                            "Reescribe en singular: "
                            '"There are many developers in the meeting room."'
                        )
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is the developer in the office.",
                "correct_answer": "There is a developer in the office.",
                "explanation": (
                    'Use "a" when you mention someone for the first time. '
                    '"The" is for something specific already known.'
                ),
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/go%20-%20female%20-%20arg.mp3",
                "question": "go",
                "options": {
                    "word_type": "verb",
                    "meaning": "To move or travel to a place.",
                    "example": "I go to the office every day.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ir",
                            "meaning": "Moverse o desplazarse a un lugar.",
                            "example": "Voy a la oficina todos los días.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/to%20-%20female%20-%20arg.mp3",
                "question": "to",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used to show direction or destination.",
                    "example": "I go to the office.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "a",
                            "meaning": "Usado para mostrar dirección o destino.",
                            "example": "Voy a la oficina.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I go _____ the office every day.",
                "options": {
                    "options": [
                        {"key": "a", "text": "to"},
                        {"key": "b", "text": "from"},
                        {"key": "c", "text": "across"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "to" to show movement towards a destination: "go to the office".',
                "translations": {
                    "es": {"question": "Voy _____ la oficina todos los días."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.THEORY,
                "question": "The verb: have",
                "content": (
                    '"Have" means to own or possess something.\n\n'
                    "I have / You have / We have / They have\n"
                    "He has / She has / It has\n\n"
                    "I have a computer.\n"
                    "She has two monitors.\n"
                    "We have a meeting room."
                ),
                "correct_answer": "understood",
                "options": {
                    "table": [
                        ["Subject", "Verb"],
                        ["I / You / We / They", "have"],
                        ["He / She / It", "has"],
                    ],
                    "examples": [
                        {"sentence": "I have a computer."},
                        {"sentence": "She has two monitors."},
                        {"sentence": "We have a meeting room."},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "El verbo: have",
                        "content": (
                            '"Have" significa poseer o tener algo.\n\n'
                            "I have / You have / We have / They have\n"
                            "He has / She has / It has\n\n"
                            "I have a computer.\n"
                            "She has two monitors.\n"
                            "We have a meeting room."
                        ),
                        "options": {
                            "table": [
                                ["Sujeto", "Verbo"],
                                ["I / You / We / They", "have"],
                                ["He / She / It", "has"],
                            ],
                        },
                    }
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.READING,
                "question": "Select all that are true.",
                "content": (
                    "I like going to the office because I have two monitors there. "
                    "I only have one monitor at home."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "The person has no monitors at home."},
                        {"key": "b", "text": "The person has 2 monitors at home."},
                        {
                            "key": "c",
                            "text": "The person has 2 monitors in the office.",
                        },
                    ]
                },
                "correct_answer": "c",
                "explanation": (
                    'The text says "I have two monitors there" (office) '
                    'and "I only have one monitor at home".'
                ),
                "translations": {
                    "es": {"question": "Selecciona todo lo que es verdad."},
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Sarah go to the office every day.",
                "correct_answer": "Sarah goes to the office every day.",
                "explanation": (
                    'Sarah is third person singular (she), so add -es: "go" -> "goes".'
                ),
                "translations": {},
            },
        ],
        "Your working hours": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple: daily routines",
                "content": "Use the ***present simple*** to talk about routines and habits — things you do regularly.\n\nThe verb changes depending on the subject. For ***he / she / it***, add ***-s*** or ***-es*** to the verb (e.g. start → starts, finish → finishes). For all other subjects, the verb stays the same.\n\nThere are more rules for other verbs — we will cover them in future lessons.",
                "options": {
                    "table": [
                        ["Subject", "Verb form", "Example"],
                        [
                            "I / You / We / They",
                            "start (no change)",
                            "I start work at 9am.",
                        ],
                        [
                            "He / She / It",
                            "start + s → starts",
                            "She starts work at 9am.",
                        ],
                        [
                            "He / She / It",
                            "finish + es → finishes",
                            "He finishes work at 5pm.",
                        ],
                    ],
                    "examples": [
                        {"sentence": "I start work at 9am."},
                        {"sentence": "She finishes work at 5pm."},
                        {"sentence": "We work from home on Fridays."},
                    ],
                },
                "explanation": "Add -s/-es to the verb for he/she/it in the present simple.",
                "translations": {
                    "es": {
                        "question": "Presente simple: rutinas diarias",
                        "content": "Usa el ***presente simple*** para hablar de rutinas y hábitos — cosas que haces regularmente.\n\nEl verbo cambia según el sujeto. Para ***he / she / it***, añade ***-s*** o ***-es*** al verbo (ej. start → starts, finish → finishes). Para los demás sujetos, el verbo no cambia.\n\nHay más reglas para otros verbos — las veremos en lecciones futuras.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma del verbo", "Ejemplo"],
                                [
                                    "I / You / We / They",
                                    "start (sin cambio)",
                                    "I start work at 9am.",
                                ],
                                [
                                    "He / She / It",
                                    "start + s → starts",
                                    "She starts work at 9am.",
                                ],
                                [
                                    "He / She / It",
                                    "finish + es → finishes",
                                    "He finishes work at 5pm.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/start%20-%20female%20-%20arg.mp3",
                "question": "start",
                "options": {
                    "word_type": "verb",
                    "meaning": "To begin doing something.",
                    "example": "I start work at 9am every day.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "empezar / comenzar",
                            "meaning": "Comenzar a hacer algo.",
                            "example": "I start work at 9am every day.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "question": "at",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used to say what time something happens.",
                    "example": "The meeting starts at 10am.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "a las",
                            "meaning": "Se usa para decir a qué hora ocurre algo.",
                            "example": "The meeting starts at 10am.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I start work ____ 9am.",
                "correct_answer": "at",
                "explanation": 'Use "at" before a specific time.',
                "translations": {
                    "es": {"question": "Empiezo a trabajar ____ las 9am."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/finish%20-%20female%20-%20arg.mp3",
                "question": "finish",
                "options": {
                    "word_type": "verb",
                    "meaning": "To stop or complete something.",
                    "example": "I finish work at 5pm.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "terminar / acabar",
                            "meaning": "Parar o completar algo.",
                            "example": "I finish work at 5pm.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["I", "finish", "work", "at", "5pm"]},
                "correct_answer": "I finish work at 5pm",
                "explanation": "Subject + verb + object + time expression.",
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "question": "when",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Used to ask about or refer to a time.",
                    "example": "When do you start work?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cuándo",
                            "meaning": "Se usa para preguntar sobre una hora o momento.",
                            "example": "When do you start work?",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.READING,
                "question": "When does Mark finish work?",
                "content": "Hi team, I am Mark. I come from Italy. I am the new backend developer. I start work at 9am and I finish work at 5pm. See you soon.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Mark finishes work at 9am"},
                        {"key": "b", "text": "Mark finishes work at 5pm"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Mark says "I finish work at 5pm" in his message.',
                "translations": {
                    "es": {"question": "¿Cuándo termina de trabajar Mark?"},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "I work from 9am to 5pm.",
                "correct_answer": "I work from 9am to 5pm",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/leave%20-%20female%20-%20arg.mp3",
                "question": "leave",
                "options": {
                    "word_type": "verb",
                    "meaning": "To go away from a place.",
                    "example": "I leave the office at 6pm.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "salir / marcharse",
                            "meaning": "Irse de un lugar.",
                            "example": "Salgo de la oficina a las 6pm.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I leave _____ office at 6pm.",
                "options": {
                    "options": [
                        {"key": "a", "text": "the"},
                        {"key": "b", "text": "a"},
                        {"key": "c", "text": "-"},
                    ]
                },
                "correct_answer": "a",
                "explanation": (
                    'Use "the" because "the office" is a specific place you know. '
                    'No article or "a" would be wrong here.'
                ),
                "translations": {
                    "es": {"question": "Salgo _____ oficina a las 6pm."},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/i_code_every_day_sentence%20-%20female%20-%20arg.mp3",
                "content": "I code every day.",
                "correct_answer": "I code every day.",
                "translations": {},
            },
        ],
        "My routine": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple: verbs ending in -es and -ies",
                "content": "In the present simple, ***he / she / it*** always adds ***-s*** to the verb. But some verbs need ***-es*** or change to ***-ies***.\n\n**Add -es** when the verb ends in: -sh, -ch, -x, -o, -ss (e.g. finish → finishes).\n\n**Change to -ies** when the verb ends in a consonant + -y: drop the -y and add ***-ies*** (e.g. study → studies).\n\nMore irregular verbs will be covered in future lessons.",
                "options": {
                    "table": [
                        ["Rule", "Verb", "He / She / It"],
                        ["Most verbs: add -s", "start", "starts"],
                        [
                            "Ends in -sh/-ch/-x/-o/-ss: add -es",
                            "finish",
                            "finishes",
                        ],
                        [
                            "Ends in consonant + y: drop y, add -ies",
                            "study",
                            "studies",
                        ],
                    ],
                    "examples": [
                        {"sentence": "She finishes work at 5pm."},
                        {"sentence": "He studies the error logs every morning."},
                        {"sentence": "The script runs the tests automatically."},
                    ],
                },
                "explanation": "Most verbs add -s, verbs ending in -sh/-ch/-x/-o/-ss add -es, and verbs ending in consonant + y change y to -ies.",
                "translations": {
                    "es": {
                        "question": "Presente simple: verbos que añaden -es o -ies",
                        "content": "En el presente simple, ***he / she / it*** siempre añade ***-s*** al verbo. Pero algunos verbos necesitan ***-es*** o cambian a ***-ies***.\n\n**Añade -es** cuando el verbo termina en: -sh, -ch, -x, -o, -ss (ej. finish → finishes).\n\n**Cambia a -ies** cuando el verbo termina en consonante + -y: quita la -y y añade ***-ies*** (ej. study → studies).\n\nMás verbos irregulares se verán en lecciones futuras.",
                        "options": {
                            "table": [
                                ["Regla", "Verbo", "He / She / It"],
                                ["La mayoría: añade -s", "start", "starts"],
                                [
                                    "Termina en -sh/-ch/-x/-o/-ss: añade -es",
                                    "finish",
                                    "finishes",
                                ],
                                [
                                    "Termina en consonante + y: quita y, añade -ies",
                                    "study",
                                    "studies",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "Sarah starts work at 9am. She _____ work at 5pm.",
                "correct_answer": "finishes",
                "explanation": '"Finish" ends in -sh, so he/she/it adds -es → finishes.',
                "translations": {
                    "es": {
                        "question": "Sarah empieza a trabajar a las 9am. Ella _____ a las 5pm."
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/i_finish_work_at_5pm_sentence%20-%20female%20-%20arg.mp3",
                "content": "I finish work at 5pm.",
                "correct_answer": "I finish work at 5pm.",
                "explanation": 'The sentence is: "I finish work at 5pm."',
                "translations": {},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/run%20-%20female%20-%20arg.mp3",
                "question": "run",
                "options": {
                    "word_type": "verb",
                    "meaning": "To execute a process, test, or script; also to manage or lead something.",
                    "example": "She runs the E2E tests every morning.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ejecutar / correr",
                            "meaning": "Ejecutar un proceso, prueba o script; también dirigir o gestionar algo.",
                            "example": "She runs the E2E tests every morning.",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": 'Is this sentence correct?\n\n"She runs the E2E tests. She is the QA engineer."',
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Run" ends in a consonant, so he/she/it simply adds -s → runs. The sentence is grammatically correct.',
                "translations": {
                    "es": {
                        "question": '¿Es correcta esta frase?\n\n"She runs the E2E tests. She is the QA engineer."'
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.THEORY,
                "question": "Frequency adverbs",
                "content": (
                    "Frequency adverbs say how often something happens.\n\n"
                    "They go before the main verb but after 'to be'.\n\n"
                    "I always check the code.\n"
                    "She sometimes works from home.\n"
                    "We never miss a standup."
                ),
                "correct_answer": "understood",
                "options": {
                    "table": [
                        ["Adverb", "Frequency", "Example"],
                        ["always", "100%", "I always test my code."],
                        ["usually", "~80%", "I usually start at 9am."],
                        ["sometimes", "~50%", "I sometimes work from home."],
                        ["rarely", "~20%", "She rarely misses a meeting."],
                        ["never", "0%", "We never skip the standup."],
                    ],
                    "examples": [
                        {"sentence": "I always test my code."},
                        {"sentence": "She sometimes works from home."},
                        {"sentence": "We never miss a standup."},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Adverbios de frecuencia",
                        "content": (
                            "Los adverbios de frecuencia indican con qué frecuencia ocurre algo.\n\n"
                            "Van antes del verbo principal pero después del verbo 'to be'.\n\n"
                            "I always check the code.\n"
                            "She sometimes works from home.\n"
                            "We never miss a standup."
                        ),
                        "options": {
                            "table": [
                                ["Adverbio", "Frecuencia", "Ejemplo"],
                                ["always", "100%", "I always test my code."],
                                ["usually", "~80%", "I usually start at 9am."],
                                ["sometimes", "~50%", "I sometimes work from home."],
                                ["rarely", "~20%", "She rarely misses a meeting."],
                                ["never", "0%", "We never skip the standup."],
                            ],
                        },
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "I always test the code I write.",
                "correct_answer": "I always test the code I write",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each adverb to its frequency.",
                "options": {
                    "pairs": [
                        {"left": "always", "right": "100%"},
                        {"left": "sometimes", "right": "50%"},
                        {"left": "never", "right": "0%"},
                    ]
                },
                "translations": {
                    "es": {"question": "Relaciona cada adverbio con su frecuencia."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.THEORY,
                "question": "Frequency expressions: once, twice, times",
                "content": (
                    "Use these expressions to say how many times something happens.\n\n"
                    "once a week = one time every week\n"
                    "twice a week = two times every week\n"
                    "three times a week = three times every week\n\n"
                    "I meet with my manager once a week.\n"
                    "We deploy twice a week.\n"
                    "The team has a retrospective once a month."
                ),
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "question": "Expresiones de frecuencia: once, twice, times",
                        "content": (
                            "Usa estas expresiones para decir cuántas veces ocurre algo.\n\n"
                            "once a week = una vez a la semana\n"
                            "twice a week = dos veces a la semana\n"
                            "three times a week = tres veces a la semana\n\n"
                            "I meet with my manager once a week.\n"
                            "We deploy twice a week.\n"
                            "The team has a retrospective once a month."
                        ),
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": (
                    "Once a week, I meet with my engineering manager. "
                    "We talk _____ work."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "about"},
                        {"key": "b", "text": "to"},
                        {"key": "c", "text": "from"},
                    ]
                },
                "correct_answer": "a",
                "explanation": (
                    '"Talk about" means to discuss a topic. '
                    '"Talk to" is used with a person, not a topic.'
                ),
                "translations": {
                    "es": {
                        "question": (
                            "Una vez a la semana, me reúno con mi engineering manager. "
                            "Hablamos _____ trabajo."
                        )
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": (
                    "The team _____ a meeting every day. "
                    "It is called a standup meeting."
                ),
                "options": {
                    "options": [
                        {"key": "a", "text": "have"},
                        {"key": "b", "text": "has"},
                        {"key": "c", "text": "is"},
                    ]
                },
                "correct_answer": "b",
                "explanation": (
                    '"The team" is third person singular (it), so use "has".'
                ),
                "translations": {
                    "es": {
                        "question": (
                            "El equipo _____ una reunión todos los días. "
                            "Se llama standup meeting."
                        )
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/release%20-%20female%20-%20arg.mp3",
                "question": "release",
                "options": {
                    "word_type": "noun / verb",
                    "meaning": "A new version of a product made available to users; to publish or deploy it.",
                    "example": "We have a release every two weeks.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lanzamiento / lanzar",
                            "meaning": "Una nueva versión de un producto disponible para los usuarios; publicarla o desplegarla.",
                            "example": "Tenemos un lanzamiento cada dos semanas.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/the_qas_always_find_bugs_before_the_release_sentence%20-%20female%20-%20arg.mp3",
                "content": "The QAs always find bugs before the release.",
                "correct_answer": "The QAs always find bugs before the release.",
                "translations": {},
            },
        ],
    },
    "Talking about code": {
        "Code structure": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/programming_language%20-%20female%20-%20arg.mp3",
                "question": "programming language",
                "options": {
                    "word_type": "noun",
                    "meaning": "A language used to write instructions for a computer.",
                    "example": "Python is a programming language.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lenguaje de programación",
                            "meaning": "Un lenguaje usado para escribir instrucciones para una computadora.",
                            "example": "Python es un lenguaje de programación.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.THEORY,
                "question": "Data types",
                "content": (
                    "A data type tells you what kind of value a variable holds.\n\n"
                    "boolean: True or False\n"
                    "string: text\n"
                    "integer: a whole number"
                ),
                "correct_answer": "understood",
                "options": {
                    "table": [
                        ["Type", "Description", "Example"],
                        ["boolean", "True or False", "is_logged_in = True"],
                        ["string", "Text", 'name = "Alice"'],
                        ["integer", "Whole number", "age = 25"],
                    ],
                    "examples": [
                        {"sentence": 'name = "Alice"  # string'},
                        {"sentence": "age = 25  # integer"},
                        {"sentence": "is_logged_in = True  # boolean"},
                    ],
                },
                "translations": {
                    "es": {
                        "question": "Tipos de datos",
                        "content": (
                            "Un tipo de dato indica qué tipo de valor tiene una variable.\n\n"
                            "boolean: True o False\n"
                            "string: texto\n"
                            "integer: un número entero"
                        ),
                        "options": {
                            "table": [
                                ["Tipo", "Descripción", "Ejemplo"],
                                ["boolean", "True o False", "is_logged_in = True"],
                                ["string", "Texto", 'name = "Alice"'],
                                ["integer", "Número entero", "age = 25"],
                            ],
                        },
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/variable%20-%20female%20-%20arg.mp3",
                "question": "variable",
                "options": {
                    "word_type": "noun",
                    "meaning": "A name that stores a value in your code.",
                    "example": "x = 5  # x is a variable",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "variable",
                            "meaning": "Un nombre que almacena un valor en tu código.",
                            "example": "x = 5  # x es una variable",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": 'name = "Alice". This variable _____ a string.',
                "correct_answer": "is",
                "explanation": (
                    '"This variable" is third person singular, so use "is".'
                ),
                "translations": {
                    "es": {
                        "question": 'name = "Alice". Esta variable _____ un string.'
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "x = 2. This variable is an _____.",
                "options": {
                    "options": [
                        {"key": "a", "text": "integer"},
                        {"key": "b", "text": "string"},
                        {"key": "c", "text": "list"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "x = 2 is a whole number, so its type is integer.",
                "translations": {
                    "es": {"question": "x = 2. Esta variable es un _____."},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/list%20-%20female%20-%20arg.mp3",
                "question": "list",
                "options": {
                    "word_type": "noun",
                    "meaning": "A collection of items stored in order.",
                    "example": "numbers = [1, 2, 3]  # a list of integers",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lista",
                            "meaning": "Una colección de elementos almacenados en orden.",
                            "example": "numbers = [1, 2, 3]  # una lista de enteros",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.FILL_GAP,
                "question": "[1, 2, 3] is a list of _____.",
                "correct_answer": "integers",
                "explanation": "1, 2, and 3 are whole numbers, so they are integers.",
                "translations": {
                    "es": {"question": "[1, 2, 3] es una lista de _____."},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/function%20-%20female%20-%20arg.mp3",
                "question": "function",
                "options": {
                    "word_type": "noun",
                    "meaning": "A block of code that performs a specific task and can be reused.",
                    "example": "def greet(): print('Hello!')",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "función",
                            "meaning": "Un bloque de código que realiza una tarea específica y puede reutilizarse.",
                            "example": "def greet(): print('Hello!')",
                        }
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/keyword%20-%20female%20-%20arg.mp3",
                "question": "keyword",
                "options": {
                    "word_type": "noun",
                    "meaning": "A reserved word in a programming language with a special meaning.",
                    "example": "In Python, 'def', 'return', and 'if' are keywords.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "palabra clave",
                            "meaning": "Una palabra reservada en un lenguaje de programación con un significado especial.",
                            "example": "En Python, 'def', 'return' e 'if' son palabras clave.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": 'In Python, you define a function using the _____ "def".',
                "options": {
                    "options": [
                        {"key": "a", "text": "keyword"},
                        {"key": "b", "text": "variable"},
                        {"key": "c", "text": "constant"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"def" is a keyword: a reserved word with a special meaning in Python.',
                "translations": {
                    "es": {
                        "question": 'En Python, defines una función usando la _____ "def".'
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/return_value%20-%20female%20-%20arg.mp3",
                "question": "return value",
                "options": {
                    "word_type": "noun",
                    "meaning": "The value a function sends back after it finishes running.",
                    "example": "def add(a, b): return a + b  # the return value is a + b",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "valor de retorno",
                            "meaning": "El valor que una función devuelve después de ejecutarse.",
                            "example": "def add(a, b): return a + b  # el valor de retorno es a + b",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "The sum function receives two integers and _____ one integer.",
                "options": {
                    "options": [
                        {"key": "a", "text": "returns"},
                        {"key": "b", "text": "return"},
                        {"key": "c", "text": "rejects"},
                    ]
                },
                "correct_answer": "a",
                "explanation": (
                    '"The sum function" is third person singular, so use "returns".'
                ),
                "translations": {
                    "es": {
                        "question": "La función sum recibe dos integers y _____ un integer."
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["This", "function", "returns", "an", "integer"]},
                "correct_answer": "This function returns an integer",
                "explanation": "Subject + verb + object.",
            },
        ],
        "Code organization": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/class%20-%20female%20-%20arg.mp3",
                "question": "class",
                "options": {
                    "word_type": "noun",
                    "meaning": "A blueprint for creating objects. It groups related data and functions together.",
                    "example": "class User: ...",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "clase",
                            "meaning": "Un blueprint para crear objetos. Agrupa datos y funciones relacionados.",
                            "example": "class User: ...",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/method%20-%20female%20-%20arg.mp3",
                "question": "method",
                "options": {
                    "word_type": "noun",
                    "meaning": "A function that belongs to a class.",
                    "example": "user.get_name()  # get_name is a method",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "método",
                            "meaning": "Una función que pertenece a una clase.",
                            "example": "user.get_name()  # get_name es un método",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one does NOT belong to the same group?",
                "options": {
                    "options": [
                        {"key": "a", "text": "class"},
                        {"key": "b", "text": "method"},
                        {"key": "c", "text": "function"},
                    ]
                },
                "correct_answer": "class",
                "explanation": (
                    "Method and function are both callable routines. "
                    "A class is a blueprint for objects, not a routine."
                ),
                "translations": {
                    "es": {"question": "¿Cuál NO pertenece al mismo grupo?"},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This class _____ three methods.",
                "correct_answer": "has",
                "explanation": ('"This class" is third person singular, so use "has".'),
                "translations": {
                    "es": {"question": "Esta clase _____ tres métodos."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/module%20-%20female%20-%20arg.mp3",
                "question": "module",
                "options": {
                    "word_type": "noun",
                    "meaning": "A file containing related code, such as functions and classes.",
                    "example": "The authentication module handles login and logout.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "módulo",
                            "meaning": "Un archivo que contiene código relacionado, como funciones y clases.",
                            "example": "El módulo de autenticación gestiona el login y el logout.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/refactor%20-%20female%20-%20arg.mp3",
                "question": "refactor",
                "options": {
                    "word_type": "verb",
                    "meaning": "To restructure existing code without changing what it does.",
                    "example": "We need to refactor this module — it is too complex.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "refactorizar",
                            "meaning": "Reestructurar código existente sin cambiar lo que hace.",
                            "example": "Necesitamos refactorizar este módulo, es demasiado complejo.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/lets_refactor_this_module_sentence.mp3",
                "correct_answer": "Let's refactor this module.",
                "translations": {},
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {
                    "words": ["This", "module", "handles", "the", "authentication"]
                },
                "correct_answer": "This module handles the authentication",
                "explanation": "Subject + verb + object.",
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/library%20-%20female%20-%20arg.mp3",
                "question": "library",
                "options": {
                    "word_type": "noun",
                    "meaning": "A collection of pre-written code you can use in your project.",
                    "example": "We use the requests library to make HTTP calls.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "librería / biblioteca",
                            "meaning": "Una colección de código ya escrito que puedes usar en tu proyecto.",
                            "example": "Usamos la librería requests para hacer llamadas HTTP.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {
                    "words": [
                        "This",
                        "component",
                        "depends",
                        "on",
                        "a",
                        "third-party",
                        "library",
                    ]
                },
                "correct_answer": "This component depends on a third-party library",
                "explanation": "Subject + verb + prepositional phrase.",
            },
        ],
        "Code performance": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/query%20-%20female%20-%20arg.mp3",
                "question": "query",
                "options": {
                    "word_type": "noun",
                    "meaning": "A request to get or modify data in a database.",
                    "example": "This query takes 2 seconds — it is slow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "consulta",
                            "meaning": "Una solicitud para obtener o modificar datos en una base de datos.",
                            "example": "Esta consulta tarda 2 segundos, es lenta.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/fast%20-%20female%20-%20arg.mp3",
                "question": "fast",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Taking very little time to complete.",
                    "example": "This query is fast — it runs in 10ms.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "rápido",
                            "meaning": "Que tarda muy poco tiempo en completarse.",
                            "example": "Esta consulta es rápida, se ejecuta en 10ms.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/slow%20-%20female%20-%20arg.mp3",
                "question": "slow",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Taking a long time to complete.",
                    "example": "This endpoint is slow — users are waiting.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "lento",
                            "meaning": "Que tarda mucho tiempo en completarse.",
                            "example": "Este endpoint es lento, los usuarios están esperando.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Query A _____ fast.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Query A" is singular (it), so use "is".',
                "translations": {
                    "es": {"question": "Query A _____ rápida."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/memory%20-%20female%20-%20arg.mp3",
                "question": "memory",
                "options": {
                    "word_type": "noun",
                    "meaning": "The space a program uses to store data while running.",
                    "example": "This process uses too much memory.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "memoria",
                            "meaning": "El espacio que usa un programa para almacenar datos mientras se ejecuta.",
                            "example": "Este proceso usa demasiada memoria.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/timeout%20-%20female%20-%20arg.mp3",
                "question": "timeout",
                "options": {
                    "word_type": "noun",
                    "meaning": "An error that happens when a request takes too long to complete.",
                    "example": "The query failed with a timeout error.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "timeout",
                            "meaning": "Un error que ocurre cuando una solicitud tarda demasiado en completarse.",
                            "example": "La consulta falló con un error de timeout.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/endpoint%20-%20female%20-%20arg.mp3",
                "question": "endpoint",
                "options": {
                    "word_type": "noun",
                    "meaning": "A URL in an API that accepts requests and returns data.",
                    "example": "The /users endpoint returns the list of users.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "endpoint",
                            "meaning": "Una URL en una API que acepta solicitudes y devuelve datos.",
                            "example": "El endpoint /users devuelve la lista de usuarios.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "The endpoint is _____, it gives a timeout.",
                "options": {
                    "options": [
                        {"key": "a", "text": "slow"},
                        {"key": "b", "text": "fast"},
                    ]
                },
                "correct_answer": "a",
                "explanation": "A timeout happens when something takes too long, so the endpoint is slow.",
                "translations": {
                    "es": {"question": "El endpoint es _____, da un timeout."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ three slow queries in this module.",
                "correct_answer": "are",
                "explanation": ('"Three slow queries" is plural, so use "are".'),
                "translations": {
                    "es": {"question": "Hay _____ tres queries lentas en este módulo."},
                },
            },
        ],
        "Frontend": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/screen%20-%20female%20-%20arg.mp3",
                "question": "screen",
                "options": {
                    "word_type": "noun",
                    "meaning": "A page or view in the app.",
                    "example": "This is the login screen.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "pantalla / vista",
                            "meaning": "Una página o vista en la app.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_is_the_login_screen_sentence%20-%20female%20-%20arg.mp3",
                "content": "This is the login screen.",
                "correct_answer": "This is the login screen.",
                "translations": {},
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/broken%20-%20female%20-%20arg.mp3",
                "question": "broken",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Not working correctly.",
                    "example": "This screen is broken.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "roto / no funciona",
                            "meaning": "Que no funciona correctamente.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This screen is broken. We need ____ fix it ASAP.",
                "options": {
                    "options": [
                        {"key": "a", "text": "to"},
                        {"key": "b", "text": "-"},
                        {"key": "c", "text": "about"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "need to" before a verb: "We need to fix it."',
                "translations": {
                    "es": {
                        "question": "Esta pantalla está rota. Necesitamos ____ arreglarla ASAP.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "to"},
                                {"key": "b", "text": "-"},
                                {"key": "c", "text": "about"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/button%20-%20female%20-%20arg.mp3",
                "question": "button",
                "options": {
                    "word_type": "noun",
                    "meaning": "An element the user clicks.",
                    "example": "This button sends the form.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "botón",
                            "meaning": "Un elemento en el que el usuario hace clic.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/form%20-%20female%20-%20arg.mp3",
                "question": "form",
                "options": {
                    "word_type": "noun",
                    "meaning": "A set of fields the user fills in.",
                    "example": "This form has three fields.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "formulario",
                            "meaning": "Un conjunto de campos que el usuario rellena.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/send%20-%20female%20-%20arg.mp3",
                "question": "send",
                "options": {
                    "word_type": "verb",
                    "meaning": "To transmit data, a message, or a form.",
                    "example": "This button sends the form.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "enviar",
                            "meaning": "Transmitir datos, un mensaje o un formulario.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This button _____ the form.",
                "correct_answer": "sends",
                "explanation": 'Use "sends" (third person singular present) because the subject is "this button".',
                "translations": {
                    "es": {"question": "Este botón _____ el formulario."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/flow%20-%20female%20-%20arg.mp3",
                "question": "flow",
                "options": {
                    "word_type": "noun",
                    "meaning": "A sequence of screens the user goes through.",
                    "example": "This is the checkout flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "flujo",
                            "meaning": "Una secuencia de pantallas por las que pasa el usuario.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/click%20-%20female%20-%20arg.mp3",
                "question": "click",
                "options": {
                    "word_type": "verb",
                    "meaning": "To press a button or link on screen.",
                    "example": "Click the button to continue.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "hacer clic / clickear",
                            "meaning": "Pulsar un botón o enlace en pantalla.",
                        }
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "When you ____ the buy button, it starts the checkout flow.",
                "options": {
                    "options": [
                        {"key": "a", "text": "click"},
                        {"key": "b", "text": "see"},
                        {"key": "c", "text": "type"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'You "click" a button to trigger an action.',
                "translations": {
                    "es": {
                        "question": "Cuando ____ el botón de compra, comienza el flujo de checkout.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "click"},
                                {"key": "b", "text": "see"},
                                {"key": "c", "text": "type"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/modal%20-%20female%20-%20arg.mp3",
                "question": "modal",
                "options": {
                    "word_type": "noun",
                    "meaning": "A window that appears on top of the screen.",
                    "example": "This modal shows the user profile.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "modal",
                            "meaning": "Una ventana que aparece encima de la pantalla.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This modal _____ the user profile.",
                "correct_answer": "shows",
                "explanation": 'Use "shows" (third person singular present) because the subject is "this modal".',
                "translations": {
                    "es": {"question": "Este modal _____ el perfil del usuario."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/navigation%20-%20female%20-%20arg.mp3",
                "question": "navigation",
                "options": {
                    "word_type": "noun",
                    "meaning": "Links that help users move between screens.",
                    "example": "This is the main navigation.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "navegación",
                            "meaning": "Vínculos que ayudan a los usuarios a moverse entre pantallas.",
                        }
                    },
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/mandatory%20-%20female%20-%20arg.mp3",
                "question": "mandatory",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Required. You must complete it.",
                    "example": "Email is a mandatory field.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "obligatorio",
                            "meaning": "Requerido. Debes completarlo.",
                        }
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/optional%20-%20female%20-%20arg.mp3",
                "question": "optional",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Not required. You can leave it empty.",
                    "example": "Phone number is an optional field.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "opcional",
                            "meaning": "No requerido. Puedes dejarlo vacío.",
                        }
                    },
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.READING,
                "question": "Do you always need to complete all fields in a form?",
                "content": "In a form there are mandatory and optional fields. Mandatory fields need to be completed while optional fields can be incomplete.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "Optional fields can be left incomplete, so you do not always need to fill in every field.",
                "translations": {
                    "es": {
                        "question": "¿Siempre necesitas completar todos los campos de un formulario?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Sí"},
                                {"key": "b", "text": "No"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder the words to make a correct sentence:",
                "options": {
                    "words": ["shows", "this", "the", "button", "user", "profile"]
                },
                "correct_answer": "This button shows the user profile.",
                "translations": {
                    "es": {
                        "question": "Reordena las palabras para formar una oración correcta:"
                    },
                },
            },
        ],
        "Code punctuation": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": "Symbols in programming",
                "content": "Every character in code has a name in English. Knowing these names lets you read code out loud, follow code reviews, and understand documentation.\n\n| Symbol | Name |\n|--------|------|\n| `{}` | curly braces |\n| `[]` | square brackets |\n| `()` | parentheses |\n| `;` | semicolon |\n| `:` | colon |\n| `.` | dot |\n| `,` | comma |\n| `_` | underscore |",
                "options": {
                    "examples": [
                        {
                            "sentence": "The function body goes inside curly braces `{}`.",
                            "note": "Curly braces are one of the most common symbols in programming.",
                        }
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Símbolos en programación",
                        "content": "Cada carácter en el código tiene un nombre en inglés. Conocer estos nombres te permite leer código en voz alta, seguir code reviews y entender documentación.\n\n| Símbolo | Nombre |\n|---------|--------|\n| `{}` | curly braces |\n| `[]` | square brackets |\n| `()` | parentheses |\n| `;` | semicolon |\n| `:` | colon |\n| `.` | dot |\n| `,` | comma |\n| `_` | underscore |",
                    }
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each symbol to its English name.",
                "options": {
                    "pairs": [
                        {"left": "{ }", "right": "curly braces"},
                        {"left": "[ ]", "right": "square brackets"},
                        {"left": "( )", "right": "parentheses"},
                        {"left": ";", "right": "semicolon"},
                        {"left": ":", "right": "colon"},
                        {"left": "_", "right": "underscore"},
                    ]
                },
                "translations": {
                    "es": {"question": "Une cada símbolo con su nombre en inglés."}
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.THEORY,
                "question": "More symbols",
                "content": "These symbols appear constantly in code. Knowing their names helps you communicate clearly with your team.\n\n| Symbol | Name |\n|--------|------|\n| `*` | asterisk |\n| `&` | ampersand |\n| `|` | pipe |\n| `#` | hash |\n| `@` | at sign |\n| `/` | forward slash |\n| `\\` | backslash |\n| `!` | exclamation mark |",
                "options": {
                    "examples": [
                        {
                            "sentence": "In Python, use `#` to write a comment: `# This is a comment`.",
                            "note": "The hash symbol starts a comment in Python, Ruby, and shell scripts.",
                        }
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Más símbolos",
                        "content": "Estos símbolos aparecen constantemente en el código. Conocer sus nombres te ayuda a comunicarte con claridad con tu equipo.\n\n| Símbolo | Nombre |\n|---------|--------|\n| `*` | asterisk |\n| `&` | ampersand |\n| `|` | pipe |\n| `#` | hash |\n| `@` | at sign |\n| `/` | forward slash |\n| `\\` | backslash |\n| `!` | exclamation mark |",
                    }
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each symbol to its English name: operators and special characters.",
                "options": {
                    "pairs": [
                        {"left": "*", "right": "asterisk"},
                        {"left": "&", "right": "ampersand"},
                        {"left": "|", "right": "pipe"},
                        {"left": "#", "right": "hash"},
                        {"left": "@", "right": "at sign"},
                        {"left": "!", "right": "exclamation mark"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Une cada símbolo con su nombre en inglés: operadores y caracteres especiales."
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.THEORY,
                "question": "Quotes and slashes",
                "content": "| Symbol | Name |\n|--------|------|\n| `\"` | double quote |\n| `'` | single quote |\n| `` ` `` | backtick |\n| `/` | forward slash |\n| `\\\\` | backslash |\n| `<` | less-than sign |\n| `>` | greater-than sign |\n| `=` | equals sign |",
                "options": {"examples": []},
                "translations": {
                    "es": {
                        "question": "Comillas y barras",
                        "content": "| Símbolo | Nombre |\n|---------|--------|\n| `\"` | double quote |\n| `'` | single quote |\n| `` ` `` | backtick |\n| `/` | forward slash |\n| `\\\\` | backslash |\n| `<` | less-than sign |\n| `>` | greater-than sign |\n| `=` | equals sign |",
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each symbol to its English name: quotes and slashes.",
                "options": {
                    "pairs": [
                        {"left": '"', "right": "double quote"},
                        {"left": "'", "right": "single quote"},
                        {"left": "`", "right": "backtick"},
                        {"left": "/", "right": "forward slash"},
                        {"left": "\\", "right": "backslash"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Une cada símbolo con su nombre en inglés: comillas y barras."
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each symbol to its English name: comparison and arithmetic.",
                "options": {
                    "pairs": [
                        {"left": "<", "right": "less-than sign"},
                        {"left": ">", "right": "greater-than sign"},
                        {"left": "=", "right": "equals sign"},
                        {"left": "+", "right": "plus sign"},
                        {"left": "-", "right": "hyphen"},
                        {"left": "%", "right": "percent sign"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Une cada símbolo con su nombre en inglés: comparación y aritmética."
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each symbol to its English name: punctuation and remaining symbols.",
                "options": {
                    "pairs": [
                        {"left": ".", "right": "dot"},
                        {"left": ",", "right": "comma"},
                        {"left": "?", "right": "question mark"},
                        {"left": "$", "right": "dollar sign"},
                        {"left": "^", "right": "caret"},
                        {"left": "~", "right": "tilde"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Une cada símbolo con su nombre en inglés: puntuación y símbolos restantes."
                    }
                },
            },
        ],
    },
    "Daily standup": {
        "Blockers": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/blocker%20-%20female%20-%20arg.mp3",
                "question": "blocker",
                "options": {
                    "word_type": "noun",
                    "meaning": "Something that stops you from progressing with your work.",
                    "example": "There is one blocker — I cannot access the database.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "bloqueo / impedimento",
                            "meaning": "Algo que te impide avanzar en tu trabajo.",
                            "example": "There is one blocker — I cannot access the database.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT describe an action?",
                "options": {
                    "options": [
                        {"key": "a", "text": "finish"},
                        {"key": "b", "text": "start"},
                        {"key": "c", "text": "blocker"},
                    ]
                },
                "correct_answer": "blocker",
                "explanation": '"Finish" and "start" are verbs (actions). "Blocker" is a noun — it is a thing, not an action.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO describe una acción?"},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.THEORY,
                "question": "There is",
                "content": 'Use ***there is*** to say that something exists or is present. It is used with ***singular*** nouns (one thing).\n\n"There is" can be shortened to ***there\'s*** in spoken English.',
                "options": {
                    "table": [
                        ["Form", "Use", "Example"],
                        ["There is", "One thing exists", "There is one blocker."],
                        [
                            "There's",
                            "Informal / spoken",
                            "There's a problem with my code.",
                        ],
                    ],
                    "examples": [
                        {"sentence": "There is one blocker today."},
                        {"sentence": "There's a bug in the login flow."},
                    ],
                },
                "explanation": 'Use "there is" (or "there\'s") when talking about one thing that exists.',
                "translations": {
                    "es": {
                        "question": "There is (Hay)",
                        "content": 'Usa ***there is*** para decir que algo existe o está presente. Se usa con sustantivos ***singulares*** (una cosa).\n\n"There is" puede acortarse a ***there\'s*** en el inglés hablado.',
                        "options": {
                            "table": [
                                ["Forma", "Uso", "Ejemplo"],
                                [
                                    "There is",
                                    "Existe una cosa",
                                    "There is one blocker.",
                                ],
                                [
                                    "There's",
                                    "Informal / hablado",
                                    "There's a problem with my code.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There ___ one blocker.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "be"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "there is" with a singular noun. "One blocker" is singular.',
                "translations": {
                    "es": {"question": "There ___ one blocker."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.THEORY,
                "question": "Plurals: adding -s and -es",
                "content": "To talk about more than one thing in English, add ***-s*** or ***-es*** to the noun.\n\n**Add -s** to most nouns (e.g. blocker → blockers).\n\n**Add -es** when the noun ends in -s, -sh, -ch, -x, or -o (e.g. branch → branches).\n\nMore irregular plurals will be covered in future lessons.",
                "options": {
                    "table": [
                        ["Singular", "Plural", "Rule"],
                        ["blocker", "blockers", "add -s"],
                        ["problem", "problems", "add -s"],
                        ["branch", "branches", "ends in -ch: add -es"],
                    ],
                    "examples": [
                        {"sentence": "There is one blocker."},
                        {"sentence": "There are two blockers."},
                        {"sentence": "I pushed three branches today."},
                    ],
                },
                "explanation": "Add -s to most nouns, and -es to nouns ending in -s, -sh, -ch, -x, or -o.",
                "translations": {
                    "es": {
                        "question": "Plurales: añadir -s y -es",
                        "content": "Para hablar de más de una cosa en inglés, añade ***-s*** o ***-es*** al sustantivo.\n\n**Añade -s** a la mayoría de los sustantivos (ej. blocker → blockers).\n\n**Añade -es** cuando el sustantivo termina en -s, -sh, -ch, -x o -o (ej. branch → branches).\n\nMás plurales irregulares se verán en lecciones futuras.",
                        "options": {
                            "table": [
                                ["Singular", "Plural", "Regla"],
                                ["blocker", "blockers", "añadir -s"],
                                ["problem", "problems", "añadir -s"],
                                [
                                    "branch",
                                    "branches",
                                    "termina en -ch: añadir -es",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "1 problem, 2 ______.",
                "correct_answer": "problems",
                "explanation": 'Add -s to "problem" to make the plural: problems.',
                "translations": {
                    "es": {"question": "1 problem, 2 ______."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.THEORY,
                "question": "There are",
                "content": "Use ***there are*** to say that more than one thing exists or is present. It is used with ***plural*** nouns.",
                "options": {
                    "table": [
                        ["Form", "Use", "Example"],
                        [
                            "There is",
                            "One thing (singular)",
                            "There is one blocker.",
                        ],
                        [
                            "There are",
                            "More than one (plural)",
                            "There are two blockers.",
                        ],
                    ],
                    "examples": [
                        {"sentence": "There are three blockers today."},
                        {"sentence": "There are no problems with the build."},
                    ],
                },
                "explanation": 'Use "there is" for one thing and "there are" for more than one.',
                "translations": {
                    "es": {
                        "question": "There are (Hay)",
                        "content": "Usa ***there are*** para decir que existen más de una cosa o están presentes. Se usa con sustantivos en ***plural***.",
                        "options": {
                            "table": [
                                ["Forma", "Uso", "Ejemplo"],
                                [
                                    "There is",
                                    "Una cosa (singular)",
                                    "There is one blocker.",
                                ],
                                [
                                    "There are",
                                    "Más de una (plural)",
                                    "There are two blockers.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/somebody%20-%20female%20-%20arg.mp3",
                "question": "somebody",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "An unknown or unspecified person.",
                    "example": "Can somebody help me with this bug?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "alguien",
                            "meaning": "Una persona desconocida o no especificada.",
                            "example": "Can somebody help me with this bug?",
                        }
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/can%20-%20female%20-%20arg.mp3",
                "question": "can",
                "options": {
                    "word_type": "modal verb",
                    "meaning": "Used to ask for or offer help, or to say that something is possible.",
                    "example": "Can somebody help me?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "poder",
                            "meaning": "Se usa para pedir o ofrecer ayuda, o para decir que algo es posible.",
                            "example": "Can somebody help me?",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.READING,
                "question": "Does the team member need help?",
                "content": "Hi team, there is one blocker. My code does not work. Can somebody help me?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The team member says "Can somebody help me?" — they are asking for help.',
                "translations": {
                    "es": {"question": "¿El miembro del equipo necesita ayuda?"},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_is_one_blocker_sentence.mp3",
                "correct_answer": "There is one blocker.",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There are one blocker.",
                "correct_answer": "There is one blocker.",
                "explanation": '"One blocker" is singular, so use "there is", not "there are".',
                "translations": {},
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ two blockers today.",
                "correct_answer": "are",
                "explanation": '"Two blockers" is plural, so use "there are".',
                "translations": {
                    "es": {"question": "There _____ two blockers hoy."},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_are_two_blockers_today_sentence%20-%20female%20-%20arg.mp3",
                "content": "There are two blockers today.",
                "correct_answer": "There are two blockers today.",
                "translations": {},
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/backlog%20-%20female%20-%20arg.mp3",
                "question": "backlog",
                "options": {
                    "word_type": "noun",
                    "meaning": "A list of tasks or features to be done.",
                    "example": "I have three items in my backlog.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "backlog",
                            "meaning": "Una lista de tareas o funcionalidades pendientes.",
                        }
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/i_have_three_items_in_my_backlog_sentence%20-%20female%20-%20arg.mp3",
                "content": "I have three items in my backlog.",
                "correct_answer": "I have three items in my backlog.",
                "translations": {},
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.FILL_GAP,
                "question": "I have two items in my _____.",
                "correct_answer": "backlog",
                "explanation": 'A "backlog" is the list of pending tasks.',
                "translations": {
                    "es": {"question": "Tengo dos elementos en mi _____."},
                },
            },
        ],
        "No blockers": [
            {
                "order_index": 1.0,
                "type": ExerciseType.THEORY,
                "question": 'Negative with "there is / there are"',
                "content": "To make a negative sentence with ***there is*** or ***there are***, add ***no*** after the verb.\n\nYou can also use ***not any*** instead of ***no*** — both are correct.",
                "options": {
                    "table": [
                        ["Positive", "Negative"],
                        ["There is one blocker.", "There is no blocker."],
                        ["There are two blockers.", "There are no blockers."],
                        ["There are some problems.", "There are not any problems."],
                    ],
                    "examples": [
                        {"sentence": "There is no blocker today."},
                        {"sentence": "There are no problems with the deployment."},
                    ],
                },
                "explanation": 'Use "there is no" or "there are no" to say something does not exist.',
                "translations": {
                    "es": {
                        "question": 'Negativo con "there is / there are"',
                        "content": "Para hacer una frase negativa con ***there is*** o ***there are***, añade ***no*** después del verbo.\n\nTambién puedes usar ***not any*** en lugar de ***no*** — ambas son correctas.",
                        "options": {
                            "table": [
                                ["Positivo", "Negativo"],
                                ["There is one blocker.", "There is no blocker."],
                                [
                                    "There are two blockers.",
                                    "There are no blockers.",
                                ],
                                [
                                    "There are some problems.",
                                    "There are not any problems.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There ___ no blockers.",
                "options": {
                    "options": [
                        {"key": "a", "text": "are"},
                        {"key": "b", "text": "is"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Blockers" is plural, so use "there are".',
                "translations": {
                    "es": {"question": "There ___ no blockers."},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "There are ___ blockers.",
                "correct_answer": "no",
                "explanation": 'Use "no" after "there are" to make a negative sentence.',
                "translations": {
                    "es": {"question": "There are ___ blockers."},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["There", "are", "no", "blockers"]},
                "correct_answer": "There are no blockers",
                "explanation": "The correct order is: There + are + no + blockers.",
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT describe an obstacle or issue?",
                "options": {
                    "options": [
                        {"key": "a", "text": "blocker"},
                        {"key": "b", "text": "problem"},
                        {"key": "c", "text": "work"},
                    ]
                },
                "correct_answer": "work",
                "explanation": '"Blocker" and "problem" are both obstacles. "Work" is what you do — it is not an obstacle.',
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO describe un obstáculo o problema?"
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/everything%20-%20female%20-%20arg.mp3",
                "question": "everything",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "All things; used to say that all is fine or complete.",
                    "example": "Everything works — no blockers today.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "todo",
                            "meaning": "Todas las cosas; se usa para decir que todo está bien o completo.",
                            "example": "Everything works — no blockers today.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.READING,
                "question": "Are there blockers?",
                "content": "Hi team, everything works. There are no blockers.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The message says "There are no blockers."',
                "translations": {
                    "es": {"question": "¿Hay bloqueos?"},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_are_no_blockers_sentence.mp3",
                "correct_answer": "There are no blockers.",
                "translations": {},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is no blockers.",
                "correct_answer": "There are no blockers.",
                "explanation": '"Blockers" is plural, so use "there are", not "there is".',
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "Everything is fine. There are no blockers today.",
                "correct_answer": "Everything is fine. There are no blockers today.",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Everything _____ fine. There are no blockers.",
                "correct_answer": "is",
                "explanation": '"Everything" is singular (it), so use "is".',
                "translations": {
                    "es": {"question": "Everything _____ bien. There are no blockers."},
                },
            },
        ],
        "Help!": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/help%20-%20female%20-%20arg.mp3",
                "question": "help",
                "options": {
                    "word_type": "verb / noun",
                    "meaning": "To assist someone; or the assistance given.",
                    "example": "Can you help me with this bug?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "ayudar / ayuda",
                            "meaning": "Asistir a alguien; o la asistencia prestada.",
                            "example": "Can you help me with this bug?",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/problem%20-%20female%20-%20arg.mp3",
                "question": "problem",
                "options": {
                    "word_type": "noun",
                    "meaning": "A situation that is difficult or causes trouble.",
                    "example": "I have a problem with my tests.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "problema",
                            "meaning": "Una situación difícil o que causa problemas.",
                            "example": "I have a problem with my tests.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.THEORY,
                "question": "Present simple questions with do / does",
                "content": "To form a yes/no question in the present simple, use ***do*** or ***does*** before the subject.\n\nUse ***do*** with I, you, we, they.\nUse ***does*** with he, she, it — and the main verb has NO -s.\n\nThis is different from statements, where he/she/it adds -s to the verb.",
                "options": {
                    "table": [
                        ["Subject", "Question form", "Example"],
                        [
                            "I / You / We / They",
                            "Do + subject + verb",
                            "Do you need help?",
                        ],
                        [
                            "He / She / It",
                            "Does + subject + verb (no -s)",
                            "Does she need help?",
                        ],
                    ],
                    "examples": [
                        {"sentence": "Do you have a blocker?"},
                        {"sentence": "Does he work on the backend?"},
                        {"sentence": "Do they know about the bug?"},
                    ],
                },
                "explanation": 'Use "do" or "does" to form present simple questions. With "does", the verb loses its -s.',
                "translations": {
                    "es": {
                        "question": "Preguntas en presente simple con do / does",
                        "content": "Para formar una pregunta de sí/no en presente simple, usa ***do*** o ***does*** antes del sujeto.\n\nUsa ***do*** con I, you, we, they.\nUsa ***does*** con he, she, it — y el verbo principal NO lleva -s.\n\nEsto es diferente de las afirmaciones, donde he/she/it añade -s al verbo.",
                        "options": {
                            "table": [
                                ["Sujeto", "Forma de pregunta", "Ejemplo"],
                                [
                                    "I / You / We / They",
                                    "Do + sujeto + verbo",
                                    "Do you need help?",
                                ],
                                [
                                    "He / She / It",
                                    "Does + sujeto + verbo (sin -s)",
                                    "Does she need help?",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "___ you help me?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Do"},
                        {"key": "b", "text": "Does"},
                        {"key": "c", "text": "Are"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "Do" with "you" to form a present simple question.',
                "translations": {
                    "es": {"question": "___ you help me?"},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I have a ___.",
                "options": {
                    "options": [
                        {"key": "a", "text": "problem"},
                        {"key": "b", "text": "idea"},
                        {"key": "c", "text": "work"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"I have a problem" means you are experiencing a difficulty.',
                "translations": {
                    "es": {"question": "I have a ___."},
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["Can", "you", "help", "me"]},
                "correct_answer": "Can you help me",
                "explanation": '"Can you help me?" is a polite request for assistance.',
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.READING,
                "question": "Does the person ask for help?",
                "content": "Hi, I have a problem with my project. Can you help me?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The person says "Can you help me?" — they are asking for help.',
                "translations": {
                    "es": {"question": "¿La persona pide ayuda?"},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/can_somebody_help_me_sentence.mp3",
                "correct_answer": "Can somebody help me?",
                "translations": {},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "I have a problem. Can you help me?",
                "correct_answer": "I have a problem. Can you help me.",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Do she need help?",
                "correct_answer": "Does she need help?",
                "explanation": 'Use "does" with he/she/it. The verb loses its -s: "need", not "needs".',
                "translations": {},
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/do_you_have_a_problem_with_your_code_sentence%20-%20female%20-%20arg.mp3",
                "content": "Do you have a problem with your code?",
                "correct_answer": "Do you have a problem with your code?",
                "translations": {},
            },
        ],
        "Is there any blocker?": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/any%20-%20female%20-%20arg.mp3",
                "question": "any",
                "options": {
                    "word_type": "determiner",
                    "meaning": "Used in questions and negatives to refer to an unspecified amount or number.",
                    "example": "Are there any blockers today?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "algún / ningún",
                            "meaning": "Se usa en preguntas y frases negativas para referirse a una cantidad no especificada.",
                            "example": "Are there any blockers today?",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.THEORY,
                "question": 'Questions with "there is / there are"',
                "content": "To ask if something exists, swap the subject and verb: put ***is*** or ***are*** at the start.\n\nUse ***any*** in questions with plural nouns.",
                "options": {
                    "table": [
                        ["Statement", "Question"],
                        ["There is a blocker.", "Is there a blocker?"],
                        ["There are blockers.", "Are there any blockers?"],
                    ],
                    "examples": [
                        {"sentence": "Is there a problem with the build?"},
                        {"sentence": "Are there any blockers today?"},
                    ],
                },
                "explanation": 'Put "is" or "are" at the start to turn a "there is/are" statement into a question.',
                "translations": {
                    "es": {
                        "question": 'Preguntas con "there is / there are"',
                        "content": "Para preguntar si algo existe, intercambia el sujeto y el verbo: pon ***is*** o ***are*** al principio.\n\nUsa ***any*** en preguntas con sustantivos en plural.",
                        "options": {
                            "table": [
                                ["Afirmación", "Pregunta"],
                                ["There is a blocker.", "Is there a blocker?"],
                                ["There are blockers.", "Are there any blockers?"],
                            ],
                        },
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "___ there any blockers?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Are"},
                        {"key": "b", "text": "Is"},
                        {"key": "c", "text": "Do"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Blockers" is plural, so use "Are there any blockers?"',
                "translations": {
                    "es": {"question": "___ there any blockers?"},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Are there ___ blockers?",
                "options": {
                    "options": [
                        {"key": "a", "text": "any"},
                        {"key": "b", "text": "one"},
                        {"key": "c", "text": "be"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "any" in questions with plural nouns.',
                "translations": {
                    "es": {"question": "Are there ___ blockers?"},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["Are", "there", "any", "blockers"]},
                "correct_answer": "Are there any blockers",
                "explanation": "The correct order is: Are + there + any + blockers.",
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/question%20-%20female%20-%20arg.mp3",
                "question": "question",
                "options": {
                    "word_type": "noun",
                    "meaning": "A sentence that asks for information.",
                    "example": "Are there any blockers? — That is a question.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "pregunta",
                            "meaning": "Una oración que pide información.",
                            "example": "Are there any blockers? — That is a question.",
                        }
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT a verb?",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "question"},
                    ]
                },
                "correct_answer": "question",
                "explanation": '"Is" and "are" are forms of the verb "to be". "Question" is a noun.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO es un verbo?"},
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.READING,
                "question": "Does the person ask a question?",
                "content": "Hi team, are there any blockers today?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Yes"},
                        {"key": "b", "text": "No"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Are there any blockers today?" is a question.',
                "translations": {
                    "es": {"question": "¿La persona hace una pregunta?"},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/are_there_any_blockers_today_sentence.mp3",
                "correct_answer": "Are there any blockers today?",
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "Is there a problem with the build?",
                "correct_answer": "Is there a problem with the build.",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Are there some blockers?",
                "correct_answer": "Are there any blockers?",
                "explanation": 'In questions, use "any" with plural nouns, not "some".',
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/are_there_any_blockers_today_sentence%20-%20female%20-%20arg.mp3",
                "content": "Are there any blockers today?",
                "correct_answer": "Are there any blockers today?",
                "translations": {},
            },
        ],
        "Asking for help": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/need%20-%20female%20-%20arg.mp3",
                "question": "need",
                "options": {
                    "word_type": "verb",
                    "meaning": "To require something; to not be able to continue without it.",
                    "example": "I need help with this error.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "necesitar",
                            "meaning": "Requerir algo; no poder continuar sin ello.",
                            "example": "I need help with this error.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I ___ help.",
                "options": {
                    "options": [
                        {"key": "a", "text": "need"},
                        {"key": "b", "text": "needs"},
                        {"key": "c", "text": "needing"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'With "I", use the base form of the verb: need (not needs).',
                "translations": {
                    "es": {"question": "I ___ help."},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "She ___ help.",
                "correct_answer": "needs",
                "explanation": 'With "she", add -s to the verb: needs.',
                "translations": {
                    "es": {"question": "She ___ help."},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.REORDER_WORDS,
                "options": {"words": ["I", "need", "help"]},
                "correct_answer": "I need help",
                "explanation": "Subject + verb + object: I need help.",
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "fix",
                "options": {
                    "word_type": "verb",
                    "meaning": "To repair or solve a problem in code.",
                    "example": "Can you help me fix this bug?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "arreglar / corregir",
                            "meaning": "Reparar o resolver un problema en el código.",
                            "example": "Can you help me fix this bug?",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT about repairing or improving something?",
                "options": {
                    "options": [
                        {"key": "a", "text": "fix"},
                        {"key": "b", "text": "problem"},
                        {"key": "c", "text": "bug"},
                    ]
                },
                "correct_answer": "fix",
                "explanation": '"Problem" and "bug" are both issues. "Fix" is the action of solving them — it is not the issue itself.',
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO trata de reparar o mejorar algo?"
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/bad%20-%20female%20-%20arg.mp3",
                "question": "bad",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Of poor quality; not good.",
                    "example": "This code looks bad — we need to refactor it.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "malo / mal",
                            "meaning": "De mala calidad; no bueno.",
                            "example": "This code looks bad — we need to refactor it.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "question": "how",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Used to ask about the way something is done.",
                    "example": "Do you know how to fix it?",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cómo",
                            "meaning": "Se usa para preguntar sobre la manera en que se hace algo.",
                            "example": "Do you know how to fix it?",
                        }
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/well%20-%20female%20-%20arg.mp3",
                "question": "well",
                "options": {
                    "word_type": "adverb",
                    "meaning": "In a good or satisfactory way.",
                    "example": "The tests run well — no failures.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "bien",
                            "meaning": "De manera buena o satisfactoria.",
                            "example": "The tests run well — no failures.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.READING,
                "question": "What is true?",
                "content": 'Your colleague is at your desk and says:\n\n"The code in line 57 looks bad. Do you know how to fix it?"',
                "options": {
                    "options": [
                        {"key": "a", "text": "They need help"},
                        {"key": "b", "text": "The code in line 57 works well"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Your colleague says the code "looks bad" and asks if you know how to fix it — they need help.',
                "translations": {
                    "es": {"question": "¿Qué es verdad?"},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/i_need_help_with_this_bug_sentence.mp3",
                "correct_answer": "I need help with this bug.",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "How bad is the problem? Can you fix it?",
                "correct_answer": "How bad is the problem. Can you fix it.",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "I needs help with the deployment.",
                "correct_answer": "I need help with the deployment.",
                "explanation": '"I" does not take -s. Use "need", not "needs".',
                "translations": {},
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.LISTEN_AND_TYPE,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/she_needs_help_with_the_tests_sentence%20-%20female%20-%20arg.mp3",
                "content": "She needs help with the tests.",
                "correct_answer": "She needs help with the tests.",
                "translations": {},
            },
        ],
    },
    "Sprint review": {
        "The demo": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/sprint%20-%20female%20-%20arg.mp3",
                "question": "sprint",
                "options": {
                    "word_type": "noun",
                    "meaning": "A fixed period of time to complete a set of tasks, usually two weeks.",
                    "example": "We are in sprint 12.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "sprint",
                            "meaning": "Un periodo de tiempo fijo para completar un conjunto de tareas, normalmente dos semanas.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/demo%20-%20female%20-%20arg.mp3",
                "question": "demo",
                "options": {
                    "word_type": "noun",
                    "meaning": "A presentation where you show your work.",
                    "example": "This is the demo for sprint 12.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "demo",
                            "meaning": "Una presentación donde muestras tu trabajo.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud.",
                "content": "This feature is complete and ready for the demo.",
                "correct_answer": "This feature is complete and ready for the demo",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta."},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "question": "new",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Recently created or not seen before.",
                    "example": "This is the new login screen.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "nuevo",
                            "meaning": "Creado recientemente o no visto antes.",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This screen is _____.",
                "options": {
                    "options": [
                        {"key": "a", "text": "new"},
                        {"key": "b", "text": "old"},
                        {"key": "c", "text": "deprecated"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"New" means recently created. "Old" means the opposite. "Deprecated" means no longer supported.',
                "translations": {
                    "es": {
                        "question": "Esta pantalla es _____.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "nueva"},
                                {"key": "b", "text": "vieja"},
                                {"key": "c", "text": "deprecated"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ two new screens in this flow.",
                "correct_answer": "are",
                "explanation": '"Two new screens" is plural, so use "there are".',
                "translations": {
                    "es": {"question": "Hay _____ dos nuevas pantallas en este flujo."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/handle%20-%20female%20-%20arg.mp3",
                "question": "handle",
                "options": {
                    "word_type": "verb",
                    "meaning": "To manage or process something.",
                    "example": "This feature handles the login flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "gestionar / manejar",
                            "meaning": "Gestionar o procesar algo.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This feature _____ the login flow.",
                "options": {
                    "options": [
                        {"key": "a", "text": "handles"},
                        {"key": "b", "text": "handle"},
                        {"key": "c", "text": "handling"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The subject "this feature" is singular, so use the third person singular form "handles".',
                "translations": {
                    "es": {
                        "question": "Esta funcionalidad _____ el flujo de login.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "handles"},
                                {"key": "b", "text": "handle"},
                                {"key": "c", "text": "handling"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This button sends the form.",
                "translations": {},
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _____ three new screens.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Three new screens" is plural, so use "there are".',
                "translations": {
                    "es": {
                        "question": "Hay _____ tres nuevas pantallas.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "is"},
                                {"key": "b", "text": "are"},
                                {"key": "c", "text": "am"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_screen_is_the_new_checkout_screen_sentence%20-%20female%20-%20arg.mp3",
                "question": "This _____ is the new checkout screen.",
                "content": "This screen is the new checkout screen.",
                "correct_answer": "screen",
                "explanation": 'You hear "This screen is the new checkout screen."',
                "translations": {
                    "es": {"question": "This _____ is the new checkout screen."},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/fill_in%20-%20female%20-%20arg.mp3",
                "question": "fill in",
                "options": {
                    "word_type": "verb",
                    "meaning": "To write information in the fields of a form.",
                    "example": "Fill in the form to create an account.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "rellenar / completar",
                            "meaning": "Escribir información en los campos de un formulario.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_are_two_new_screens_in_this_flow_sentence.mp3",
                "correct_answer": "There are two new screens in this flow.",
                "translations": {},
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each element with its action.",
                "options": {
                    "pairs": [
                        {"left": "button", "right": "clicks"},
                        {"left": "form", "right": "fills in"},
                        {"left": "modal", "right": "appears on top"},
                        {"left": "navigation", "right": "moves between screens"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada elemento con su acción."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_is_the_navigation_menu_sentence.mp3",
                "correct_answer": "This is the navigation menu.",
                "translations": {},
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: modal",
                "content": "This modal shows the user profile.",
                "correct_answer": "This modal shows the user profile",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: modal"},
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is two new screens in this flow.",
                "correct_answer": "There are two new screens in this flow.",
                "explanation": '"Two new screens" is plural, so use "there are", not "there is".',
                "translations": {},
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.VOCABULARY,
                "question": "release",
                "options": {
                    "word_type": "noun",
                    "meaning": "A new version of the product.",
                    "example": "This is the sprint 12 release.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "release / versión",
                            "meaning": "Una nueva versión del producto.",
                        }
                    },
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is new two features in this release.",
                "correct_answer": "There are two new features in this release.",
                "explanation": '"Two new features" is plural, so use "there are". The adjective "new" comes before the noun "features".',
                "translations": {},
            },
            {
                "order_index": 20.0,
                "type": ExerciseType.READING,
                "question": "How many new screens are there?",
                "content": "This is the demo for sprint 12. There are three new screens in this release. This is the login screen. It has a form with two fields. One is mandatory, the other one is optional. This button sends the form. There is also a new modal. This modal shows the user profile. The navigation is on the left.",
                "options": {
                    "options": [
                        {"key": "a", "text": "12"},
                        {"key": "b", "text": "3"},
                        {"key": "c", "text": "2"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The text says "There are three new screens in this release."',
                "translations": {
                    "es": {
                        "question": "¿Cuántas pantallas nuevas hay?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "12"},
                                {"key": "b", "text": "3"},
                                {"key": "c", "text": "2"},
                            ]
                        },
                    }
                },
            },
        ],
        "The new features": [
            {
                "order_index": 1.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_is_a_new_notification_feature_sentence.mp3",
                "correct_answer": "This is a new notification feature.",
                "translations": {},
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _____ two new features in this release.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Two new features" is plural, so use "there are".',
                "translations": {
                    "es": {
                        "question": "Hay _____ dos nuevas funcionalidades en esta versión.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "is"},
                                {"key": "b", "text": "are"},
                                {"key": "c", "text": "am"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/update%20-%20female%20-%20arg.mp3",
                "question": "update",
                "options": {
                    "word_type": "noun",
                    "meaning": "A change to an existing feature.",
                    "example": "This update is for the payment flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "actualización",
                            "meaning": "Un cambio en una funcionalidad existente.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/version%20-%20female%20-%20arg.mp3",
                "question": "version",
                "options": {
                    "word_type": "noun",
                    "meaning": "A specific iteration of the product.",
                    "example": "This is version 2.0.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "versión",
                            "meaning": "Una iteración específica del producto.",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/improvement%20-%20female%20-%20arg.mp3",
                "question": "improvement",
                "options": {
                    "word_type": "noun",
                    "meaning": "A change that makes something better.",
                    "example": "This is an improvement to the login screen.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "mejora",
                            "meaning": "Un cambio que hace algo mejor.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This update _____ the notification system.",
                "options": {
                    "options": [
                        {"key": "a", "text": "improves"},
                        {"key": "b", "text": "improve"},
                        {"key": "c", "text": "improving"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The subject "this update" is singular, so use "improves".',
                "translations": {
                    "es": {
                        "question": "Esta actualización _____ el sistema de notificaciones.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "improves"},
                                {"key": "b", "text": "improve"},
                                {"key": "c", "text": "improving"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_are_two_improvements_in_this_release_sentence.mp3",
                "correct_answer": "There are two improvements in this release.",
                "translations": {},
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/integration%20-%20female%20-%20arg.mp3",
                "question": "integration",
                "options": {
                    "word_type": "noun",
                    "meaning": "A connection between two systems.",
                    "example": "There is a new Stripe integration.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "integración",
                            "meaning": "Una conexión entre dos sistemas.",
                        }
                    },
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ a new Stripe integration.",
                "correct_answer": "is",
                "explanation": '"A new Stripe integration" is singular, so use "there is".',
                "translations": {
                    "es": {"question": "Hay _____ una nueva integración con Stripe."},
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence:",
                "options": {
                    "words": [
                        "improves",
                        "this",
                        "the",
                        "integration",
                        "payment",
                        "flow",
                    ]
                },
                "correct_answer": "This integration improves the payment flow.",
                "translations": {
                    "es": {"question": "Reordena para formar una oración correcta:"},
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/admin%20-%20female%20-%20arg.mp3",
                "question": "admin",
                "options": {
                    "word_type": "noun",
                    "meaning": "A user with full access.",
                    "example": "This screen is for the admin.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "admin / administrador",
                            "meaning": "Un usuario con acceso completo.",
                        }
                    },
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/notification%20-%20female%20-%20arg.mp3",
                "question": "notification",
                "options": {
                    "word_type": "noun",
                    "meaning": "A message that alerts the user.",
                    "example": "This notification is for admin users.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "notificación",
                            "meaning": "Un mensaje que avisa al usuario.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/permission%20-%20female%20-%20arg.mp3",
                "question": "permission",
                "options": {
                    "word_type": "noun",
                    "meaning": "Access rights for a user role.",
                    "example": "This permission is for admin users only.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "permiso",
                            "meaning": "Derechos de acceso para un rol de usuario.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.FILL_GAP,
                "question": "These _____ the new admin permissions.",
                "correct_answer": "are",
                "explanation": '"These" refers to multiple permissions (plural), so use "are".',
                "translations": {
                    "es": {"question": "Estos _____ los nuevos permisos de admin."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "correct_answer": "This permission is for admin users only.",
                "translations": {},
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.READING,
                "question": "Who are the notifications for?",
                "content": "This is the sprint 13 release notes. There are two new features in this version. This is a new notification system. It sends alerts to admin users. There is also a new Stripe integration. This integration improves the payment flow. There are three new permissions in this update. These permissions are for admin users only.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Admin users"},
                        {"key": "b", "text": "Stripe users"},
                        {"key": "c", "text": "All users"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "It sends alerts to admin users."',
                "translations": {
                    "es": {
                        "question": "¿Para quién son las notificaciones?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Usuarios admin"},
                                {"key": "b", "text": "Usuarios de Stripe"},
                                {"key": "c", "text": "Todos los usuarios"},
                            ]
                        },
                    }
                },
            },
        ],
        "What is ready and what is not": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/ready%20-%20female%20-%20arg.mp3",
                "question": "ready",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Complete and available.",
                    "example": "This feature is ready.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "listo",
                            "meaning": "Completo y disponible.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a negative sentence:",
                "options": {"words": ["not", "this", "is", "feature", "ready"]},
                "correct_answer": "This feature is not ready.",
                "translations": {
                    "es": {"question": "Reordena para formar una oración negativa:"},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This feature _____ ready for the demo.",
                "correct_answer": "is",
                "explanation": '"This feature" is singular, so use "is".',
                "translations": {
                    "es": {"question": "Esta funcionalidad _____ lista para la demo."},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_story_is_ready_for_review_sentence%20-%20female%20-%20arg.mp3",
                "question": "This story is _____ for review.",
                "content": "This story is ready for review.",
                "correct_answer": "ready",
                "explanation": 'You hear "This story is ready for review."',
                "translations": {
                    "es": {"question": "This story is _____ for review."},
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/in_progress%20-%20female%20-%20arg.mp3",
                "question": "in progress",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Currently being worked on.",
                    "example": "This task is in progress.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "en progreso",
                            "meaning": "Actualmente en desarrollo.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: in progress",
                "options": {
                    "words": ["in", "there", "stories", "are", "progress", "two"]
                },
                "correct_answer": "There are two stories in progress.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: in progress"
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/these_two_stories_are_in_progress_sentence.mp3",
                "correct_answer": "These two stories are in progress.",
                "translations": {},
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.FILL_GAP,
                "question": "There _____ two stories still in progress.",
                "correct_answer": "are",
                "explanation": '"Two stories" is plural, so use "there are".',
                "translations": {
                    "es": {"question": "Hay _____ dos historias todavía en progreso."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/blocked%20-%20female%20-%20arg.mp3",
                "question": "blocked",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Cannot continue due to a problem.",
                    "example": "This story is blocked.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "bloqueado",
                            "meaning": "No puede continuar por un problema.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _____ one blocked task.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "be"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"One blocked task" is singular, so use "there is".',
                "translations": {
                    "es": {
                        "question": "Hay _____ una tarea bloqueada.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "is"},
                                {"key": "b", "text": "are"},
                                {"key": "c", "text": "be"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_task_is_blocked_sentence.mp3",
                "correct_answer": "This task is blocked.",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/pending%20-%20female%20-%20arg.mp3",
                "question": "pending",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Waiting to start or be approved.",
                    "example": "This ticket is pending.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "pendiente",
                            "meaning": "Esperando para empezar o ser aprobado.",
                        }
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/complete%20-%20female%20-%20arg.mp3",
                "question": "complete",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Finished.",
                    "example": "This story is complete.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "completo / terminado",
                            "meaning": "Finalizado.",
                        }
                    },
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "These stories _____ complete.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"These stories" is plural, so use "are".',
                "translations": {
                    "es": {
                        "question": "Estas historias _____ completas.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "is"},
                                {"key": "b", "text": "are"},
                                {"key": "c", "text": "am"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.VOCABULARY,
                "question": "backlog",
                "options": {
                    "word_type": "noun",
                    "meaning": "Tasks not yet in a sprint.",
                    "example": "This ticket is in the backlog.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "backlog",
                            "meaning": "Tareas que aún no están en un sprint.",
                        }
                    },
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is two stories in progress.",
                "correct_answer": "There are two stories in progress.",
                "explanation": '"Two stories" is plural, so use "there are", not "there is".',
                "translations": {},
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each status with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "ready", "right": "complete"},
                        {"left": "blocked", "right": "cannot continue"},
                        {"left": "pending", "right": "waiting"},
                        {"left": "in progress", "right": "being worked on"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada estado con su significado."},
                },
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.READING,
                "question": "How many stories are complete?",
                "content": "This is the sprint 14 review. There are eight stories in this sprint. Three stories are complete and ready for the demo. There are two stories still in progress. This task is blocked. There is a dependency on the payment team. Two tickets are not in this sprint. These tickets are in the backlog.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Three"},
                        {"key": "b", "text": "Eight"},
                        {"key": "c", "text": "Two"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "Three stories are complete and ready for the demo."',
                "translations": {
                    "es": {
                        "question": "¿Cuántas historias están completas?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Tres"},
                                {"key": "b", "text": "Ocho"},
                                {"key": "c", "text": "Dos"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 18.5,
                "type": ExerciseType.READING,
                "question": "Why is the task blocked?",
                "content": "This is the sprint 14 review. There are eight stories in this sprint. Three stories are complete and ready for the demo. There are two stories still in progress. This task is blocked. There is a dependency on the payment team. Two tickets are not in this sprint. These tickets are in the backlog.",
                "options": {
                    "options": [
                        {"key": "a", "text": "There is a missing field"},
                        {
                            "key": "b",
                            "text": "There is a dependency on the payment team",
                        },
                        {"key": "c", "text": "The sprint is over"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The text says "There is a dependency on the payment team."',
                "translations": {
                    "es": {
                        "question": "¿Por qué está bloqueada la tarea?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Hay un campo que falta"},
                                {
                                    "key": "b",
                                    "text": "Hay una dependencia del equipo de pagos",
                                },
                                {"key": "c", "text": "El sprint ha terminado"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 19.0,
                "type": ExerciseType.READING,
                "question": "Where are the two tickets that are not in this sprint?",
                "content": "This is the sprint 14 review. There are eight stories in this sprint. Three stories are complete and ready for the demo. There are two stories still in progress. This task is blocked. There is a dependency on the payment team. Two tickets are not in this sprint. These tickets are in the backlog.",
                "options": {
                    "options": [
                        {"key": "a", "text": "In the backlog"},
                        {"key": "b", "text": "In the next sprint"},
                        {"key": "c", "text": "In progress"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "These tickets are in the backlog."',
                "translations": {
                    "es": {
                        "question": "¿Dónde están los dos tickets que no están en este sprint?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "En el backlog"},
                                {"key": "b", "text": "En el siguiente sprint"},
                                {"key": "c", "text": "En progreso"},
                            ]
                        },
                    }
                },
            },
        ],
        "Talking about the user": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/user%20-%20female%20-%20arg.mp3",
                "question": "user",
                "options": {
                    "word_type": "noun",
                    "meaning": "A person who uses the application.",
                    "example": "This feature is for the user.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "usuario",
                            "meaning": "Una persona que usa la aplicación.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This feature _____ for the admin user.",
                "correct_answer": "is",
                "explanation": '"This feature" is singular, so use "is".',
                "translations": {
                    "es": {
                        "question": "Esta funcionalidad _____ para el usuario admin."
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_feature_is_for_users_with_admin_access_sentence%20-%20female%20-%20arg.mp3",
                "question": "This feature is for users with _____ access.",
                "content": "This feature is for users with admin access.",
                "correct_answer": "admin",
                "explanation": 'You hear "This feature is for users with admin access."',
                "translations": {
                    "es": {"question": "This feature is for users with _____ access."},
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: admin",
                "options": {"words": ["for", "this", "is", "the", "feature", "admin"]},
                "correct_answer": "This feature is for the admin.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: admin"
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/account%20-%20female%20-%20arg.mp3",
                "question": "account",
                "options": {
                    "word_type": "noun",
                    "meaning": "A user's profile and credentials.",
                    "example": "This screen shows the user account.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "cuenta",
                            "meaning": "El perfil y las credenciales de un usuario.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This screen _____ the user account settings.",
                "correct_answer": "shows",
                "explanation": '"This screen" is singular, so use "shows".',
                "translations": {
                    "es": {
                        "question": "Esta pantalla _____ la configuración de la cuenta del usuario."
                    },
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/access%20-%20female%20-%20arg.mp3",
                "question": "access",
                "options": {
                    "word_type": "noun",
                    "meaning": "The ability to use a feature.",
                    "example": "This feature is for users with admin access.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "acceso",
                            "meaning": "La capacidad de usar una funcionalidad.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_permission_is_not_for_guest_users_sentence.mp3",
                "correct_answer": "This permission is not for guest users.",
                "translations": {},
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each user role with its access level.",
                "options": {
                    "pairs": [
                        {"left": "admin", "right": "full access"},
                        {"left": "guest", "right": "limited access"},
                        {"left": "editor", "right": "can edit"},
                        {"left": "viewer", "right": "read only"},
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Empareja cada rol de usuario con su nivel de acceso."
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "This feature are for the admin user.",
                "correct_answer": "This feature is for the admin user.",
                "explanation": '"This feature" is singular, so use "is", not "are".',
                "translations": {},
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.READING,
                "question": "How many user types are there?",
                "content": "This application has three types of users. There is the admin, the editor, and the viewer. The admin has full access. This screen is for admin users only. The editor role has two permissions. There is a create permission and an edit permission. The viewer role has read-only access. This feature is not available for guest users.",
                "options": {
                    "options": [
                        {"key": "a", "text": "3"},
                        {"key": "b", "text": "The admin, the editor and the viewer"},
                        {"key": "c", "text": "4"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "three types of users".',
                "translations": {
                    "es": {
                        "question": "¿Cuántos tipos de usuario hay?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "3"},
                                {"key": "b", "text": "El admin, el editor y el viewer"},
                                {"key": "c", "text": "4"},
                            ]
                        },
                    }
                },
            },
        ],
        "Questions during the demo": [
            {
                "order_index": 1.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/are_there_any_questions_about_this_flow_sentence.mp3",
                "correct_answer": "Are there any questions about this flow?",
                "translations": {},
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/feedback%20-%20female%20-%20arg.mp3",
                "question": "feedback",
                "options": {
                    "word_type": "noun",
                    "meaning": "Comments or reactions from the team.",
                    "example": "This feedback is for the design team.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "feedback / comentarios",
                            "meaning": "Comentarios o reacciones del equipo.",
                        }
                    },
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/does_this_button_send_the_form_sentence.mp3",
                "correct_answer": "Does this button send the form?",
                "translations": {},
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "_____ this the correct behavior?",
                "options": {
                    "options": [
                        {"key": "a", "text": "Is"},
                        {"key": "b", "text": "Are"},
                        {"key": "c", "text": "Do"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"This" is singular, so the yes/no question starts with "Is this".',
                "translations": {
                    "es": {
                        "question": "_____ este el comportamiento correcto?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "Is"},
                                {"key": "b", "text": "Are"},
                                {"key": "c", "text": "Do"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/concern%20-%20female%20-%20arg.mp3",
                "question": "concern",
                "options": {
                    "word_type": "noun",
                    "meaning": "A worry about something.",
                    "example": "There is a concern about this flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "preocupación / duda",
                            "meaning": "Una preocupación sobre algo.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a yes/no question:",
                "options": {
                    "words": [
                        "there",
                        "are",
                        "any",
                        "about",
                        "concerns",
                        "this",
                        "feature",
                    ]
                },
                "correct_answer": "Are there any concerns about this feature?",
                "translations": {
                    "es": {"question": "Reordena para formar una pregunta de si/no:"},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/expectation%20-%20female%20-%20arg.mp3",
                "question": "expectation",
                "options": {
                    "word_type": "noun",
                    "meaning": "What someone thinks the result should be.",
                    "example": "This feature meets the expectation.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "expectativa",
                            "meaning": "Lo que alguien espera que sea el resultado.",
                        }
                    },
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/is_this_the_expected_behavior_sentence%20-%20female%20-%20arg.mp3",
                "question": "Is this _____ the expected behavior?",
                "content": "Is this the expected behavior?",
                "correct_answer": "the",
                "explanation": 'You hear "Is this the expected behavior?"',
                "translations": {
                    "es": {"question": "Is this _____ the expected behavior?"},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/requirement%20-%20female%20-%20arg.mp3",
                "question": "requirement",
                "options": {
                    "word_type": "noun",
                    "meaning": "Something the product must do.",
                    "example": "This is a new requirement.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "requisito",
                            "meaning": "Algo que el producto debe hacer.",
                        }
                    },
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.THEORY,
                "question": "Yes/no questions with 'is this' and 'are there'",
                "content": "To ask a yes/no question, move the verb to the front of the sentence.",
                "options": {
                    "table": [
                        ["Statement", "Question"],
                        ["This is the final design.", "Is this the final design?"],
                        ["There are more screens.", "Are there more screens?"],
                        [
                            "This button sends the form.",
                            "Does this button send the form?",
                        ],
                    ]
                },
                "translations": {
                    "es": {
                        "question": "Preguntas de si/no con 'is this' y 'are there'",
                        "content": "Para hacer una pregunta de si/no, mueve el verbo al principio de la oración.",
                        "options": {
                            "table": [
                                ["Afirmación", "Pregunta"],
                                [
                                    "This is the final design.",
                                    "Is this the final design?",
                                ],
                                ["There are more screens.", "Are there more screens?"],
                                [
                                    "This button sends the form.",
                                    "Does this button send the form?",
                                ],
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Is this _____ final design?",
                "correct_answer": "the",
                "explanation": 'Use "the" before a specific noun: "Is this the final design?"',
                "translations": {
                    "es": {"question": "Is this _____ final design?"},
                },
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Are there _____ more screens in this flow?",
                "correct_answer": "any",
                "explanation": 'Use "any" in questions to ask about an unknown quantity: "Are there any more screens?"',
                "translations": {
                    "es": {"question": "Are there _____ more screens in this flow?"},
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/is_this_the_final_design_sentence.mp3",
                "correct_answer": "Is this the final design?",
                "translations": {},
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the question out loud.",
                "content": "Is this feature ready for all users?",
                "correct_answer": "Is this feature ready for all users",
                "translations": {
                    "es": {"question": "Lee la pregunta en voz alta."},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.FILL_GAP,
                "question": "Does this button _____ the form?",
                "correct_answer": "send",
                "explanation": 'After "does", use the base form of the verb: "Does this button send?"',
                "translations": {
                    "es": {"question": "Does this button _____ the form?"},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Turn into a yes/no question.",
                "content": "There are more screens in this flow.",
                "correct_answer": "Are there more screens in this flow?",
                "explanation": 'Move "are" to the front: "Are there more screens in this flow?"',
                "translations": {
                    "es": {"question": "Convierte en una pregunta de si/no."},
                },
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "Are this the final screen?",
                "correct_answer": "Is this the final screen?",
                "explanation": '"This" is singular, so use "Is this", not "Are this".',
                "translations": {},
            },
            {
                "order_index": 18.0,
                "type": ExerciseType.READING,
                "question": "What is the stakeholder's question about?",
                "content": "This is the sprint 15 demo. There are three new screens in this release. A stakeholder has a question about the checkout flow. Is this the final design? There is also a concern about the navigation. Are there more options in this menu? The product owner has feedback for the design team. This button does not meet the requirement. There is one more screen in this flow.",
                "options": {
                    "options": [
                        {"key": "a", "text": "The checkout flow"},
                        {"key": "b", "text": "The navigation"},
                        {"key": "c", "text": "The feedback"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "A stakeholder has a question about the checkout flow."',
                "translations": {
                    "es": {
                        "question": "¿Sobre qué es la pregunta del stakeholder?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "El flujo de checkout"},
                                {"key": "b", "text": "La navegación"},
                                {"key": "c", "text": "El feedback"},
                            ]
                        },
                    }
                },
            },
        ],
        "Bugs and issues found in the review": [
            {
                "order_index": 1.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/behavior%20-%20female%20-%20arg.mp3",
                "question": "behavior",
                "options": {
                    "word_type": "noun",
                    "meaning": "How a feature acts.",
                    "example": "This behavior is not correct.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "comportamiento",
                            "meaning": "Cómo actúa una funcionalidad.",
                        }
                    },
                },
            },
            {
                "order_index": 2.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT describe a problem?",
                "options": {
                    "options": [
                        {"key": "a", "text": "bug"},
                        {"key": "b", "text": "error"},
                        {"key": "c", "text": "behavior"},
                        {"key": "d", "text": "issue"},
                    ]
                },
                "correct_answer": "behavior",
                "explanation": '"Bug", "error", and "issue" all describe problems. "Behavior" describes how a feature acts.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO describe un problema?"},
                },
            },
            {
                "order_index": 3.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/crash%20-%20female%20-%20arg.mp3",
                "question": "crash",
                "options": {
                    "word_type": "noun",
                    "meaning": "When the app stops working.",
                    "example": "There is a crash in this flow.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "crash / caida",
                            "meaning": "Cuando la app deja de funcionar.",
                        }
                    },
                },
            },
            {
                "order_index": 4.0,
                "type": ExerciseType.VOCABULARY,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/missing%20-%20female%20-%20arg.mp3",
                "question": "missing",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Not present when it should be.",
                    "example": "This field is missing.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "faltante / que falta",
                            "meaning": "No presente cuando debería estarlo.",
                        }
                    },
                },
            },
            {
                "order_index": 5.0,
                "type": ExerciseType.VOCABULARY,
                "question": "broken",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Not working as expected.",
                    "example": "This button is broken.",
                },
                "translations": {
                    "es": {
                        "options": {
                            "word": "roto / que no funciona",
                            "meaning": "Que no funciona como se espera.",
                        }
                    },
                },
            },
            {
                "order_index": 6.0,
                "type": ExerciseType.FILL_GAP,
                "question": "This button _____ not work.",
                "correct_answer": "does",
                "explanation": 'Use "does not" to say something is not working: "This button does not work."',
                "translations": {
                    "es": {"question": "Este botón _____ not work."},
                },
            },
            {
                "order_index": 7.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "This form _____ broken.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "be"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"This form" is singular, so use "is".',
                "translations": {
                    "es": {
                        "question": "Este formulario _____ roto.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "is"},
                                {"key": "b", "text": "are"},
                                {"key": "c", "text": "be"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 8.0,
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/there_is_a_bug_in_the_payment_flow_sentence%20-%20female%20-%20arg.mp3",
                "question": "There is a _____ in the payment flow.",
                "content": "There is a bug in the payment flow.",
                "correct_answer": "bug",
                "explanation": 'You hear "There is a bug in the payment flow."',
                "translations": {
                    "es": {"question": "There is a _____ in the payment flow."},
                },
            },
            {
                "order_index": 9.0,
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "There _____ two missing fields.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "b",
                "explanation": '"Two missing fields" is plural, so use "there are".',
                "translations": {
                    "es": {
                        "question": "Hay _____ dos campos que faltan.",
                        "options": {
                            "options": [
                                {"key": "a", "text": "is"},
                                {"key": "b", "text": "are"},
                                {"key": "c", "text": "am"},
                            ]
                        },
                    }
                },
            },
            {
                "order_index": 10.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: broken",
                "options": {"words": ["broken", "this", "is", "button"]},
                "correct_answer": "This button is broken.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: broken"
                    },
                },
            },
            {
                "order_index": 11.0,
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "audio_url": "https://cdn.lingua-e.com/sounds/exercises/this_button_is_broken_sentence.mp3",
                "correct_answer": "This button is broken.",
                "translations": {},
            },
            {
                "order_index": 12.0,
                "type": ExerciseType.REORDER_WORDS,
                "question": "Reorder to make a correct sentence: bug",
                "options": {
                    "words": ["a", "there", "bug", "is", "in", "this", "screen"]
                },
                "correct_answer": "There is a bug in this screen.",
                "translations": {
                    "es": {
                        "question": "Reordena para formar una oración correcta: bug"
                    },
                },
            },
            {
                "order_index": 13.0,
                "type": ExerciseType.READ_ALOUD,
                "question": "Read the sentence out loud: broken",
                "content": "This button is broken and does not send the form.",
                "correct_answer": "This button is broken and does not send the form",
                "translations": {
                    "es": {"question": "Lee la oración en voz alta: broken"},
                },
            },
            {
                "order_index": 14.0,
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT a type of problem?",
                "options": {
                    "options": [
                        {"key": "a", "text": "bug"},
                        {"key": "b", "text": "issue"},
                        {"key": "c", "text": "crash"},
                        {"key": "d", "text": "feature"},
                    ]
                },
                "correct_answer": "feature",
                "explanation": '"Bug", "issue", and "crash" all describe problems. "Feature" is a piece of functionality, not a problem.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO es un tipo de problema?"},
                },
            },
            {
                "order_index": 15.0,
                "type": ExerciseType.MATCHING,
                "question": "Match each word with its meaning.",
                "options": {
                    "pairs": [
                        {"left": "bug", "right": "unexpected behavior"},
                        {"left": "broken", "right": "not working"},
                        {"left": "missing", "right": "not present"},
                        {"left": "error", "right": "something went wrong"},
                    ]
                },
                "translations": {
                    "es": {"question": "Empareja cada palabra con su significado."},
                },
            },
            {
                "order_index": 16.0,
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "There is three bugs in this screen.",
                "correct_answer": "There are three bugs in this screen.",
                "explanation": '"Three bugs" is plural, so use "there are", not "there is".',
                "translations": {},
            },
            {
                "order_index": 17.0,
                "type": ExerciseType.READING,
                "question": "What is missing on the login screen?",
                "content": "This is the sprint 16 review. There are four bugs in this release. This login screen has a missing field. The email field is not there. There is also a bug in the payment flow. This button is broken. It does not send the form. There is an error in the navigation. Those links are not correct. The team has two concerns about this release.",
                "options": {
                    "options": [
                        {"key": "a", "text": "The email field"},
                        {"key": "b", "text": "An error message"},
                        {"key": "c", "text": "All fields"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'The text says "The email field is not there."',
                "translations": {
                    "es": {
                        "question": "¿Qué falta en la pantalla de login?",
                        "options": {
                            "options": [
                                {"key": "a", "text": "El campo de email"},
                                {"key": "b", "text": "Un mensaje de error"},
                                {"key": "c", "text": "Todos los campos"},
                            ]
                        },
                    }
                },
            },
        ],
    },
}

# ---------------------------------------------------------------------------
# Dialog exercises appended
# ---------------------------------------------------------------------------

DATA["Greetings and Introductions"]["Greetings"].append(
    {
        "order_index": 29.0,
        "type": ExerciseType.DIALOG,
        "question": "How does Jordan say goodbye?",
        "correct_answer": "See you tomorrow!",
        "options": {
            "speakers": ["Alex", "Jordan"],
            "lines": [
                {"speaker": "Alex", "text": "Good morning!"},
                {"speaker": "Jordan", "text": "Hi! Good morning."},
                {"speaker": "Alex", "text": "See you later."},
                {"speaker": "Jordan", "text": "See you tomorrow!"},
            ],
            "options": [
                {"key": "a", "text": "See you tomorrow!"},
                {"key": "b", "text": "See you later."},
                {"key": "c", "text": "Good morning."},
            ],
        },
        "translations": {"es": {"question": "¿Cómo se despide Jordan?"}},
    }
)

DATA["Greetings and Introductions"]["Introductions"].append(
    {
        "order_index": 10.0,
        "type": ExerciseType.DIALOG,
        "question": "What is true about Jordan?",
        "correct_answer": "Jordan is from Spain.",
        "options": {
            "speakers": ["Alex", "Jordan"],
            "lines": [
                {"speaker": "Alex", "text": "Hi! I am Alex. I am a developer."},
                {
                    "speaker": "Jordan",
                    "text": "Hi! Nice to meet you, Alex. I am Jordan. I am from Spain.",
                },
                {"speaker": "Alex", "text": "Nice to meet you too!"},
            ],
            "options": [
                {"key": "a", "text": "Jordan is from Spain."},
                {"key": "b", "text": "Alex is from Spain."},
                {"key": "c", "text": "Alex and Jordan are not developers."},
            ],
        },
        "translations": {"es": {"question": "¿Qué es verdad sobre Jordan?"}},
    }
)

DATA["Daily standup"]["Blockers"].append(
    {
        "order_index": 18.0,
        "type": ExerciseType.DIALOG,
        "question": "What does Sam have today?",
        "correct_answer": "One blocker.",
        "options": {
            "speakers": ["Sam", "Alex", "Jordan"],
            "lines": [
                {"speaker": "Sam", "text": "I have one blocker. Can somebody help?"},
                {"speaker": "Alex", "text": "I can help."},
                {
                    "speaker": "Sam",
                    "text": "Thank you. I have two items in my backlog.",
                },
                {"speaker": "Jordan", "text": "There are no blockers on my side."},
            ],
            "options": [
                {"key": "a", "text": "One blocker."},
                {"key": "b", "text": "Two blockers."},
                {"key": "c", "text": "No blockers."},
            ],
        },
        "translations": {"es": {"question": "¿Qué tiene Sam hoy?"}},
    }
)

DATA["Daily standup"]["No blockers"].append(
    {
        "order_index": 12.0,
        "type": ExerciseType.DIALOG,
        "question": "What is true about today's standup?",
        "correct_answer": "There are no blockers.",
        "options": {
            "speakers": ["Alex", "Jordan"],
            "lines": [
                {
                    "speaker": "Alex",
                    "text": "Good morning! Everything is fine. There are no blockers.",
                },
                {
                    "speaker": "Jordan",
                    "text": "There are no blockers on my end either.",
                },
                {"speaker": "Alex", "text": "Great. Everything is good today."},
            ],
            "options": [
                {"key": "a", "text": "There are no blockers."},
                {"key": "b", "text": "Alex has one blocker."},
                {"key": "c", "text": "Jordan has two blockers."},
            ],
        },
        "translations": {"es": {"question": "¿Qué es verdad sobre el standup de hoy?"}},
    }
)
