"""Backfill explanations for exercises that don't have one.

About 68% of seeded exercises had no `explanation`, so the post-submit
feedback panel was reduced to a "Correct!"/"Not quite right" + the raw
correct answer. This script fills the gap with per-type templates that
read the exercise's own data (question, content, correct_answer, options)
to produce a tailored explanation, plus a Spanish translation.

It never overwrites an existing manual explanation: any row where
`exercise.explanation` is non-empty is left alone. ES translations are
upserted only when the EN explanation was synthesized here.

Usage (from backend/):
    python scripts/backfill_explanations.py            # dry run, print stats
    python scripts/backfill_explanations.py --write    # actually update the DB
    python scripts/backfill_explanations.py --samples  # show 3 samples per type
"""

import argparse
import os
import re
import sys
from typing import Any, Optional, cast

# Generated text contains characters (Unicode arrows, accented Spanish vowels)
# that the default Windows console (cp1252) cannot encode for print(). The DB
# itself is UTF-8 so saving is fine; only the sample printer needs help.
if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

sys.path.append(os.path.join(os.getcwd()))

from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.orm.attributes import flag_modified

from app.database import SessionLocal
from app.models.exercise import Exercise, ExerciseType
from app.models.level_test_exercise import EnglishLevelTestExercise
from app.models.translation import Translation, TranslationField, TranslationLanguage

# Seed data uses gap markers of varying length: "_____" (5), "___" (3), even "_".
_GAP_RE = re.compile(r"_{2,}")


def _HAS_GAP(text: str) -> bool:
    return bool(_GAP_RE.search(text or ""))


def _split_at_gap(text: str) -> tuple[str, str]:
    """Return (before, after) split at the first run of 2+ underscores."""
    m = _GAP_RE.search(text or "")
    if not m:
        return text or "", ""
    return text[: m.start()], text[m.end() :]


def _fill_gap_text(text: str, ca: str) -> str:
    """Replace the first gap marker with the correct answer."""
    if not text:
        return text
    return _GAP_RE.sub(ca, text, count=1)


# ---------------------------------------------------------------------------
# Per-type generators
#
# Each returns (en_explanation, es_explanation) or None to skip.
# The templates are intentionally short and reuse the exercise's own data so
# the learner sees the correct form in context, not a generic "this is right".
# ---------------------------------------------------------------------------


def _fill_gap(ex: Exercise) -> tuple[str, str]:
    ca = (ex.correct_answer or "").strip()
    q = (ex.question or "").strip()
    filled = _fill_gap_text(q, ca) if _HAS_GAP(q) else q
    grammar = _diagnose_grammar(q, ca)
    if grammar:
        en, es = grammar
        en = f'{en} The full sentence is: "{filled}".'
        es = f'{es} La frase completa es: "{filled}".'
        return en, es
    # Fallback when no rule matched: show the assembled sentence.
    en = f'The full sentence is: "{filled}". "{ca}" is the word that fits the gap.'
    es = (
        f'La frase completa es: "{filled}". "{ca}" es la palabra que completa el hueco.'
    )
    return en, es


def _multiple_choice(ex: Exercise) -> tuple[str, str]:
    # Two option shapes appear in seed data: a bare list of strings, or
    # {"options": [{"key","text"}]} — _multiple_choice_correct_text handles both.
    correct_text = _multiple_choice_correct_text(ex)
    q = (ex.question or "").strip()
    grammar = _diagnose_grammar(q, correct_text)
    if grammar:
        en, es = grammar
        # If the question is a fill-in style, show the filled form too.
        if _HAS_GAP(q):
            filled = _fill_gap_text(q, correct_text)
            en = f'{en} The full sentence is: "{filled}".'
            es = f'{es} La frase completa es: "{filled}".'
        else:
            en = f'{en} The correct option is "{correct_text}".'
            es = f'{es} La opción correcta es "{correct_text}".'
        return en, es
    # Fallback for questions we can't classify (e.g. vocabulary-style MCs).
    en = f'"{correct_text}" is the correct answer for: "{q}"'
    es = f'"{correct_text}" es la respuesta correcta a: "{q}"'
    return en, es


def _multiple_choice_correct_text(ex: Exercise) -> str:
    ca = (ex.correct_answer or "").strip()
    options = ex.options or {}
    # Object shapes: regular exercises use {"options": [{"key","text"}]};
    # level-test exercises use {"choices": [{"key","text"}]}. Same idea,
    # different key name. Try both.
    if isinstance(options, dict):
        for list_key in ("options", "choices"):
            if list_key in options and isinstance(options[list_key], list):
                for opt in options[list_key]:
                    if isinstance(opt, dict) and opt.get("key") == ca:
                        return str(opt.get("text", ca))
    # List shape: ["a","b","c"] — ca may be a letter index ("a","b","c")
    # mapping into the list, or already the answer text.
    if isinstance(options, list) and len(ca) == 1 and ca.isalpha():
        idx = ord(ca.lower()) - ord("a")
        if 0 <= idx < len(options):
            return str(options[idx])
    return ca


