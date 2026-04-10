"""
Seed script: creates exercises for every lesson.

Structure: topic → lesson → CEFR band (a1…c2) → exercises. Each lesson keeps the same exercises as before: one per band for a1 through c1 (mapped from former difficulty 1–5); c2 is empty for you to fill later.

Usage (from the backend/ directory):
    python scripts/seed_exercises.py
"""

import os
import sys

sys.path.append(os.path.join(os.getcwd()))

from app.database import SessionLocal
from app.models.exercise import Exercise, ExerciseType
from app.models.lesson import Lesson
from app.models.topic import Topic

# ---------------------------------------------------------------------------
# CEFR bands: each band key maps to stored difficulty 1–6 on Exercise (API uses "A1"…"C2" only).
# ---------------------------------------------------------------------------

CEFR_LEVEL_IDS: tuple[str, ...] = ("a1", "a2", "b1", "b2", "c1", "c2")

LEVEL_TO_DIFFICULTY: dict[str, int] = {
    "a1": 1,
    "a2": 2,
    "b1": 3,
    "b2": 4,
    "c1": 5,
    "c2": 6,
}

# ---------------------------------------------------------------------------
# Exercise bank
# topic_title → lesson_title → band → list of exercise dicts
# ---------------------------------------------------------------------------

EXERCISES_BY_TOPIC: dict[str, dict[str, dict[str, list[dict]]]] = {
    "Daily Standup": {
        "Yesterday's progress": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Yesterday I _______ the login endpoint and pushed a pull request.",
                    "correct_answer": "finished",
                    "explanation": "Use simple past to report completed work.",
                }
            ],
            "a2": [
                {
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
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which phrase does NOT belong in a 'yesterday's progress' update?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "I fixed the null pointer bug."},
                            {"key": "b", "text": "I merged the caching PR."},
                            {"key": "c", "text": "Tomorrow I will deploy the feature."},
                            {
                                "key": "d",
                                "text": "I pair-programmed with Sara on the API layer.",
                            },
                        ]
                    },
                    "correct_answer": "Tomorrow I will deploy the feature.",
                    "explanation": "Yesterday's progress covers past work only — future plans belong in a different standup section.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Yesterday I completed the user authentication module.",
                    "correct_answer": "Yesterday I completed the user authentication module.",
                    "explanation": "A concise past-tense statement is ideal for reporting completed work.",
                }
            ],
            "c2": [],
        },
        "Today's plan": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Today I _______ to finish the unit tests for the payment service.",
                    "correct_answer": "plan",
                    "explanation": "'I plan to' is a natural way to state today's goal.",
                }
            ],
            "a2": [
                {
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
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What is Ana's main focus for today?",
                    "content": "Ana says: 'Today I'm going to focus on the CI pipeline. The builds have been slow, so I'll investigate the caching configuration and open a PR if I find a fix.'",
                    "correct_answer": "fixing the CI pipeline",
                    "explanation": "Ana explicitly states she will focus on the CI pipeline.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Today I am going to deploy the new search feature to production.",
                    "correct_answer": "Today I am going to deploy the new search feature to production.",
                    "explanation": "'Going to' + infinitive is a natural way to express a decided plan.",
                }
            ],
            "c2": [],
        },
        "Flagging blockers": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I'm _______ on getting access to the production logs — could someone help?",
                    "correct_answer": "blocked",
                    "explanation": "'I'm blocked on' is the standard phrase to flag an impediment.",
                }
            ],
            "a2": [
                {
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
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which phrase is NOT appropriate for flagging a blocker?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "I'm stuck on the dependency upgrade.",
                            },
                            {
                                "key": "b",
                                "text": "I need help getting access to the staging database.",
                            },
                            {"key": "c", "text": "I finished the feature yesterday."},
                            {
                                "key": "d",
                                "text": "I'm waiting on the security team's sign-off.",
                            },
                        ]
                    },
                    "correct_answer": "I finished the feature yesterday.",
                    "explanation": "Reporting completed work belongs in 'yesterday's progress', not blockers.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I'm blocked on the API contract — the backend team hasn't finalized the response format.",
                    "correct_answer": "I'm blocked on the API contract — the backend team hasn't finalized the response format.",
                    "explanation": "A good blocker statement identifies the impediment and its source.",
                }
            ],
            "c2": [],
        },
        "The complete standup": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Yesterday I fixed the login bug. Today I _______ write tests for it. No blockers.",
                    "correct_answer": "will",
                    "explanation": "'Will' expresses a planned future action in a standup.",
                }
            ],
            "a2": [
                {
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
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What is Tom's blocker?",
                    "content": "Tom's standup: 'Yesterday I finished the search indexer. Today I'm going to integrate it with the frontend. I'm blocked on the design mock-ups — the design team hasn't shared them yet.'",
                    "correct_answer": "the design mock-ups not being shared by the design team",
                    "explanation": "Tom clearly states he is waiting on mock-ups from the design team.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a complete standup sentence:",
                    "options": {"words": ["no", "have", "I", "blockers", "currently"]},
                    "correct_answer": "I currently have no blockers",
                    "explanation": "Ending with 'no blockers' wraps up the standup cleanly.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Yesterday I reviewed two pull requests. Today I will finish the database schema. No blockers.",
                    "correct_answer": "Yesterday I reviewed two pull requests. Today I will finish the database schema. No blockers.",
                    "explanation": "A complete standup covers all three areas in three concise sentences.",
                }
            ],
            "c2": [],
        },
    },
    "Code Reviews": {
        "Leaving comments": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Could you _______ this function? It's doing too many things at once.",
                    "correct_answer": "refactor",
                    "explanation": "'Refactor' means restructuring code without changing its behaviour.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which comment is the most constructive for a code review?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "This is wrong."},
                            {
                                "key": "b",
                                "text": "This helper could be extracted into a separate utility — it would make it easier to test independently.",
                            },
                            {"key": "c", "text": "Why did you write it like this?"},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A good review comment explains what to change and why.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Arrange the words to form a review comment:",
                    "options": {
                        "words": [
                            "adding",
                            "Consider",
                            "here",
                            "a",
                            "comment",
                            "docstring",
                        ]
                    },
                    "correct_answer": "Consider adding a docstring comment here",
                    "explanation": "'Consider' is a polite way to suggest a change without imposing it.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which is NOT a good tone for a code review comment?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Nit: this variable name could be more descriptive.",
                            },
                            {"key": "b", "text": "This is terrible code. Rewrite it."},
                            {
                                "key": "c",
                                "text": "Great approach — I hadn't thought of using a map here.",
                            },
                            {
                                "key": "d",
                                "text": "Optional: you could simplify this with a list comprehension.",
                            },
                        ]
                    },
                    "correct_answer": "This is terrible code. Rewrite it.",
                    "explanation": "Code review comments should be specific and respectful, never dismissive.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Could you add error handling for the case where the response is empty?",
                    "correct_answer": "Could you add error handling for the case where the response is empty?",
                    "explanation": "'Could you' is a polite, collaborative way to request a change.",
                }
            ],
            "c2": [],
        },
        "Requesting changes": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I'd like to _______ changes before we merge — the error handling is missing.",
                    "correct_answer": "request",
                    "explanation": "'Request changes' is the formal action in a code review workflow.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which phrase best introduces a change request?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "This needs a complete rewrite."},
                            {
                                "key": "b",
                                "text": "I'm requesting changes — the authentication logic needs to be moved to middleware.",
                            },
                            {"key": "c", "text": "I don't like this."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A change request should explain what needs to change and why.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What specific change does the reviewer ask for?",
                    "content": "Reviewer: 'I'm blocking this PR. The SQL queries are built with string concatenation, which opens the door to SQL injection. Please use parameterised queries throughout.'",
                    "correct_answer": "use parameterised queries instead of string concatenation",
                    "explanation": "The reviewer clearly identifies the security issue and the required fix.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a change request sentence:",
                    "options": {
                        "words": [
                            "before",
                            "tests",
                            "please",
                            "this",
                            "merging",
                            "add",
                            "unit",
                        ]
                    },
                    "correct_answer": "please add unit tests before merging this",
                    "explanation": "Polite imperatives with context ('before merging') are clear and actionable.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I'm requesting changes — please extract this logic into a separate service class.",
                    "correct_answer": "I'm requesting changes — please extract this logic into a separate service class.",
                    "explanation": "Stating 'requesting changes' followed by the specific ask is clear and direct.",
                }
            ],
            "c2": [],
        },
        "Giving approvals": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Looks good to me — I'm happy to _______ this PR.",
                    "correct_answer": "approve",
                    "explanation": "'Approve' is the standard term for signing off on a pull request.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which message is the most useful approval comment?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "LGTM"},
                            {
                                "key": "b",
                                "text": "Approving. The caching strategy is well thought out and the tests cover the edge cases nicely.",
                            },
                            {"key": "c", "text": "Fine."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "An approval that explains what you verified gives the author useful feedback.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Form an approval message:",
                    "options": {
                        "words": ["clean", "approving", "implementation", "I'm", "the"]
                    },
                    "correct_answer": "I'm approving the clean implementation",
                    "explanation": "Mentioning what you liked makes an approval more meaningful than a silent click.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which phrase would NOT appear in an approval comment?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Great work on the tests."},
                            {"key": "b", "text": "Ship it — this is production-ready."},
                            {
                                "key": "c",
                                "text": "This needs to be redesigned before I can approve it.",
                            },
                            {"key": "d", "text": "LGTM, approving."},
                        ]
                    },
                    "correct_answer": "This needs to be redesigned before I can approve it.",
                    "explanation": "That sentence is a change request, not an approval.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Approved. The refactoring is clean and all edge cases are covered by the tests.",
                    "correct_answer": "Approved. The refactoring is clean and all edge cases are covered by the tests.",
                    "explanation": "Briefly explaining why you approve helps the author understand what good looks like.",
                }
            ],
            "c2": [],
        },
        "Handling disagreements": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I see your point, but I _______ disagree — here's why.",
                    "correct_answer": "respectfully",
                    "explanation": "'Respectfully disagree' acknowledges the other view while stating your own.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which is the best way to handle a disagreement during a code review?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "You're wrong. My approach is better.",
                            },
                            {
                                "key": "b",
                                "text": "I see it differently — could we jump on a call to discuss the trade-offs?",
                            },
                            {
                                "key": "c",
                                "text": "Let's just merge it, it doesn't matter.",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Proposing a conversation shifts from text debate to a constructive discussion.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "How does the author respond to the reviewer's concern?",
                    "content": "Reviewer: 'I think using a global variable here is risky.' Author: 'I understand the concern — I've added a comment explaining the trade-off, but I believe the alternative would add too much complexity for this use case. Happy to discuss further if needed.'",
                    "correct_answer": "by acknowledging the concern, explaining the trade-off, and offering to discuss further",
                    "explanation": "The author validates the reviewer's concern while defending the decision with reasoning.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a diplomatic disagreement sentence:",
                    "options": {
                        "words": [
                            "approach",
                            "considered",
                            "have",
                            "an",
                            "you",
                            "alternative",
                            "this",
                        ]
                    },
                    "correct_answer": "have you considered an alternative approach this",
                    "explanation": "Asking 'have you considered' opens a dialogue rather than dismissing the reviewer.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I appreciate the feedback, but I'd like to keep this approach — let me explain my reasoning.",
                    "correct_answer": "I appreciate the feedback, but I'd like to keep this approach — let me explain my reasoning.",
                    "explanation": "Thanking the reviewer and offering an explanation keeps the conversation professional.",
                }
            ],
            "c2": [],
        },
    },
    "Technical Writing": {
        "Writing a commit message": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A commit message should be written in the _______ mood: 'Fix bug' not 'Fixed bug'.",
                    "correct_answer": "imperative",
                    "explanation": "Git's own commit messages use the imperative mood, e.g. 'Merge branch'.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which commit message follows best practices?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "stuff"},
                            {
                                "key": "b",
                                "text": "Fix null pointer exception in user session timeout handler",
                            },
                            {
                                "key": "c",
                                "text": "Fixed the bug that was causing issues",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A good commit message is concise, imperative, and specific about what was changed.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Form a well-structured commit message:",
                    "options": {
                        "words": [
                            "memory",
                            "leak",
                            "in",
                            "connection",
                            "Fix",
                            "pool",
                            "the",
                        ]
                    },
                    "correct_answer": "Fix memory leak in the connection pool",
                    "explanation": "Start with a verb, state the issue type, then describe the location.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which of these is a poor commit message?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Add rate limiting to the public API"},
                            {"key": "b", "text": "WIP"},
                            {
                                "key": "c",
                                "text": "Remove deprecated authentication endpoint",
                            },
                            {
                                "key": "d",
                                "text": "Improve error messages for invalid input",
                            },
                        ]
                    },
                    "correct_answer": "WIP",
                    "explanation": "'WIP' (Work in Progress) gives no information about what changed.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Refactor database connection logic to use a connection pool.",
                    "correct_answer": "Refactor database connection logic to use a connection pool.",
                    "explanation": "Clear subject + verb + object is the ideal commit message structure.",
                }
            ],
            "c2": [],
        },
        "Writing a PR description": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A PR description should explain what changed and _______ it was necessary.",
                    "correct_answer": "why",
                    "explanation": "Reviewers need context — what changed is in the diff, why is in the description.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which section should NOT typically be in a PR description?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Summary of changes"},
                            {"key": "b", "text": "Testing steps"},
                            {
                                "key": "c",
                                "text": "Your personal opinion of the codebase",
                            },
                            {"key": "d", "text": "Related tickets or issues"},
                        ]
                    },
                    "correct_answer": "c",
                    "explanation": "PR descriptions focus on the change, not subjective opinions about the code.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What is the main reason for this PR according to the description?",
                    "content": "This PR replaces the home-grown session store with Redis. The current implementation stores sessions in memory, which breaks horizontal scaling. Redis allows all instances to share session data.",
                    "correct_answer": "to fix session sharing for horizontal scaling",
                    "explanation": "The description explains the problem (in-memory sessions break scaling) and the solution (Redis).",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a PR summary sentence:",
                    "options": {
                        "words": [
                            "This",
                            "adds",
                            "PR",
                            "the",
                            "checkout",
                            "flow",
                            "to",
                            "caching",
                        ]
                    },
                    "correct_answer": "This PR adds caching to the checkout flow",
                    "explanation": "PR descriptions open with 'This PR...' followed by the core change.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "This PR fixes the race condition in the background job scheduler.",
                    "correct_answer": "This PR fixes the race condition in the background job scheduler.",
                    "explanation": "'This PR' + action verb + specific problem is a clean PR opening sentence.",
                }
            ],
            "c2": [],
        },
        "Documenting an API endpoint": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A 404 response means the requested _______ was not found.",
                    "correct_answer": "resource",
                    "explanation": "HTTP 404 indicates the server cannot find the requested resource.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which element is essential in API endpoint documentation?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "The developer's name"},
                            {
                                "key": "b",
                                "text": "Request parameters, response schema, and possible error codes",
                            },
                            {
                                "key": "c",
                                "text": "A history of all changes ever made to the endpoint",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Consumers need to know what to send, what they'll receive, and how errors look.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What HTTP method does this endpoint use?",
                    "content": "POST /api/v1/users — Creates a new user. Request body: { email: string, password: string }. Returns 201 with the created user object, or 400 if validation fails.",
                    "correct_answer": "POST",
                    "explanation": "POST is used to create new resources in REST APIs.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which does NOT belong in an API endpoint description?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Required headers"},
                            {"key": "b", "text": "Response body schema"},
                            {"key": "c", "text": "The author's preferred code editor"},
                            {"key": "d", "text": "Authentication requirements"},
                        ]
                    },
                    "correct_answer": "The author's preferred code editor",
                    "explanation": "API documentation is about the contract, not personal preferences.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Returns a 401 Unauthorized error if the token is missing or expired.",
                    "correct_answer": "Returns a 401 Unauthorized error if the token is missing or expired.",
                    "explanation": "Clear error documentation tells consumers exactly when to expect each status code.",
                }
            ],
            "c2": [],
        },
        "Writing a post-mortem": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A post-mortem should focus on _______ causes, not individual blame.",
                    "correct_answer": "root",
                    "explanation": "'Root cause analysis' identifies the underlying system failure, not the person who triggered it.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What is the primary goal of a post-mortem?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "To find out who made the mistake and hold them accountable",
                            },
                            {
                                "key": "b",
                                "text": "To document what happened, why, and how to prevent it in the future",
                            },
                            {
                                "key": "c",
                                "text": "To calculate the financial cost of the incident",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Post-mortems are blameless — they focus on system improvements, not individual fault.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What action item came out of the post-mortem?",
                    "content": "Incident: The payment service was down for 47 minutes. Root cause: a misconfigured environment variable caused the service to fail on startup after the deployment. Action item: add a pre-deployment configuration validation step to the CI pipeline.",
                    "correct_answer": "add a pre-deployment configuration validation step to the CI pipeline",
                    "explanation": "The action item directly addresses the root cause to prevent the same failure.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Form the key post-mortem question:",
                    "options": {
                        "words": [
                            "prevented",
                            "have",
                            "this",
                            "could",
                            "been",
                            "incident",
                            "How",
                        ]
                    },
                    "correct_answer": "How could this incident have been prevented",
                    "explanation": "Post-mortems always ask how to prevent recurrence — not who to blame.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "The outage lasted 23 minutes and affected approximately 4000 users.",
                    "correct_answer": "The outage lasted 23 minutes and affected approximately 4000 users.",
                    "explanation": "Post-mortems quantify impact with precise numbers where possible.",
                }
            ],
            "c2": [],
        },
    },
    "Incident Response": {
        "Declaring an incident": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I'm declaring a _______ — the checkout service is returning 500 errors for all users.",
                    "correct_answer": "incident",
                    "explanation": "Formally declaring an incident signals to the team that a structured response process begins.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which message best declares an incident?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Something seems off with the API."},
                            {
                                "key": "b",
                                "text": "Incident declared: the database is unreachable from all app servers. Severity: P1. I'm the incident commander.",
                            },
                            {
                                "key": "c",
                                "text": "Has anyone looked at the error logs?",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "An incident declaration states what is broken, the severity, and who is coordinating.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build an incident declaration message:",
                    "options": {
                        "words": [
                            "P2",
                            "declaring",
                            "I'm",
                            "incident",
                            "an",
                            "this",
                            "as",
                        ]
                    },
                    "correct_answer": "I'm declaring this as a P2 incident",
                    "explanation": "Including the severity level immediately helps the team calibrate their response.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which piece of information is LEAST important when declaring an incident?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "What service is affected"},
                            {"key": "b", "text": "The severity level"},
                            {"key": "c", "text": "Who is the incident commander"},
                            {"key": "d", "text": "What the developer had for lunch"},
                        ]
                    },
                    "correct_answer": "What the developer had for lunch",
                    "explanation": "Incident declarations should be concise and contain only operationally relevant information.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "We have an active incident — the authentication service is rejecting all login attempts.",
                    "correct_answer": "We have an active incident — the authentication service is rejecting all login attempts.",
                    "explanation": "A clear, factual statement of what is failing is the start of every incident declaration.",
                }
            ],
            "c2": [],
        },
        "Status updates": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Update: we have _______ the root cause — a bad deploy rolled to 30% of servers.",
                    "correct_answer": "identified",
                    "explanation": "'Identified the root cause' is a standard phrase in incident updates.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "How often should you post status updates during an active incident?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Only when the incident is resolved"},
                            {
                                "key": "b",
                                "text": "At regular intervals (e.g. every 15–30 minutes) even if there is no new information",
                            },
                            {"key": "c", "text": "Whenever you feel like it"},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Regular updates reduce noise in the communication channel and keep stakeholders informed.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What is the current status of the incident according to the update?",
                    "content": "Status update [14:32]: We've identified a memory leak in the new image processing service. A fix has been deployed to 50% of servers and error rates are dropping. ETA for full resolution: 20 minutes.",
                    "correct_answer": "a fix is being rolled out and error rates are dropping",
                    "explanation": "The update describes the root cause, progress of the fix, and an estimated resolution time.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a status update sentence:",
                    "options": {
                        "words": [
                            "mitigated",
                            "issue",
                            "The",
                            "been",
                            "has",
                            "partially",
                        ]
                    },
                    "correct_answer": "The issue has been partially mitigated",
                    "explanation": "'Partially mitigated' is accurate when the fix is deployed but not fully effective yet.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "The incident is resolved. Services are back to normal and we are monitoring for recurrence.",
                    "correct_answer": "The incident is resolved. Services are back to normal and we are monitoring for recurrence.",
                    "explanation": "A resolution update confirms the fix, states current state, and mentions monitoring.",
                }
            ],
            "c2": [],
        },
        "Escalation and handoff": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I need to _______ this to the database team — it's beyond my expertise.",
                    "correct_answer": "escalate",
                    "explanation": "'Escalate' means passing an issue to someone with more authority or expertise.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "When handing off an incident to another engineer, what must you communicate?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Current status, what has been tried, and next steps",
                            },
                            {
                                "key": "b",
                                "text": "A full history of every commit made in the last month",
                            },
                            {
                                "key": "c",
                                "text": "Your personal opinion about why the system is poorly designed",
                            },
                        ]
                    },
                    "correct_answer": "a",
                    "explanation": "A handoff gives the incoming engineer the context they need to continue without losing momentum.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What has already been ruled out according to the handoff note?",
                    "content": "Handoff note: The API gateway is returning 503s. I've ruled out a network issue — internal health checks pass. Suspect the upstream auth service. Next step: check the auth service logs. Escalating to @security-team.",
                    "correct_answer": "a network issue",
                    "explanation": "The engineer says internal health checks pass, so the network is not the cause.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a handoff sentence:",
                    "options": {
                        "words": [
                            "over",
                            "taking",
                            "you",
                            "now",
                            "Are",
                            "incident",
                            "this",
                        ]
                    },
                    "correct_answer": "Are you taking over this incident now",
                    "explanation": "A handoff always confirms who is the new incident commander.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I need to escalate this — the issue is in the kernel driver and I don't have the expertise to fix it.",
                    "correct_answer": "I need to escalate this — the issue is in the kernel driver and I don't have the expertise to fix it.",
                    "explanation": "Knowing when to escalate is a sign of experience, not weakness.",
                }
            ],
            "c2": [],
        },
    },
    "Job Interviews": {
        "Introducing yourself": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I'm a backend engineer with five years of _______ building distributed systems.",
                    "correct_answer": "experience",
                    "explanation": "'Experience' is the standard noun used when describing professional background.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which is the best way to open a job interview introduction?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "I need a job."},
                            {
                                "key": "b",
                                "text": "I'm a software engineer with 4 years of experience in mobile development, currently at Fintech Corp where I lead the iOS team.",
                            },
                            {"key": "c", "text": "My name is on the resume."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A strong introduction states your role, experience level, current employer, and key area.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a professional self-introduction:",
                    "options": {
                        "words": [
                            "on",
                            "I",
                            "currently",
                            "am",
                            "working",
                            "cloud",
                            "infrastructure",
                        ]
                    },
                    "correct_answer": "I am currently working on cloud infrastructure",
                    "explanation": "Starting with your current focus gives interviewers immediate relevant context.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which phrase does NOT belong in a professional self-introduction?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "I specialise in backend systems."},
                            {
                                "key": "b",
                                "text": "I've been in the industry for six years.",
                            },
                            {"key": "c", "text": "My previous employer was terrible."},
                            {
                                "key": "d",
                                "text": "I'm passionate about developer tooling.",
                            },
                        ]
                    },
                    "correct_answer": "My previous employer was terrible.",
                    "explanation": "Never speak negatively about previous employers in an interview.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I have been building web applications for the past three years, mainly with React and Node.js.",
                    "correct_answer": "I have been building web applications for the past three years, mainly with React and Node.js.",
                    "explanation": "Present perfect continuous ('have been building') describes ongoing experience up to now.",
                }
            ],
            "c2": [],
        },
        "Talking about your experience": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "In my previous role, I was _______ for the performance of the data pipeline.",
                    "correct_answer": "responsible",
                    "explanation": "'Responsible for' is the standard phrase when describing your ownership of a system or task.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which answer best uses the STAR method to describe experience?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "I did a lot of backend work."},
                            {
                                "key": "b",
                                "text": "At my last company, the API was slow (Situation). I was tasked with improving it (Task). I introduced Redis caching (Action). Response times dropped by 60% (Result).",
                            },
                            {"key": "c", "text": "I know how to use Redis."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "STAR (Situation, Task, Action, Result) is the standard structured approach for interview answers.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a sentence about past experience:",
                    "options": {
                        "words": ["led", "migration", "the", "I", "cloud", "AWS", "to"]
                    },
                    "correct_answer": "I led the migration to AWS cloud",
                    "explanation": "Active verbs like 'led' and 'built' show ownership and impact.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What measurable result does the candidate mention?",
                    "content": "In my last role I optimised the search algorithm, which reduced average query time from 800ms to 120ms. This directly improved our user retention rate by 15%.",
                    "correct_answer": "query time reduced from 800ms to 120ms and user retention improved by 15%",
                    "explanation": "Quantified results make interview answers concrete and memorable.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I spent two years working on the payments infrastructure at a fintech startup.",
                    "correct_answer": "I spent two years working on the payments infrastructure at a fintech startup.",
                    "explanation": "'I spent X years working on Y at Z' is a natural and concise experience statement.",
                }
            ],
            "c2": [],
        },
        "Technical questions": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A hash map provides O(1) average _______ for lookups.",
                    "correct_answer": "complexity",
                    "explanation": "Time complexity is the standard measure for algorithm performance.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "If you don't know the answer to a technical interview question, what should you do?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Make something up and hope for the best.",
                            },
                            {
                                "key": "b",
                                "text": "Say 'I don't know' and then explain how you would find the answer.",
                            },
                            {"key": "c", "text": "Change the subject immediately."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Interviewers value intellectual honesty and problem-solving approach over pretending to know everything.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a sentence for thinking out loud during a technical question:",
                    "options": {
                        "words": ["approach", "I'd", "sorting", "a", "take", "greedy"]
                    },
                    "correct_answer": "I'd take a greedy sorting approach",
                    "explanation": "Narrating your thought process helps interviewers understand how you think.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which is NOT a helpful phrase when working through a technical question?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Let me think through this step by step.",
                            },
                            {
                                "key": "b",
                                "text": "I'm not sure, but my instinct is to start with...",
                            },
                            {"key": "c", "text": "This is easy — everyone knows this."},
                            {
                                "key": "d",
                                "text": "Could you clarify whether we need to optimise for time or space?",
                            },
                        ]
                    },
                    "correct_answer": "This is easy — everyone knows this.",
                    "explanation": "Dismissive remarks come across as arrogant and don't demonstrate problem-solving skills.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I would use a binary search tree to keep the elements sorted while maintaining fast insertion.",
                    "correct_answer": "I would use a binary search tree to keep the elements sorted while maintaining fast insertion.",
                    "explanation": "Conditional sentences ('I would use') are natural for discussing technical trade-offs.",
                }
            ],
            "c2": [],
        },
        "Behavioural questions": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Tell me about a time you had to _______ a tight deadline.",
                    "correct_answer": "meet",
                    "explanation": "'Meet a deadline' is the standard collocation — not 'make', 'do', or 'achieve'.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which answer best responds to 'Tell me about a conflict with a colleague'?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "I never have conflicts."},
                            {
                                "key": "b",
                                "text": "My colleague was completely wrong and I was right.",
                            },
                            {
                                "key": "c",
                                "text": "We disagreed on the API design. I listened to their concerns, shared my reasoning, and we agreed on a hybrid approach that worked for both teams.",
                            },
                        ]
                    },
                    "correct_answer": "c",
                    "explanation": "Good behavioural answers show collaboration and a resolution, not avoidance or blame.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "What skill does the candidate demonstrate in this answer?",
                    "content": "When our lead engineer left unexpectedly, I stepped up to coordinate the sprint. I organised daily syncs, broke down the remaining work, and we delivered on time. It was challenging but I learnt a lot about team leadership.",
                    "correct_answer": "leadership and initiative",
                    "explanation": "The candidate took ownership in a difficult situation, which demonstrates leadership.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a sentence using the STAR format:",
                    "options": {
                        "words": [
                            "reduced",
                            "result",
                            "the",
                            "As",
                            "a",
                            "onboarding",
                            "time",
                            "by",
                            "50%",
                        ]
                    },
                    "correct_answer": "As a result the onboarding time reduced by 50%",
                    "explanation": "'As a result' links your action to a measurable outcome — the R in STAR.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I took the initiative to document the deployment process, which saved the team hours every release.",
                    "correct_answer": "I took the initiative to document the deployment process, which saved the team hours every release.",
                    "explanation": "'Took the initiative' is a strong phrase that shows proactivity in behavioural answers.",
                }
            ],
            "c2": [],
        },
    },
    "Presenting to Stakeholders": {
        "Explaining a technical decision": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "We chose PostgreSQL over MongoDB because of the strong _______ guarantees we needed.",
                    "correct_answer": "consistency",
                    "explanation": "ACID consistency is often the key argument for choosing a relational database.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "When explaining a technical decision to non-technical stakeholders, you should:",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Use as much jargon as possible to show your expertise.",
                            },
                            {
                                "key": "b",
                                "text": "Focus on business impact: cost, speed, reliability, and risk.",
                            },
                            {"key": "c", "text": "Tell them not to worry about it."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Non-technical audiences care about outcomes — translate the technical choice into business terms.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a sentence explaining a technical decision:",
                    "options": {
                        "words": [
                            "chosen",
                            "microservices",
                            "scalability",
                            "improve",
                            "We've",
                            "to",
                        ]
                    },
                    "correct_answer": "We've chosen microservices to improve scalability",
                    "explanation": "Decision + reason is the minimal structure needed to explain a technical choice.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What business benefit does the speaker use to justify the decision?",
                    "content": "We decided to migrate to a serverless architecture. I know that sounds complex, but in practice it means we only pay for what we use — our infrastructure bill will drop by roughly 40% and we eliminate the need to manage servers.",
                    "correct_answer": "40% reduction in infrastructure costs and no server management",
                    "explanation": "The speaker translates the technical decision into concrete business benefits.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "We evaluated three options and chose the one with the best balance of cost and reliability.",
                    "correct_answer": "We evaluated three options and chose the one with the best balance of cost and reliability.",
                    "explanation": "Mentioning that you evaluated alternatives signals a deliberate, informed decision.",
                }
            ],
            "c2": [],
        },
        "Presenting a roadmap": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "In Q3, we _______ to launch the new reporting dashboard.",
                    "correct_answer": "plan",
                    "explanation": "'Plan to' is a common phrase for stating roadmap intentions without over-committing.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What is the most important thing to communicate in a roadmap presentation?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "The exact line count of each feature",
                            },
                            {
                                "key": "b",
                                "text": "Priorities, expected timelines, and key dependencies",
                            },
                            {
                                "key": "c",
                                "text": "All the work that has been postponed",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Stakeholders need to know what is coming, when, and what could affect the timeline.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a roadmap sentence:",
                    "options": {
                        "words": [
                            "complete",
                            "feature",
                            "the",
                            "We",
                            "quarter",
                            "expect",
                            "to",
                            "next",
                            "search",
                        ]
                    },
                    "correct_answer": "We expect to complete the search feature next quarter",
                    "explanation": "'Expect to' is appropriately cautious — it signals a plan without making a hard commitment.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which does NOT belong in a roadmap presentation?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Our Q1 priority is the mobile app redesign.",
                            },
                            {
                                "key": "b",
                                "text": "We are dependent on the data team for the analytics pipeline.",
                            },
                            {
                                "key": "c",
                                "text": "I personally think the old roadmap was better.",
                            },
                            {
                                "key": "d",
                                "text": "We plan to deliver the payment integration in Q2.",
                            },
                        ]
                    },
                    "correct_answer": "I personally think the old roadmap was better.",
                    "explanation": "Roadmap presentations are forward-looking — personal opinions about past decisions are not relevant.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "The main risk to our timeline is the third-party API integration, which is out of our control.",
                    "correct_answer": "The main risk to our timeline is the third-party API integration, which is out of our control.",
                    "explanation": "Flagging risks proactively in a roadmap presentation builds trust with stakeholders.",
                }
            ],
            "c2": [],
        },
        "Handling tough questions": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "That's a great question — let me _______ back to you with the exact numbers.",
                    "correct_answer": "get",
                    "explanation": "'Get back to you' means you'll follow up later — a professional way to handle questions you can't answer immediately.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "A stakeholder asks a question you can't answer. What should you do?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Make up an answer to avoid looking unprepared.",
                            },
                            {
                                "key": "b",
                                "text": "Acknowledge the question, say you don't have that data now, and commit to following up.",
                            },
                            {
                                "key": "c",
                                "text": "Tell them it's not an important question.",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Honesty and a follow-up commitment are more credible than an improvised answer.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.READING,
                    "question": "How does the presenter handle the challenging question?",
                    "content": "Stakeholder: 'Why is this taking six months? Our competitors shipped something similar in two.' Presenter: 'That's fair feedback. Their solution covers fewer edge cases and doesn't integrate with legacy systems. I can send you a comparison document after this session.'",
                    "correct_answer": "by acknowledging the concern, providing context, and offering a follow-up document",
                    "explanation": "The presenter validates the question, gives a factual explanation, and offers further detail — avoiding defensiveness.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a phrase for deferring a question:",
                    "options": {
                        "words": [
                            "address",
                            "that",
                            "after",
                            "I'll",
                            "the",
                            "presentation",
                        ]
                    },
                    "correct_answer": "I'll address that after the presentation",
                    "explanation": "Parking questions for after the session keeps the presentation on track.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I don't have that data with me today, but I will follow up with the details by end of week.",
                    "correct_answer": "I don't have that data with me today, but I will follow up with the details by end of week.",
                    "explanation": "Admitting you don't have data is fine — committing to a follow-up deadline is what matters.",
                }
            ],
            "c2": [],
        },
    },
    "Documentation": {
        "Writing a commit message": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A good commit message should be 50 characters or _______ on the first line.",
                    "correct_answer": "fewer",
                    "explanation": "The 50-character guideline keeps the subject line readable in git log.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which commit message is well-structured?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "updated code"},
                            {
                                "key": "b",
                                "text": "Add pagination to the /users endpoint",
                            },
                            {
                                "key": "c",
                                "text": "I changed some things in the user controller file today",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A good commit message is short, uses the imperative mood, and is specific.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Form a commit message subject line:",
                    "options": {
                        "words": [
                            "Remove",
                            "unused",
                            "imports",
                            "from",
                            "controller",
                            "the",
                            "user",
                        ]
                    },
                    "correct_answer": "Remove unused imports from the user controller",
                    "explanation": "Verb + what was changed + where is a clean commit message pattern.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which commit message subject is most problematic?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Add validation for email format"},
                            {"key": "b", "text": "asdfgh"},
                            {"key": "c", "text": "Fix off-by-one error in pagination"},
                            {
                                "key": "d",
                                "text": "Update README with setup instructions",
                            },
                        ]
                    },
                    "correct_answer": "asdfgh",
                    "explanation": "A commit message must communicate what changed — random characters are useless.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Handle the case where the user token expires during an active session.",
                    "correct_answer": "Handle the case where the user token expires during an active session.",
                    "explanation": "Describing an edge case handled is a complete and specific commit message.",
                }
            ],
            "c2": [],
        },
        "Writing a PR description": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "The PR description should include a _______ checklist so reviewers know what was tested.",
                    "correct_answer": "testing",
                    "explanation": "A testing checklist gives reviewers confidence that the change was verified.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What makes a PR description most useful to reviewers?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "A detailed explanation of every line changed",
                            },
                            {
                                "key": "b",
                                "text": "Context for why the change was made and how to test it",
                            },
                            {"key": "c", "text": "A list of all commits in the branch"},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Reviewers can read the diff — what they need is context and a way to verify correctness.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a PR description sentence about testing:",
                    "options": {
                        "words": [
                            "tested",
                            "manually",
                            "This",
                            "change",
                            "was",
                            "on",
                            "staging",
                        ]
                    },
                    "correct_answer": "This change was manually tested on staging",
                    "explanation": "Stating where and how you tested gives reviewers confidence in the change.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What does this PR description say was NOT changed?",
                    "content": "This PR adds server-side input sanitisation to all form endpoints. Note: this does not change the API contract — all existing clients will continue to work without modification.",
                    "correct_answer": "the API contract",
                    "explanation": "The description explicitly calls out what is out of scope to reassure reviewers.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "This change is backwards compatible — no database migrations are required.",
                    "correct_answer": "This change is backwards compatible — no database migrations are required.",
                    "explanation": "Calling out backwards compatibility is valuable for reviewers assessing deployment risk.",
                }
            ],
            "c2": [],
        },
        "Documenting an API endpoint": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "The endpoint _______ a JSON object with the user's profile data.",
                    "correct_answer": "returns",
                    "explanation": "'Returns' is the standard verb for describing an API response.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What does a 422 Unprocessable Entity status code mean?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "The server is down."},
                            {
                                "key": "b",
                                "text": "The request was well-formed but contained invalid data.",
                            },
                            {"key": "c", "text": "The resource was not found."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "422 means the syntax is correct but the semantics are invalid (e.g. a field fails validation).",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build an API documentation sentence:",
                    "options": {
                        "words": [
                            "required",
                            "Authorization",
                            "header",
                            "The",
                            "is",
                            "Bearer",
                            "token",
                        ]
                    },
                    "correct_answer": "The Authorization Bearer token header is required",
                    "explanation": "Clearly stating which headers are required prevents integration errors.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which information is LEAST useful in API documentation?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Request body schema"},
                            {"key": "b", "text": "Authentication requirements"},
                            {
                                "key": "c",
                                "text": "The name of the engineer who wrote the endpoint",
                            },
                            {"key": "d", "text": "Possible error responses"},
                        ]
                    },
                    "correct_answer": "The name of the engineer who wrote the endpoint",
                    "explanation": "API consumers need to know how to use the API, not who wrote it.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Accepts a multipart form with a required file field and an optional description field.",
                    "correct_answer": "Accepts a multipart form with a required file field and an optional description field.",
                    "explanation": "Distinguishing required from optional fields is essential in API documentation.",
                }
            ],
            "c2": [],
        },
        "Writing a README": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "A README should include a _______ section that explains how to install and run the project.",
                    "correct_answer": "getting started",
                    "explanation": "'Getting started' is the conventional section title for setup instructions.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which section is most important in a project README?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "A full changelog of every commit"},
                            {"key": "b", "text": "Installation and usage instructions"},
                            {
                                "key": "c",
                                "text": "A list of the developers' favourite foods",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "New contributors and users need to know how to get started before anything else.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a sentence for a README prerequisites section:",
                    "options": {
                        "words": [
                            "requires",
                            "This",
                            "project",
                            "18",
                            "Node.js",
                            "or",
                            "higher",
                        ]
                    },
                    "correct_answer": "This project requires Node.js 18 or higher",
                    "explanation": "Listing prerequisites up front saves contributors from confusing setup errors.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "According to this README snippet, how do you run the tests?",
                    "content": "## Development\n\nInstall dependencies: `npm install`\n\nStart the dev server: `npm run dev`\n\nRun the tests: `npm test`",
                    "correct_answer": "npm test",
                    "explanation": "The README clearly lists the command to run the test suite.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Clone the repository, install dependencies, and then run the development server.",
                    "correct_answer": "Clone the repository, install dependencies, and then run the development server.",
                    "explanation": "README setup instructions follow a clear sequence of imperative commands.",
                }
            ],
            "c2": [],
        },
    },
    "Sprint Review": {
        "Presenting completed work": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "This sprint we _______ all five planned user stories.",
                    "correct_answer": "completed",
                    "explanation": "'Completed' is the correct past tense to describe finished sprint work.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which opening line best starts a sprint review presentation?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "We didn't do much this sprint."},
                            {
                                "key": "b",
                                "text": "This sprint our goal was to launch the notification system, and I'm happy to report we delivered it on time.",
                            },
                            {"key": "c", "text": "Sprint 14 was interesting."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A strong opening states the sprint goal and immediately confirms whether it was achieved.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which does NOT belong in a 'completed work' sprint review section?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "We shipped the dark mode feature."},
                            {"key": "b", "text": "We merged 12 pull requests."},
                            {
                                "key": "c",
                                "text": "Next sprint we plan to work on performance.",
                            },
                            {
                                "key": "d",
                                "text": "We closed 8 bugs reported by the QA team.",
                            },
                        ]
                    },
                    "correct_answer": "Next sprint we plan to work on performance.",
                    "explanation": "Future plans belong in the roadmap section, not the completed work section.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "We completed the integration with the payment gateway ahead of schedule.",
                    "correct_answer": "We completed the integration with the payment gateway ahead of schedule.",
                    "explanation": "Mentioning delivery ahead of schedule is a positive metric worth calling out.",
                }
            ],
            "c2": [],
        },
        "Demoing features": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Let me _______ you through the new checkout flow we built this sprint.",
                    "correct_answer": "walk",
                    "explanation": "'Walk you through' means to demonstrate step by step.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What should you do if something breaks during a live demo?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Panic and apologise repeatedly."},
                            {
                                "key": "b",
                                "text": "Stay calm, acknowledge it briefly, and switch to a backup plan such as a recording or screenshots.",
                            },
                            {"key": "c", "text": "End the meeting immediately."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Staying calm and pivoting to an alternative keeps the demo professional.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What limitation does the presenter mention about the current demo?",
                    "content": "Here's the new user onboarding flow. As you can see, the animations are smooth and the form validation is working. One thing to note: the email confirmation step is mocked in this environment — in production it sends a real email.",
                    "correct_answer": "the email confirmation step is mocked and doesn't send real emails in the demo environment",
                    "explanation": "Being transparent about demo limitations prevents stakeholder confusion.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I'll click here to trigger the export — you can see it generates a CSV file in under a second.",
                    "correct_answer": "I'll click here to trigger the export — you can see it generates a CSV file in under a second.",
                    "explanation": "Narrating your actions during a demo helps the audience follow along.",
                }
            ],
            "c2": [],
        },
        "Handling stakeholder questions": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "That's a good point — let me _______ that to the product team.",
                    "correct_answer": "raise",
                    "explanation": "'Raise' means to bring something to someone's attention.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "A stakeholder asks about a feature that's not in scope for this sprint. What do you say?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "We never planned that, not our problem.",
                            },
                            {
                                "key": "b",
                                "text": "That's outside the scope of this sprint, but it's on our backlog — let's follow up offline.",
                            },
                            {"key": "c", "text": "We'll add it now."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Acknowledge the request, explain the current status, and offer a clear next step.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which response to a tough stakeholder question is unprofessional?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Great question — let me look into that and get back to you.",
                            },
                            {
                                "key": "b",
                                "text": "That's a bit outside my area — I'll connect you with the right person.",
                            },
                            {"key": "c", "text": "That's a stupid question."},
                            {
                                "key": "d",
                                "text": "I don't have the data right now but I'll follow up by Thursday.",
                            },
                        ]
                    },
                    "correct_answer": "That's a stupid question.",
                    "explanation": "Every stakeholder question deserves a respectful, professional response.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I'll take that as an action item and share the performance numbers with you by Friday.",
                    "correct_answer": "I'll take that as an action item and share the performance numbers with you by Friday.",
                    "explanation": "Turning a question into a time-bound action item is a professional way to handle it.",
                }
            ],
            "c2": [],
        },
        "Sprint metrics and velocity": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Our _______ this sprint was 42 story points, up from 36 last sprint.",
                    "correct_answer": "velocity",
                    "explanation": "Velocity is the number of story points completed per sprint.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What does a declining velocity over multiple sprints most likely indicate?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "The team is getting better at estimating.",
                            },
                            {
                                "key": "b",
                                "text": "There may be impediments, scope creep, or team capacity issues.",
                            },
                            {"key": "c", "text": "The product is almost finished."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A consistent decline in velocity is a signal to investigate blockers or sustainability issues.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What does the presenter attribute the velocity increase to?",
                    "content": "Our velocity increased from 30 to 45 story points this sprint. The main driver was clearer acceptance criteria — stories were better defined at the start, so we spent less time clarifying scope during the sprint.",
                    "correct_answer": "clearer acceptance criteria led to less time clarifying scope",
                    "explanation": "Connecting metric changes to specific process improvements gives actionable insight.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "We closed 18 tickets this sprint, including 5 high-priority bugs from the customer support queue.",
                    "correct_answer": "We closed 18 tickets this sprint, including 5 high-priority bugs from the customer support queue.",
                    "explanation": "Breaking down ticket counts by priority type gives stakeholders a clearer picture.",
                }
            ],
            "c2": [],
        },
    },
    "Retrospective": {
        "What went well": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "The _______ between frontend and backend teams was much smoother this sprint.",
                    "correct_answer": "collaboration",
                    "explanation": "'Collaboration' describes working together effectively.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Why is it important to celebrate wins in a retrospective?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "To fill time before discussing problems.",
                            },
                            {
                                "key": "b",
                                "text": "To reinforce positive practices so the team repeats them.",
                            },
                            {"key": "c", "text": "It isn't — only problems matter."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Acknowledging what worked encourages the team to maintain good habits.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a 'what went well' retrospective item:",
                    "options": {
                        "words": ["well", "worked", "pair", "really", "programming"]
                    },
                    "correct_answer": "pair programming worked really well",
                    "explanation": "Retrospective items should be specific and actionable.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which does NOT belong in the 'what went well' section?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "The daily syncs helped us catch blockers early.",
                            },
                            {
                                "key": "b",
                                "text": "Code review turnaround was under 4 hours on average.",
                            },
                            {
                                "key": "c",
                                "text": "The deployment process was too slow and caused delays.",
                            },
                            {
                                "key": "d",
                                "text": "The team's documentation improved significantly.",
                            },
                        ]
                    },
                    "correct_answer": "The deployment process was too slow and caused delays.",
                    "explanation": "Deployment slowness is a problem, not a win — it belongs in 'what could improve'.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "The automated test suite caught three regressions before they reached production.",
                    "correct_answer": "The automated test suite caught three regressions before they reached production.",
                    "explanation": "Specific examples with numbers make retrospective items concrete and memorable.",
                }
            ],
            "c2": [],
        },
        "What could improve": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "We need to _______ our deployment process — it's currently taking too long.",
                    "correct_answer": "streamline",
                    "explanation": "'Streamline' means to make a process more efficient by removing unnecessary steps.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "How should improvement items be phrased in a retrospective?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "John is always late with his pull requests.",
                            },
                            {
                                "key": "b",
                                "text": "Pull request turnaround time has been too long — let's agree on a team SLA.",
                            },
                            {"key": "c", "text": "Everything was fine."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Retrospectives are blameless — focus on systems and processes, not individuals.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What specific improvement does the team identify?",
                    "content": "The team agrees that handoffs between design and engineering have caused repeated rework. Going forward, we will require a design review sign-off before any engineering work begins on a new feature.",
                    "correct_answer": "requiring design review sign-off before engineering starts to prevent rework",
                    "explanation": "A good retrospective improvement item is specific and includes a clear process change.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "We should have better defined the scope before starting the sprint — several stories were too vague.",
                    "correct_answer": "We should have better defined the scope before starting the sprint — several stories were too vague.",
                    "explanation": "'We should have' + past participle is a natural way to identify a process failure.",
                }
            ],
            "c2": [],
        },
        "Action items and follow-up": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "The action item is _______ to Maria and is due by next Friday.",
                    "correct_answer": "assigned",
                    "explanation": "'Assigned to' means a specific person is responsible for an action item.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What makes a retrospective action item effective?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "It is vague so everyone can interpret it differently.",
                            },
                            {
                                "key": "b",
                                "text": "It has an owner, a deadline, and a clear success criterion.",
                            },
                            {
                                "key": "c",
                                "text": "It is assigned to the whole team with no deadline.",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Without an owner and a deadline, action items tend to get forgotten.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which is NOT a property of a well-formed action item?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "It has a specific owner."},
                            {"key": "b", "text": "It has a due date."},
                            {
                                "key": "c",
                                "text": "It is vague enough to be reinterpreted.",
                            },
                            {
                                "key": "d",
                                "text": "It addresses a root cause identified in the retro.",
                            },
                        ]
                    },
                    "correct_answer": "It is vague enough to be reinterpreted.",
                    "explanation": "Vagueness is the enemy of accountability — action items must be precise.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "We will revisit this action item at the start of next sprint to check progress.",
                    "correct_answer": "We will revisit this action item at the start of next sprint to check progress.",
                    "explanation": "Scheduling a follow-up is what turns a retrospective item into a real improvement.",
                }
            ],
            "c2": [],
        },
        "Facilitating the retro": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "As the facilitator, your job is to keep the conversation _______ and on track.",
                    "correct_answer": "focused",
                    "explanation": "A facilitator ensures the team stays on topic and doesn't get lost in side discussions.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What should a facilitator do when the discussion becomes heated?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Let people argue until they're done.",
                            },
                            {
                                "key": "b",
                                "text": "Acknowledge the tension, redirect to the process issue, and suggest following up 1-1 if needed.",
                            },
                            {"key": "c", "text": "End the meeting."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A facilitator de-escalates without dismissing concerns and keeps the focus on systems.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What technique is the facilitator using to manage the discussion?",
                    "content": "Facilitator: 'I'm going to put that topic on the parking lot — it's important but slightly out of scope for today. We can schedule a separate discussion for it. Does that work for everyone?'",
                    "correct_answer": "a parking lot to defer out-of-scope topics",
                    "explanation": "A parking lot captures important topics without derailing the current discussion.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Let's time-box this discussion to five minutes and then move on to action items.",
                    "correct_answer": "Let's time-box this discussion to five minutes and then move on to action items.",
                    "explanation": "Time-boxing keeps retrospectives efficient and prevents any single topic from dominating.",
                }
            ],
            "c2": [],
        },
    },
    "Grooming": {
        "Writing user stories": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "As a user, I _______ to reset my password so that I can regain access to my account.",
                    "correct_answer": "want",
                    "explanation": "The user story format is: As a [role], I want [goal] so that [benefit].",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which is a well-written user story?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Fix the login page."},
                            {
                                "key": "b",
                                "text": "As a returning user, I want to stay logged in for 30 days so that I don't have to enter my password on every visit.",
                            },
                            {"key": "c", "text": "The login needs work."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A user story includes the role, the goal, and the business reason.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build the beginning of a user story:",
                    "options": {
                        "words": ["admin,", "a", "I", "want", "system", "As", "an"]
                    },
                    "correct_answer": "As an admin, I want a system",
                    "explanation": "User stories always start with 'As a [role]' to establish who benefits.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which is NOT part of the standard user story format?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "As a [role]"},
                            {"key": "b", "text": "I want [goal]"},
                            {"key": "c", "text": "Implemented with [technology]"},
                            {"key": "d", "text": "So that [benefit]"},
                        ]
                    },
                    "correct_answer": "Implemented with [technology]",
                    "explanation": "User stories describe what and why, not how — the implementation is the team's concern.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "As a new user, I want to receive a welcome email so that I know my account was created successfully.",
                    "correct_answer": "As a new user, I want to receive a welcome email so that I know my account was created successfully.",
                    "explanation": "A complete user story covers role, goal, and the clear business benefit.",
                }
            ],
            "c2": [],
        },
        "Story pointing": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Story points measure _______, not hours.",
                    "correct_answer": "complexity",
                    "explanation": "Story points estimate relative complexity and risk, not calendar time.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "In planning poker, what should the team do when estimates differ significantly?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Always average the estimates automatically.",
                            },
                            {
                                "key": "b",
                                "text": "Discuss why the estimates differ — the disagreement often reveals hidden complexity.",
                            },
                            {
                                "key": "c",
                                "text": "Use the highest estimate to be safe.",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Divergent estimates signal different assumptions — discussing them improves shared understanding.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a sentence about story point estimation:",
                    "options": {
                        "words": [
                            "similar",
                            "complexity",
                            "has",
                            "This",
                            "story",
                            "to",
                            "the",
                            "one",
                            "last",
                            "sprint",
                        ]
                    },
                    "correct_answer": "This story has similar complexity to the last one sprint",
                    "explanation": "Comparing to past stories is the most reliable estimation technique.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "Why does the engineer give a high estimate for this story?",
                    "content": "Engineer: 'I'm estimating this as an 8. The feature itself is simple, but we'll need to refactor the authentication module first, and we haven't touched that code in two years — there could be hidden dependencies.'",
                    "correct_answer": "because of the refactoring required and the risk of hidden dependencies in old code",
                    "explanation": "Technical debt and unfamiliar code are legitimate reasons for a higher complexity estimate.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I'd give this a three — it's straightforward but we'll need to update the API contract.",
                    "correct_answer": "I'd give this a three — it's straightforward but we'll need to update the API contract.",
                    "explanation": "Briefly justifying your estimate helps the team calibrate and spot missed considerations.",
                }
            ],
            "c2": [],
        },
        "Clarifying requirements": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "Could you _______ what 'active user' means in this context?",
                    "correct_answer": "clarify",
                    "explanation": "'Clarify' means to make something clearer or more precise.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Why is it important to clarify requirements during grooming?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "To find excuses to not do the work."},
                            {
                                "key": "b",
                                "text": "To surface ambiguity early so the team builds the right thing.",
                            },
                            {"key": "c", "text": "To make the meeting longer."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Ambiguous requirements lead to rework — clarifying them during grooming saves time.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a clarifying question:",
                    "options": {
                        "words": [
                            "handle",
                            "the",
                            "should",
                            "How",
                            "error",
                            "we",
                            "case",
                        ]
                    },
                    "correct_answer": "How should we handle the error case",
                    "explanation": "Edge cases are the most commonly missed requirement — always ask about them.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which is NOT a useful question to ask during requirements clarification?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "What is the expected behaviour when the network is unavailable?",
                            },
                            {
                                "key": "b",
                                "text": "Who is the primary user of this feature?",
                            },
                            {
                                "key": "c",
                                "text": "What did you have for breakfast today?",
                            },
                            {
                                "key": "d",
                                "text": "What does success look like for this story?",
                            },
                        ]
                    },
                    "correct_answer": "What did you have for breakfast today?",
                    "explanation": "Requirements clarification questions should focus on the feature, its users, and edge cases.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "What are the acceptance criteria for this story — how will we know when it's done?",
                    "correct_answer": "What are the acceptance criteria for this story — how will we know when it's done?",
                    "explanation": "Asking for explicit acceptance criteria is essential for knowing when a story is complete.",
                }
            ],
            "c2": [],
        },
        "Prioritising the backlog": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "We should _______ this bug fix — it's blocking users from completing checkout.",
                    "correct_answer": "prioritise",
                    "explanation": "'Prioritise' means to decide that something is more important and should be done first.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What is the RICE framework used for in backlog prioritisation?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "Estimating the cost of infrastructure.",
                            },
                            {
                                "key": "b",
                                "text": "Scoring items by Reach, Impact, Confidence, and Effort.",
                            },
                            {"key": "c", "text": "Sorting bugs by severity."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "RICE is a prioritisation framework: Reach × Impact × Confidence ÷ Effort.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a prioritisation statement:",
                    "options": {
                        "words": ["highest", "has", "ROI", "This", "story", "the"]
                    },
                    "correct_answer": "This story has the highest ROI",
                    "explanation": "Connecting priority to business value (ROI) frames backlog decisions as strategic choices.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "Why does the PM deprioritise the reporting feature?",
                    "content": "PM: 'I'm moving the advanced reporting feature to the next quarter. It has high effort and only affects 5% of our users. The onboarding improvement, on the other hand, impacts every new user and is smaller in scope.'",
                    "correct_answer": "it has high effort but only affects 5% of users, while onboarding has higher impact",
                    "explanation": "Good prioritisation weighs impact against effort — high effort for low reach is deprioritised.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Let's move the accessibility improvements to the top of the backlog — they've been deferred for too long.",
                    "correct_answer": "Let's move the accessibility improvements to the top of the backlog — they've been deferred for too long.",
                    "explanation": "Acknowledging that something has been deferred too long justifies reprioritising it.",
                }
            ],
            "c2": [],
        },
    },
    "1-1 with Manager": {
        "Sharing your progress": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "This week I _______ the CI pipeline setup for the new microservice.",
                    "correct_answer": "finished",
                    "explanation": "Use simple past to report completed work in a 1-1.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "What is the best way to share your progress in a 1-1?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "I've been busy."},
                            {
                                "key": "b",
                                "text": "I completed the migration task and started the performance review — both are on track for the sprint goal.",
                            },
                            {"key": "c", "text": "Everything is fine."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Specific progress updates reference what was done and relate it to the team goal.",
                }
            ],
            "b1": [
                {
                    "type": ExerciseType.REORDER_WORDS,
                    "question": "Build a 1-1 progress update:",
                    "options": {
                        "words": ["schedule", "is", "feature", "search", "on", "The"]
                    },
                    "correct_answer": "The search feature is on schedule",
                    "explanation": "Brief, specific status updates ('on schedule', 'at risk', 'blocked') are ideal for 1-1s.",
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which statement does NOT belong in a 1-1 progress update?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "I completed the API refactor this week.",
                            },
                            {
                                "key": "b",
                                "text": "I'm on track to finish the testing by Friday.",
                            },
                            {
                                "key": "c",
                                "text": "I found a bug in the payment service.",
                            },
                            {
                                "key": "d",
                                "text": "I think the company direction is wrong.",
                            },
                        ]
                    },
                    "correct_answer": "I think the company direction is wrong.",
                    "explanation": "A 1-1 progress update focuses on your own work — strategic opinions belong in a different conversation.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I've made good progress on the dashboard — the data layer is done and I'm now working on the charts.",
                    "correct_answer": "I've made good progress on the dashboard — the data layer is done and I'm now working on the charts.",
                    "explanation": "Breaking progress into 'done' and 'in progress' parts gives a clear status picture.",
                }
            ],
            "c2": [],
        },
        "Asking for feedback": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I'd love to get your _______ on how I handled the incident last week.",
                    "correct_answer": "feedback",
                    "explanation": "'Feedback' is the standard word for structured input on your performance.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which is the most effective way to ask for feedback?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Am I doing okay?"},
                            {
                                "key": "b",
                                "text": "I'd like feedback on my communication during the sprint review — was I clear to stakeholders?",
                            },
                            {
                                "key": "c",
                                "text": "Tell me something good about my work.",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Specific, contextual feedback requests get more useful answers than vague ones.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What specific area does the engineer ask for feedback on?",
                    "content": "Engineer: 'I've been leading more of our architecture discussions and I wanted your perspective — do you think I'm communicating the trade-offs clearly enough, or should I be providing more written context beforehand?'",
                    "correct_answer": "whether they are communicating trade-offs clearly in architecture discussions",
                    "explanation": "Asking for feedback tied to a specific situation makes it actionable.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "Is there anything specific you think I should focus on to grow to the next level?",
                    "correct_answer": "Is there anything specific you think I should focus on to grow to the next level?",
                    "explanation": "Framing feedback in terms of growth and next level shows ambition and self-awareness.",
                }
            ],
            "c2": [],
        },
        "Discussing career goals": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "In the long run, I'd like to move into a _______ engineering role.",
                    "correct_answer": "staff",
                    "explanation": "Staff engineer is a common senior individual contributor level above senior engineer.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "When discussing career goals with your manager, what is most important?",
                    "options": {
                        "options": [
                            {"key": "a", "text": "Telling them you want their job."},
                            {
                                "key": "b",
                                "text": "Being specific about what skills you want to build and what roles interest you.",
                            },
                            {"key": "c", "text": "Asking for a raise immediately."},
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "Specific goals help your manager create relevant opportunities and development plans for you.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.ODD_ONE_OUT,
                    "question": "Which is NOT appropriate when discussing career goals in a 1-1?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "I'd like to take on more system design work.",
                            },
                            {
                                "key": "b",
                                "text": "I want to improve my mentoring skills.",
                            },
                            {
                                "key": "c",
                                "text": "I plan to leave the company in six months.",
                            },
                            {
                                "key": "d",
                                "text": "I'm interested in moving toward a tech lead role.",
                            },
                        ]
                    },
                    "correct_answer": "I plan to leave the company in six months.",
                    "explanation": "Sharing plans to leave is a separate conversation — it should not be framed as a career goal.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "My goal for this year is to lead at least one major architecture decision end to end.",
                    "correct_answer": "My goal for this year is to lead at least one major architecture decision end to end.",
                    "explanation": "Time-bound, concrete goals ('this year', 'at least one') are easier to act on.",
                }
            ],
            "c2": [],
        },
        "Raising concerns": {
            "a1": [
                {
                    "type": ExerciseType.FILL_GAP,
                    "question": "I wanted to flag a _______ about the new on-call schedule.",
                    "correct_answer": "concern",
                    "explanation": "'Flag a concern' is a professional way to raise an issue without sounding aggressive.",
                }
            ],
            "a2": [
                {
                    "type": ExerciseType.MULTIPLE_CHOICE,
                    "question": "Which is the most professional way to raise a concern with your manager?",
                    "options": {
                        "options": [
                            {
                                "key": "a",
                                "text": "This is completely unfair and I'm not happy.",
                            },
                            {
                                "key": "b",
                                "text": "I have a concern about the team's workload — I've noticed people skipping lunch and working late most days.",
                            },
                            {
                                "key": "c",
                                "text": "I don't want to complain, but everything is wrong.",
                            },
                        ]
                    },
                    "correct_answer": "b",
                    "explanation": "A professional concern is specific, based on observable facts, and not emotional.",
                }
            ],
            "b1": [
                {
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
                }
            ],
            "b2": [
                {
                    "type": ExerciseType.READING,
                    "question": "What is the engineer's underlying concern?",
                    "content": "Engineer: 'I've been hesitant to bring this up, but I'm worried that the constant context-switching between three projects is making it hard for me to do any of them well. I'd like to discuss whether we can agree on a primary focus for each week.'",
                    "correct_answer": "constant context-switching is reducing their ability to do quality work",
                    "explanation": "The engineer raises a valid concern about focus and productivity, not a personal complaint.",
                }
            ],
            "c1": [
                {
                    "type": ExerciseType.LISTEN_AND_TYPE,
                    "question": "Type exactly what you hear:",
                    "content": "I wanted to raise something that's been bothering me — the on-call rotation feels unbalanced across the team.",
                    "correct_answer": "I wanted to raise something that's been bothering me — the on-call rotation feels unbalanced across the team.",
                    "explanation": "'I wanted to raise' is a polite, non-confrontational opener for sensitive concerns.",
                }
            ],
            "c2": [],
        },
    },
}

