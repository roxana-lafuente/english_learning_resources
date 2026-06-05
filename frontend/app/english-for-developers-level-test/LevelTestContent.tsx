"use client";

import Footer from "@/components/layout/Footer";
import LessonCelebration from "@/components/LessonCelebration";
import Link from "next/link";
import { useAnonSessionId } from "@/lib/anon-session";
import { useSession } from "next-auth/react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { playCorrectSound, playIncorrectSound } from "@/lib/audio";
import { initialState, step } from "./algorithm";
import type { AlgState, TestLevel, ResultLevel } from "./algorithm";
import { apiFetch } from "@/lib/apiFetch";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Phase = "intro" | "loading" | "testing" | "result";

interface Choice {
  key: string;
  text: string;
}

interface Exercise {
  id: string;
  level: string;
  type: string;
  question: string;
  content?: string;
  audio_url?: string;
  correct_answer?: string;
  options?: { choices: Choice[] };
  explanation?: string;
}

interface PendingFeedback {
  correct: boolean;
  correctAnswer: string;
  explanation?: string;
  isSkipped?: boolean;
  nextAction:
    | { type: "exercise"; exercise: Exercise }
    | { type: "terminate"; result: ResultLevel };
}

// ---------------------------------------------------------------------------
// Algorithm
// ---------------------------------------------------------------------------

const LEVELS: TestLevel[] = ["A1", "A2", "B1", "B2"];
// Types that count as "done" without verification (currently empty — read_aloud
// is now mic-verified via SpeechRecognition, so it's graded like other types).
const AUTO_CORRECT_TYPES = new Set<string>();

const CONTRACTIONS: Record<string, string> = {
  "don't": "do not", "doesn't": "does not", "didn't": "did not",
  "isn't": "is not", "aren't": "are not", "wasn't": "was not",
  "weren't": "were not", "can't": "cannot", "couldn't": "could not",
  "won't": "will not", "wouldn't": "would not", "shouldn't": "should not",
  "hasn't": "has not", "haven't": "have not", "hadn't": "had not",
  "i'm": "i am", "you're": "you are", "he's": "he is", "she's": "she is",
  "it's": "it is", "we're": "we are", "they're": "they are",
  "that's": "that is", "there's": "there is", "what's": "what is",
  "i've": "i have", "you've": "you have", "we've": "we have",
  "they've": "they have", "i'll": "i will", "you'll": "you will",
  "he'll": "he will", "she'll": "she will", "we'll": "we will",
  "they'll": "they will", "i'd": "i would", "you'd": "you would",
  "he'd": "he would", "she'd": "she would", "we'd": "we would",
  "they'd": "they would",
};

const CONTRACTION_RE = new RegExp(
  "\\b(" + Object.keys(CONTRACTIONS).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b",
  "g"
);

function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(CONTRACTION_RE, (m) => CONTRACTIONS[m] ?? m)
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function similarityRatio(a: string, b: string): number {
  if (a === b) return 1;
  const longer = a.length > b.length ? a : b;
  const shorter = a.length > b.length ? b : a;
  if (longer.length === 0) return 1;
  let matches = 0;
  const used = new Array(longer.length).fill(false);
  for (let i = 0; i < shorter.length; i++) {
    const start = Math.max(0, i - 2);
    const end = Math.min(longer.length, i + 3);
    for (let j = start; j < end; j++) {
      if (!used[j] && shorter[i] === longer[j]) {
        matches++;
        used[j] = true;
        break;
      }
    }
  }
  return (2 * matches) / (a.length + b.length);
}

