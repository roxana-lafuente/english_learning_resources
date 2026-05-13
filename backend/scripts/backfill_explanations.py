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
import sys
from typing import Optional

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

from app.database import SessionLocal
from app.models.exercise import Exercise, ExerciseType
from app.models.level_test_exercise import EnglishLevelTestExercise
from app.models.translation import Translation, TranslationField, TranslationLanguage
from sqlalchemy.orm.attributes import flag_modified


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
    filled = q.replace("_____", ca) if "_____" in q else q
    en = f'The full sentence is: "{filled}". '
    en += f'"{ca}" is the word that fits the gap.'
    es = f'La frase completa es: "{filled}". '
    es += f'"{ca}" es la palabra que completa el hueco.'
    return en, es


def _multiple_choice(ex: Exercise) -> tuple[str, str]:
    # Two option shapes appear in seed data: a bare list of strings, or
    # {"options": [{"key","text"}]} — _multiple_choice_correct_text handles both.
    correct_text = _multiple_choice_correct_text(ex)
    q = (ex.question or "").strip()
    en = f'"{correct_text}" is the right answer to: "{q}"'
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
        full = q.replace("_____", ca) if "_____" in q else q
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
        for ex in lt_exercises:
            has_en = bool((ex.explanation or "").strip())
            existing_es = (
                ex.translations.get("es", {}).get("explanation")
                if isinstance(ex.translations, dict)
                else None
            )
            has_es = bool((existing_es or "").strip())
            if has_en and has_es:
                continue
            result = _generate(ex)
            if not result:
                lt_skipped += 1
                continue
            en, es = result
            if not has_en:
                ex.explanation = en
            if not has_es:
                translations = dict(ex.translations or {})
                es_block = dict(translations.get("es") or {})
                es_block["explanation"] = es
                translations["es"] = es_block
                ex.translations = translations
                # JSONB mutations to a dict-in-place aren't auto-tracked.
                flag_modified(ex, "translations")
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