_MODALS = {
    "can",
    "could",
    "should",
    "must",
    "will",
    "would",
    "may",
    "might",
    "shall",
}

# Adverbs that signal present simple (habitual / always-true statements).
_FREQUENCY_ADVERBS = {
    "always",
    "usually",
    "often",
    "sometimes",
    "rarely",
    "seldom",
    "never",
    "frequently",
    "occasionally",
}

# Words and phrases that signal past simple (a specific finished time).
_PAST_MARKERS = (
    "yesterday",
    " ago ",
    "last week",
    "last month",
    "last year",
    "last sprint",
    "last quarter",
    "last friday",
    "last monday",
    "last tuesday",
    "last wednesday",
    "last thursday",
)

# Words and phrases that signal present continuous (happening now / around now).
_CONTINUOUS_MARKERS = (
    "right now",
    "currently",
    "at the moment",
    "this week",
    "this sprint",
    "this morning",
    "this afternoon",
    "today",
)

_THIRD_PERSON_SINGULAR = {"he", "she", "it"}


def _subject_before_gap(question: str) -> Optional[str]:
    """Return the last subject pronoun appearing before the gap marker."""
    if not _HAS_GAP(question):
        return None
    before, _ = _split_at_gap(question)
    before = before.lower()
    tokens = [t.strip(".,!?:;\"'()") for t in before.split()]
    candidates = ("i", "you", "we", "they", "he", "she", "it")
    for tok in reversed(tokens):
        if tok in candidates:
            return tok
    return None


def _person_label(subject: str) -> tuple[str, str]:
    """English + Spanish description of a subject pronoun's grammatical person."""
    mapping = {
        "i": ("first person ('I')", "primera persona ('I')"),
        "you": ("second person ('you')", "segunda persona ('you')"),
        "we": ("first-person plural ('we')", "primera persona plural ('we')"),
        "they": ("third-person plural ('they')", "tercera persona plural ('they')"),
        "he": ("third-person singular ('he')", "tercera persona singular ('he')"),
        "she": ("third-person singular ('she')", "tercera persona singular ('she')"),
        "it": ("third-person singular ('it')", "tercera persona singular ('it')"),
    }
    return mapping.get(subject, ("", ""))


def _gap_token_index(question: str) -> Optional[int]:
    """Return the index of the gap marker in the whitespace-tokenised question."""
    if not question or not _HAS_GAP(question):
        return None
    for i, raw in enumerate(question.split()):
        if _HAS_GAP(raw):
            return i
    return None


def _near_gap(
    tokens: list[str],
    gap_idx: Optional[int],
    needle: str,
    before: int = 4,
    after: int = 2,
) -> bool:
    """True if `needle` appears within `before` tokens before / `after` after the gap."""
    if gap_idx is None:
        return needle in tokens
    start = max(0, gap_idx - before)
    end = min(len(tokens), gap_idx + after + 1)
    return needle in tokens[start:end]


def _near_gap_phrase(
    question: str, gap_idx: Optional[int], phrase: str, before: int = 5, after: int = 3
) -> bool:
    """True if a multi-word lowercase `phrase` appears in the local window around the gap."""
    if not phrase:
        return False
    tokens = question.split()
    if gap_idx is None or not tokens:
        return phrase in question.lower()
    start = max(0, gap_idx - before)
    end = min(len(tokens), gap_idx + after + 1)
    window = " ".join(tokens[start:end]).lower()
    return phrase in window


def _gap_sentence(question: str) -> str:
    """Return the lowercase sentence (split by . ; ! ?) that contains the gap.

    Time / frequency / continuous markers can appear anywhere in the same
    sentence as the verb they govern, so a strict "near the gap" check is
    too narrow for them. This wider window stays within sentence boundaries
    to avoid bleeding into a separate clause that has its own verb.
    """
    if not question:
        return ""
    if not _HAS_GAP(question):
        return question.lower()
    # Find the gap's character offset, then return the sentence around it.
    m = _GAP_RE.search(question)
    if not m:
        return question.lower()
    gap_pos = m.start()
    # Locate sentence boundaries (period, semicolon, exclamation, question
    # mark) before and after the gap.
    breaks = ".;!?"
    start = 0
    for i in range(gap_pos - 1, -1, -1):
        if question[i] in breaks:
            start = i + 1
            break
    end = len(question)
    for i in range(gap_pos, len(question)):
        if question[i] in breaks:
            end = i
            break
    return question[start:end].lower()