# ---------------------------------------------------------------------------
# Seed function
# ---------------------------------------------------------------------------


def seed_exercises() -> None:
    db = SessionLocal()
    try:
        topics = db.query(Topic).all()
        topic_map = {t.title: t for t in topics}

        lessons = db.query(Lesson).all()
        lesson_map = {
            (topic_map[lesson.topic.title].title, lesson.title): lesson
            for lesson in lessons
        }

        # Remove all existing exercises
        db.query(Exercise).delete()
        db.flush()

        created = 0
        missing: list[tuple[str, str]] = []

        for topic_title, by_lesson in EXERCISES_BY_TOPIC.items():
            for lesson_title, by_level in by_lesson.items():
                lesson = lesson_map.get((topic_title, lesson_title))
                if lesson is None:
                    missing.append((topic_title, lesson_title))
                    continue

                for level_id, exercises in by_level.items():
                    difficulty = LEVEL_TO_DIFFICULTY[level_id]
                    for ex_data in exercises:
                        ex = Exercise(
                            lesson_id=lesson.id,
                            type=ex_data["type"],
                            question=ex_data["question"],
                            correct_answer=ex_data["correct_answer"],
                            explanation=ex_data.get("explanation"),
                            hint=ex_data.get("hint"),
                            content=ex_data.get("content"),
                            options=ex_data.get("options"),
                            difficulty_level=difficulty,
                        )
                        db.add(ex)
                        created += 1

        lesson_count = sum(len(v) for v in EXERCISES_BY_TOPIC.values())
        db.commit()
        print(
            f"Seeded {created} exercises across {lesson_count} lessons "
            f"(bands {', '.join(CEFR_LEVEL_IDS)}; same exercise count as legacy seed)."
        )
        if missing:
            print(f"WARNING: {len(missing)} lessons not found in DB: {missing}")

    except Exception as e:
        print(f"Error: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_exercises()
