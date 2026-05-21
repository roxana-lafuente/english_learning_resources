"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { EXERCISE_STRINGS, useExerciseT, useLang, useT } from "@/lib/i18n";

const SLIDE_MS = 5000;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type VocabEx = {
  type: "vocabulary";
  word: string;
  wordType: string;
  meaning: string;
  example: string;
};
type FillGapEx = { type: "fill_gap"; question: string; answer: string };
type ReorderEx = { type: "reorder_words"; words: string[]; answer: string };
type OddOneOutEx = {
  type: "odd_one_out";
  options: string[];
  answer: string;
  explanation: string;
};
type MatchingEx = { type: "matching"; pairs: { left: string; right: string }[] };
type ErrorEx = {
  type: "error_correction";
  sentence: string;
  answer: string;
  explanation: string;
};
type TheoryEx = {
  type: "theory";
  title: string;
  content: string;
  table: string[][];
  examples: { sentence: string; note: string }[];
};
type MultipleChoiceEx = {
  type: "multiple_choice";
  question: string;
  questionEs?: string;
  options: { key: string; text: string }[];
  answer: string;
};
type ReadingEx = {
  type: "reading";
  passage: string;
  question: string;
  questionEs?: string;
  options: { key: string; text: string }[];
  answers: string[];
};
type DialogEx = {
  type: "dialog";
  speakers: string[];
  lines: { speaker: string; text: string }[];
  question: string;
  questionEs?: string;
  options: { key: string; text: string }[];
  answer: string;
};
type ListenFillGapEx = {
  type: "listen_and_fill_gap";
  spoken: string;
  question: string;
  answer: string;
};
type ListenRepeatEx = {
  type: "listen_and_repeat";
  phrase: string;
};
type ListenTypeEx = { type: "listen_and_type"; spoken: string; answer: string };
type ListenReorderEx = { type: "listen_and_reorder"; spoken: string; words: string[]; answer: string };
type ReadAloudEx = { type: "read_aloud"; text: string };
type WriteOppositeEx = { type: "write_opposite"; question: string; questionEs?: string; answers: string[] };
type WriteSynonymEx = { type: "write_synonym"; question: string; questionEs?: string; answers: string[] };
type SentenceTransformationEx = { type: "sentence_transformation"; question: string; questionEs?: string; content: string; answer: string };

type DemoEx =
  | VocabEx
  | FillGapEx
  | ReorderEx
  | OddOneOutEx
  | MatchingEx
  | ErrorEx
  | TheoryEx
  | MultipleChoiceEx
  | ReadingEx
  | DialogEx
  | ListenFillGapEx
  | ListenRepeatEx
  | ListenTypeEx
  | ListenReorderEx
  | ReadAloudEx
  | WriteOppositeEx
  | WriteSynonymEx
  | SentenceTransformationEx;

// ---------------------------------------------------------------------------
// Demo exercises
// ---------------------------------------------------------------------------

const EXERCISES: DemoEx[] = [
  {
    type: "vocabulary",
    word: "to refactor",
    wordType: "verb",
    meaning: "To improve code structure without changing its behavior.",
    example: "She spent Friday refactoring the authentication module.",
  },
  {
    type: "listen_and_repeat",
    phrase: "The deployment failed due to a configuration error.",
  },
  {
    type: "fill_gap",
    question: "The team _____ (fix) the bug before the release.",
    answer: "fixed",
  },
  {
    type: "listen_and_fill_gap",
    spoken: "We need to refactor the authentication module.",
    question: "We need to ___ the authentication module.",
    answer: "refactor",
  },
  {
    type: "reorder_words",
    words: ["Can", "you", "review", "the", "pull", "request", "today?"],
    answer: "Can you review the pull request today?",
  },
  {
    type: "multiple_choice",
    question: "What does 'to deploy' mean?",
    questionEs: "¿Qué significa 'to deploy'?",
    options: [
      { key: "a", text: "To write new code" },
      { key: "b", text: "To release software to a server or environment" },
      { key: "c", text: "To review a pull request" },
      { key: "d", text: "To run automated tests" },
    ],
    answer: "To release software to a server or environment",
  },
  {
    type: "odd_one_out",
    options: ["debug", "deploy", "commit", "meeting"],
    answer: "meeting",
    explanation:
      '"Meeting" is not a programming action — the others are things you do with code.',
  },
  {
    type: "reading",
    passage:
      "A pull request (PR) is a proposal to merge code changes into a codebase. Reviewers can leave comments, request changes, or approve the PR before it is merged into the main branch.",
    question: "Which of the following are true about pull requests?",
    questionEs: "¿Cuáles de las siguientes afirmaciones son ciertas sobre los pull requests?",
    options: [
      { key: "a", text: "They allow code review before merging" },
      { key: "b", text: "They automatically deploy to production" },
      { key: "c", text: "Reviewers can request changes" },
      { key: "d", text: "They propose merging code changes" },
    ],
    answers: ["a", "c", "d"],
  },
  {
    type: "matching",
    pairs: [
      { left: "bug", right: "error in code" },
      { left: "deploy", right: "release to production" },
      { left: "merge", right: "combine branches" },
    ],
  },
  {
    type: "dialog",
    speakers: ["Dev", "Manager"],
    lines: [
      { speaker: "Manager", text: "When will the feature be ready?" },
      { speaker: "Dev", text: "It should be done by the end of the sprint." },
      { speaker: "Manager", text: "Can we move the deadline up?" },
    ],
    question: "What does the developer say about the timeline?",
    questionEs: "¿Qué dice el desarrollador sobre el plazo?",
    options: [
      { key: "a", text: "The feature is already done" },
      { key: "b", text: "It will be ready by end of sprint" },
      { key: "c", text: "They need more time" },
      { key: "d", text: "The deadline can easily be moved" },
    ],
    answer: "It will be ready by end of sprint",
  },
  {
    type: "error_correction",
    sentence: "She sended the pull request yesterday.",
    answer: "sent",
    explanation: '"Send" is irregular. The past tense is "sent", not "sended".',
  },
  {
    type: "listen_and_type",
    spoken: "The pull request was approved by the team.",
    answer: "The pull request was approved by the team.",
  },
  {
    type: "listen_and_reorder",
    spoken: "Can you push the fix to production?",
    words: ["Can", "you", "push", "the", "fix", "to", "production?"],
    answer: "Can you push the fix to production?",
  },
  {
    type: "read_aloud",
    text: "I need to refactor this function.",
  },
  {
    type: "write_opposite",
    question: "What is the opposite of 'to approve'?",
    questionEs: "¿Cuál es el antónimo de 'to approve'?",
    answers: ["reject", "deny", "refuse", "decline", "disapprove"],
  },
  {
    type: "write_synonym",
    question: "Write a synonym for 'to fix'.",
    questionEs: "Escribe un sinónimo de 'to fix'.",
    answers: ["repair", "resolve", "patch", "correct", "debug"],
  },
  {
    type: "sentence_transformation",
    question: "Rewrite using the passive voice:",
    questionEs: "Reescribe usando la voz pasiva:",
    content: "The team reviewed the code.",
    answer: "The code was reviewed by the team.",
  },
  {
    type: "theory",
    title: "Present Simple",
    content: "Use **present simple** to talk about routines and facts at work.",
    table: [
      ["I / You / We / They", "work, review, deploy"],
      ["He / She / It", "works, reviews, deploys"],
    ],
    examples: [
      { sentence: "I review pull requests every morning.", note: "Daily routine" },
      { sentence: "She deploys code on Fridays.", note: "Regular habit" },
    ],
  },
];