def _diagnose_grammar(question: str, correct: str) -> Optional[tuple[str, str]]:
    """Try to explain *why* `correct` is the answer, based on cues in `question`.

    Returns (en, es) when a confident pattern matches, otherwise None.

    Each rule must verify that its triggering cue is *near the gap*.
    Without that proximity check the diagnoser fires on words from
    elsewhere in the sentence (e.g. modal "will" inside a later clause)
    and produces nonsensical explanations.
    """
    if not question:
        return None
    tokens = [t.strip(".,!?:;\"'()") for t in question.lower().split()]
    gap_idx = _gap_token_index(question)
    ca = correct.strip()
    ca_lower = ca.lower()
    subject = _subject_before_gap(question)

    # ----- "the reason / fact / idea / problem ... is ___ <clause>" -> that
    #
    # Free-form fill-gaps where the answer is "that" introducing a complement
    # clause after a noun like reason, fact, idea, problem, point, truth.
    if ca_lower == "that" and gap_idx is not None:
        before_window_tokens = tokens[max(0, gap_idx - 6) : gap_idx]
        complement_nouns = {
            "reason",
            "fact",
            "idea",
            "problem",
            "point",
            "truth",
            "thing",
            "issue",
            "concern",
            "advantage",
            "downside",
            "means",
            "conclusion",
            "assumption",
        }
        copulas = {"is", "was", "are", "were", "means"}
        if any(n in before_window_tokens for n in complement_nouns) and any(
            c in before_window_tokens for c in copulas
        ):
            en = (
                "After a noun like 'reason', 'fact', 'idea', 'problem', or "
                "'means' followed by a linking verb (is/was/means), 'that' "
                "introduces a complement clause that explains the noun. "
                "'Because' would explain a cause; 'which' would add extra "
                "information about something already named; only 'that' "
                "delivers the content of the noun itself: 'that'."
            )
            es = (
                "Después de un sustantivo como 'reason', 'fact', 'idea', "
                "'problem' o 'means' seguido de un verbo copulativo (is/was/"
                "means), 'that' introduce una cláusula que explica el "
                "sustantivo. 'Because' explicaría una causa; 'which' añadiría "
                "información extra sobre algo ya nombrado; solo 'that' "
                "transmite el contenido del propio sustantivo: 'that'."
            )
            return en, es

    # Sentence containing the gap, used by sentence-scoped detectors below.
    gap_sentence = _gap_sentence(question)
    sentence_tokens = [t.strip(".,!?:;\"'()") for t in gap_sentence.split()]

    # ----- frequency adverbs => present simple -----------------------------
    adverbs_present = [a for a in _FREQUENCY_ADVERBS if a in sentence_tokens]
    if adverbs_present and ca:
        adv = adverbs_present[0]
        if subject:
            person_en, person_es = _person_label(subject)
            if subject in _THIRD_PERSON_SINGULAR:
                en = (
                    f"'{adv}' is an adverb of frequency, so the verb stays in "
                    f"present simple. With {person_en} the verb takes -s: "
                    f"'{ca}'."
                )
                es = (
                    f"'{adv}' es un adverbio de frecuencia, así que el verbo va "
                    f"en present simple. Con {person_es} el verbo lleva -s: "
                    f"'{ca}'."
                )
            else:
                en = (
                    f"'{adv}' is an adverb of frequency, so the verb stays in "
                    f"present simple. With {person_en} the verb is in its base "
                    f"form: '{ca}'."
                )
                es = (
                    f"'{adv}' es un adverbio de frecuencia, así que el verbo va "
                    f"en present simple. Con {person_es} el verbo va en su "
                    f"forma base: '{ca}'."
                )
            return en, es
        en = (
            f"'{adv}' is an adverb of frequency, so the verb stays in present "
            f"simple: '{ca}'."
        )
        es = (
            f"'{adv}' es un adverbio de frecuencia, así que el verbo va en "
            f"present simple: '{ca}'."
        )
        return en, es

    # ----- past markers => past simple -------------------------------------
    past_match = next(
        (m for m in _PAST_MARKERS if m.strip() in (" " + gap_sentence + " ")),
        None,
    )
    if past_match and ca:
        en = (
            "The time marker in the sentence (e.g. 'yesterday', 'last week', "
            f"'... ago') signals a specific past moment, so we use past simple: '{ca}'."
        )
        es = (
            "El marcador temporal de la frase (p. ej. 'yesterday', 'last week', "
            f"'... ago') señala un momento concreto del pasado, así que se usa "
            f"past simple: '{ca}'."
        )
        return en, es

    # ----- continuous markers => present continuous ------------------------
    if any(m in gap_sentence for m in _CONTINUOUS_MARKERS) and ca:
        # Only fire when the answer looks like part of a continuous verb form:
        # -ing word, or a form of 'be'.
        be_forms = {"am", "is", "are"}
        is_ing = ca_lower.endswith("ing") and len(ca_lower) > 4
        if is_ing or ca_lower in be_forms:
            en = (
                "Words like 'right now', 'currently', or 'this sprint' point "
                "to an action in progress, so the sentence uses present "
                f"continuous (am/is/are + -ing): '{ca}'."
            )
            es = (
                "Expresiones como 'right now', 'currently' o 'this sprint' "
                "indican una acción en curso, así que la frase usa present "
                f"continuous (am/is/are + -ing): '{ca}'."
            )
            return en, es

    # ----- did/does/do + base form -----------------------------------------
    aux_match = next(
        (
            a
            for a in ("did", "does", "do")
            if _near_gap(tokens, gap_idx, a, before=4, after=1)
        ),
        None,
    )
    if aux_match and ca:
        en = (
            f"After the auxiliary '{aux_match}', the main verb stays in its base "
            f"form (no -ed, no -s): '{ca}'."
        )
        es = (
            f"Después del auxiliar '{aux_match}', el verbo principal va en su "
            f"forma base (sin -ed, sin -s): '{ca}'."
        )
        return en, es

    # ----- modal + base form -----------------------------------------------
    # Modal must be near the gap (within 3 tokens before, 1 after) — otherwise
    # we'd fire on a modal in a totally different clause.
    modal_in_q = next(
        (m for m in _MODALS if _near_gap(tokens, gap_idx, m, before=3, after=1)),
        None,
    )
    if modal_in_q and ca:
        en = (
            f"After modal verbs like '{modal_in_q}', the next verb takes the "
            f"bare infinitive (no 'to', no -s, no -ed): '{ca}'."
        )
        es = (
            f"Después de verbos modales como '{modal_in_q}', el siguiente "
            f"verbo va en infinitivo sin 'to' (ni -s ni -ed): '{ca}'."
        )
        return en, es

    # ----- going to + base form (future) -----------------------------------
    if _near_gap_phrase(question, gap_idx, "going to", before=3, after=1) and ca:
        en = (
            "'Going to' is followed by the base form of the verb to talk "
            f"about plans or predictions: '{ca}'."
        )
        es = (
            "Después de 'going to' va el verbo en su forma base para hablar "
            f"de planes o predicciones: '{ca}'."
        )
        return en, es

    # ----- present perfect: have/has + past participle ---------------------
    if (
        (
            _near_gap(tokens, gap_idx, "have", before=3, after=1)
            or _near_gap(tokens, gap_idx, "has", before=3, after=1)
        )
        and ca
        and ca_lower.endswith("ed")
    ):
        en = (
            "'Have/has' followed by a past participle (often -ed) forms the "
            f"present perfect, used for past actions with present relevance: '{ca}'."
        )
        es = (
            "'Have/has' seguido de un participio pasado (a menudo -ed) forma "
            f"el present perfect, para acciones pasadas con efecto presente: '{ca}'."
        )
        return en, es

    # ----- "there is / there are" existential ------------------------------
    if _HAS_GAP(question) and ca_lower in {"is", "are", "was", "were"}:
        # Check that the word right before the gap is "there".
        before, after = _split_at_gap(question)
        before_tokens = [t.strip(".,!?:;\"'()") for t in before.lower().split()]
        if before_tokens and before_tokens[-1] == "there":
            # Decide singular vs plural by looking at the head of the noun
            # phrase that follows the gap.
            after_tokens = [t.strip(".,!?:;\"'()") for t in after.lower().split()]
            number = "singular"
            for tok in after_tokens:
                if tok in {"a", "an", "one", "every", "each", "this", "that"}:
                    number = "singular"
                    break
                if tok in {
                    "two",
                    "three",
                    "four",
                    "five",
                    "many",
                    "several",
                    "some",
                    "these",
                    "those",
                } or (tok.endswith("s") and len(tok) > 2):
                    number = "plural"
                    break
            en_form = "is" if ca_lower in {"is", "was"} else "are"
            if number == "singular":
                en = (
                    "'There is / there are' introduces the existence of something. "
                    f"The noun that follows is singular, so we use 'there {en_form}': '{ca}'."
                )
                es = (
                    "'There is / there are' introduce la existencia de algo. "
                    f"El sustantivo que sigue está en singular, así que se usa "
                    f"'there {en_form}': '{ca}'."
                )
            else:
                en = (
                    "'There is / there are' introduces the existence of something. "
                    f"The noun that follows is plural, so we use 'there {en_form}': '{ca}'."
                )
                es = (
                    "'There is / there are' introduce la existencia de algo. "
                    f"El sustantivo que sigue está en plural, así que se usa "
                    f"'there {en_form}': '{ca}'."
                )
            return en, es

    # ----- 'be' verb with third-person-singular noun subject ---------------
    # Handles "This variable _____ a string." / "The function _____ ..." -> is.
    if ca_lower in {"is", "are", "was", "were"} and _HAS_GAP(question):
        before, _ = _split_at_gap(question)
        # Strip trailing punctuation/commas.
        before_clean = before.strip()
        before_tokens = [t.strip(".,!?:;\"'()") for t in before_clean.lower().split()]
        # Pronoun subjects are handled elsewhere; this branch only kicks in
        # for noun subjects introduced by a determiner.
        determiners = {
            "the",
            "a",
            "an",
            "this",
            "that",
            "every",
            "each",
            "one",
            "my",
            "your",
            "his",
            "her",
            "its",
            "our",
            "their",
        }
        if any(d in before_tokens for d in determiners):
            head_is_plural = any(
                tok
                in {
                    "these",
                    "those",
                    "two",
                    "three",
                    "four",
                    "five",
                    "many",
                    "several",
                    "some",
                }
                for tok in before_tokens
            )
            be_form_label = ca_lower
            if head_is_plural:
                en = (
                    f"The subject is plural, so the verb 'be' takes the form "
                    f"'{be_form_label}' here."
                )
                es = (
                    f"El sujeto está en plural, así que el verbo 'be' toma la "
                    f"forma '{be_form_label}'."
                )
            else:
                en = (
                    f"The subject is third-person singular, so the verb 'be' "
                    f"takes the form '{be_form_label}' in this tense."
                )
                es = (
                    f"El sujeto está en tercera persona del singular, así que "
                    f"el verbo 'be' toma la forma '{be_form_label}'."
                )
            return en, es

    # ----- compound predicate: "<verb-s> ... and _____" --------------------
    # "The function receives ... and _____ ..." -> the second verb agrees
    # with the same subject as the first, which we infer from the -s ending
    # of the earlier verb.
    if _HAS_GAP(question) and ca_lower.endswith("s") and not ca_lower.endswith("ss"):
        before, _ = _split_at_gap(question)
        before_tokens = [t.strip(".,!?:;\"'()") for t in before.lower().split()]
        if before_tokens and before_tokens[-1] == "and":
            # Don't try to identify the prior verb (heuristics conflate plural
            # nouns with -s verbs). Just explain the agreement rule.
            en = (
                "This is a compound predicate: two verbs share the same "
                "subject. The subject is third-person singular, so both "
                f"verbs take -s in the present simple: '{ca}'."
            )
            es = (
                "Este es un predicado compuesto: dos verbos comparten el "
                "mismo sujeto. El sujeto es tercera persona del singular, "
                f"así que ambos verbos llevan -s en present simple: '{ca}'."
            )
            return en, es

    return None


