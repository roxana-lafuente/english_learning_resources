---
title: 'Add audio_url field to exercises with TTS fallback'
type: 'feature'
created: '2026-05-28'
status: 'done'
baseline_commit: '94854328f131ae1673f0e7a1c253a0e01d5177aa'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** All audio exercises play browser TTS at runtime, making it impossible to serve pre-recorded audio (own voice, professional TTS, or public recordings) for any exercise.

**Approach:** Add a nullable `audio_url` column to the Exercise table and expose it in the API response. Update every audio playback surface to prefer `audio_url` when set, falling back to browser SpeechSynthesis when null.

## Boundaries & Constraints

**Always:**
- TTS fallback must work identically to the current implementation when `audio_url` is null — no regression for exercises without audio.
- `audio_url` is a plain nullable text column; no validation of URL format in the DB or schema (caller's responsibility).
- The Alembic migration must be reversible (include a `downgrade()`).
- The carousel (home page) uses hardcoded static exercise data, not the DB — add an optional `audio_url` field to each hardcoded exercise type there too.

**Ask First:**
- If the audio file fails to load (network error or 404), should we silently fall back to TTS or surface an error to the user?

**Never:**
- Do not upload or reference any actual audio files — this feature only wires up the plumbing.
- Do not modify the exercise seeding scripts or add `audio_url` values to any seed data.
- Do not change how SpeechSynthesis voice selection or rate works — only the trigger path changes.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Exercise has audio_url | `exercise.audio_url = "https://cdn.lingua-e.com/..."` | `<audio>` element plays the file | On load error: fall back to TTS silently |
| Exercise has no audio_url | `exercise.audio_url = null` | SpeechSynthesis speaks `content` as before | Same as current behavior |
| Carousel exercise has audio_url | Hardcoded object has `audio_url` set | PlayButton plays the file instead of TTS | On error: fall back to TTS |
| Carousel exercise has no audio_url | `audio_url` field absent or undefined | TTS as current | Same as current |

</frozen-after-approval>

## Code Map

- `backend/app/models/exercise.py` -- SQLAlchemy `Exercise` model; add `audio_url: Mapped[Optional[str]]`
- `backend/alembic/versions/` -- new migration: `add_audio_url_to_exercises`
- `backend/app/schemas/exercise.py` -- `ExerciseOut`: add `audio_url: Optional[str] = None`; update `exercise_to_out` to map the new field
- `frontend/lib/audio.ts` -- add exported `playExerciseAudio(audioUrl, text, voice?, rate?)` helper with fallback logic
- `frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx` -- replace raw `speechSynthesis.speak()` calls in all listen exercise buttons with `playExerciseAudio`; pass `currentExercise.audio_url`
- `frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx` -- same replacement as LessonClient; pass `currentExercise.audio_url`
- `frontend/app/english-for-developers-level-test/LevelTestContent.tsx` -- update `playTTS` (or its call sites) to call `playExerciseAudio`; pass `exercise.audio_url`
- `frontend/components/landing/ExerciseCarousel.tsx` -- add optional `audio_url?: string` to listen exercise type definitions and hardcoded objects; update `PlayButton` to accept and prefer `audio_url`

## Tasks & Acceptance

**Execution:**
- [x] `backend/app/models/exercise.py` -- add `audio_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)` to the `Exercise` model
- [x] `backend/alembic/versions/4edd51b9ebf9_add_audio_url_to_exercises.py` -- create migration: `op.add_column('exercises', sa.Column('audio_url', sa.Text(), nullable=True))` with matching `downgrade()`
- [x] `backend/app/schemas/exercise.py` -- add `audio_url: Optional[str] = None` to `ExerciseOut`; map it inside `exercise_to_out`
- [x] `frontend/lib/audio.ts` -- add `playExerciseAudio(audioUrl: string | null | undefined, text: string, voice?: SpeechSynthesisVoice | null, rate?: number): void` — plays `audioUrl` via `new Audio()` when set (with silent TTS fallback on error), otherwise calls existing SpeechSynthesis path
- [x] `frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx` -- replace all 4 `speechSynthesis.speak()` call sites in listen exercise buttons with `playExerciseAudio(currentExercise.audio_url, currentExercise.content!, voice, 0.9)`; add `audio_url?: string` to the `Exercise` type
- [x] `frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx` -- same as above for the logged-out lesson surface
- [x] `frontend/app/english-for-developers-level-test/LevelTestContent.tsx` -- update the `AudioButton` component to delegate to `playExerciseAudio(exercise.audio_url, text)`; add `audio_url?: string` to the local exercise type
- [x] `frontend/components/landing/ExerciseCarousel.tsx` -- add `audio_url?: string` to `ListenFillEx`, `ListenRepeatEx`, `ListenTypeEx`, `ListenReorderEx` types; update `PlayButton` to accept `audioUrl?: string` and prefer it over TTS; no actual URLs needed in hardcoded data

**Acceptance Criteria:**
- Given an exercise with `audio_url` set, when the play button is tapped, then the pre-recorded file plays (not TTS).
- Given an exercise with `audio_url` null, when the play button is tapped, then browser TTS speaks the content exactly as before.
- Given a network failure loading the audio file, when the play button is tapped, then the app falls back to TTS silently (no visible error).
- Given the API returns an exercise, when inspected, then `audio_url` is present in the JSON response (null for all existing exercises).
- Given the Alembic migration is run, when rolled back via `downgrade`, then the `audio_url` column is removed without error.

## Design Notes

`playExerciseAudio` in `lib/audio.ts` is the single playback contract for all exercise audio. Pattern:

```typescript
export function playExerciseAudio(
  audioUrl: string | null | undefined,
  text: string,
  voice?: SpeechSynthesisVoice | null,
  rate = 0.9
): void {
  if (audioUrl) {
    const a = new Audio(audioUrl);
    a.play().catch(() => speak(text, voice, rate)); // silent TTS fallback
  } else {
    speak(text, voice, rate);
  }
}
// speak() is a private helper extracted from the existing inline TTS logic
```

## Verification

**Commands:**
- `cd backend && alembic upgrade head` -- expected: migration applies cleanly
- `cd backend && alembic downgrade -1` -- expected: column removed, no error
- `cd backend && pytest` -- expected: all tests pass (no existing tests should break)
- `cd frontend && npm run type-check` -- expected: no TypeScript errors
- `cd frontend && npm run lint` -- expected: no lint errors
- `cd frontend && npm test` -- expected: all unit tests pass

## Suggested Review Order

**Core playback helper**

- Single entry point for all exercise audio; GC fix, volume, and cancellation here
  [`audio.ts:60`](../../frontend/lib/audio.ts#L60)

**Backend schema change**

- New nullable column on the Exercise model
  [`exercise.py:67`](../../backend/app/models/exercise.py#L67)

- Migration: upgrade adds column, downgrade drops it
  [`4edd51b9ebf9_add_audio_url_to_exercises.py:22`](../../backend/alembic/versions/4edd51b9ebf9_add_audio_url_to_exercises.py#L22)

- ExerciseOut exposes audio_url; exercise_to_out maps it
  [`exercise.py:31`](../../backend/app/schemas/exercise.py#L31)

**Logged-in lesson surface**

- Exercise type gets audio_url field; all 5 TTS call sites replaced
  [`LessonClient.tsx:40`](../../frontend/app/a1/[topicSlug]/[lessonSlug]/LessonClient.tsx#L40)

**Logged-out lesson surface**

- Identical pattern to LessonClient; audio_url field + 5 replacements
  [`page.tsx:24`](../../frontend/app/learn/[topicSlug]/lessons/[lessonSlug]/page.tsx#L24)

**Level test surface**

- AudioButton with proper onended/onerror tracking instead of fixed timeout
  [`LevelTestContent.tsx:128`](../../frontend/app/english-for-developers-level-test/LevelTestContent.tsx#L128)

**Home page carousel**

- PlayButton accepts audioUrl; listen type definitions extended
  [`ExerciseCarousel.tsx:323`](../../frontend/components/landing/ExerciseCarousel.tsx#L323)

**Tests**

- _mock_exercise gains audio_url param to satisfy Pydantic validation
  [`test_schema_exercise.py:12`](../../backend/tests/test_schema_exercise.py#L12)
