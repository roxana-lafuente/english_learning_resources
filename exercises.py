"""
One sample exercise for each available exercise type.
Uses the same format as backend/scripts/exercises/<level>.py.

This file is a reference — it is not loaded by the seed script.
"""

from backend.app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Exercise Type Samples": {
        "All Types": [
            # ------------------------------------------------------------------
            # vocabulary
            # Informational card: shows a word, its type, meaning, and example.
            # correct_answer is always "understood".
            # ------------------------------------------------------------------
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
                },
            },
            # ------------------------------------------------------------------
            # theory
            # Informational card: explains a grammar rule with an optional table
            # and examples. correct_answer is always "understood".
            # Examples must always be in English — never translated.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.THEORY,
                "question": 'The verb "to be"',
                "content": "To introduce yourself and others, we use the verb ***to be***.",
                "options": {
                    "table": [
                        ["I", "am ('m)"],
                        ["You", "are ('re)"],
                        ["He / She / It", "is ('s)"],
                        ["We / They", "are ('re)"],
                    ],
                    "examples": [
                        {"sentence": "I am a software developer."},
                        {"sentence": "She is our new UX designer."},
                    ],
                },
                "correct_answer": "understood",
                "explanation": 'Use "am" with "I", "is" with "he/she/it", and "are" with "you/we/they".',
                "translations": {
                    "es": {
                        "question": 'El verbo "ser/estar"',
                        "content": "Para presentarte y presentar a otros, usamos el verbo ***to be***.",
                    },
                },
            },
            # ------------------------------------------------------------------
            # fill_gap
            # User types the missing word in the blank.
            # hint is optional: shown in parentheses after the blank when non-empty.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.FILL_GAP,
                "hint": "",
                "question": "I _____ a software engineer.",
                "correct_answer": "am",
                "explanation": 'Use "am" with the pronoun "I".',
                "translations": {
                    "es": {"question": "Yo _____ un ingeniero de software."},
                },
            },
            # ------------------------------------------------------------------
            # multiple_choice
            # User picks one option key (e.g. "b").
            # correct_answer is the key of the correct option.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.MULTIPLE_CHOICE,
                "question": "Which pronoun do you use for a male colleague?",
                "options": {
                    "options": [
                        {"key": "a", "text": "she"},
                        {"key": "b", "text": "he"},
                        {"key": "c", "text": "they"},
                    ]
                },
                "correct_answer": "b",
                "explanation": 'Use "he" to refer to a man.',
                "translations": {
                    "es": {"question": "¿Qué pronombre usas para un colega masculino?"},
                },
            },
            # ------------------------------------------------------------------
            # reading
            # User reads a passage (content) and answers a comprehension question.
            # correct_answer is one or more comma-separated option keys, e.g. "a,c".
            # ------------------------------------------------------------------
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
                "explanation": 'Marco says "I am from Italy".',
                "translations": {
                    "es": {"question": "¿De dónde es Marco?"},
                },
            },
            # ------------------------------------------------------------------
            # reorder_words
            # User arranges the shuffled words into the correct sentence.
            # options.words is displayed shuffled; correct_answer is the sentence.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.REORDER_WORDS,
                "question": "Put the words in order:",
                "options": {"words": ["developer", "I", "software", "am", "a"]},
                "correct_answer": "I am a software developer",
                "translations": {
                    "es": {"question": "Ordena las palabras:"},
                },
            },
            # ------------------------------------------------------------------
            # odd_one_out
            # User picks the option that does not belong to the group.
            # correct_answer is the key of the odd option.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.ODD_ONE_OUT,
                "question": "Which word does NOT belong?",
                "options": {
                    "options": [
                        {"key": "a", "text": "hello"},
                        {"key": "b", "text": "hi"},
                        {"key": "c", "text": "goodbye"},
                        {"key": "d", "text": "hey"},
                    ]
                },
                "correct_answer": "c",
                "explanation": '"Goodbye" is a farewell; the others are all greetings.',
                "translations": {
                    "es": {"question": "¿Qué palabra NO pertenece al grupo?"},
                },
            },
            # ------------------------------------------------------------------
            # matching
            # User matches each left item to its right counterpart.
            # correct_answer is always "matched"; validated as informational.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.MATCHING,
                "question": "Match each greeting with the correct situation.",
                "options": {
                    "pairs": [
                        {"left": "Good morning", "right": "Early in the day"},
                        {"left": "Good evening", "right": "Late in the day"},
                        {"left": "Goodbye", "right": "Farewell"},
                    ]
                },
                "correct_answer": "matched",
            },
            # ------------------------------------------------------------------
            # listen_and_type
            # User hears the audio (content) and types the full sentence.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.LISTEN_AND_TYPE,
                "question": "Listen and type what you hear.",
                "content": "I finish work at 5pm.",
                "correct_answer": "I finish work at 5pm.",
                "explanation": 'The sentence is: "I finish work at 5pm."',
                "translations": {
                    "es": {"question": "Escucha y escribe lo que oyes."},
                },
            },
            # ------------------------------------------------------------------
            # listen_and_fill_gap
            # User hears the audio (content) and types only the missing word
            # shown as a blank in the question sentence.
            # ------------------------------------------------------------------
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
            # ------------------------------------------------------------------
            # listen_and_repeat
            # User hears the audio (content) and speaks it aloud.
            # The frontend sends the speech-to-text transcription (read-only).
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.LISTEN_AND_REPEAT,
                "question": "Listen and repeat.",
                "content": "Hello.",
                "correct_answer": "hello",
                "explanation": '"Hello" is a standard greeting.',
                "translations": {
                    "es": {"question": "Escucha y repite."},
                },
            },
            # ------------------------------------------------------------------
            # listen_and_reorder
            # User hears the audio (content) and arranges the scrambled words
            # (options.words) into the correct order.
            # ------------------------------------------------------------------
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
            # ------------------------------------------------------------------
            # read_aloud
            # User reads the displayed sentence (content) aloud.
            # The frontend sends the speech-to-text transcription (read-only).
            # ------------------------------------------------------------------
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
            # ------------------------------------------------------------------
            # write_opposite
            # User types the opposite of the word in the question.
            # correct_answer is pipe-separated accepted variants.
            # hint is optional: shown in parentheses after the blank when non-empty.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.WRITE_OPPOSITE,
                "hint": "",
                "question": "What is the opposite of 'hello'?",
                "correct_answer": "bye|bye bye|goodbye|good bye",
                "explanation": "Common ways to say goodbye: bye, bye bye, goodbye.",
                "translations": {
                    "es": {"question": "¿Cuál es el opuesto de 'hello'?"},
                },
            },
            # ------------------------------------------------------------------
            # write_synonym
            # User types a synonym of the word in the question.
            # correct_answer is pipe-separated accepted variants.
            # hint is optional: shown in parentheses after the blank when non-empty.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.WRITE_SYNONYM,
                "hint": "",
                "question": "Write a synonym for 'hi'.",
                "correct_answer": "hello|hey",
                "explanation": '"Hi", "hello", and "hey" are all informal greetings.',
                "translations": {
                    "es": {"question": "Escribe un sinónimo de 'hi'."},
                },
            },
            # ------------------------------------------------------------------
            # error_correction
            # User rewrites the sentence shown in the question with its error fixed.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.ERROR_CORRECTION,
                "question": "She say hello to her colleague.",
                "correct_answer": "She says hello to her colleague.",
                "explanation": 'With "she", the verb needs -s: says, not say.',
                "translations": {
                    "es": {"question": "She say hello to her colleague."},
                },
            },
            # ------------------------------------------------------------------
            # sentence_transformation
            # User rewrites the sentence in content according to the cue in question.
            # ------------------------------------------------------------------
            {
                "type": ExerciseType.SENTENCE_TRANSFORMATION,
                "question": "Rewrite the sentence using 'she'.",
                "content": "I am a software engineer.",
                "correct_answer": "She is a software engineer.",
                "explanation": '"I am" becomes "she is" when changing subject from first to third person.',
                "translations": {
                    "es": {"question": "Reescribe la oración usando 'she'."},
                },
            },
        ],
    },
}