def _diagnose_error_correction(wrong: str, right: str) -> tuple[str, str]:
    """Return (en_reason, es_reason) for the most common patterns we can detect.

    Falls back to a neutral "common mistake" framing when no pattern matches.
    """
    wrong_lower = " " + wrong.lower() + " "
    right_lower = " " + right.lower() + " "

    # Extra "to" with a modal in the sentence: "can you to help" -> "can you help",
    # "should to open" -> "should open". Detect by tokenizing both sides and
    # checking that the only difference is one extra "to" in wrong, plus that
    # the sentence contains a modal verb.
    wrong_tokens = wrong.lower().split()
    right_tokens = right.lower().split()
    if len(wrong_tokens) == len(right_tokens) + 1 and any(
        m in wrong_tokens for m in _MODALS
    ):
        # Walk both lists and find the one differing position.
        i = j = 0
        extras: list[int] = []
        while i < len(wrong_tokens) and j < len(right_tokens):
            if wrong_tokens[i] == right_tokens[j]:
                i += 1
                j += 1
            else:
                extras.append(i)
                i += 1
        if (
            len(extras) == 1
            and wrong_tokens[extras[0]] == "to"
            and j == len(right_tokens)
        ):
            modal_in_use = next(m for m in wrong_tokens if m in _MODALS)
            en = (
                f"After modal verbs like '{modal_in_use}', the next verb takes the "
                f"bare infinitive (without 'to'). The correct form is \"{right}\"."
            )
            es = (
                f"Después de verbos modales como '{modal_in_use}', el siguiente "
                f"verbo va en infinitivo sin 'to'. La forma correcta es \"{right}\"."
            )
            return en, es

    # Auxiliary "did/does/do" + past tense: "did you reviewed" -> "did you review".
    for aux in ("did", "does", "do"):
        if (
            f" {aux} " in wrong_lower
            and f" {aux} " in right_lower
            and wrong_lower != right_lower
        ):
            wrong_words = wrong_lower.strip().split()
            right_words = right_lower.strip().split()
            if len(wrong_words) == len(right_words) and any(
                w != r for w, r in zip(wrong_words, right_words)
            ):
                en = (
                    f"After the auxiliary '{aux}', the main verb stays in its base "
                    "form (e.g. 'review', not 'reviewed')."
                )
                es = (
                    f"Después del auxiliar '{aux}', el verbo principal se mantiene "
                    "en su forma base (p. ej. 'review', no 'reviewed')."
                )
                return en, es

    # Single-word with no spaces on either side: pure spelling.
    if " " not in wrong.strip() and " " not in right.strip():
        en = f'"{wrong}" is a common misspelling. The correct spelling is "{right}".'
        es = f'"{wrong}" es una falta de ortografía común. La forma correcta es "{right}".'
        return en, es

    # Generic grammar fallback: don't claim it's a spelling problem.
    en = f'"{wrong}" is a common mistake. The correct form is "{right}".'
    es = f'"{wrong}" es un error común. La forma correcta es "{right}".'
    return en, es