function gradeAnswer(exercise: Exercise, answer: string): boolean {
  if (AUTO_CORRECT_TYPES.has(exercise.type)) return true;
  const correct = normalise(exercise.correct_answer ?? exercise.question ?? "");
  const given = normalise(answer);
  if (given === correct) return true;
  // For listen exercises, accept fuzzy match (≥85% similar) to tolerate minor typos
  if (exercise.type === "listen_and_type" || exercise.type === "listen_and_repeat") {
    return similarityRatio(given, correct) >= 0.85;
  }
  // SpeechRecognition often misses minor words; grade read-aloud loosely so we
  // don't punish the user for engine quirks.
  if (exercise.type === "read_aloud") {
    return similarityRatio(given, correct) >= 0.7;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Audio
// ---------------------------------------------------------------------------

function AudioButton({ text, audioUrl }: { text: string; audioUrl?: string }) {
  const [playing, setPlaying] = useState(false);

  function play() {
    if (typeof window === "undefined") return;
    setPlaying(true);
    const done = () => setPlaying(false);

    if (audioUrl) {
      const a = new Audio(audioUrl);
      a.volume = 0.8;
      a.onended = done;
      a.onerror = done;
      a.play().catch(() => speakWithTracking(text, done));
    } else {
      speakWithTracking(text, done);
    }
  }

  function speakWithTracking(t: string, done: () => void) {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(t);
    utt.lang = "en-US";
    utt.rate = 0.9;
    utt.onend = done;
    utt.onerror = done;
    window.speechSynthesis.speak(utt);
  }

  return (
    <button
      onClick={play}
      disabled={playing}
      className="flex items-center gap-2 rounded-xl bg-[rgb(255,239,234)] border-2 border-[#f8d7cc] px-5 py-3 text-[rgb(255,55,1)] font-semibold text-[15px] hover:bg-[rgb(255,55,1)] hover:text-white hover:border-[rgb(255,55,1)] transition-all duration-150 disabled:opacity-60"
    >
      <svg
        width={20}
        height={20}
        viewBox="0 0 24 24"
        fill="currentColor"
        className="shrink-0"
      >
        {playing ? (
          <>
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </>
        ) : (
          <path d="M8 5v14l11-7z" />
        )}
      </svg>
      {playing ? "Playing…" : "Play audio"}
    </button>
  );
}

// ---------------------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------------------

// Splits a prompt on runs of underscores and renders each run as a styled
// span with a continuous bottom border. Without this, a literal "_____" in
// the question text renders with visible gaps between characters in many
// fonts and looks like dashes instead of a single line. Width scales with
// the number of underscores so longer expected answers still get a longer
// blank.
const BLANK_RE = /_+/g;
const BLANK_CH_WIDTH_EM = 0.6;
const BLANK_MIN_WIDTH_EM = 2.5;

export function renderQuestionWithBlanks(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  for (const match of text.matchAll(BLANK_RE)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }
    const widthEm = Math.max(
      BLANK_MIN_WIDTH_EM,
      match[0].length * BLANK_CH_WIDTH_EM,
    );
    nodes.push(
      <span
        key={`blank-${key++}`}
        data-testid="fill-blank"
        aria-label="blank"
        className="inline-block align-baseline border-b-2 border-current mx-1"
        style={{ minWidth: `${widthEm}em` }}
      >
        {" "}
      </span>,
    );
    lastIndex = start + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <div className="w-full bg-[#f8d7cc] rounded-full h-2">
      <div
        className="bg-[rgb(255,55,1)] h-2 rounded-full transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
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
  isSkipped,
  onContinue,
}: {
  correct: boolean;
  correctAnswer: string;
  explanation?: string;
  isSkipped?: boolean;
  onContinue: () => void;
}) {
  if (isSkipped) {
    return (
      <div className="mt-6 rounded-2xl p-5 bg-neutral-50 border border-neutral-200">
        <p className="font-bold text-[16px] mb-1 text-neutral-500">Skipped</p>
        <button
          onClick={onContinue}
          className="mt-4 rounded-xl bg-[rgb(255,55,1)] px-6 py-2.5 text-[15px] font-bold text-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          Continue
        </button>
      </div>
    );
  }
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

  useEffect(() => {
    if (submitted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Enter") { submit(); return; }
      const pressed = e.key.toLowerCase();
      const match = choices.find((c) => c.key.toLowerCase() === pressed);
      if (match) setSelected(match.key);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, selected, choices]);

  return (
    <div>
      <p className="text-[18px] font-semibold text-neutral-800 mb-5 leading-relaxed">
        {renderQuestionWithBlanks(exercise.question)}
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
        {renderQuestionWithBlanks(exercise.question)}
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
        {renderQuestionWithBlanks(exercise.question)}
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

function ListenAndTypeExercise({
  exercise,
  onAnswer,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
}) {
  const [value, setValue] = useState("");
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
      <p className="text-[14px] font-semibold text-neutral-500 uppercase tracking-wide mb-4">
        Listen and type what you hear
      </p>
      <div className="mb-6">
        <AudioButton text={exercise.question} audioUrl={exercise.audio_url} />
      </div>
      <textarea
        ref={inputRef}
        placeholder="Type what you hear…"
        className="w-full rounded-xl border-2 border-[#f8d7cc] px-4 py-3 text-[16px] text-neutral-800 resize-none focus:outline-none focus:border-[rgb(255,55,1)] transition-colors placeholder:text-neutral-300"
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

function ListenAndRepeatExercise({
  exercise,
  onAnswer,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
}) {
  const [value, setValue] = useState("");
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
      <p className="text-[14px] font-semibold text-neutral-500 uppercase tracking-wide mb-4">
        Listen and type what you hear
      </p>
      <div className="mb-6">
        <AudioButton text={exercise.question} audioUrl={exercise.audio_url} />
      </div>
      <textarea
        ref={inputRef}
        placeholder="Type what you hear…"
        className="w-full rounded-xl border-2 border-[#f8d7cc] px-4 py-3 text-[16px] text-neutral-800 resize-none focus:outline-none focus:border-[rgb(255,55,1)] transition-colors placeholder:text-neutral-300"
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

function ReadAloudExercise({
  exercise,
  onAnswer,
  onSkip,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  onSkip?: () => void;
}) {
  const sentence = exercise.question || "";

  const [isRecording, setIsRecording] = useState(false);
  const [heardText, setHeardText] = useState("");
  const [micError, setMicError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef<string>("");
  const recordingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopRecording = useCallback(() => {
    if (recordingTimerRef.current) {
      clearTimeout(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // already stopped
      }
      recognitionRef.current = null;
    }
    setIsRecording(false);
  }, []);

  // Clean up if the user advances mid-recording.
  useEffect(() => {
    return () => {
      stopRecording();
    };
  }, [stopRecording]);

  function startRecording() {
    if (submitted) return;
    if (isRecording) {
      // Second tap = stop. Small delay so the engine has time to finalize.
      setTimeout(() => stopRecording(), 700);
      return;
    }
    setMicError(null);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) {
      setMicError("Speech recognition is not supported in this browser. Try Chrome.");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition: any = new SR();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    transcriptRef.current = "";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      if (recognitionRef.current !== recognition) return;
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const segment = event.results[i][0].transcript as string;
        if (event.results[i].isFinal) {
          transcriptRef.current = transcriptRef.current
            ? `${transcriptRef.current} ${segment}`
            : segment;
        } else {
          interim += segment;
        }
      }
      setHeardText(
        transcriptRef.current ? `${transcriptRef.current} ${interim}`.trim() : interim,
      );
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setIsRecording(false);
    };
    recognition.onerror = (e: { error: string }) => {
      recognitionRef.current = null;
      setIsRecording(false);
      if (e.error === "not-allowed") {
        setMicError("Microphone access was denied. Please allow it in your browser settings.");
      } else if (e.error === "network") {
        setMicError("Speech recognition requires an internet connection.");
      } else if (e.error === "no-speech") {
        setMicError("No speech detected. Please try again.");
      }
    };
    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);

    // Auto-stop after 6 seconds in case the user doesn't tap again.
    recordingTimerRef.current = setTimeout(() => {
      stopRecording();
    }, 6000);
  }

  function submit() {
    if (submitted) return;
    setSubmitted(true);
    onAnswer(gradeAnswer(exercise, heardText));
  }

  function skip() {
    if (submitted) return;
    setSubmitted(true);
    if (onSkip) {
      onSkip();
    } else {
      onAnswer(false);
    }
  }

  return (
    <div>
      <p className="text-[14px] font-semibold text-neutral-500 uppercase tracking-wide mb-4">
        Read aloud
      </p>
      <div className="bg-[rgb(255,239,234)] rounded-2xl px-6 py-5 mb-6">
        <p className="text-[20px] font-semibold text-neutral-800 leading-relaxed italic">
          &ldquo;{sentence}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <button
          type="button"
          onClick={startRecording}
          disabled={submitted}
          aria-label={isRecording ? "Stop recording" : "Start recording"}
          className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-50 ${
            isRecording
              ? "bg-red-500 animate-pulse"
              : "bg-[rgb(255,55,1)] hover:scale-110 active:scale-90"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="white" width={26} height={26}>
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
          </svg>
        </button>
        <span className="text-[15px] text-neutral-600">
          {isRecording
            ? "Recording — tap to stop, or wait."
            : heardText
              ? "Tap the mic to record again."
              : "Tap the mic and read the sentence above."}
        </span>
      </div>

      {micError && <p className="text-sm text-red-500 mb-3">{micError}</p>}
      {heardText && (
        <p className="text-[15px] text-neutral-500 mb-4">
          Heard: <span className="font-medium text-neutral-800">{heardText}</span>
        </p>
      )}

      <div className="flex gap-3 flex-wrap">
        <button
          type="button"
          onClick={submit}
          disabled={!heardText.trim() || isRecording || submitted}
          className="rounded-xl bg-[rgb(255,55,1)] px-8 py-3 text-[16px] font-bold text-white disabled:opacity-50 hover:scale-[1.03] active:scale-[0.97] transition-all duration-150"
        >
          Submit
        </button>
        {(micError || !heardText) && !submitted && (
          <button
            type="button"
            onClick={skip}
            className="rounded-xl border-2 border-neutral-200 px-5 py-3 text-[15px] font-semibold text-neutral-600 hover:border-neutral-300 transition-all"
          >
            Skip this question
          </button>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Exercise dispatcher
// ---------------------------------------------------------------------------

function ExerciseCard({
  exercise,
  onAnswer,
  onSkip,
}: {
  exercise: Exercise;
  onAnswer: (correct: boolean) => void;
  onSkip?: () => void;
}) {
  if (exercise.type === "listen_and_repeat") {
    return <ListenAndRepeatExercise exercise={exercise} onAnswer={onAnswer} />;
  }
  if (exercise.type === "read_aloud") {
    return <ReadAloudExercise exercise={exercise} onAnswer={onAnswer} onSkip={onSkip} />;
  }
  if (exercise.type === "listen_and_type") {
    return <ListenAndTypeExercise exercise={exercise} onAnswer={onAnswer} />;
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
  { heading: string; body: string; ctaLabel: string; ctaHref: string; isWarning?: boolean }
> = {
  A1: {
    heading: "Suggested level: A1",
    body: "You’re building the foundations of developer English. Start with A1 to strengthen the basics and grow your confidence step by step.",
    ctaLabel: "Start A1 exercises",
    ctaHref: "/a1",
  },
  A2: {
    heading: "Suggested level: A2",
    body: "Solid foundation! You know the A1 essentials and are ready to tackle A2 developer English.",
    ctaLabel: "Start learning",
    ctaHref: "/signup",
  },
  B1: {
    heading: "Suggested level: B1",
    body: "Impressive! You already handle A2 English well. We are building B1 content right now and will notify you as soon as it is ready.",
    ctaLabel: "Sign up to be notified",
    ctaHref: "/signup",
    isWarning: true,
  },
  B2: {
    heading: "Suggested level: B2",
    body: "Advanced level! B2 developer English content is on our roadmap. Sign up and we will let you know the moment it launches.",
    ctaLabel: "Sign up to be notified",
    ctaHref: "/signup",
    isWarning: true,
  },
  "C1+": {
    heading: "Suggested level: C1",
    body: "Outstanding level! We do not offer C1+ content yet, but kudos for reaching such a high level. We hope to have something for you in the future.",
    ctaLabel: "Explore what we offer",
    ctaHref: "/",
    isWarning: true,
  },
};

export function LevelTestResult({
  result,
  saved,
  isLoggedIn,
  onComplete,
}: {
  result: ResultLevel;
  saved: boolean;
  isLoggedIn: boolean;
  onComplete?: (level: ResultLevel) => void;
}) {
  const cfg = RESULT_CONFIG[result];
  return (
    <div className="text-center max-w-lg mx-auto">
      <LessonCelebration sound={true} />
      <div className="text-6xl mb-4">

        {result === "C1+" ? "🎓" : result === "A1" ? "🌱" : "⭐"}
      </div>
      <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-4">
        {cfg.heading}
      </h2>
      <p className="text-[17px] text-neutral-600 leading-relaxed mb-6">
        {cfg.body}
      </p>
      {onComplete ? (
        <>
          {saved ? (
            <p className="text-[14px] text-green-700 font-medium mb-5">
              Your level has been saved to your account.
            </p>
          ) : (
            <p className="text-[14px] text-neutral-500 mb-5">Saving your level…</p>
          )}
          <button
            onClick={() => onComplete(result)}
            disabled={!saved}
            className="rounded-xl bg-[rgb(255,55,1)] px-8 py-3.5 text-[16px] font-bold text-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-150 disabled:opacity-50"
          >
            Start learning
          </button>
        </>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

type ExercisePools = Record<TestLevel, Exercise[]>;
type Pointers = Record<TestLevel, number>;

export default function LevelTestContent({
  skipIntro = false,
  onComplete,
}: {
  skipIntro?: boolean;
  onComplete?: (level: ResultLevel) => void;
} = {}) {
  const { data: session } = useSession();
  const anonId = useAnonSessionId();
  const [phase, setPhase] = useState<Phase>(skipIntro ? "loading" : "intro");
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [result, setResult] = useState<ResultLevel | null>(null);
  const [resultSaved, setResultSaved] = useState(false);
  const [pending, setPending] = useState<PendingFeedback | null>(null);
  const correctPerLevel = useRef<Record<string, number>>({});

  // Algorithm state in a ref to avoid stale closures in handlers.
  const algState = useRef<AlgState>(initialState());
  const pools = useRef<ExercisePools>({ A1: [], A2: [], B1: [], B2: [] });
  const ptrs = useRef<Pointers>({ A1: 0, A2: 0, B1: 0, B2: 0 });

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  // When skipIntro is true, kick off the test immediately on mount
  useEffect(() => {
    if (skipIntro) startTest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Enter key advances past the feedback block (equivalent to clicking Continue)
  useEffect(() => {
    if (!pending) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      handleContinue();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending]);

  function nextExercise(level: TestLevel): Exercise | null {
    const pool = pools.current[level];
    const idx = ptrs.current[level];
    if (idx >= pool.length) {
      // Pool exhausted: don't repeat questions. Caller terminates the test.
      return null;
    }
    ptrs.current[level]++;
    return pool[idx];
  }

  const saveResult = useCallback(
    async (level: ResultLevel, cpl: Record<string, number>) => {
      if (!session?.accessToken) return;
      try {
        await apiFetch(`${apiUrl}/api/v1/level-test/result`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.accessToken}`,
          },
          body: JSON.stringify({ level, correct_per_level: cpl }),
        });
        setResultSaved(true);
      } catch {
        // silent
      }
    },
    [session, apiUrl]
  );

  function finalize(r: ResultLevel, cpl: Record<string, number>) {
    setResult(r);
    setPhase("result");
    saveResult(r, cpl);
    const token = (session as { accessToken?: string } | null)?.accessToken;
    fetch(`${apiUrl}/api/v1/experiments/track`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        event_type: "level_test_complete",
        anon_id: token ? null : (anonId || null),
      }),
    }).catch(() => {});
  }

  function handleAnswer(wasCorrect: boolean, isSkipped = false) {
    if (!isSkipped) {
      if (wasCorrect) playCorrectSound(); else playIncorrectSound();
    }

    // Track correct answers by exercise level for end-of-test scoring.
    if (wasCorrect && !isSkipped && exercise) {
      const lvl = exercise.level;
      correctPerLevel.current[lvl] = (correctPerLevel.current[lvl] ?? 0) + 1;
    }

    const level = algState.current.currentLevel;
    const pool = pools.current[level];
    // The pool pointer was advanced when we served the current question,
    // so `ptrs[level] === pool.length` after this answer means we just
    // finished the last question of this level.
    const levelComplete = ptrs.current[level] >= pool.length;

    const result = step(algState.current, wasCorrect, levelComplete);
    algState.current = result.state;
    setTotalAnswered(result.state.totalAnswered);

    const isAuto = AUTO_CORRECT_TYPES.has(exercise!.type);

    if (result.type === "terminate") {
      if (isAuto || isSkipped) {
        finalize(result.result, { ...correctPerLevel.current });
      } else {
        setPending({
          correct: wasCorrect,
          correctAnswer: exercise!.correct_answer ?? "",
          explanation: exercise!.explanation,
          isSkipped: false,
          nextAction: { type: "terminate", result: result.result },
        });
      }
      return;
    }

    const nextLevel = result.state.currentLevel;
    const next = nextExercise(nextLevel);

    // The advanced level's pool is empty (or never seeded). Treat this as
    // a pass at the previous level and terminate with the current state.
    if (next === null) {
      const fallback = algState.current.stats[level].c >= 1 ? nextLevel : level;
      if (isAuto || isSkipped) {
        finalize(fallback, { ...correctPerLevel.current });
      } else {
        setPending({
          correct: wasCorrect,
          correctAnswer: exercise!.correct_answer ?? "",
          explanation: exercise!.explanation,
          isSkipped: false,
          nextAction: { type: "terminate", result: fallback },
        });
      }
      return;
    }

    if (isAuto || isSkipped) {
      setExercise(next);
    } else {
      setPending({
        correct: wasCorrect,
        correctAnswer: exercise!.correct_answer ?? "",
        explanation: exercise!.explanation,
        isSkipped: false,
        nextAction: { type: "exercise", exercise: next },
      });
    }
  }

  function handleSkip() {
    handleAnswer(false, true);
  }

  function handleContinue() {
    if (!pending) return;
    const action = pending.nextAction;
    setPending(null);
    if (action.type === "exercise") {
      setExercise(action.exercise);
    } else {
      finalize(action.result, { ...correctPerLevel.current });
    }
  }

  async function startTest() {
    setPhase("loading");
    try {
      const responses = await Promise.all(
        LEVELS.map((l) =>
          fetch(`${apiUrl}/api/v1/level-test/exercises/${l}`).then((r) =>
            r.json()
          )
        )
      );
      LEVELS.forEach((l, i) => {
        // Preserve the API's order_index sort: the test should walk
        // questions in the same deterministic order every time, so a user
        // who hits "Restart" sees the same first question as before.
        pools.current[l] = responses[i].exercises ?? [];
        ptrs.current[l] = 0;
      });
      // Reset algorithm state to a fresh start-at-A1.
      algState.current = initialState();
      correctPerLevel.current = {};
      setTotalAnswered(0);
      setPending(null);

      const first = nextExercise(algState.current.currentLevel);
      if (first === null) {
        // No questions seeded for the starting level — bail to intro.
        setPhase("intro");
        return;
      }
      setExercise(first);
      setPhase("testing");
    } catch {
      setPhase("intro");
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
            Answer questions built around real developer situations. We start
            at A1 and move you up one level at a time when you pass.
          </p>
          <ul className="text-[15px] text-neutral-500 mb-8 space-y-1">
            <li>5 to 20 questions, depending on your level</li>
            <li>No sign-up required</li>
            <li>Built for software developers</li>
          </ul>
          <button
            onClick={startTest}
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
      <>
        <main className="min-h-screen bg-[#f8f5f0] flex items-center justify-center px-6 py-20">
          <LevelTestResult
            result={result}
            saved={resultSaved}
            isLoggedIn={!!session}
            onComplete={onComplete}
          />
        </main>
        {!onComplete && <Footer />}
      </>
    );
  }

  if (!exercise) return null;

  return (
    <main className="min-h-screen bg-[#f8f5f0] px-6 py-10">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[14px] text-neutral-500">
            Question {totalAnswered + 1}
          </span>
        </div>
        <ProgressBar current={totalAnswered} total={20} />
        <div className="mt-8" />

        {/* Exercise card */}
        <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] p-7 sm:p-10">
          <p className="text-[12px] font-bold uppercase tracking-widest text-[rgb(255,55,1)] mb-4">
            {EXERCISE_TYPE_LABELS[exercise.type] ??
              exercise.type.replace(/_/g, " ")}
          </p>

          {pending ? (
            <FeedbackBlock
              correct={pending.correct}
              correctAnswer={pending.correctAnswer}
              explanation={pending.explanation}
              isSkipped={pending.isSkipped}
              onContinue={handleContinue}
            />
          ) : (
            <ExerciseCard
              key={`${exercise.id}-${totalAnswered}`}
              exercise={exercise}
              onAnswer={handleAnswer}
              onSkip={handleSkip}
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
