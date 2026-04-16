"""Exercise data for CEFR level B2."""

from app.models.exercise import ExerciseType

DATA: dict[str, dict[str, list[dict]]] = {
    "Code review discussion": {
        "Leaving comments": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Requesting changes": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Giving approvals": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Handling disagreements": [
            {
                "order_index": 1.0,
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
            },
        ],
    },
    "Pair programming": {},
    "Backlog grooming": {
        "Writing user stories": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Story pointing": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "Why does the engineer give a high estimate for this story?",
                "content": "Engineer: 'I'm estimating this as an 8. The feature itself is simple, but we'll need to refactor the authentication module first, and we haven't touched that code in two years — there could be hidden dependencies.'",
                "correct_answer": "because of the refactoring required and the risk of hidden dependencies in old code",
                "explanation": "Technical debt and unfamiliar code are legitimate reasons for a higher complexity estimate.",
            },
        ],
        "Clarifying requirements": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Prioritising the backlog": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "Why does the PM deprioritise the reporting feature?",
                "content": "PM: 'I'm moving the advanced reporting feature to the next quarter. It has high effort and only affects 5% of our users. The onboarding improvement, on the other hand, impacts every new user and is smaller in scope.'",
                "correct_answer": "it has high effort but only affects 5% of users, while onboarding has higher impact",
                "explanation": "Good prioritisation weighs impact against effort — high effort for low reach is deprioritised.",
            },
        ],
    },
    "1:1 with manager": {
        "Sharing your progress": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Asking for feedback": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "What specific area does the engineer ask for feedback on?",
                "content": "Engineer: 'I've been leading more of our architecture discussions and I wanted your perspective — do you think I'm communicating the trade-offs clearly enough, or should I be providing more written context beforehand?'",
                "correct_answer": "whether they are communicating trade-offs clearly in architecture discussions",
                "explanation": "Asking for feedback tied to a specific situation makes it actionable.",
            },
        ],
        "Discussing career goals": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Raising concerns": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "What is the engineer's underlying concern?",
                "content": "Engineer: 'I've been hesitant to bring this up, but I'm worried that the constant context-switching between three projects is making it hard for me to do any of them well. I'd like to discuss whether we can agree on a primary focus for each week.'",
                "correct_answer": "constant context-switching is reducing their ability to do quality work",
                "explanation": "The engineer raises a valid concern about focus and productivity, not a personal complaint.",
            },
        ],
    },
    "Retrospective": {
        "What went well": [
            {
                "order_index": 1.0,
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
            },
        ],
        "What could improve": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "What specific improvement does the team identify?",
                "content": "The team agrees that handoffs between design and engineering have caused repeated rework. Going forward, we will require a design review sign-off before any engineering work begins on a new feature.",
                "correct_answer": "requiring design review sign-off before engineering starts to prevent rework",
                "explanation": "A good retrospective improvement item is specific and includes a clear process change.",
            },
        ],
        "Action items and follow-up": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Facilitating the retro": [
            {
                "order_index": 1.0,
                "type": ExerciseType.READING,
                "question": "What technique is the facilitator using to manage the discussion?",
                "content": "Facilitator: 'I'm going to put that topic on the parking lot — it's important but slightly out of scope for today. We can schedule a separate discussion for it. Does that work for everyone?'",
                "correct_answer": "a parking lot to defer out-of-scope topics",
                "explanation": "A parking lot captures important topics without derailing the current discussion.",
            },
        ],
    },
    "Technical writing": {
        "Writing a commit message": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Writing a PR description": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Documenting an API endpoint": [
            {
                "order_index": 1.0,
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
            },
        ],
        "Writing a post-mortem": [
            {
                "order_index": 1.0,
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
            },
        ],
    },
}