def _error_correction(ex: Exercise) -> tuple[str, str]:
    wrong = (ex.question or "").strip()
    right = (ex.correct_answer or "").strip()
    return _diagnose_error_correction(wrong, right)


def _reorder_words(ex: Exercise) -> tuple[str, str]:
    correct = (ex.correct_answer or "").strip()
    en = f'The correct order forms: "{correct}".'
    es = f'El orden correcto forma la frase: "{correct}".'
    return en, es


def _listen_and_reorder(ex: Exercise) -> tuple[str, str]:
    return _reorder_words(ex)


def _odd_one_out(ex: Exercise) -> tuple[str, str]:
    options = ex.options or {}
    ca = (ex.correct_answer or "").strip()
    odd_text = ca
    other_texts: list[str] = []
    if isinstance(options, dict) and "options" in options:
        # Shape A: {"options": [{"key": "a", "text": "..."}, ...]}.
        for opt in options["options"]:
            if not isinstance(opt, dict):
                continue
            text = str(opt.get("text", ""))
            # `correct_answer` may be either the option key ("c") or the
            # option's full text ("deploy"); both shapes appear in seed data.
            if opt.get("key") == ca or text == ca:
                odd_text = text
            else:
                other_texts.append(text)
    elif isinstance(options, dict) and "words" in options:
        # Shape B: {"words": ["valid", "concern", "address", "deploy"]}.
        for word in options["words"]:
            word_str = str(word)
            if word_str == ca:
                odd_text = word_str
            else:
                other_texts.append(word_str)
    if other_texts:
        others = ", ".join(f'"{t}"' for t in other_texts[:3])
        en = f'"{odd_text}" is the odd one out. The other words ({others}) all belong to the same group.'
        es = f'"{odd_text}" es la palabra distinta. Las otras ({others}) pertenecen al mismo grupo.'
    else:
        en = f'"{odd_text}" is the odd one out.'
        es = f'"{odd_text}" es la palabra distinta.'
    return en, es