function getBadgeLabel(
  type: DemoEx["type"],
  exT: ReturnType<typeof useExerciseT>
): string {
  switch (type) {
    case "vocabulary": return exT.badgeVocabulary;
    case "fill_gap": return exT.badgeFillTheGap;
    case "reorder_words": return exT.badgeReorderWords;
    case "odd_one_out": return exT.badgeOddOneOut;
    case "matching": return exT.badgeMatching;
    case "error_correction": return exT.badgeFindTheMistake;
    case "theory": return exT.badgeGrammar;
    case "multiple_choice": return exT.badgeMultipleChoice;
    case "reading": return exT.badgeReadingComprehension;
    case "dialog": return exT.badgeDialog;
    case "listen_and_fill_gap": return exT.badgeListenAndFillGap;
    case "listen_and_repeat": return exT.badgeListenAndRepeat;
    case "listen_and_type": return exT.badgeListeningComprehension;
    case "listen_and_reorder": return exT.badgeListenAndReorder;
    case "read_aloud": return exT.badgeSpeaking;
    case "write_opposite": return exT.badgeAntonyms;
    case "write_synonym": return exT.badgeSynonyms;
    case "sentence_transformation": return exT.badgeSentenceTransformation;
  }
}

const SPEAKER_COLORS = [
  { bg: "bg-[#fff3ef]", border: "border-[#f8d7cc]", name: "text-[rgb(255,55,1)]" },
  { bg: "bg-yellow-50", border: "border-yellow-200", name: "text-yellow-700" },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function renderBold(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  );
}

