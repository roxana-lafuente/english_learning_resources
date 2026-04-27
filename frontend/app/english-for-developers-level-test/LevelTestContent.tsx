"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type TestLevel = "A1" | "A2" | "B1" | "B2";
type ResultLevel = "A1" | "A2" | "B1" | "B2" | "C1+";
type Phase = "intro" | "loading" | "testing" | "result";

interface Choice {
  key: string;
  text: string;
}

interface Exercise {
  id: string;
  type: string;
  question: string;
  content?: string;
  correct_answer?: string;
  options?: { choices: Choice[] };
  explanation?: string;
}

// ---------------------------------------------------------------------------
// Algorithm
// ---------------------------------------------------------------------------

const PASS_THRESHOLD = 4;
const AUTO_CORRECT_TYPES = new Set(["listen_and_repeat", "read_aloud"]);

type NextAction = { nextLevel: TestLevel } | { result: ResultLevel };

function getNextAction(level: TestLevel, passed: boolean): NextAction {
  if (level === "A2") return passed ? { nextLevel: "B1" } : { nextLevel: "A1" };
  if (level === "B1") return passed ? { nextLevel: "B2" } : { result: "B1" };
  if (level === "A1") return passed ? { result: "A2" } : { result: "A1" };
  // B2
  return passed ? { result: "C1+" } : { result: "B2" };
}

function gradeAnswer(exercise: Exercise, answer: string): boolean {
  if (AUTO_CORRECT_TYPES.has(exercise.type)) return true;
  const correct = (exercise.correct_answer ?? "").trim().toLowerCase();
  return answer.trim().toLowerCase() === correct;
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  return (
    <div className="w-full bg-[#f8d7cc] rounded-full h-2">
      <div
        className="bg-[rgb(255,55,1)] h-2 rounded-full transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function LevelBadge({ level }: { level: TestLevel }) {
  return (
    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)]">
      {level}
    </span>
  );
}

function OptionButton({
  choice,
  selected,
  disabled,
  correct,
  onClick,
}: {
  choice: Choice;
  selected: boolean;
  disabled: boolean;
  correct?: boolean;
  onClick: () => void;
}) {
  let cls =
    "w-full text-left rounded-xl border-2 px-5 py-3.5 text-[16px] font-medium transition-all duration-150 ";
  if (disabled) {
    if (selected && correct === true)
      cls += "border-green-500 bg-green-50 text-green-800";
    else if (selected && correct === false)
      cls += "border-red-400 bg-red-50 text-red-800";
    else if (!selected && correct === true)
      cls += "border-green-400 bg-green-50 text-green-700";
    else cls += "border-neutral-200 bg-neutral-50 text-neutral-400";
  } else {
    cls += selected
      ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
      : "border-[#f8d7cc] bg-white text-neutral-800 hover:border-[rgb(255,55,1)] hover:bg-[rgb(255,239,234)]";
  }
  return (
    <button className={cls} onClick={onClick} disabled={disabled}>
      <span className="font-bold mr-3 uppercase">{choice.key})</span>
      {choice.text}
    </button>
  );
}