def _matching(ex: Exercise) -> tuple[str, str]:
    options = ex.options or {}
    pairs = []
    if isinstance(options, dict) and "pairs" in options:
        for p in options["pairs"]:
            if isinstance(p, dict) and "left" in p and "right" in p:
                pairs.append((str(p["left"]), str(p["right"])))
    if pairs:
        formatted = "; ".join(f'"{left}" → "{right}"' for left, right in pairs[:6])
        en = f"The correct pairs are: {formatted}."
        es = f"Los pares correctos son: {formatted}."
    else:
        en = "Match each item on the left with the option on the right that goes with it."
        es = "Empareja cada elemento de la izquierda con la opción de la derecha que le corresponde."
    return en, es


def _vocabulary(ex: Exercise) -> Optional[tuple[str, str]]:
    word = (ex.question or "").strip()
    options = ex.options or {}
    meaning = ""
    example = ""
    if isinstance(options, dict):
        meaning = str(options.get("meaning", "")).strip()
        example = str(options.get("example", "")).strip()
    if not (meaning or example):
        return None
    # EN side gets the full English gloss; ES side intentionally wraps the
    # word in a short Spanish sentence rather than re-printing the English
    # meaning, since seed data has no Spanish gloss for vocabulary.
    parts_en = [f'"{word}": {meaning}'] if meaning else [f'Remember the word "{word}".']
    parts_es = [f'Recuerda la palabra "{word}".']
    if example:
        parts_en.append(f'Example: "{example}"')
        parts_es.append(f'Ejemplo: "{example}"')
    return " ".join(parts_en), " ".join(parts_es)


def _listen_and_repeat(ex: Exercise) -> tuple[str, str]:
    spoken = (ex.content or ex.correct_answer or ex.question or "").strip()
    en = (
        f'You repeated "{spoken}". Practise saying it out loud until the '
        "rhythm and stress feel natural."
    )
    es = (
        f'Repetiste "{spoken}". Practica decirlo en voz alta hasta que el '
        "ritmo y la acentuación te salgan naturales."
    )
    return en, es


def _read_aloud(ex: Exercise) -> tuple[str, str]:
    # Level-test rows put the sentence in `question`; regular A1 rows use
    # `content`. Try every field.
    sentence = (ex.content or ex.correct_answer or ex.question or "").strip()
    en = (
        f'You read "{sentence}". Pay attention to pronunciation and rhythm; '
        "read it once more if any part felt awkward."
    )
    es = (
        f'Leíste "{sentence}". Presta atención a la pronunciación y al '
        "ritmo: léelo otra vez si alguna parte te resultó incómoda."
    )
    return en, es


