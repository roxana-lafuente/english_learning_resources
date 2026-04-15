"""Exercise data for CEFR level A1."""

from app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Greetings and Introductions": {
        "Greetings": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "hello",
                "options": {
                    "word_type": "interjection",
                    "meaning": "Use hello to greet someone.",
                    "example": "Hello, I am your new colleague.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "hola",
                            "meaning": "Usa hello para saludar a alguien.",
                            "example": "Hello, I am your new colleague.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "ciao",
                            "meaning": "Usa hello per salutare qualcuno.",
                            "example": "Hello, I am your new colleague.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "question": "Listen and repeat.",
                "content": "Hello.",
                "correct_answer": "hello",
                "explanation": '"Hello" is a standard greeting in English.',
                "translations": {
                    "es": {"question": "Escucha y repite."},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "hi",
                "options": {
                    "word_type": "interjection",
                    "meaning": "Use hi as an informal greeting.",
                    "example": "Hi, nice to meet you!",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "hola",
                            "meaning": "Usa hi para saludar de forma informal.",
                            "example": "Hi, nice to meet you!",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "ciao",
                            "meaning": "Usa hi per salutare in modo informale.",
                            "example": "Hi, nice to meet you!",
                        }
                    },
                },
            },
            {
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
                "type": ExerciseType.VOCABULARY,
                "question": "good morning",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good morning to greet someone in the morning.",
                    "example": "Good morning! Ready for the standup?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenos días",
                            "meaning": "Usa good morning para saludar por la mañana.",
                            "example": "Good morning! Ready for the standup?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "buongiorno",
                            "meaning": "Usa good morning per salutare di mattina.",
                            "example": "Good morning! Ready for the standup?",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Good ______",
                "content": "Good morning.",
                "correct_answer": "morning",
                "explanation": '"Good morning" is a greeting used earlier in the day.',
                "translations": {
                    "es": {"question": "Good ______"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "good afternoon",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good afternoon to greet someone after midday.",
                    "example": "Good afternoon! Let's start the meeting.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenas tardes",
                            "meaning": "Usa good afternoon para saludar después del mediodía.",
                            "example": "Good afternoon! Let's start the meeting.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "buon pomeriggio",
                            "meaning": "Usa good afternoon per salutare nel pomeriggio.",
                            "example": "Good afternoon! Let's start the meeting.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.LISTEN_AND_FILL_GAP,
                "question": "Good ______",
                "content": "Good afternoon.",
                "correct_answer": "afternoon",
                "explanation": "Used in the middle of the day.",
                "translations": {"es": {"question": "Good ______"}},
            },
            {
                "type": ExerciseType.LISTEN_AND_REORDER,
                "question": "Listen and put the words in the correct order.",
                "content": "Good morning.",
                "options": {"words": ["morning", "Good"]},
                "correct_answer": "Good morning",
                "explanation": '"Good morning" is a greeting used earlier in the day.',
                "translations": {
                    "es": {"question": "Escucha y ordena las palabras correctamente."},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "good evening",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good evening to greet someone in the evening.",
                    "example": "Good evening! Thanks for joining the late call.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenas tardes",
                            "meaning": "Usa good evening para saludar al caer la tarde.",
                            "example": "Good evening! Thanks for joining the late call.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "buonasera",
                            "meaning": "Usa good evening per salutare di sera.",
                            "example": "Good evening! Thanks for joining the late call.",
                        }
                    },
                },
            },
            {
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
                "type": ExerciseType.VOCABULARY,
                "question": "good night",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use good night to say goodbye at night or before sleeping.",
                    "example": "Good night! See you tomorrow.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "buenas noches",
                            "meaning": "Usa good night para despedirte por la noche.",
                            "example": "Good night! See you tomorrow.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "buonanotte",
                            "meaning": "Usa good night per salutare prima di dormire.",
                            "example": "Good night! See you tomorrow.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "bye",
                "options": {
                    "word_type": "interjection",
                    "meaning": "Use bye to say goodbye informally.",
                    "example": "Bye! Talk to you tomorrow.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "adiós",
                            "meaning": "Usa bye para despedirte de forma informal.",
                            "example": "Bye! Talk to you tomorrow.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "arrivederci",
                            "meaning": "Usa bye per salutare quando te ne vai.",
                            "example": "Bye! Talk to you tomorrow.",
                        }
                    },
                },
            },
            {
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
                "type": ExerciseType.VOCABULARY,
                "question": "see",
                "options": {
                    "word_type": "verb",
                    "meaning": "To use your eyes to look at something or someone.",
                    "example": "See you in the next meeting.",
                },
                "correct_answer": "understood",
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
                "type": ExerciseType.VOCABULARY,
                "question": "you",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use 'you' to talk to one person or more than one person.",
                    "example": "You review the code.",
                },
                "correct_answer": "understood",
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
                "type": ExerciseType.VOCABULARY,
                "question": "see you",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use see you to say goodbye casually.",
                    "example": "See you at the next sprint review!",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "nos vemos",
                            "meaning": "Usa see you para despedirte de forma casual.",
                            "example": "See you at the next sprint review!",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "ci vediamo",
                            "meaning": "Usa see you per salutare in modo informale.",
                            "example": "See you at the next sprint review!",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "later",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use 'later' to talk about a future time, often in farewells.",
                    "example": "See you later.",
                },
                "correct_answer": "understood",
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
                "type": ExerciseType.VOCABULARY,
                "question": "see you later",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Use see you later to say you will meet again soon.",
                    "example": "See you later at the team lunch!",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "hasta luego",
                            "meaning": "Usa see you later para decir que te verás pronto.",
                            "example": "See you later at the team lunch!",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "a dopo",
                            "meaning": "Usa see you later per dire che vi vedrete presto.",
                            "example": "See you later at the team lunch!",
                        }
                    },
                },
            },
            {
                "tomorrow": {
                    "type": ExerciseType.VOCABULARY,
                    "question": "tomorrow",
                    "options": {
                        "word_type": "adverb",
                        "meaning": "The day after today.",
                        "example": "The meeting is tomorrow.",
                    },
                    "correct_answer": "understood",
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
                "see_you_tomorrow": {
                    "type": ExerciseType.VOCABULARY,
                    "question": "see you tomorrow",
                    "options": {
                        "word_type": "phrase",
                        "meaning": "A farewell. It means you will meet the person again tomorrow.",
                        "example": "Bye, see you tomorrow.",
                    },
                    "correct_answer": "understood",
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
            },
            {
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
                "correct_answer": "c",
                "explanation": "'Bye' is a farewell.",
                "translations": {"es": {"question": "¿Qué palabra NO pertenece?"}},
            },
            {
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
                "correct_answer": "matched",
            },
            {
                "type": ExerciseType.THEORY,
                "question": "Greetings vs Farewells",
                "content": "A ***greeting*** starts a conversation.\nA ***farewell*** ends a conversation.",
                "options": {
                    "examples": [
                        {"sentence": "Hello, I join the meeting."},
                        {"sentence": "Goodbye, see you tomorrow."},
                    ]
                },
                "correct_answer": "understood",
                "explanation": "Use greetings at the start and farewells at the end.",
                "translations": {
                    "es": {
                        "question": "Saludos y despedidas",
                        "content": "Un ***saludo*** empieza una conversación. Una ***despedida*** la termina.",
                    }
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["Good", "morning"]},
                "correct_answer": "Good morning",
                "translations": {"es": {"question": "Ordena las palabras:"}},
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "AM",
                "options": {
                    "word_type": "abbreviation",
                    "meaning": "Time before midday.",
                    "example": "I start work at 8 AM.",
                },
                "correct_answer": "understood",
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
                "type": ExerciseType.VOCABULARY,
                "question": "PM",
                "options": {
                    "word_type": "abbreviation",
                    "meaning": "Time after midday.",
                    "example": "The demo is at 4 PM.",
                },
                "correct_answer": "understood",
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
                "type": ExerciseType.MATCHING,
                "question": "Match greeting with situation.",
                "options": {
                    "pairs": [
                        {"left": "Good morning", "right": "9 AM"},
                        {"left": "Good afternoon", "right": "3 PM"},
                        {"left": "Good evening", "right": "8 PM"},
                    ]
                },
                "correct_answer": "matched",
            },
            {
                "type": ExerciseType.THEORY,
                "question": "Formal vs informal greetings",
                "content": "***Good morning*** is more formal than ***hello***. Use it in meetings, emails, or with people you do not know well.",
                "options": {
                    "examples": [
                        {"sentence": "Good morning, I join the meeting."},
                        {"sentence": "Hello, I fix the bug."},
                    ]
                },
                "correct_answer": "understood",
                "explanation": "Use 'Good morning' in formal work situations. Use 'hello' in neutral or informal situations.",
                "translations": {
                    "es": {
                        "question": "Saludos formales e informales",
                        "content": "***Good morning*** es más formal que ***hello***. Úsalo en reuniones, emails o con personas que no conoces bien.",
                    }
                },
            },
            {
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
        ],
        "Subject pronouns": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "I",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use I to talk about yourself.",
                    "example": "I am a developer.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "yo",
                            "meaning": "Usa I para hablar de ti mismo.",
                            "example": "I am a developer.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "io",
                            "meaning": "Usa I per parlare di te stesso.",
                            "example": "I am a developer.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "you",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use you to talk to one person or a group.",
                    "example": "You are on my team.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "tú",
                            "meaning": "Usa you para hablar con una persona o un grupo.",
                            "example": "You are on my team.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "tu",
                            "meaning": "Usa you per parlare con una persona o un gruppo.",
                            "example": "You are on my team.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "he",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use he to talk about one man.",
                    "example": "He is my manager.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "él",
                            "meaning": "Usa he para hablar de un hombre.",
                            "example": "He is my manager.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "lui",
                            "meaning": "Usa he per parlare di un uomo.",
                            "example": "He is my manager.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "she",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use she to talk about one woman.",
                    "example": "She is a designer.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "ella",
                            "meaning": "Usa she para hablar de una mujer.",
                            "example": "She is a designer.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "lei",
                            "meaning": "Usa she per parlare di una donna.",
                            "example": "She is a designer.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "it",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use it to talk about a thing or an idea.",
                    "example": "It is a good app.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "eso",
                            "meaning": "Usa it para hablar de una cosa o una idea.",
                            "example": "It is a good app.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "esso",
                            "meaning": "Usa it per parlare di una cosa o un'idea.",
                            "example": "It is a good app.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "we",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use we to talk about yourself and other people.",
                    "example": "We work together.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "nosotros",
                            "meaning": "Usa we para hablar de ti mismo y otras personas.",
                            "example": "We work together.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "noi",
                            "meaning": "Usa we per parlare di te stesso e altre persone.",
                            "example": "We work together.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "they",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use they to talk about more than one person or thing.",
                    "example": "They are in a meeting.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "ellos",
                            "meaning": "Usa they para hablar de más de una persona o cosa.",
                            "example": "They are in a meeting.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "loro",
                            "meaning": "Usa they per parlare di più di una persona o cosa.",
                            "example": "They are in a meeting.",
                        }
                    },
                },
            },
        ],
        "Your team": [
            {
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
                    "it": {
                        "question": "Il tuo collega si chiama Alex. È un uomo. Quale pronome usi?"
                    },
                },
            },
            {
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
                    "it": {
                        "question": "Il tuo collega si chiama Sam. È una donna. Quale pronome usi?"
                    },
                },
            },
            {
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
                    "it": {
                        "question": "I tuoi colleghi si chiamano Laura e Carlos. Quale pronome usi per entrambi insieme?"
                    },
                },
            },
            {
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
                    "it": {
                        "question": "Tu e il tuo collega state correggendo lo stesso bug insieme. Quale pronome usi per entrambi?"
                    },
                },
            },
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which word do you use to talk about one man?",
                "options": ["he", "she", "they"],
                "correct_answer": "he",
                "explanation": "Use 'he' to talk about one man.",
                "translations": {
                    "es": {
                        "question": "¿Qué palabra usas para hablar de un hombre?",
                    }
                },
            },
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which word do you use to talk about a thing?",
                "options": ["it", "they", "we"],
                "correct_answer": "it",
                "explanation": "Use 'it' to talk about a thing or idea.",
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "pronoun",
                "question": "_____ are in a meeting. (Ana and Luis)",
                "correct_answer": "They",
                "explanation": "Use 'they' for more than one person.",
            },
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one does NOT belong?",
                "options": ["he", "she", "it", "we"],
                "correct_answer": "we",
                "explanation": "'We' is used for a group that includes you. The others are for one person or thing.",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "team",
                "options": {
                    "word_type": "noun",
                    "meaning": "A team is a group of people who work together.",
                    "example": "Our team is working on a new feature.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "equipo",
                            "meaning": "Un team es un grupo de personas que trabajan juntas.",
                            "example": "Our team is working on a new feature.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "team",
                            "meaning": "Un team è un gruppo di persone che lavorano insieme.",
                            "example": "Our team is working on a new feature.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "man",
                "options": {
                    "word_type": "noun",
                    "meaning": "A man is an adult male person.",
                    "example": "The man is my manager.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "hombre",
                            "meaning": "Un hombre es una persona adulta de sexo masculino.",
                            "example": "The man is my manager.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "uomo",
                            "meaning": "Un uomo è una persona adulta di sesso maschile.",
                            "example": "The man is my manager.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "woman",
                "options": {
                    "word_type": "noun",
                    "meaning": "A woman is an adult female person.",
                    "example": "The woman is a designer.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "mujer",
                            "meaning": "Una mujer es una persona adulta de sexo femenino.",
                            "example": "The woman is a designer.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "donna",
                            "meaning": "Una donna è una persona adulta di sesso femminile.",
                            "example": "The woman is a designer.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "person",
                "options": {
                    "word_type": "noun",
                    "meaning": "A person is a human being. It can be a man, a woman, or any individual.",
                    "example": "One person is in the meeting.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "persona",
                            "meaning": "Una persona es un ser humano. Puede ser un hombre, una mujer o cualquier individuo.",
                            "example": "One person is in the meeting.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "persona",
                            "meaning": "Una persona è un essere umano. Può essere un uomo, una donna o qualsiasi individuo.",
                            "example": "One person is in the meeting.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.MATCHING,
                "question": "Match the description with the correct word.",
                "options": {
                    "pairs": [
                        {"left": "One man", "right": "he"},
                        {"left": "One woman", "right": "she"},
                        {"left": "A thing", "right": "it"},
                        {"left": "More than one person", "right": "they"},
                        {"left": "You and your team", "right": "we"},
                    ]
                },
                "correct_answer": "matched",
            },
        ],
        "Roles": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "software developer",
                "options": {
                    "word_type": "noun",
                    "meaning": "A software developer writes code to build applications.",
                    "example": "The software developer writes code every day.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "desarrollador de software",
                            "meaning": "Un software developer escribe código para crear aplicaciones.",
                            "example": "The software developer writes code every day.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "sviluppatore software",
                            "meaning": "Un software developer scrive codice per creare applicazioni.",
                            "example": "The software developer writes code every day.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "softwere developer",
                "correct_answer": "software developer",
                "explanation": "'Software' is spelled s-o-f-t-w-a-r-e.",
                "translations": {
                    "es": {"question": "softwere developer"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "frontend",
                "options": {
                    "word_type": "noun",
                    "meaning": "Frontend is the part of the app that users see.",
                    "example": "The frontend shows the UI.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "backend",
                "options": {
                    "word_type": "noun",
                    "meaning": "Backend is the part of the app that works on the server.",
                    "example": "The backend processes data.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "manager",
                "options": {
                    "word_type": "noun",
                    "meaning": "A manager is a person who leads a team.",
                    "example": "The manager works with the team.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "product manager",
                "options": {
                    "word_type": "noun",
                    "meaning": "A product manager decides what to build and when.",
                    "example": "The product manager works with the team to plan features.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "gerente de producto",
                            "meaning": "El product manager decide qué construir y cuándo.",
                            "example": "The product manager works with the team to plan features.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "responsabile di prodotto",
                            "meaning": "Il product manager decide cosa costruire e quando.",
                            "example": "The product manager works with the team to plan features.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "produt manager",
                "correct_answer": "product manager",
                "explanation": "'Product' is spelled p-r-o-d-u-c-t.",
            },
            {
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
                "type": ExerciseType.VOCABULARY,
                "question": "design",
                "options": {
                    "word_type": "verb",
                    "meaning": "To design means to plan how something looks or works.",
                    "example": "I design an app.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "UX designer",
                "options": {
                    "word_type": "noun",
                    "meaning": "A UX designer creates the look and feel of the product.",
                    "example": "The UX designer creates mockups in Figma.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "diseñador UX",
                            "meaning": "El UX designer crea la apariencia y experiencia del producto.",
                            "example": "The UX designer creates mockups in Figma.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "designer UX",
                            "meaning": "Il UX designer crea l'aspetto e l'esperienza del prodotto.",
                            "example": "The UX designer creates mockups in Figma.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "UX desiner",
                "correct_answer": "UX designer",
                "explanation": "'Designer' is spelled d-e-s-i-g-n-e-r.",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "machine",
                "options": {
                    "word_type": "noun",
                    "meaning": "A machine is a device that does work.",
                    "example": "A computer is a machine.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "learn",
                "options": {
                    "word_type": "verb",
                    "meaning": "To learn means to get knowledge or a new skill.",
                    "example": "I learn English.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "engineer",
                "options": {
                    "word_type": "noun",
                    "meaning": "An engineer is a person who builds or creates systems.",
                    "example": "The engineer works on the system.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "machine learning engineer",
                "options": {
                    "word_type": "noun",
                    "meaning": "A machine learning engineer works with models and data.",
                    "example": "The machine learning engineer builds models.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "data",
                "options": {
                    "word_type": "noun",
                    "meaning": "Data is information used by a computer.",
                    "example": "The app uses data.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "data scientist",
                "options": {
                    "word_type": "noun",
                    "meaning": "A data scientist works with data to find insights.",
                    "example": "The data scientist analyzes data.",
                },
                "correct_answer": "understood",
            },
            {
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
                "correct_answer": "matched",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "quality",
                "options": {
                    "word_type": "noun",
                    "meaning": "Quality is how good something is.",
                    "example": "The app has good quality.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "Quality Assurance",
                "options": {
                    "word_type": "noun",
                    "meaning": "A QA tests the software to find bugs before release.",
                    "example": "The QA tests the app and reports bugs.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "QA",
                            "meaning": "El QA prueba el software para encontrar errores antes del lanzamiento.",
                            "example": "The QA tests the app and reports bugs.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "QA",
                            "meaning": "Il QA testa il software per trovare errori prima del rilascio.",
                            "example": "The QA tests the app and reports bugs.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "QA enginer",
                "correct_answer": "QA engineer",
                "explanation": "'Engineer' is spelled e-n-g-i-n-e-e-r.",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "boss",
                "options": {
                    "word_type": "noun",
                    "meaning": "A boss is the person who is in charge of you at work.",
                    "example": "My boss gives me tasks.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "engineering manager",
                "options": {
                    "word_type": "noun",
                    "meaning": "An engineering manager leads the dev team and supports its members.",
                    "example": "The engineering manager is in a 1:1 with a developer.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "gerente de ingeniería",
                            "meaning": "El engineering manager lidera el equipo de desarrollo y apoya a sus miembros.",
                            "example": "The engineering manager is in a 1:1 with a developer.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "responsabile ingegneria",
                            "meaning": "L'engineering manager guida il team di sviluppo e supporta i suoi membri.",
                            "example": "The engineering manager is in a 1:1 with a developer.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "engeneering manager",
                "correct_answer": "engineering manager",
                "explanation": "'Engineering' is spelled e-n-g-i-n-e-e-r-i-n-g.",
            },
            {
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
                "correct_answer": "b",
                "explanation": "An accountant works in finance, not in software development teams.",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "employee",
                "options": {
                    "word_type": "noun",
                    "meaning": "An employee is a person who works for a company.",
                    "example": "The employee works in a team.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "empleado",
                            "meaning": "Un empleado es una persona que trabaja para una empresa.",
                            "example": "The employee works in a team.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "dipendente",
                            "meaning": "Un dipendente è una persona che lavora per un'azienda.",
                            "example": "The employee works in a team.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "colleague",
                "options": {
                    "word_type": "noun",
                    "meaning": "A colleague is a person you work with.",
                    "example": "My colleague helps me with code.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "coworker",
                "options": {
                    "word_type": "noun",
                    "meaning": "A coworker is a person you work with.",
                    "example": "My coworker is in a meeting.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "workmate",
                "options": {
                    "word_type": "noun",
                    "meaning": "A workmate is a person you work with.",
                    "example": "My workmate works on the same project.",
                },
                "correct_answer": "understood",
            },
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which word is similar to 'colleague'?",
                "options": ["coworker", "boss", "machine", "manager"],
                "correct_answer": "coworker",
                "explanation": "'Coworker', 'colleague', and 'workmate' all mean a person you work with.",
            },
        ],
        "Introductions": [
            {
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
                "correct_answer": "understood",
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
                            "examples": [
                                {"sentence": "I am a software developer."},
                                {"sentence": "She is our new UX designer."},
                                {"sentence": "We are pair programming today."},
                            ],
                        },
                    },
                    "it": {
                        "question": 'Il verbo "essere"',
                        "content": "Per presentare te stesso e gli altri, usiamo il verbo ***to be***.",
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
                    },
                },
            },
            {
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
                    "it": {"question": "Come presenti te stesso?"},
                },
            },
            {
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
                    "it": {"question": "Come presenti una collega?"},
                },
            },
            {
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
                    "it": {"question": "Come presenti un collega?"},
                },
            },
            {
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
                    "it": {"question": "Come presenti gli altri colleghi?"},
                },
            },
            {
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
                    "it": {"question": "Come presenti il tuo gruppo?"},
                },
            },
            {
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
                "correct_answer": "understood",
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
                            "examples": [
                                {"sentence": "Hi, I am Marco. I am from Italy."},
                                {"sentence": "This is Ana. She is from Spain."},
                            ],
                        },
                    },
                    "it": {
                        "question": "Dire da dove vieni",
                        "content": "Usa ***I am from*** + paese per dire da dove vieni.",
                        "options": {
                            "table": [
                                ["I am from Italy.", "Dire il proprio paese"],
                                [
                                    "She is from Spain.",
                                    "Dire il paese di qualcun altro",
                                ],
                                [
                                    "He is from Brazil.",
                                    "Dire il paese di qualcun altro",
                                ],
                            ],
                            "examples": [
                                {"sentence": "Hi, I am Marco. I am from Italy."},
                                {"sentence": "This is Ana. She is from Spain."},
                            ],
                        },
                    },
                },
            },
            {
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
                    "it": {"question": "Da dove viene Marco?"},
                },
            },
            {
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite the sentence using 'she'.",
                "content": "I am a software engineer.",
                "correct_answer": "She is a software engineer.",
                "explanation": '"I am" becomes "she is" when changing the subject from first to third person.',
                "translations": {
                    "es": {"question": "Reescribe la oración usando 'she'."},
                },
            },
        ],
    },
    "Talking about your work": {
        "Developer work": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "code",
                "options": {
                    "word_type": "noun / verb",
                    "meaning": "The instructions written in a programming language.",
                    "example": "I write code to build web applications.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "código / programar",
                            "meaning": "Las instrucciones escritas en un lenguaje de programación.",
                            "example": "Escribo código para crear aplicaciones web.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "codice / programmare",
                            "meaning": "Le istruzioni scritte in un linguaggio di programmazione.",
                            "example": "Scrivo codice per creare applicazioni web.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "write",
                "options": {
                    "word_type": "verb",
                    "meaning": "To create text or code.",
                    "example": "We write documentation for our users.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "escribir",
                            "meaning": "Crear texto o código.",
                            "example": "Escribimos documentación para nuestros usuarios.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "scrivere",
                            "meaning": "Creare testo o codice.",
                            "example": "Scriviamo documentazione per i nostri utenti.",
                        }
                    },
                },
            },
            {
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
                    "it": {
                        "question": "Quale frase è corretta per uno sviluppatore software?"
                    },
                },
            },
            {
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
                    "it": {"question": "Come dici che programmi?"},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["She", "is", "a", "software", "developer"]},
                "correct_answer": "She is a software developer",
                "explanation": "Subject + Verb + Article + Noun phrase.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["We", "work", "at", "a", "software", "company"]},
                "correct_answer": "We work at a software company",
                "explanation": "Subject + Verb + Preposition + Noun phrase.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
        ],
        "Talking to colleagues": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "colleague",
                "options": {
                    "word_type": "noun",
                    "meaning": "A person you work with.",
                    "example": "Sarah is my colleague — we are on the same team.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "colega",
                            "meaning": "Una persona con la que trabajas.",
                            "example": "Sarah es mi colega, estamos en el mismo equipo.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "collega",
                            "meaning": "Una persona con cui lavori.",
                            "example": "Sarah è la mia collega, siamo nello stesso team.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "workmate",
                "options": {
                    "word_type": "noun",
                    "meaning": "An informal word for a person you work with.",
                    "example": "Tom is my workmate — we share the same desk area.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "compañero de trabajo",
                            "meaning": "Una palabra informal para una persona con la que trabajas.",
                            "example": "Tom es mi compañero de trabajo, compartimos la misma área de trabajo.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "collega di lavoro",
                            "meaning": "Un termine informale per una persona con cui lavori.",
                            "example": "Tom è il mio collega di lavoro, condividiamo la stessa area.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I am a software engineer. Sarah is a UX designer, ____ is my colleague.",
                "correct_answer": "she",
                "explanation": 'Use "she" to refer to a woman (Sarah) as the subject of a sentence.',
                "translations": {
                    "es": {
                        "question": "Soy un ingeniero de software. Sarah es diseñadora UX, ____ es mi colega."
                    },
                    "it": {
                        "question": "Sono un ingegnere software. Sarah è una UX designer, ____ è la mia collega."
                    },
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["Sarah", "is", "She", "my", "workmate"]},
                "correct_answer": "She is my workmate Sarah",
                "explanation": "Subject + Verb + Possessive + Noun + Name.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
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
                    "it": {"question": "Qual è il lavoro di Laura?"},
                },
            },
        ],
        "The office": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "office",
                "options": {
                    "word_type": "noun",
                    "meaning": "A room or building where people work.",
                    "example": "Our office is in the city center.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "oficina",
                            "meaning": "Una habitación o edificio donde la gente trabaja.",
                            "example": "Nuestra oficina está en el centro de la ciudad.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "ufficio",
                            "meaning": "Una stanza o un edificio dove le persone lavorano.",
                            "example": "Il nostro ufficio è nel centro della città.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "desk",
                "options": {
                    "word_type": "noun",
                    "meaning": "A piece of furniture that you sit at to work.",
                    "example": "My desk is always clean.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "escritorio",
                            "meaning": "Un mueble en el que te sientas para trabajar.",
                            "example": "Mi escritorio siempre está limpio.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "scrivania",
                            "meaning": "Un mobile su cui ti siedi per lavorare.",
                            "example": "La mia scrivania è sempre pulita.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "computer",
                "options": {
                    "word_type": "noun",
                    "meaning": "An electronic machine used for working and coding.",
                    "example": "I use my computer to write software.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "computadora",
                            "meaning": "Una máquina electrónica utilizada para trabajar y programar.",
                            "example": "Uso mi computadora para escribir software.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "computer",
                            "meaning": "Una macchina elettronica utilizzata per lavorare e programmare.",
                            "example": "Uso il mio computer per scrivere software.",
                        }
                    },
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "Articoli: A, An, The",
                        "content": "Gli articoli sono parole che precedono i sostantivi per indicare se sono specifici o generici.",
                        "options": {
                            "table": [
                                [
                                    "A",
                                    "Usa prima delle parole che iniziano con una consonante.",
                                ],
                                [
                                    "An",
                                    "Usa prima delle parole che iniziano con una vocale.",
                                ],
                                ["The", "Usa per cose specifiche note a tutti."],
                            ],
                        },
                    },
                },
            },
            {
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
                    "it": {"question": "Scrivo codice nel _____________"},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["I", "at", "my", "work", "desk"]},
                "correct_answer": "I work at my desk",
                "explanation": 'In English, we usually say "at my desk".',
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which one is NOT something you find in an office?",
                "options": {
                    "options": [
                        {"key": "a", "text": "desk"},
                        {"key": "b", "text": "computer"},
                        {"key": "c", "text": "dog"},
                    ]
                },
                "correct_answer": "c",
                "explanation": "A dog is an animal, not a typical piece of office equipment.",
                "translations": {
                    "es": {
                        "question": "¿Cuál NO es algo que encuentras en una oficina?"
                    },
                    "it": {"question": "Quale NON è qualcosa che trovi in un ufficio?"},
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I _____________ a software developer.",
                "correct_answer": "am",
                "explanation": 'Use "am" with the pronoun "I".',
                "translations": {
                    "es": {
                        "question": "Yo _____________ un desarrollador de software."
                    },
                    "it": {"question": "Io _____________ uno sviluppatore software."},
                },
            },
        ],
        "Your working hours": [
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "Presente semplice: routine quotidiane",
                        "content": "Usa il ***presente semplice*** per parlare di routine e abitudini — cose che fai regolarmente.\n\nIl verbo cambia in base al soggetto. Per ***he / she / it***, aggiungi ***-s*** o ***-es*** al verbo (es. start → starts, finish → finishes). Per tutti gli altri soggetti, il verbo rimane invariato.\n\nCi sono altre regole per altri verbi — le vedremo nelle lezioni future.",
                        "options": {
                            "table": [
                                ["Soggetto", "Forma del verbo", "Esempio"],
                                [
                                    "I / You / We / They",
                                    "start (invariato)",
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
                "type": ExerciseType.VOCABULARY,
                "question": "start",
                "options": {
                    "word_type": "verb",
                    "meaning": "To begin doing something.",
                    "example": "I start work at 9am every day.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "empezar / comenzar",
                            "meaning": "Comenzar a hacer algo.",
                            "example": "I start work at 9am every day.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "iniziare / cominciare",
                            "meaning": "Iniziare a fare qualcosa.",
                            "example": "I start work at 9am every day.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "at",
                "options": {
                    "word_type": "preposition",
                    "meaning": "Used to say what time something happens.",
                    "example": "The meeting starts at 10am.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "a las",
                            "meaning": "Se usa para decir a qué hora ocurre algo.",
                            "example": "The meeting starts at 10am.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "alle",
                            "meaning": "Si usa per dire a che ora succede qualcosa.",
                            "example": "The meeting starts at 10am.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I start work ____ 9am.",
                "correct_answer": "at",
                "explanation": 'Use "at" before a specific time.',
                "translations": {
                    "es": {"question": "Empiezo a trabajar ____ las 9am."},
                    "it": {"question": "Inizio a lavorare ____ le 9am."},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "finish",
                "options": {
                    "word_type": "verb",
                    "meaning": "To stop or complete something.",
                    "example": "I finish work at 5pm.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "terminar / acabar",
                            "meaning": "Parar o completar algo.",
                            "example": "I finish work at 5pm.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "finire / terminare",
                            "meaning": "Smettere o completare qualcosa.",
                            "example": "I finish work at 5pm.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["I", "finish", "work", "at", "5pm"]},
                "correct_answer": "I finish work at 5pm",
                "explanation": "Subject + verb + object + time expression.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "when",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Used to ask about or refer to a time.",
                    "example": "When do you start work?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "cuándo",
                            "meaning": "Se usa para preguntar sobre una hora o momento.",
                            "example": "When do you start work?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "quando",
                            "meaning": "Si usa per chiedere o riferirsi a un momento.",
                            "example": "When do you start work?",
                        }
                    },
                },
            },
            {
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
                    "it": {"question": "Quando finisce di lavorare Mark?"},
                },
            },
        ],
        "My routine": [
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "Presente semplice: verbi che aggiungono -es o -ies",
                        "content": "Nel presente semplice, ***he / she / it*** aggiunge sempre ***-s*** al verbo. Ma alcuni verbi richiedono ***-es*** o cambiano in ***-ies***.\n\n**Aggiungi -es** quando il verbo finisce in: -sh, -ch, -x, -o, -ss (es. finish → finishes).\n\n**Cambia in -ies** quando il verbo finisce in consonante + -y: togli la -y e aggiungi ***-ies*** (es. study → studies).\n\nAltri verbi irregolari saranno trattati nelle lezioni future.",
                        "options": {
                            "table": [
                                ["Regola", "Verbo", "He / She / It"],
                                [
                                    "La maggior parte: aggiungi -s",
                                    "start",
                                    "starts",
                                ],
                                [
                                    "Finisce in -sh/-ch/-x/-o/-ss: aggiungi -es",
                                    "finish",
                                    "finishes",
                                ],
                                [
                                    "Finisce in consonante + y: togli y, aggiungi -ies",
                                    "study",
                                    "studies",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "Sarah starts work at 9am. She _____ work at 5pm.",
                "correct_answer": "finishes",
                "explanation": '"Finish" ends in -sh, so he/she/it adds -es → finishes.',
                "translations": {
                    "es": {
                        "question": "Sarah empieza a trabajar a las 9am. Ella _____ a las 5pm."
                    },
                    "it": {
                        "question": "Sarah inizia a lavorare alle 9am. Lei _____ alle 5pm."
                    },
                },
            },
            {
                "type": ExerciseType.LISTEN_AND_TYPE,
                "question": "Listen and type what you hear.",
                "content": "I finish work at 5pm.",
                "correct_answer": "I finish work at 5pm.",
                "explanation": 'The sentence is: "I finish work at 5pm."',
                "translations": {
                    "es": {"question": "Escucha y escribe lo que oyes."},
                    "it": {"question": "Ascolta e scrivi quello che senti."},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "run",
                "options": {
                    "word_type": "verb",
                    "meaning": "To execute a process, test, or script; also to manage or lead something.",
                    "example": "She runs the E2E tests every morning.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "ejecutar / correr",
                            "meaning": "Ejecutar un proceso, prueba o script; también dirigir o gestionar algo.",
                            "example": "She runs the E2E tests every morning.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "eseguire / gestire",
                            "meaning": "Eseguire un processo, un test o uno script; anche gestire o dirigere qualcosa.",
                            "example": "She runs the E2E tests every morning.",
                        }
                    },
                },
            },
            {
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
                    "it": {
                        "question": 'Questa frase è corretta?\n\n"She runs the E2E tests. She is the QA engineer."'
                    },
                },
            },
        ],
    },
    "Asking basic information": {
        "Onboarding": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "onboarding",
                "options": {
                    "word_type": "noun",
                    "meaning": "The process of introducing a new person to a team or project.",
                    "example": "The onboarding takes two weeks at our company.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "incorporación",
                            "meaning": "El proceso de introducir a una nueva persona en un equipo o proyecto.",
                            "example": "The onboarding takes two weeks at our company.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "inserimento",
                            "meaning": "Il processo di introduzione di una nuova persona in un team o progetto.",
                            "example": "The onboarding takes two weeks at our company.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "project",
                "options": {
                    "word_type": "noun",
                    "meaning": "A planned piece of work with a goal and a deadline.",
                    "example": "I am working on a new project this sprint.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "proyecto",
                            "meaning": "Un trabajo planificado con un objetivo y una fecha límite.",
                            "example": "I am working on a new project this sprint.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "progetto",
                            "meaning": "Un lavoro pianificato con un obiettivo e una scadenza.",
                            "example": "I am working on a new project this sprint.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "_____ is the project about? The project we work on is about gaming.",
                "correct_answer": "What",
                "explanation": 'Use "What" to ask about the subject or topic of something.',
                "translations": {
                    "es": {
                        "question": "_____ trata el proyecto? El proyecto en el que trabajamos es sobre videojuegos."
                    },
                    "it": {
                        "question": "_____ riguarda il progetto? Il progetto su cui lavoriamo riguarda i videogiochi."
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "where",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use where to ask about a place or location.",
                    "example": "Where is the code repository?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "dónde",
                            "meaning": "Usa where para preguntar sobre un lugar o ubicación.",
                            "example": "Where is the code repository?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "dove",
                            "meaning": "Usa where per chiedere di un luogo o una posizione.",
                            "example": "Where is the code repository?",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Where is the code?",
                "options": {
                    "options": [
                        {"key": "a", "text": "The code is in the desk"},
                        {"key": "b", "text": "The code is in /src folder"},
                        {"key": "c", "text": "The code is in the office"},
                    ]
                },
                "correct_answer": "b",
                "explanation": "Source code lives in a folder like /src, not in a physical object.",
                "translations": {
                    "es": {"question": "¿Dónde está el código?"},
                    "it": {"question": "Dove si trova il codice?"},
                },
            },
            {
                "type": ExerciseType.READING,
                "question": "What do we know about Tom?",
                "content": "Tom is a game developer. He works at Electronic Arts. He writes code for the Madden game.",
                "options": {
                    "options": [
                        {"key": "a", "text": "Tom writes code"},
                        {"key": "b", "text": "Tom works for Electronic Arts"},
                        {"key": "c", "text": "Tom is a developer"},
                    ]
                },
                "correct_answer": "a,b,c",
                "explanation": "The text confirms all three: Tom writes code, he works at Electronic Arts, and he is a game developer.",
                "translations": {
                    "es": {"question": "¿Qué sabemos sobre Tom?"},
                    "it": {"question": "Cosa sappiamo di Tom?"},
                },
            },
        ],
        "Meeting the new colleague": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "what",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "Use what to ask for information about a thing or a person.",
                    "example": "What is your name?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "qué",
                            "meaning": "Usa what para pedir información sobre algo o alguien.",
                            "example": "What is your name?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "cosa / quale",
                            "meaning": "Usa what per chiedere informazioni su qualcosa o qualcuno.",
                            "example": "What is your name?",
                        }
                    },
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": 'Come formare domande con il verbo "to be"',
                        "content": "Per formare una domanda con ***to be***, inverti il soggetto e il verbo.",
                        "options": {
                            "table": [
                                ["Affermazione", "Domanda"],
                                ["You are Anna.", "Are you Anna?"],
                                ["She is a developer.", "Is she a developer?"],
                                ["Your name is Laura.", "What is your name?"],
                            ],
                        },
                    },
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["What", "your", "name", "is", "?"]},
                "correct_answer": "What is your name ?",
                "explanation": 'Question word + verb "to be" + subject.',
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "nice to meet you",
                "options": {
                    "word_type": "phrase",
                    "meaning": "Say nice to meet you when you are introduced to someone for the first time.",
                    "example": "Hi, I am Anna. Nice to meet you!",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "encantado/a de conocerte",
                            "meaning": "Di nice to meet you cuando te presentan a alguien por primera vez.",
                            "example": "Hi, I am Anna. Nice to meet you!",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "piacere di conoscerti",
                            "meaning": "Dì nice to meet you quando vieni presentato a qualcuno per la prima volta.",
                            "example": "Hi, I am Anna. Nice to meet you!",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "____ is your name? My name is Laura.",
                "correct_answer": "What",
                "explanation": 'Use "What" to ask for information — here, someone\'s name.',
                "translations": {
                    "es": {"question": "____ es tu nombre? Mi nombre es Laura."},
                    "it": {"question": "____ è il tuo nome? Il mio nome è Laura."},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "new",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Use new to describe someone or something that has just arrived or started.",
                    "example": "Anna is the new developer on our team.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "nuevo/a",
                            "meaning": "Usa new para describir a alguien o algo que acaba de llegar o empezar.",
                            "example": "Anna is the new developer on our team.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "nuovo/a",
                            "meaning": "Usa new per descrivere qualcuno o qualcosa che è appena arrivato o iniziato.",
                            "example": "Anna is the new developer on our team.",
                        }
                    },
                },
            },
            {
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
                    "it": {"question": "Cosa è vero riguardo ad Anna?"},
                },
            },
        ],
        "Talking about code": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "line",
                "options": {
                    "word_type": "noun",
                    "meaning": "A single row of code in a file.",
                    "example": "The bug is on line 42.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "línea",
                            "meaning": "Una sola fila de código en un archivo.",
                            "example": "The bug is on line 42.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "riga",
                            "meaning": "Una singola riga di codice in un file.",
                            "example": "The bug is on line 42.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "function",
                "options": {
                    "word_type": "noun",
                    "meaning": "A block of code that does a specific task.",
                    "example": "This function calculates the score.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "función",
                            "meaning": "Un bloque de código que realiza una tarea específica.",
                            "example": "This function calculates the score.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "funzione",
                            "meaning": "Un blocco di codice che svolge un compito specifico.",
                            "example": "This function calculates the score.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "feature",
                "options": {
                    "word_type": "noun",
                    "meaning": "A piece of functionality in a product.",
                    "example": "We are building a new login feature.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "funcionalidad",
                            "meaning": "Una parte de la funcionalidad de un producto.",
                            "example": "We are building a new login feature.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "funzionalità",
                            "meaning": "Una parte della funzionalità di un prodotto.",
                            "example": "We are building a new login feature.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Where is the code for the log in feature? It ___ in line 57.",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "am"},
                    ]
                },
                "correct_answer": "a",
                "explanation": 'Use "is" with "it" — the third person singular form of "to be".',
                "translations": {
                    "es": {
                        "question": "¿Dónde está el código para la función de inicio de sesión? ___ en la línea 57."
                    },
                    "it": {
                        "question": "Dove si trova il codice per la funzionalità di login? ___ alla riga 57."
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "What does this function do? It prints ___ world.",
                "correct_answer": "Hello",
                "explanation": '"Hello world" is the classic first program — it just prints a greeting.',
                "translations": {
                    "es": {"question": "¿Qué hace esta función? Imprime ___ world."},
                    "it": {"question": "Cosa fa questa funzione? Stampa ___ world."},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "file",
                "options": {
                    "word_type": "noun",
                    "meaning": "A document that stores code or data on a computer.",
                    "example": "Open the file called index.js.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "archivo",
                            "meaning": "Un documento que almacena código o datos en un ordenador.",
                            "example": "Open the file called index.js.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "file",
                            "meaning": "Un documento che memorizza codice o dati su un computer.",
                            "example": "Open the file called index.js.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "folder",
                "options": {
                    "word_type": "noun",
                    "meaning": "A directory that contains files or other folders.",
                    "example": "All the tests are in the /tests folder.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "carpeta",
                            "meaning": "Un directorio que contiene archivos u otras carpetas.",
                            "example": "All the tests are in the /tests folder.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "cartella",
                            "meaning": "Una directory che contiene file o altre cartelle.",
                            "example": "All the tests are in the /tests folder.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "test",
                "options": {
                    "word_type": "noun / verb",
                    "meaning": "Code that checks other code works correctly.",
                    "example": "I need to write a test for this function.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "prueba / probar",
                            "meaning": "Código que verifica que otro código funciona correctamente.",
                            "example": "I need to write a test for this function.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "test / testare",
                            "meaning": "Codice che verifica che altro codice funzioni correttamente.",
                            "example": "I need to write a test for this function.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.READING,
                "question": "What does the new file do?",
                "content": "The code in this folder is related to the new game project. The new file will add tests for the game.",
                "options": {
                    "options": [
                        {"key": "a", "text": "It has the game code"},
                        {"key": "b", "text": "It has the tests for the game"},
                        {
                            "key": "c",
                            "text": "It has the documentation for the game",
                        },
                    ]
                },
                "correct_answer": "b",
                "explanation": 'The text says "the new file will add tests for the game".',
                "translations": {
                    "es": {"question": "¿Qué hace el nuevo archivo?"},
                    "it": {"question": "Cosa fa il nuovo file?"},
                },
            },
        ],
        "Interacting with colleagues": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "new",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Use new to describe someone or something that has just arrived or started.",
                    "example": "Anna is the new developer on our team.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "nuevo/a",
                            "meaning": "Usa new para describir a alguien o algo que acaba de llegar o empezar.",
                            "example": "Anna is the new developer on our team.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "nuovo/a",
                            "meaning": "Usa new per descrivere qualcuno o qualcosa che è appena arrivato o iniziato.",
                            "example": "Anna is the new developer on our team.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "_____ you the new product manager? No, that's Sam. I'm the new frontend developer.",
                "correct_answer": "Are",
                "explanation": 'Use "Are" to form a yes/no question with "you".',
                "translations": {
                    "es": {
                        "question": "_____ usted el nuevo product manager? No, ese es Sam. Soy el nuevo desarrollador frontend."
                    },
                    "it": {
                        "question": "_____ tu il nuovo product manager? No, quello è Sam. Sono il nuovo sviluppatore frontend."
                    },
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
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
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "know",
                "options": {
                    "word_type": "verb",
                    "meaning": "To have information or be aware of something.",
                    "example": "I don't know where the documentation is.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "saber / conocer",
                            "meaning": "Tener información o ser consciente de algo.",
                            "example": "I don't know where the documentation is.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "sapere / conoscere",
                            "meaning": "Avere informazioni o essere a conoscenza di qualcosa.",
                            "example": "I don't know where the documentation is.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "yes",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use yes to give a positive answer.",
                    "example": "Yes, I know how to use Git.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "sí",
                            "meaning": "Usa yes para dar una respuesta positiva.",
                            "example": "Yes, I know how to use Git.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "sì",
                            "meaning": "Usa yes per dare una risposta positiva.",
                            "example": "Yes, I know how to use Git.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "no",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Use no to give a negative answer.",
                    "example": "No, I haven't pushed the changes yet.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "no",
                            "meaning": "Usa no para dar una respuesta negativa.",
                            "example": "No, I haven't pushed the changes yet.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "no",
                            "meaning": "Usa no per dare una risposta negativa.",
                            "example": "No, I haven't pushed the changes yet.",
                        }
                    },
                },
            },
            {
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
                    "it": {
                        "question": "Il nuovo sviluppatore sa dove si trova la documentazione?"
                    },
                },
            },
        ],
    },
    "Daily standup": {
        "Blockers": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "blocker",
                "options": {
                    "word_type": "noun",
                    "meaning": "Something that stops you from progressing with your work.",
                    "example": "There is one blocker — I cannot access the database.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "bloqueo / impedimento",
                            "meaning": "Algo que te impide avanzar en tu trabajo.",
                            "example": "There is one blocker — I cannot access the database.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "blocco / impedimento",
                            "meaning": "Qualcosa che ti impedisce di avanzare nel lavoro.",
                            "example": "There is one blocker — I cannot access the database.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT describe an action?",
                "options": {
                    "options": [
                        {"key": "a", "text": "finish"},
                        {"key": "b", "text": "start"},
                        {"key": "c", "text": "blocker"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Finish" and "start" are verbs (actions). "Blocker" is a noun — it is a thing, not an action.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO describe una acción?"},
                    "it": {"question": "Quale parola NON descrive un'azione?"},
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "There is (C'è)",
                        "content": "Usa ***there is*** per dire che qualcosa esiste o è presente. Si usa con sostantivi ***singolari*** (una cosa).\n\n\"There is\" può essere abbreviato in ***there's*** nell'inglese parlato.",
                        "options": {
                            "table": [
                                ["Forma", "Uso", "Esempio"],
                                [
                                    "There is",
                                    "Esiste una cosa",
                                    "There is one blocker.",
                                ],
                                [
                                    "There's",
                                    "Informale / parlato",
                                    "There's a problem with my code.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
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
                    "it": {"question": "There ___ one blocker."},
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "Plurali: aggiungere -s e -es",
                        "content": "Per parlare di più di una cosa in inglese, aggiungi ***-s*** o ***-es*** al sostantivo.\n\n**Aggiungi -s** alla maggior parte dei sostantivi (es. blocker → blockers).\n\n**Aggiungi -es** quando il sostantivo finisce in -s, -sh, -ch, -x o -o (es. branch → branches).\n\nAltri plurali irregolari saranno trattati nelle lezioni future.",
                        "options": {
                            "table": [
                                ["Singolare", "Plurale", "Regola"],
                                ["blocker", "blockers", "aggiungi -s"],
                                ["problem", "problems", "aggiungi -s"],
                                [
                                    "branch",
                                    "branches",
                                    "finisce in -ch: aggiungi -es",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "1 problem, 2 ______.",
                "correct_answer": "problems",
                "explanation": 'Add -s to "problem" to make the plural: problems.',
                "translations": {
                    "es": {"question": "1 problem, 2 ______."},
                    "it": {"question": "1 problem, 2 ______."},
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "There are (Ci sono)",
                        "content": "Usa ***there are*** per dire che esiste più di una cosa o che sono presenti. Si usa con sostantivi al ***plurale***.",
                        "options": {
                            "table": [
                                ["Forma", "Uso", "Esempio"],
                                [
                                    "There is",
                                    "Una cosa (singolare)",
                                    "There is one blocker.",
                                ],
                                [
                                    "There are",
                                    "Più di una (plurale)",
                                    "There are two blockers.",
                                ],
                            ],
                        },
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "somebody",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "An unknown or unspecified person.",
                    "example": "Can somebody help me with this bug?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "alguien",
                            "meaning": "Una persona desconocida o no especificada.",
                            "example": "Can somebody help me with this bug?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "qualcuno",
                            "meaning": "Una persona sconosciuta o non specificata.",
                            "example": "Can somebody help me with this bug?",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "can",
                "options": {
                    "word_type": "modal verb",
                    "meaning": "Used to ask for or offer help, or to say that something is possible.",
                    "example": "Can somebody help me?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "poder",
                            "meaning": "Se usa para pedir o ofrecer ayuda, o para decir que algo es posible.",
                            "example": "Can somebody help me?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "potere",
                            "meaning": "Si usa per chiedere o offrire aiuto, o per dire che qualcosa è possibile.",
                            "example": "Can somebody help me?",
                        }
                    },
                },
            },
            {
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
                    "it": {"question": "Il membro del team ha bisogno di aiuto?"},
                },
            },
        ],
        "No blockers": [
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": 'Negativo con "there is / there are"',
                        "content": "Per formare una frase negativa con ***there is*** o ***there are***, aggiungi ***no*** dopo il verbo.\n\nPuoi anche usare ***not any*** al posto di ***no*** — entrambe sono corrette.",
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
                    "it": {"question": "There ___ no blockers."},
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "There are ___ blockers.",
                "correct_answer": "no",
                "explanation": 'Use "no" after "there are" to make a negative sentence.',
                "translations": {
                    "es": {"question": "There are ___ blockers."},
                    "it": {"question": "There are ___ blockers."},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["There", "are", "no", "blockers"]},
                "correct_answer": "There are no blockers",
                "explanation": "The correct order is: There + are + no + blockers.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT describe an obstacle or issue?",
                "options": {
                    "options": [
                        {"key": "a", "text": "blocker"},
                        {"key": "b", "text": "problem"},
                        {"key": "c", "text": "work"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Blocker" and "problem" are both obstacles. "Work" is what you do — it is not an obstacle.',
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO describe un obstáculo o problema?"
                    },
                    "it": {
                        "question": "Quale parola NON descrive un ostacolo o un problema?"
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "everything",
                "options": {
                    "word_type": "pronoun",
                    "meaning": "All things; used to say that all is fine or complete.",
                    "example": "Everything works — no blockers today.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "todo",
                            "meaning": "Todas las cosas; se usa para decir que todo está bien o completo.",
                            "example": "Everything works — no blockers today.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "tutto",
                            "meaning": "Tutte le cose; si usa per dire che tutto va bene o è completo.",
                            "example": "Everything works — no blockers today.",
                        }
                    },
                },
            },
            {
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
                    "it": {"question": "Ci sono blocchi?"},
                },
            },
        ],
        "Help!": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "help",
                "options": {
                    "word_type": "verb / noun",
                    "meaning": "To assist someone; or the assistance given.",
                    "example": "Can you help me with this bug?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "ayudar / ayuda",
                            "meaning": "Asistir a alguien; o la asistencia prestada.",
                            "example": "Can you help me with this bug?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "aiutare / aiuto",
                            "meaning": "Assistere qualcuno; o l'assistenza fornita.",
                            "example": "Can you help me with this bug?",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "problem",
                "options": {
                    "word_type": "noun",
                    "meaning": "A situation that is difficult or causes trouble.",
                    "example": "I have a problem with my tests.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "problema",
                            "meaning": "Una situación difícil o que causa problemas.",
                            "example": "I have a problem with my tests.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "problema",
                            "meaning": "Una situazione difficile o che causa problemi.",
                            "example": "I have a problem with my tests.",
                        }
                    },
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": "Domande al presente semplice con do / does",
                        "content": "Per formare una domanda sì/no al presente semplice, usa ***do*** o ***does*** prima del soggetto.\n\nUsa ***do*** con I, you, we, they.\nUsa ***does*** con he, she, it — e il verbo principale NON ha -s.\n\nQuesto è diverso dalle affermazioni, dove he/she/it aggiunge -s al verbo.",
                        "options": {
                            "table": [
                                ["Soggetto", "Forma della domanda", "Esempio"],
                                [
                                    "I / You / We / They",
                                    "Do + soggetto + verbo",
                                    "Do you need help?",
                                ],
                                [
                                    "He / She / It",
                                    "Does + soggetto + verbo (senza -s)",
                                    "Does she need help?",
                                ],
                            ],
                        },
                    },
                },
            },
            {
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
                    "it": {"question": "___ you help me?"},
                },
            },
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "I have a ___.",
                "options": {
                    "options": [
                        {"key": "a", "text": "problem"},
                        {"key": "b", "text": "solution"},
                        {"key": "c", "text": "work"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"I have a problem" means you are experiencing a difficulty.',
                "translations": {
                    "es": {"question": "I have a ___."},
                    "it": {"question": "I have a ___."},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["Can", "you", "help", "me"]},
                "correct_answer": "Can you help me",
                "explanation": '"Can you help me?" is a polite request for assistance.',
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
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
                    "it": {"question": "La persona chiede aiuto?"},
                },
            },
        ],
        "Is there any blocker?": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "any",
                "options": {
                    "word_type": "determiner",
                    "meaning": "Used in questions and negatives to refer to an unspecified amount or number.",
                    "example": "Are there any blockers today?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "algún / ningún",
                            "meaning": "Se usa en preguntas y frases negativas para referirse a una cantidad no especificada.",
                            "example": "Are there any blockers today?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "qualche / nessun",
                            "meaning": "Si usa in domande e frasi negative per riferirsi a una quantità non specificata.",
                            "example": "Are there any blockers today?",
                        }
                    },
                },
            },
            {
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
                "correct_answer": "understood",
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
                    "it": {
                        "question": 'Domande con "there is / there are"',
                        "content": "Per chiedere se qualcosa esiste, inverti il soggetto e il verbo: metti ***is*** o ***are*** all'inizio.\n\nUsa ***any*** nelle domande con sostantivi al plurale.",
                        "options": {
                            "table": [
                                ["Affermazione", "Domanda"],
                                ["There is a blocker.", "Is there a blocker?"],
                                ["There are blockers.", "Are there any blockers?"],
                            ],
                        },
                    },
                },
            },
            {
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
                    "it": {"question": "___ there any blockers?"},
                },
            },
            {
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
                    "it": {"question": "Are there ___ blockers?"},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["Are", "there", "any", "blockers"]},
                "correct_answer": "Are there any blockers",
                "explanation": "The correct order is: Are + there + any + blockers.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "question",
                "options": {
                    "word_type": "noun",
                    "meaning": "A sentence that asks for information.",
                    "example": "Are there any blockers? — That is a question.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "pregunta",
                            "meaning": "Una oración que pide información.",
                            "example": "Are there any blockers? — That is a question.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "domanda",
                            "meaning": "Una frase che chiede informazioni.",
                            "example": "Are there any blockers? — That is a question.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT a verb?",
                "options": {
                    "options": [
                        {"key": "a", "text": "is"},
                        {"key": "b", "text": "are"},
                        {"key": "c", "text": "question"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Is" and "are" are forms of the verb "to be". "Question" is a noun.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO es un verbo?"},
                    "it": {"question": "Quale parola NON è un verbo?"},
                },
            },
            {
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
                    "it": {"question": "La persona fa una domanda?"},
                },
            },
        ],
        "Asking for help": [
            {
                "type": ExerciseType.VOCABULARY,
                "question": "need",
                "options": {
                    "word_type": "verb",
                    "meaning": "To require something; to not be able to continue without it.",
                    "example": "I need help with this error.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "necesitar",
                            "meaning": "Requerir algo; no poder continuar sin ello.",
                            "example": "I need help with this error.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "avere bisogno",
                            "meaning": "Richiedere qualcosa; non poter continuare senza di esso.",
                            "example": "I need help with this error.",
                        }
                    },
                },
            },
            {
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
                    "it": {"question": "I ___ help."},
                },
            },
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "She ___ help.",
                "correct_answer": "needs",
                "explanation": 'With "she", add -s to the verb: needs.',
                "translations": {
                    "es": {"question": "She ___ help."},
                    "it": {"question": "She ___ help."},
                },
            },
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["I", "need", "help"]},
                "correct_answer": "I need help",
                "explanation": "Subject + verb + object: I need help.",
                "translations": {
                    "es": {"question": "Pon las palabras en orden:"},
                    "it": {"question": "Metti le parole in ordine:"},
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "fix",
                "options": {
                    "word_type": "verb",
                    "meaning": "To repair or solve a problem in code.",
                    "example": "Can you help me fix this bug?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "arreglar / corregir",
                            "meaning": "Reparar o resolver un problema en el código.",
                            "example": "Can you help me fix this bug?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "correggere / risolvere",
                            "meaning": "Riparare o risolvere un problema nel codice.",
                            "example": "Can you help me fix this bug?",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word is NOT about repairing or improving something?",
                "options": {
                    "options": [
                        {"key": "a", "text": "fix"},
                        {"key": "b", "text": "problem"},
                        {"key": "c", "text": "bug"},
                    ]
                },
                "correct_answer": "a",
                "explanation": '"Problem" and "bug" are both issues. "Fix" is the action of solving them — it is not the issue itself.',
                "translations": {
                    "es": {
                        "question": "¿Qué palabra NO trata de reparar o mejorar algo?"
                    },
                    "it": {
                        "question": "Quale parola NON riguarda la riparazione o il miglioramento di qualcosa?"
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "bad",
                "options": {
                    "word_type": "adjective",
                    "meaning": "Of poor quality; not good.",
                    "example": "This code looks bad — we need to refactor it.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "malo / mal",
                            "meaning": "De mala calidad; no bueno.",
                            "example": "This code looks bad — we need to refactor it.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "brutto / cattivo",
                            "meaning": "Di scarsa qualità; non buono.",
                            "example": "This code looks bad — we need to refactor it.",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "how",
                "options": {
                    "word_type": "adverb",
                    "meaning": "Used to ask about the way something is done.",
                    "example": "Do you know how to fix it?",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "cómo",
                            "meaning": "Se usa para preguntar sobre la manera en que se hace algo.",
                            "example": "Do you know how to fix it?",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "come",
                            "meaning": "Si usa per chiedere il modo in cui si fa qualcosa.",
                            "example": "Do you know how to fix it?",
                        }
                    },
                },
            },
            {
                "type": ExerciseType.VOCABULARY,
                "question": "well",
                "options": {
                    "word_type": "adverb",
                    "meaning": "In a good or satisfactory way.",
                    "example": "The tests run well — no failures.",
                },
                "correct_answer": "understood",
                "translations": {
                    "es": {
                        "options": {
                            "word": "bien",
                            "meaning": "De manera buena o satisfactoria.",
                            "example": "The tests run well — no failures.",
                        }
                    },
                    "it": {
                        "options": {
                            "word": "bene",
                            "meaning": "In modo buono o soddisfacente.",
                            "example": "The tests run well — no failures.",
                        }
                    },
                },
            },
            {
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
                    "it": {"question": "Cosa è vero?"},
                },
            },
        ],
    },
}