function FeedbackBlock({
  correct,
  correctAnswer,
  explanation,
  onContinue,
}: {
  correct: boolean;
  correctAnswer: string;
  explanation?: string;
  onContinue: () => void;
}) {
  return (
    <div
      className={`mt-6 rounded-2xl p-5 ${correct ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"}`}
    >
      <p
        className={`font-bold text-[16px] mb-1 ${correct ? "text-green-700" : "text-red-700"}`}
      >
        {correct ? "Correct!" : "Not quite."}
      </p>
      {!correct && correctAnswer && (
        <p className="text-[15px] text-neutral-700 mb-1">
          Correct answer:{" "}
          <span className="font-semibold">{correctAnswer}</span>
        </p>
      )}
      {explanation && (
        <p className="text-[14px] text-neutral-600 mt-1">{explanation}</p>
      )}
      <button
        onClick={onContinue}
        className="mt-4 rounded-xl bg-[rgb(255,55,1)] px-6 py-2.5 text-[15px] font-bold text-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
      >
        Continue
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Exercise renderers
// ---------------------------------------------------------------------------

function MultipleChoiceExercise({
  exercise,
  onAnswer,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const choices = exercise.options?.choices ?? [];
  const correctKey = exercise.correct_answer ?? "";

  function submit() {
    if (!selected) return;
    setSubmitted(true);
    onAnswer(selected === correctKey);
  }

  return (
    <div>
      <p className="text-[18px] font-semibold text-neutral-800 mb-5 leading-relaxed">
        {exercise.question}
      </p>
      <div className="flex flex-col gap-3">
        {choices.map((c) => (
          <OptionButton
            key={c.key}
            choice={c}
            selected={selected === c.key}
            disabled={submitted}
            correct={submitted ? c.key === correctKey : undefined}
            onClick={() => !submitted && setSelected(c.key)}
          />
        ))}
      </div>
      {!submitted && (
        <button
          onClick={submit}
          disabled={!selected}
          className="mt-5 rounded-xl bg-[rgb(255,55,1)] px-8 py-3 text-[16px] font-bold text-white disabled:opacity-40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          Submit
        </button>
      )}
    </div>
  );
}

function ReadingExercise({
  exercise,
  onAnswer,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const choices = exercise.options?.choices ?? [];
  const correctKey = exercise.correct_answer ?? "";

  function submit() {
    if (!selected) return;
    setSubmitted(true);
    onAnswer(selected === correctKey);
  }

  return (
    <div>
      {exercise.content && (
        <div className="bg-[rgb(255,239,234)] rounded-xl p-5 mb-5 text-[15px] text-neutral-700 leading-relaxed whitespace-pre-wrap">
          {exercise.content}
        </div>
      )}
      <p className="text-[18px] font-semibold text-neutral-800 mb-4">
        {exercise.question}
      </p>
      <div className="flex flex-col gap-3">
        {choices.map((c) => (
          <OptionButton
            key={c.key}
            choice={c}
            selected={selected === c.key}
            disabled={submitted}
            correct={submitted ? c.key === correctKey : undefined}
            onClick={() => !submitted && setSelected(c.key)}
          />
        ))}
      </div>
      {!submitted && (
        <button
          onClick={submit}
          disabled={!selected}
          className="mt-5 rounded-xl bg-[rgb(255,55,1)] px-8 py-3 text-[16px] font-bold text-white disabled:opacity-40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          Submit
        </button>
      )}
    </div>
  );
}

function TextInputExercise({
  exercise,
  onAnswer,
  prefill,
  instructionOverride,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  prefill?: string;
  instructionOverride?: string;
}) {
  const [value, setValue] = useState(prefill ?? "");
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function submit() {
    if (!value.trim() || submitted) return;
    setSubmitted(true);
    onAnswer(gradeAnswer(exercise, value));
  }

  return (
    <div>
      {instructionOverride && (
        <p className="text-[14px] font-semibold text-neutral-500 uppercase tracking-wide mb-3">
          {instructionOverride}
        </p>
      )}
      <p className="text-[18px] font-semibold text-neutral-800 mb-5 leading-relaxed">
        {exercise.question}
      </p>
      <textarea
        ref={inputRef}
        className="w-full rounded-xl border-2 border-[#f8d7cc] px-4 py-3 text-[16px] text-neutral-800 resize-none focus:outline-none focus:border-[rgb(255,55,1)] transition-colors"
        rows={2}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={submitted}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <button
        onClick={submit}
        disabled={!value.trim() || submitted}
        className="mt-3 rounded-xl bg-[rgb(255,55,1)] px-8 py-3 text-[16px] font-bold text-white disabled:opacity-40 hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
      >
        Submit
      </button>
    </div>
  );
}

function AutoCorrectExercise({
  exercise,
  onAnswer,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
}) {
  const [done, setDone] = useState(false);
  const label =
    exercise.type === "read_aloud" ? "Read aloud:" : "Read this carefully:";

  return (
    <div>
      <p className="text-[14px] font-semibold text-neutral-500 uppercase tracking-wide mb-3">
        {label}
      </p>
      <div className="bg-[rgb(255,239,234)] rounded-2xl px-6 py-5 mb-6">
        <p className="text-[20px] font-semibold text-neutral-800 leading-relaxed italic">
          &ldquo;{exercise.question}&rdquo;
        </p>
      </div>
      {!done && (
        <button
          onClick={() => {
            setDone(true);
            onAnswer(true);
          }}
          className="rounded-xl bg-[rgb(255,55,1)] px-8 py-3 text-[16px] font-bold text-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          Got it, continue
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Exercise dispatcher
// ---------------------------------------------------------------------------

function ExerciseCard({
  exercise,
  onAnswer,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
}) {
  if (AUTO_CORRECT_TYPES.has(exercise.type)) {
    return <AutoCorrectExercise exercise={exercise} onAnswer={onAnswer} />;
  }

  if (exercise.type === "multiple_choice") {
    return <MultipleChoiceExercise exercise={exercise} onAnswer={onAnswer} />;
  }

  if (exercise.type === "reading") {
    return <ReadingExercise exercise={exercise} onAnswer={onAnswer} />;
  }

  if (exercise.type === "error_correction") {
    return (
      <TextInputExercise
        exercise={exercise}
        onAnswer={onAnswer}
        prefill={exercise.question}
        instructionOverride="Find and correct the mistake:"
      />
    );
  }

  if (exercise.type === "listen_and_type") {
    return (
      <TextInputExercise
        exercise={exercise}
        onAnswer={onAnswer}
        instructionOverride="Type the following sentence:"
      />
    );
  }

  // fill_gap and anything else
  return (
    <TextInputExercise
      exercise={exercise}
      onAnswer={onAnswer}
      instructionOverride="Fill in the gap:"
    />
  );
}

// ---------------------------------------------------------------------------
// Result screen
// ---------------------------------------------------------------------------

const RESULT_CONFIG: Record<
  ResultLevel,
  {
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    isWarning?: boolean;
  }
> = {
  A1: {
    heading: "Your level is A1",
    body: "Great start! You have the basics of developer English. Our A1 exercises will build your foundation.",
    ctaLabel: "Start A1 exercises",
    ctaHref: "/a1",
  },
  A2: {
    heading: "Your level is A2",
    body: "Solid foundation! You know the A1 essentials and are ready to tackle A2 developer English.",
    ctaLabel: "Start learning",
    ctaHref: "/signup",
  },
  B1: {
    heading: "Your level is B1",
    body: "Impressive! You already handle A2 English well. We are building B1 content right now and will notify you as soon as it is ready.",
    ctaLabel: "Sign up to be notified",
    ctaHref: "/signup",
    isWarning: true,
  },
  B2: {
    heading: "Your level is B2",
    body: "Advanced level! B2 developer English content is on our roadmap. Sign up and we will let you know the moment it launches.",
    ctaLabel: "Sign up to be notified",
    ctaHref: "/signup",
    isWarning: true,
  },
  "C1+": {
    heading: "Your English is above C1",
    body: "That is an outstanding level! We do not offer C1+ content yet, but kudos for reaching such a high level of English. We hope to have something for you in the future.",
    ctaLabel: "Explore what we offer",
    ctaHref: "/",
    isWarning: true,
  },
};

function ResultScreen({
  result,
  saved,
  isLoggedIn,
}: {
  result: ResultLevel;
  saved: boolean;
  isLoggedIn: boolean;
}) {
  const cfg = RESULT_CONFIG[result];

  return (
    <div className="text-center max-w-lg mx-auto">
      <div className="text-6xl mb-4">
        {result === "C1+" ? "🎓" : result === "A1" ? "🌱" : "⭐"}
      </div>
      <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-4">
        {cfg.heading}
      </h2>
      <p className="text-[17px] text-neutral-600 leading-relaxed mb-6">
        {cfg.body}
      </p>
      {isLoggedIn && saved && (
        <p className="text-[14px] text-green-700 font-medium mb-5">
          Your level has been saved to your account.
        </p>
      )}
      {isLoggedIn && !saved && (
        <p className="text-[14px] text-neutral-500 mb-5">Saving your level…</p>
      )}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href={isLoggedIn ? "/learn" : cfg.ctaHref}
          className="rounded-xl bg-[rgb(255,55,1)] px-8 py-3.5 text-[16px] font-bold text-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          {isLoggedIn ? "Go to my lessons" : cfg.ctaLabel}
        </Link>
        <button
          onClick={() => window.location.reload()}
          className="rounded-xl border-2 border-[rgb(255,55,1)] px-8 py-3.5 text-[16px] font-bold text-[rgb(255,55,1)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          Retake the test
        </button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function LevelTestContent() {
  const { data: session } = useSession();
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentLevel, setCurrentLevel] = useState<TestLevel>("A2");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [result, setResult] = useState<ResultLevel | null>(null);
  const [resultSaved, setResultSaved] = useState(false);
  // pending answer waiting for the Continue button (non-auto exercises)
  const [pendingFeedback, setPendingFeedback] = useState<{
    correct: boolean;
    correctAnswer: string;
    explanation?: string;
  } | null>(null);

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  const fetchExercises = useCallback(
    async (level: TestLevel) => {
      setPhase("loading");
      setExerciseIndex(0);
      setCorrectCount(0);
      setPendingFeedback(null);
      try {
        const res = await fetch(
          `${apiUrl}/api/v1/level-test/exercises/${level}`
        );
        const data = await res.json();
        setExercises(data.exercises ?? []);
        setCurrentLevel(level);
        setPhase("testing");
      } catch {
        setPhase("intro");
      }
    },
    [apiUrl]
  );

  const saveResult = useCallback(
    async (level: ResultLevel) => {
      if (!session?.accessToken) return;
      const storedLevel = level === "C1+" ? "C1" : level;
      try {
        await fetch(`${apiUrl}/api/v1/level-test/result`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify({ level: storedLevel }),
        });
        setResultSaved(true);
      } catch {
        // silent — not critical
      }
    },
    [session, apiUrl]
  );

  function finishLevel(finalCorrectCount: number) {
    const passed = finalCorrectCount >= PASS_THRESHOLD;
    const next = getNextAction(currentLevel, passed);
    if ("result" in next) {
      setResult(next.result);
      setPhase("result");
      saveResult(next.result);
    } else {
      fetchExercises(next.nextLevel);
    }
  }

  function handleAnswer(correct: boolean) {
    const exercise = exercises[exerciseIndex];
    const isAutoCorrect = AUTO_CORRECT_TYPES.has(exercise.type);
    const newCorrectCount = correct ? correctCount + 1 : correctCount;
    const newTotal = totalAnswered + 1;
    setTotalAnswered(newTotal);

    if (isAutoCorrect) {
      // Auto-correct: advance immediately (no feedback step needed)
      setCorrectCount(newCorrectCount);
      if (exerciseIndex < exercises.length - 1) {
        setExerciseIndex((i) => i + 1);
      } else {
        finishLevel(newCorrectCount);
      }
      return;
    }

    // Show feedback and wait for Continue
    setCorrectCount(newCorrectCount);
    setPendingFeedback({
      correct,
      correctAnswer: exercise.correct_answer ?? "",
      explanation: exercise.explanation,
    });
  }

  function handleContinue() {
    setPendingFeedback(null);
    if (exerciseIndex < exercises.length - 1) {
      setExerciseIndex((i) => i + 1);
    } else {
      finishLevel(correctCount);
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  if (phase === "intro") {
    return (
      <main className="min-h-screen bg-[#f8f5f0] flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-xl text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-5">
            Level test
          </span>
          <h1 className="text-[36px] sm:text-[44px] font-extrabold text-[#1a1a1a] leading-tight mb-5">
            Discover your{" "}
            <span className="text-[rgb(255,55,1)]">English level</span>
          </h1>
          <p className="text-[17px] text-neutral-600 leading-relaxed mb-3">
            Answer 10 questions built around real developer situations. We will
            pinpoint exactly where your English is right now.
          </p>
          <ul className="text-[15px] text-neutral-500 mb-8 space-y-1">
            <li>10 questions, about 3 minutes</li>
            <li>No sign-up required</li>
            <li>Built for software developers</li>
          </ul>
          <button
            onClick={() => fetchExercises("A2")}
            className="rounded-xl bg-[rgb(255,55,1)] px-10 py-4 text-[18px] font-bold text-white shadow-md hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            Start the test
          </button>
        </div>
      </main>
    );
  }

  if (phase === "loading") {
    return (
      <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
        <p className="text-neutral-500 text-[17px]">Loading questions…</p>
      </main>
    );
  }

  if (phase === "result" && result) {
    return (
      <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-6 py-20">
        <ResultScreen
          result={result}
          saved={resultSaved}
          isLoggedIn={!!session}
        />
      </main>
    );
  }

  const exercise = exercises[exerciseIndex];
  if (!exercise) return null;

  const questionNumber = totalAnswered + 1;
  const levelQuestionNumber = exerciseIndex + 1;

  return (
    <main className="min-h-screen bg-[#f8f5f0] px-6 py-10">
      <div className="max-w-2xl mx-auto">
        {/* Header row */}
        <div className="flex items-center justify-between mb-3">
          <LevelBadge level={currentLevel} />
          <span className="text-[14px] text-neutral-500">
            Question {levelQuestionNumber} / {exercises.length}
          </span>
        </div>
        <ProgressBar current={levelQuestionNumber - 1} total={exercises.length} />

        {/* Answered count */}
        <p className="text-[13px] text-neutral-400 mt-2 mb-8">
          {totalAnswered} question{totalAnswered !== 1 ? "s" : ""} answered so
          far
        </p>

        {/* Exercise card */}
        <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-7 sm:p-10">
          <p className="text-[12px] font-bold uppercase tracking-widest text-[rgb(255,55,1)] mb-4">
            {EXERCISE_TYPE_LABELS[exercise.type] ?? exercise.type.replace(/_/g, " ")}
          </p>

          {pendingFeedback ? (
            <FeedbackBlock
              correct={pendingFeedback.correct}
              correctAnswer={pendingFeedback.correctAnswer}
              explanation={pendingFeedback.explanation}
              onContinue={handleContinue}
            />
          ) : (
            <ExerciseCard
              key={`${exercise.id}-${questionNumber}`}
              exercise={exercise}
              onAnswer={handleAnswer}
            />
          )}
        </div>
      </div>
    </main>
  );
}

const EXERCISE_TYPE_LABELS: Record<string, string> = {
  multiple_choice: "Multiple choice",
  fill_gap: "Fill the gap",
  error_correction: "Error correction",
  reading: "Reading",
  listen_and_type: "Listen and type",
  listen_and_repeat: "Listen and repeat",
  read_aloud: "Read aloud",
};