def _listen_and_fill_gap(ex: Exercise) -> tuple[str, str]:
    full = (ex.content or "").strip()
    ca = (ex.correct_answer or "").strip()
    if not full:
        # Many rows have empty content; fall back to the gapped question
        # with the correct word substituted so the learner still sees the
        # complete phrase.
        q = (ex.question or "").strip()
        full = _fill_gap_text(q, ca) if _HAS_GAP(q) else q
    en = f'The full phrase was: "{full}". The missing word was "{ca}".'
    es = f'La frase completa era: "{full}". La palabra que faltaba era "{ca}".'
    return en, es


def _listen_and_type(ex: Exercise) -> tuple[str, str]:
    full = (ex.content or ex.correct_answer or "").strip()
    en = f'The full sentence you heard was: "{full}".'
    es = f'La frase completa que escuchaste fue: "{full}".'
    return en, es


def _reading(ex: Exercise) -> tuple[str, str]:
    ca = (ex.correct_answer or "").strip()
    options = ex.options or {}
    correct_text = ca
    # Regular exercises use {"options": [...]}; level-test reading uses
    # {"choices": [...]}.
    if isinstance(options, dict):
        for list_key in ("options", "choices"):
            if list_key in options and isinstance(options[list_key], list):
                for opt in options[list_key]:
                    if isinstance(opt, dict) and opt.get("key") == ca:
                        correct_text = str(opt.get("text", ca))
                        break
                if correct_text != ca:
                    break
    en = f'The correct answer is "{correct_text}". Re-read the text and find the line that supports it.'
    es = f'La respuesta correcta es "{correct_text}". Vuelve a leer el texto y busca la frase que la respalda.'
    return en, es


def _sentence_transformation(ex: Exercise) -> tuple[str, str]:
    original = (ex.content or "").strip()
    transformed = (ex.correct_answer or "").strip()
    if original:
        en = f'Transformation: "{original}" becomes "{transformed}".'
        es = f'Transformación: "{original}" se convierte en "{transformed}".'
    else:
        # No source sentence available; just show the target form. The
        # question itself usually carries the instruction (e.g. "Combine the
        # two sentences using 'but': ..."), so the learner has context.
        en = f'The correct transformation is: "{transformed}".'
        es = f'La transformación correcta es: "{transformed}".'
    return en, es


def _dialog(ex: Exercise) -> tuple[str, str]:
    line = (ex.correct_answer or "").strip()
    en = f'The correct line is: "{line}".'
    es = f'La línea correcta es: "{line}".'
    return en, es


def _theory(ex: Exercise) -> Optional[tuple[str, str]]:
    # Theory cards already render the lesson content; an "explanation" on the
    # "Got it" feedback should reinforce the concept name briefly.
    concept = (ex.question or "").strip()
    if not concept:
        return None
    en = f'You just learned about "{concept}". Try to use it in your next answer.'
    es = (
        f'Acabas de aprender sobre "{concept}". Intenta usarlo en tu próxima respuesta.'
    )
    return en, es


def _write_opposite(ex: Exercise) -> tuple[str, str]:
    word = (ex.question or "").strip()
    ans = (ex.correct_answer or "").strip()
    en = f'"{ans}" is the opposite of "{word}".'
    es = f'"{ans}" es el opuesto de "{word}".'
    return en, es


def _write_synonym(ex: Exercise) -> tuple[str, str]:
    word = (ex.question or "").strip()
    ans = (ex.correct_answer or "").strip()
    en = f'"{ans}" is a synonym of "{word}".'
    es = f'"{ans}" es un sinónimo de "{word}".'
    return en, es


_GENERATORS = {
    ExerciseType.FILL_GAP.value: _fill_gap,
    ExerciseType.MULTIPLE_CHOICE.value: _multiple_choice,
    ExerciseType.ERROR_CORRECTION.value: _error_correction,
    ExerciseType.REORDER_WORDS.value: _reorder_words,
    ExerciseType.LISTEN_AND_REORDER.value: _listen_and_reorder,
    ExerciseType.ODD_ONE_OUT.value: _odd_one_out,
    ExerciseType.MATCHING.value: _matching,
    ExerciseType.VOCABULARY.value: _vocabulary,
    ExerciseType.LISTEN_AND_REPEAT.value: _listen_and_repeat,
    ExerciseType.READ_ALOUD.value: _read_aloud,
    ExerciseType.LISTEN_AND_FILL_GAP.value: _listen_and_fill_gap,
    ExerciseType.LISTEN_AND_TYPE.value: _listen_and_type,
    ExerciseType.READING.value: _reading,
    ExerciseType.SENTENCE_TRANSFORMATION.value: _sentence_transformation,
    ExerciseType.DIALOG.value: _dialog,
    ExerciseType.THEORY.value: _theory,
    ExerciseType.WRITE_OPPOSITE.value: _write_opposite,
    ExerciseType.WRITE_SYNONYM.value: _write_synonym,
}