function speak(text: string) {
  if (typeof window === "undefined") return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

// ---------------------------------------------------------------------------
// FeedbackBox
// ---------------------------------------------------------------------------

function FeedbackBox({
  isCorrect,
  correctAnswer,
  explanation,
}: {
  isCorrect: boolean;
  correctAnswer?: string;
  explanation?: string;
}) {
  return (
    <div
      className={`p-5 rounded-2xl ${
        isCorrect
          ? "bg-emerald-50 border-2 border-emerald-100"
          : "bg-red-50 border-2 border-red-100"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
            isCorrect ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
          }`}
        >
          {isCorrect ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          )}
        </div>
        <div>
          <p className={`font-bold text-[16px] ${isCorrect ? "text-emerald-800" : "text-red-800"}`}>
            {isCorrect ? "Correct!" : "Not quite right"}
          </p>
          {!isCorrect && correctAnswer && (
            <p className="text-red-700 text-sm mt-0.5">
              Correct answer: <strong>{correctAnswer}</strong>
            </p>
          )}
          {explanation && (
            <p className="text-sm text-neutral-600 mt-1">{explanation}</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// PlayButton — TTS trigger
// ---------------------------------------------------------------------------

function PlayButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      className="shrink-0 w-12 h-12 bg-[rgb(255,55,1)] rounded-full flex items-center justify-center text-white hover:scale-110 active:scale-90 transition-all duration-200"
      aria-label="Play audio"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" width={22} height={22}>
        <path d="M8 5v14l11-7z" />
      </svg>
    </button>
  );
}

// ---------------------------------------------------------------------------
// ExerciseSlide — keyed per slide so state resets automatically on advance
// ---------------------------------------------------------------------------

function RecordingBanner({ audioLevels }: { audioLevels: number[] }) {
  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-sm font-medium text-red-500">Recording...</span>
      </div>
      <div className="flex items-end gap-[3px] h-10">
        {audioLevels.map((level, i) => (
          <div
            key={i}
            className="w-[3px] bg-red-400 rounded-full transition-all duration-75"
            style={{ height: `${Math.max(4, Math.round(level * 40))}px` }}
          />
        ))}
      </div>
    </div>
  );
}

const en = EXERCISE_STRINGS.en;
const es = EXERCISE_STRINGS.es;

function Heading({ enKey, isEs, className = "text-2xl font-bold text-neutral-900" }: { enKey: keyof typeof en; isEs: boolean; className?: string }) {
  return (
    <div>
      <h3 className={className}>{en[enKey]}</h3>
      {isEs && <p className="text-sm text-neutral-400 mt-0.5">{es[enKey]}</p>}
    </div>
  );
}

function Sub({ enKey, isEs, className = "text-sm text-neutral-500" }: { enKey: keyof typeof en; isEs: boolean; className?: string }) {
  return (
    <div>
      <p className={className}>{en[enKey]}</p>
      {isEs && <p className="text-xs text-neutral-400 mt-0.5">{es[enKey]}</p>}
    </div>
  );
}

function ExerciseSlide({ ex, onSubmit }: { ex: DemoEx; onSubmit: () => void }) {
  const exT = useExerciseT(null);
  const { lang } = useLang();
  const isEs = lang === "es";
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [textInput, setTextInput] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  // Recording state (listen_and_repeat)
  const [isRecording, setIsRecording] = useState(false);
  const [heardText, setHeardText] = useState("");
  const [micError, setMicError] = useState<string | null>(null);
  const [audioLevels, setAudioLevels] = useState<number[]>(new Array(24).fill(0));
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef("");
  const recordingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Reorder state
  const [reorderAvailable, setReorderAvailable] = useState<string[]>(() =>
    ex.type === "reorder_words" || ex.type === "listen_and_reorder"
      ? [...ex.words].sort(() => Math.random() - 0.5)
      : []
  );
  const [reorderSelected, setReorderSelected] = useState<string[]>([]);

  // Matching state
  const [matchingLeft] = useState<string[]>(() =>
    ex.type === "matching"
      ? [...ex.pairs.map((p) => p.left)].sort(() => Math.random() - 0.5)
      : []
  );
  const [matchingRight] = useState<string[]>(() =>
    ex.type === "matching"
      ? [...ex.pairs.map((p) => p.right)].sort(() => Math.random() - 0.5)
      : []
  );
  const [leftSel, setLeftSel] = useState<string | null>(null);
  const [rightSel, setRightSel] = useState<string | null>(null);
  const [matches, setMatches] = useState<[string, string][]>([]);

  const stopRecording = ({ clearText }: { clearText: boolean }) => {
    if (recordingTimerRef.current) { clearTimeout(recordingTimerRef.current); recordingTimerRef.current = null; }
    if (recognitionRef.current) { try { recognitionRef.current.stop(); } catch { /* ignore */ } recognitionRef.current = null; }
    if (animFrameRef.current) { cancelAnimationFrame(animFrameRef.current); animFrameRef.current = null; }
    if (mediaStreamRef.current) { mediaStreamRef.current.getTracks().forEach((t) => t.stop()); mediaStreamRef.current = null; }
    if (audioCtxRef.current) { audioCtxRef.current.close(); audioCtxRef.current = null; }
    analyserRef.current = null;
    setAudioLevels(new Array(24).fill(0));
    setIsRecording(false);
    if (clearText) setHeardText("");
  };

  const handleStartRecording = () => {
    if (submitted) return;
    if (isRecording) { setTimeout(() => stopRecording({ clearText: false }), 1000); return; }
    setMicError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) { setMicError("Speech recognition is not supported in this browser. Try Chrome."); return; }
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
          transcriptRef.current = transcriptRef.current ? `${transcriptRef.current} ${segment}` : segment;
        } else { interim += segment; }
      }
      setHeardText(transcriptRef.current ? `${transcriptRef.current} ${interim}`.trim() : interim);
    };
    recognition.onend = () => { if (recognitionRef.current === recognition) recognitionRef.current = null; setIsRecording(false); };
    recognition.onerror = (e: { error: string }) => {
      recognitionRef.current = null; setIsRecording(false);
      if (e.error === "not-allowed") setMicError("Microphone access was denied. Please allow it in your browser settings.");
      else if (e.error === "network") setMicError("Speech recognition requires an internet connection.");
      else if (e.error === "no-speech") setMicError("No speech detected. Please try again.");
    };
    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!isMobile) {
      navigator.mediaDevices?.getUserMedia({ audio: true }).then((stream) => {
        mediaStreamRef.current = stream;
        const ctx = new AudioContext(); audioCtxRef.current = ctx;
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser(); analyser.fftSize = 64;
        source.connect(analyser); analyserRef.current = analyser;
        const data = new Uint8Array(analyser.frequencyBinCount);
        const BARS = 24; const step = Math.max(1, Math.floor(data.length / BARS));
        const tick = () => {
          analyser.getByteFrequencyData(data);
          setAudioLevels(Array.from({ length: BARS }, (_, i) => data[i * step] / 255));
          animFrameRef.current = requestAnimationFrame(tick);
        };
        tick();
      }).catch(() => { /* visualization unavailable */ });
    }
    recordingTimerRef.current = setTimeout(() => stopRecording({ clearText: false }), 5000);
  };

  const doSubmit = (correct: boolean) => {
    setIsCorrect(correct);
    setSubmitted(true);
    onSubmit();
  };

  const checkText = (answer: string) => {
    if (!answer || submitted) return;
    let correct = false;
    if (ex.type === "fill_gap") {
      const trimmed = answer.trim().toLowerCase();
      const ans = ex.answer.toLowerCase();
      correct = trimmed === ans || trimmed.includes(ans);
    } else if (ex.type === "listen_and_fill_gap") {
      const trimmed = answer.trim().toLowerCase();
      const ans = ex.answer.toLowerCase();
      // Accept: just the word, any phrase containing the word, or the full spoken sentence
      correct = trimmed === ans || trimmed.includes(ans);
    } else if (ex.type === "error_correction") {
      const lower = answer.trim().toLowerCase();
      correct =
        lower.includes(ex.answer.toLowerCase()) &&
        !lower.includes((ex as ErrorEx).sentence.toLowerCase());
    } else if (ex.type === "listen_and_type") {
      const trimmed = answer.trim().toLowerCase();
      const targetWords = ex.answer.toLowerCase().split(/\s+/);
      const spokenWords = trimmed.split(/\s+/);
      const overlap = targetWords.filter((w) => spokenWords.includes(w)).length;
      correct = overlap / targetWords.length >= 0.6;
    } else if (ex.type === "write_opposite" || ex.type === "write_synonym") {
      const trimmed = answer.trim().toLowerCase();
      correct = ex.answers.some((a) => a.toLowerCase() === trimmed);
    } else if (ex.type === "sentence_transformation") {
      const trimmed = answer.trim().toLowerCase();
      const targetWords = ex.answer.toLowerCase().split(/\s+/);
      const answerWords = trimmed.split(/\s+/);
      const overlap = targetWords.filter((w) => answerWords.includes(w)).length;
      correct = overlap / targetWords.length >= 0.7;
    }
    doSubmit(correct);
  };

  const checkOddOneOut = (opt: string) => {
    if (submitted) return;
    setSelectedOption(opt);
    doSubmit(opt === (ex as OddOneOutEx).answer);
  };

  const checkMultipleChoice = (text: string) => {
    if (submitted) return;
    setSelectedOption(text);
    doSubmit(text === (ex as MultipleChoiceEx).answer);
  };

  const checkDialog = (text: string) => {
    if (submitted) return;
    setSelectedOption(text);
    doSubmit(text === (ex as DialogEx).answer);
  };

  const checkReading = () => {
    if (submitted) return;
    const correct =
      [...selectedKeys].sort().join(",") ===
      [...(ex as ReadingEx).answers].sort().join(",");
    doSubmit(correct);
  };

  const toggleReadingKey = (key: string) => {
    if (submitted) return;
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const resolveMatch = (l: string, r: string, currentMatches: [string, string][]) => {
    if (ex.type !== "matching") return;
    const isMatch = ex.pairs.some((p) => p.left === l && p.right === r);
    if (isMatch) {
      const newMatches: [string, string][] = [...currentMatches, [l, r]];
      setMatches(newMatches);
      setLeftSel(null);
      setRightSel(null);
      if (newMatches.length === ex.pairs.length) doSubmit(true);
    } else {
      setTimeout(() => { setLeftSel(null); setRightSel(null); }, 300);
    }
  };

  const handleMatchingLeft = (val: string) => {
    if (submitted || matches.some((m) => m[0] === val)) return;
    const newLeft = leftSel === val ? null : val;
    setLeftSel(newLeft);
    if (newLeft && rightSel) resolveMatch(newLeft, rightSel, matches);
  };

  const handleMatchingRight = (val: string) => {
    if (submitted || matches.some((m) => m[1] === val)) return;
    const newRight = rightSel === val ? null : val;
    setRightSel(newRight);
    if (leftSel && newRight) resolveMatch(leftSel, newRight, matches);
  };

  useEffect(() => {
    if (submitted) return;
    if (ex.type !== "multiple_choice" && ex.type !== "odd_one_out") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const pressed = e.key.toLowerCase();
      if (ex.type === "multiple_choice") {
        const match = ex.options.find((o) => o.key.toLowerCase() === pressed);
        if (match) checkMultipleChoice(match.text);
      } else {
        const match = ex.options.find((_opt, i) => String.fromCharCode(97 + i) === pressed);
        if (match) checkOddOneOut(match);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, ex]);

  return (
    <div className="bg-white rounded-3xl p-6 md:p-10 border-2 border-[#f8d7cc] shadow-sm h-[560px] md:h-[740px] flex flex-col">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-6 shrink-0">
        {getBadgeLabel(ex.type, exT)}
      </span>
      <div className="flex-1 min-h-0 flex flex-col overflow-y-auto">
      <div className="my-auto">

      {/* ── Vocabulary ── */}
      {ex.type === "vocabulary" && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[rgb(255,239,234)] border border-[#f8d7cc] px-6 py-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[26px] md:text-[30px] font-extrabold text-neutral-900 leading-tight">
                {ex.word.charAt(0).toUpperCase() + ex.word.slice(1)}
              </span>
              <span className="text-[13px] font-semibold text-[rgb(255,55,1)] bg-white px-2.5 py-1 rounded-full border border-[#f8d7cc]">
                {ex.wordType}
              </span>
            </div>
            <p className="text-[16px] text-neutral-700 leading-relaxed mb-4">{ex.meaning}</p>
            <div className="border-t border-[#f8d7cc] pt-4">
              <p className="text-[13px] font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-1">Example</p>
              <p className="text-[15px] text-neutral-700 italic">&ldquo;{ex.example}&rdquo;</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => doSubmit(true)}
            disabled={submitted}
            className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-60"
          >
            Got it
          </button>
          {submitted && <FeedbackBox isCorrect={true} explanation="Keep it up — on to the next one!" />}
        </div>
      )}

      {/* ── Listen & Repeat ── */}
      {ex.type === "listen_and_repeat" && (
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <PlayButton text={ex.phrase} />
            <Heading enKey="headingListenAndRepeat" isEs={isEs} />
          </div>
          <div className="flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleStartRecording}
              disabled={submitted}
              className={`shrink-0 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-50 ${isRecording ? "bg-red-500" : "bg-[rgb(255,55,1)] hover:scale-110 active:scale-90"}`}
            >
              <svg viewBox="0 0 24 24" fill="white" width={24} height={24}>
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
              </svg>
            </button>
            {isRecording && <RecordingBanner audioLevels={audioLevels} />}
            {micError && <p className="text-sm text-red-500 text-center">{micError}</p>}
            {heardText && (
              <p className="text-[15px] text-neutral-500">
                Heard: <span className="font-medium text-neutral-800">{heardText}</span>
              </p>
            )}
          </div>
          {!submitted && heardText && (
            <button
              type="button"
              onClick={() => {
                const spoken = heardText.toLowerCase().trim();
                const target = ex.phrase.toLowerCase();
                const targetWords = target.split(/\s+/);
                const spokenWords = spoken.split(/\s+/);
                const overlap = targetWords.filter((w) => spokenWords.includes(w)).length;
                doSubmit(overlap / targetWords.length >= 0.6);
              }}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200"
            >
              Check answer
            </button>
          )}
          {submitted && <FeedbackBox isCorrect={isCorrect!} explanation={isCorrect ? "Great pronunciation!" : "Keep practising!"} />}
        </div>
      )}

      {/* ── Fill the gap ── */}
      {ex.type === "fill_gap" && (
        <div className="space-y-4">
          <Heading enKey="headingFillInTheGap" isEs={isEs} />
          <p className="text-lg text-neutral-700">
            {ex.question.split(/(_+)/).map((part, i) =>
              /^_+$/.test(part) ? (
                <span key={i} className="inline-block border-b border-neutral-500 min-w-[60px] mx-0.5 align-bottom" />
              ) : part
            )}
          </p>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type your answer..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />
          )}
        </div>
      )}

      {/* ── Listen & Fill the gap ── */}
      {ex.type === "listen_and_fill_gap" && (
        <div className="space-y-4">
          <Heading enKey="headingListenAndFillGap" isEs={isEs} />
          <div className="flex items-center gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-200">
            <PlayButton text={ex.spoken} />
            <p className="text-sm text-neutral-500 font-medium">{exT.instructionClickToListen}</p>
          </div>
          <p className="text-lg text-neutral-700">
            {ex.question.split(/(_+)/).map((part, i) =>
              /^_+$/.test(part) ? (
                <span key={i} className="inline-block border-b border-neutral-500 min-w-[60px] mx-0.5 align-bottom" />
              ) : part
            )}
          </p>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type the missing word..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />
          )}
        </div>
      )}

      {/* ── Reorder words ── */}
      {ex.type === "reorder_words" && (
        <div className="space-y-4">
          <Heading enKey="headingPutWordsInOrder" isEs={isEs} />
          <div className="flex flex-wrap gap-3">
            {reorderAvailable.map((word, i) => (
              <button key={`a-${i}`} type="button" disabled={submitted}
                onClick={() => { setReorderAvailable((p) => p.filter((_, j) => j !== i)); setReorderSelected((p) => [...p, word]); }}
                className="px-4 py-2 rounded-xl border-2 border-neutral-200 bg-white text-neutral-800 font-semibold text-lg transition-all hover:border-[rgb(255,55,1)] hover:scale-105 active:scale-95 disabled:cursor-default disabled:opacity-50">
                {word}
              </button>
            ))}
          </div>
          <div className="min-h-[72px] p-3 rounded-xl border-2 border-neutral-200 bg-white flex flex-wrap gap-2 items-center">
            {reorderSelected.length === 0 ? (
              <span className="text-neutral-400 text-sm">{exT.instructionTapToBuildSentence}</span>
            ) : reorderSelected.map((word, i) => (
              <button key={`s-${i}`} type="button" disabled={submitted}
                onClick={() => { setReorderSelected((p) => p.filter((_, j) => j !== i)); setReorderAvailable((p) => [...p, word]); }}
                className="px-4 py-2 rounded-xl border-2 border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)] font-semibold text-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-default">
                {word}
              </button>
            ))}
          </div>
          {!submitted ? (
            <button type="button" onClick={() => doSubmit(reorderSelected.join(" ") === ex.answer)} disabled={reorderSelected.length === 0}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />
          )}
        </div>
      )}

      {/* ── Multiple choice ── */}
      {ex.type === "multiple_choice" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-neutral-900">{ex.question}</h3>
            {isEs && ex.questionEs && <p className="text-sm text-neutral-400 mt-0.5">{ex.questionEs}</p>}
          </div>
          <div className="grid gap-3">
            {ex.options.map((opt) => {
              const isSelected = selectedOption === opt.text;
              return (
                <button key={opt.key} type="button" onClick={() => checkMultipleChoice(opt.text)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${isSelected ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)]" : "border-neutral-200 bg-white hover:border-[#f8d7cc]"} ${submitted ? "opacity-60 cursor-default" : ""}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${isSelected ? "bg-[rgb(255,55,1)] text-white" : "bg-neutral-100 text-neutral-500"}`}>
                      {opt.key.toUpperCase()}
                    </div>
                    <span className="text-[16px] font-medium text-neutral-800">{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
          {submitted && <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />}
        </div>
      )}

      {/* ── Odd one out ── */}
      {ex.type === "odd_one_out" && (
        <div className="space-y-4">
          <Heading enKey="headingOddOneOut" isEs={isEs} />
          <div className="grid gap-3">
            {ex.options.map((opt, i) => {
              const key = String.fromCharCode(97 + i);
              const isSelected = selectedOption === opt;
              return (
                <button key={opt} type="button" onClick={() => checkOddOneOut(opt)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${isSelected ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)]" : "border-neutral-200 bg-white hover:border-[#f8d7cc]"} ${submitted ? "opacity-60 cursor-default" : ""}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${isSelected ? "bg-[rgb(255,55,1)] text-white" : "bg-neutral-100 text-neutral-500"}`}>
                      {key.toUpperCase()}
                    </div>
                    <span className="text-[17px] font-medium text-neutral-800">{opt}</span>
                  </div>
                </button>
              );
            })}
          </div>
          {submitted && <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} explanation={ex.explanation} />}
        </div>
      )}

      {/* ── Reading ── */}
      {ex.type === "reading" && (
        <div className="space-y-4">
          <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-[15px] text-neutral-700 leading-relaxed">
            {ex.passage}
          </div>
          <div>
            <h3 className="text-[18px] font-bold text-neutral-900">{ex.question}</h3>
            {isEs && ex.questionEs && <p className="text-sm text-neutral-400 mt-0.5">{ex.questionEs}</p>}
          </div>
          <Sub enKey="subSelectAllThatApply" isEs={isEs} className="text-sm text-neutral-500 -mt-2" />
          <div className="grid gap-3">
            {ex.options.map((opt) => {
              const isSelected = selectedKeys.includes(opt.key);
              return (
                <button key={opt.key} type="button" onClick={() => toggleReadingKey(opt.key)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${isSelected ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)]" : "border-neutral-200 bg-white hover:border-[#f8d7cc]"} ${submitted ? "opacity-60 cursor-default" : ""}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${isSelected ? "bg-[rgb(255,55,1)] text-white" : "bg-neutral-100 text-neutral-500"}`}>
                      {isSelected ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4"><polyline points="20 6 9 17 4 12" /></svg>
                      ) : opt.key.toUpperCase()}
                    </div>
                    <span className="text-[16px] font-medium text-neutral-800">{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
          {!submitted ? (
            <button type="button" onClick={checkReading} disabled={selectedKeys.length === 0}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answers.join(", ")} />
          )}
        </div>
      )}

      {/* ── Matching ── */}
      {ex.type === "matching" && (
        <div className="space-y-4">
          <Heading enKey="headingMatchPairs" isEs={isEs} />
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              {matchingLeft.map((val) => {
                const isMatched = matches.some((m) => m[0] === val);
                const isSelected = leftSel === val;
                return (
                  <button key={val} type="button" onClick={() => handleMatchingLeft(val)} disabled={isMatched || submitted}
                    className={`p-4 rounded-xl border-2 font-semibold text-[15px] transition-all ${isMatched ? "border-emerald-200 bg-emerald-50 text-emerald-700 opacity-60" : isSelected ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]" : "border-neutral-200 bg-white hover:border-[#f8d7cc]"}`}>
                    {val}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-3">
              {matchingRight.map((val) => {
                const isMatched = matches.some((m) => m[1] === val);
                const isSelected = rightSel === val;
                return (
                  <button key={val} type="button" onClick={() => handleMatchingRight(val)} disabled={isMatched || submitted}
                    className={`p-4 rounded-xl border-2 font-semibold text-[15px] transition-all ${isMatched ? "border-emerald-200 bg-emerald-50 text-emerald-700 opacity-60" : isSelected ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]" : "border-neutral-200 bg-white hover:border-[#f8d7cc]"}`}>
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
          {submitted && <FeedbackBox isCorrect={true} />}
        </div>
      )}

      {/* ── Dialog ── */}
      {ex.type === "dialog" && (
        <div className="space-y-4">
          <Heading enKey="headingDialog" isEs={isEs} className="text-2xl font-bold text-neutral-900" />
          <div className="space-y-2 p-4 bg-[#f8f5f0] rounded-xl border border-[#f8d7cc]">
            {ex.lines.map((line, i) => {
              const idx = ex.speakers.indexOf(line.speaker) % SPEAKER_COLORS.length;
              const c = SPEAKER_COLORS[Math.max(0, idx)];
              return (
                <div key={i} className={`flex gap-3 p-3 rounded-xl border ${c.bg} ${c.border}`}>
                  <span className={`text-[13px] font-bold shrink-0 w-16 pt-0.5 ${c.name}`}>{line.speaker}:</span>
                  <span className="text-[15px] text-neutral-800">&ldquo;{line.text}&rdquo;</span>
                </div>
              );
            })}
          </div>
          <div>
            <h3 className="text-[18px] font-bold text-neutral-900">{ex.question}</h3>
            {isEs && ex.questionEs && <p className="text-sm text-neutral-400 mt-0.5">{ex.questionEs}</p>}
          </div>
          <div className="grid gap-3">
            {ex.options.map((opt) => {
              const isSelected = selectedOption === opt.text;
              return (
                <button key={opt.key} type="button" onClick={() => checkDialog(opt.text)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${isSelected ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)]" : "border-neutral-200 bg-white hover:border-[#f8d7cc]"} ${submitted ? "opacity-60 cursor-default" : ""}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${isSelected ? "bg-[rgb(255,55,1)] text-white" : "bg-neutral-100 text-neutral-500"}`}>
                      {opt.key.toUpperCase()}
                    </div>
                    <span className="text-[16px] font-medium text-neutral-800">{opt.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
          {submitted && <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />}
        </div>
      )}

      {/* ── Error correction ── */}
      {ex.type === "error_correction" && (
        <div className="space-y-4">
          <Heading enKey="headingFindAndFix" isEs={isEs} />
          <Sub enKey="subTypeCorrectedWord" isEs={isEs} />
          <p className="text-lg text-neutral-700 italic">&ldquo;{ex.sentence}&rdquo;</p>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type the corrected word..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} explanation={ex.explanation} />
          )}
        </div>
      )}

      {/* ── Theory ── */}
      {ex.type === "theory" && (
        <div className="space-y-5">
          <h3 className="text-2xl font-bold text-neutral-900">{ex.title}</h3>
          <p className="text-[17px] text-neutral-700 leading-relaxed">{renderBold(ex.content)}</p>
          <div className="overflow-hidden rounded-xl border border-[#f8d7cc] bg-white">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-[#f8d7cc]">
                {ex.table.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[rgb(255,248,246)]"}>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-5 py-3 text-[14px] ${j < row.length - 1 ? "border-r border-[#f8d7cc]" : ""} ${j === 0 ? "font-bold text-neutral-900" : "text-[rgb(255,55,1)] font-bold"}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-bold text-neutral-500 uppercase tracking-wider">Examples</p>
            {ex.examples.map((e, i) => (
              <div key={i} className="rounded-xl bg-[rgb(255,239,234)] border border-[#f8d7cc] px-5 py-4">
                <p className="text-[15px] font-semibold text-neutral-900">&ldquo;{e.sentence}&rdquo;</p>
                <p className="text-[13px] text-[rgb(255,55,1)] font-medium mt-1">{e.note}</p>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => doSubmit(true)} disabled={submitted}
            className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-60">
            Got it
          </button>
          {submitted && <FeedbackBox isCorrect={true} explanation="Keep it up — on to the next one!" />}
        </div>
      )}

      {/* ── Listen & Type ── */}
      {ex.type === "listen_and_type" && (
        <div className="space-y-4">
          <div className="p-4 bg-neutral-50 rounded-xl flex items-center gap-4">
            <PlayButton text={ex.spoken} />
            <span className="text-sm font-medium text-neutral-500">{exT.instructionClickToListen}</span>
          </div>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type what you hear..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />
          )}
        </div>
      )}

      {/* ── Listen & Reorder ── */}
      {ex.type === "listen_and_reorder" && (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <PlayButton text={ex.spoken} />
            <Heading enKey="headingPutWordsInOrder" isEs={isEs} />
          </div>
          <div className="flex flex-wrap gap-3">
            {reorderAvailable.map((word, i) => (
              <button key={`a-${i}`} type="button" disabled={submitted}
                onClick={() => { setReorderAvailable((p) => p.filter((_, j) => j !== i)); setReorderSelected((p) => [...p, word]); }}
                className="px-4 py-2 rounded-xl border-2 border-neutral-200 bg-white text-neutral-800 font-semibold text-lg transition-all hover:border-[rgb(255,55,1)] hover:scale-105 active:scale-95 disabled:cursor-default disabled:opacity-50">
                {word}
              </button>
            ))}
          </div>
          <div className="min-h-[72px] p-3 rounded-xl border-2 border-neutral-200 bg-white flex flex-wrap gap-2 items-center">
            {reorderSelected.length === 0 ? (
              <span className="text-neutral-400 text-sm">Tap words to build the sentence</span>
            ) : reorderSelected.map((word, i) => (
              <button key={`s-${i}`} type="button" disabled={submitted}
                onClick={() => { setReorderSelected((p) => p.filter((_, j) => j !== i)); setReorderAvailable((p) => [...p, word]); }}
                className="px-4 py-2 rounded-xl border-2 border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)] font-semibold text-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-default">
                {word}
              </button>
            ))}
          </div>
          {!submitted ? (
            <button type="button" onClick={() => doSubmit(reorderSelected.join(" ") === ex.answer)} disabled={reorderSelected.length === 0}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />
          )}
        </div>
      )}

      {/* ── Read Aloud ── */}
      {ex.type === "read_aloud" && (
        <div className="space-y-5">
          <Heading enKey="headingReadAloud" isEs={isEs} />
          <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-200 flex items-center gap-4">
            <button
              type="button"
              onClick={handleStartRecording}
              disabled={submitted}
              className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-50 ${isRecording ? "bg-red-500" : "bg-[rgb(255,55,1)] hover:scale-110 active:scale-90"}`}
            >
              <svg viewBox="0 0 24 24" fill="white" width={22} height={22}>
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
              </svg>
            </button>
            <span className="text-xl font-semibold text-neutral-800">{ex.text}</span>
          </div>
          {isRecording && <RecordingBanner audioLevels={audioLevels} />}
          {micError && <p className="text-sm text-red-500">{micError}</p>}
          {heardText && (
            <p className="text-[15px] text-neutral-500">
              Heard: <span className="font-medium text-neutral-800">{heardText}</span>
            </p>
          )}
          {!submitted && heardText && (
            <button
              type="button"
              onClick={() => {
                const spoken = heardText.toLowerCase().trim();
                const target = ex.text.toLowerCase();
                const targetWords = target.split(/\s+/);
                const spokenWords = spoken.split(/\s+/);
                const overlap = targetWords.filter((w) => spokenWords.includes(w)).length;
                doSubmit(overlap / targetWords.length >= 0.6);
              }}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200"
            >
              Check answer
            </button>
          )}
          {submitted && <FeedbackBox isCorrect={isCorrect!} explanation={isCorrect ? "Great pronunciation!" : "Keep practising!"} />}
        </div>
      )}

      {/* ── Write Opposite ── */}
      {ex.type === "write_opposite" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-neutral-900">{ex.question}</h3>
            {isEs && ex.questionEs && <p className="text-sm text-neutral-400 mt-0.5">{ex.questionEs}</p>}
          </div>
          <Sub enKey="subAntonymDesc" isEs={isEs} />
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type your answer..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answers[0]} />
          )}
        </div>
      )}

      {/* ── Write Synonym ── */}
      {ex.type === "write_synonym" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-neutral-900">{ex.question}</h3>
            {isEs && ex.questionEs && <p className="text-sm text-neutral-400 mt-0.5">{ex.questionEs}</p>}
          </div>
          <Sub enKey="subSynonymDesc" isEs={isEs} />
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type your answer..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answers[0]} />
          )}
        </div>
      )}

      {/* ── Sentence Transformation ── */}
      {ex.type === "sentence_transformation" && (
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-bold text-neutral-900">{ex.question}</h3>
            {isEs && ex.questionEs && <p className="text-sm text-neutral-400 mt-0.5">{ex.questionEs}</p>}
          </div>
          <p className="text-[17px] text-neutral-700 italic">&ldquo;{ex.content}&rdquo;</p>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") checkText(textInput); }}
            disabled={submitted}
            placeholder="Type your answer..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button type="button" onClick={() => checkText(textInput)} disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50">
              Check answer
            </button>
          ) : (
            <FeedbackBox isCorrect={isCorrect!} correctAnswer={isCorrect ? undefined : ex.answer} />
          )}
        </div>
      )}
      </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ExerciseCarousel
// ---------------------------------------------------------------------------

export default function ExerciseCarousel() {
  const T = useT();
  const C = T.exerciseCarousel;
  const [idx, setIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((i: number) => {
    setIdx(i);
    setInteracted(false);
  }, []);

  useEffect(() => {
    if (hovered || interacted) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => {
      setIdx((i) => (i + 1) % EXERCISES.length);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hovered, interacted]);

  // Enter key advances to the next slide after the user has submitted an answer
  useEffect(() => {
    if (!interacted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Enter") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      goTo((idx + 1) % EXERCISES.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [interacted, idx, goTo]);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,55,1,0.2) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Fade dots out toward the centre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255,255,255,0.95), transparent 80%)",
        }}
      />
      <div className="relative mx-auto max-w-2xl px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-4">
            {C.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-4">
            {C.heading}
          </h2>
          <p className="text-[17px] text-neutral-600 max-w-lg mx-auto">
            {C.subheading}
          </p>
        </div>

        {/* Carousel */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Slide + arrows */}
          <div
            className="relative flex items-center gap-3"
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) < 40) return;
              if (delta < 0) goTo((idx + 1) % EXERCISES.length);
              else goTo((idx - 1 + EXERCISES.length) % EXERCISES.length);
            }}
          >
            <button
              type="button"
              onClick={() => goTo((idx - 1 + EXERCISES.length) % EXERCISES.length)}
              aria-label="Previous exercise"
              className="hidden md:flex shrink-0 w-10 h-10 rounded-full border-2 border-[#f8d7cc] bg-white items-center justify-center text-neutral-400 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <div className="flex-1 min-w-0">
              <ExerciseSlide key={idx} ex={EXERCISES[idx]} onSubmit={() => setInteracted(true)} />
            </div>
            <button
              type="button"
              onClick={() => goTo((idx + 1) % EXERCISES.length)}
              aria-label="Next exercise"
              className="hidden md:flex shrink-0 w-10 h-10 rounded-full border-2 border-[#f8d7cc] bg-white items-center justify-center text-neutral-400 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-all duration-200"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* Dot navigation */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {EXERCISES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to exercise ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === idx
                    ? "w-6 h-2.5 bg-[rgb(255,55,1)]"
                    : "w-2.5 h-2.5 bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/signup"
            className="inline-block rounded-xl bg-[rgb(255,55,1)] px-8 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200"
          >
            {C.cta}
          </Link>
          <p className="text-sm text-neutral-500 mt-3">{C.noCard}</p>
        </div>
      </div>
    </section>
  );
}