def _generate(ex: Exercise) -> Optional[tuple[str, str]]:
    # Exercise.type is stored as a String column, so ex.type is already a str.
    gen = _GENERATORS.get(str(ex.type))
    if not gen:
        return None
    try:
        return gen(ex)
    except Exception:  # pragma: no cover — never let one bad row kill the script
        return None


# ---------------------------------------------------------------------------
# DB operations
# ---------------------------------------------------------------------------


def _existing_es_explanation(db: Session, exercise_id) -> Optional[Translation]:
    stmt = (
        select(Translation)
        .where(Translation.exercise_id == exercise_id)
        .where(Translation.language == TranslationLanguage.ES)
        .where(Translation.field == TranslationField.EXPLANATION)
    )
    return db.execute(stmt).scalar_one_or_none()


def run(write: bool, samples: bool) -> None:
    db: Session = SessionLocal()
    try:
        # Only touch rows that have no manual EN explanation.
        stmt = select(Exercise).where(
            (Exercise.explanation.is_(None)) | (Exercise.explanation == "")
        )
        exercises = list(db.execute(stmt).scalars().all())

        per_type: dict[str, list[Exercise]] = {}
        for ex in exercises:
            per_type.setdefault(str(ex.type), []).append(ex)

        print(f"Found {len(exercises)} exercises with no explanation.")
        print("Per type:")
        for t, rows in sorted(per_type.items(), key=lambda kv: -len(kv[1])):
            print(f"  {t:25s} {len(rows):4d}")

        if samples:
            print("\n--- samples ---")
            for t, rows in per_type.items():
                shown = 0
                for ex in rows:
                    result = _generate(ex)
                    if not result:
                        continue
                    en, es = result
                    print(f"\n[{t}] question: {(ex.question or '')[:80]}")
                    print(f"  EN: {en}")
                    print(f"  ES: {es}")
                    shown += 1
                    if shown >= 2:
                        break
            return

        # Backfill pass
        filled = 0
        skipped = 0
        for ex in exercises:
            result = _generate(ex)
            if not result:
                skipped += 1
                continue
            en, es = result
            ex.explanation = en
            existing = _existing_es_explanation(db, ex.id)
            if existing is None:
                db.add(
                    Translation(
                        exercise_id=ex.id,
                        language=TranslationLanguage.ES,
                        field=TranslationField.EXPLANATION,
                        translated_text=es,
                    )
                )
            else:
                existing.translated_text = es
            filled += 1

        # Level test exercises live in their own table with translations as
        # an inline JSONB column instead of separate Translation rows. Walk
        # every row: fill EN when missing, and always make sure there's an
        # ES translation under translations["es"]["explanation"].
        lt_exercises = list(
            db.execute(select(EnglishLevelTestExercise)).scalars().all()
        )
        missing_en = sum(1 for ex in lt_exercises if not (ex.explanation or "").strip())
        missing_es = sum(
            1
            for ex in lt_exercises
            if not (
                ex.translations
                and isinstance(ex.translations, dict)
                and ex.translations.get("es", {}).get("explanation")
            )
        )
        print(
            f"\nLevel-test rows: {len(lt_exercises)} total, "
            f"{missing_en} missing EN, {missing_es} missing ES."
        )

        lt_filled = 0
        lt_skipped = 0
        for lt_ex in lt_exercises:
            has_en = bool((lt_ex.explanation or "").strip())
            existing_es = (
                lt_ex.translations.get("es", {}).get("explanation")
                if isinstance(lt_ex.translations, dict)
                else None
            )
            has_es = bool((existing_es or "").strip())
            if has_en and has_es:
                continue
            result = _generate(cast(Exercise, lt_ex))
            if not result:
                lt_skipped += 1
                continue
            en, es = result
            if not has_en:
                lt_ex.explanation = en
            if not has_es:
                translations: dict[str, Any] = dict(lt_ex.translations or {})
                es_block = dict(translations.get("es") or {})
                es_block["explanation"] = es
                translations["es"] = es_block
                lt_ex.translations = translations
                # JSONB mutations to a dict-in-place aren't auto-tracked.
                flag_modified(lt_ex, "translations")
            lt_filled += 1

        if write:
            db.commit()
            print(f"\nWrote explanations for {filled} exercises (skipped {skipped}).")
            print(
                f"Wrote explanations for {lt_filled} level-test exercises "
                f"(skipped {lt_skipped})."
            )
        else:
            db.rollback()
            print(
                f"\nDry run: would fill {filled} exercises and {lt_filled} "
                f"level-test exercises (skipping {skipped} + {lt_skipped}). "
                "Re-run with --write to commit."
            )
    finally:
        db.close()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--write", action="store_true", help="commit the backfill to the database"
    )
    parser.add_argument(
        "--samples",
        action="store_true",
        help="print two samples per exercise type and exit",
    )
    args = parser.parse_args()
    run(write=args.write, samples=args.samples)


if __name__ == "__main__":
    main()
