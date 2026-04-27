"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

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

type DemoEx = VocabEx | FillGapEx | ReorderEx | OddOneOutEx | MatchingEx | ErrorEx | TheoryEx;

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
    type: "fill_gap",
    question: "The team ___ the bug before the release.",
    answer: "fixed",
  },
  {
    type: "reorder_words",
    words: ["Can", "you", "review", "the", "pull", "request", "today?"],
    answer: "Can you review the pull request today?",
  },
  {
    type: "odd_one_out",
    options: ["debug", "deploy", "commit", "meeting"],
    answer: "meeting",
    explanation:
      '"Meeting" is not a programming action — the others are things you do with code.',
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
    type: "error_correction",
    sentence: "She sended the pull request yesterday.",
    answer: "sent",
    explanation: '"Send" is irregular. The past tense is "sent", not "sended".',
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

const BADGE_LABELS: Record<DemoEx["type"], string> = {
  vocabulary: "Vocabulary",
  fill_gap: "Fill the gap",
  reorder_words: "Reorder words",
  odd_one_out: "Odd one out",
  matching: "Matching",
  error_correction: "Find the mistake",
  theory: "Grammar",
};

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
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="w-5 h-5"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="w-5 h-5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          )}
        </div>
        <div>
          <p
            className={`font-bold text-[16px] ${
              isCorrect ? "text-emerald-800" : "text-red-800"
            }`}
          >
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
// ExerciseSlide — keyed per slide so state resets automatically on advance
// ---------------------------------------------------------------------------

function ExerciseSlide({
  ex,
  onSubmit,
}: {
  ex: DemoEx;
  onSubmit: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [textInput, setTextInput] = useState("");
  const [selectedOption, setSelectedOption] = useState("");

  // Reorder state
  const [reorderAvailable, setReorderAvailable] = useState<string[]>(() =>
    ex.type === "reorder_words"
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

  const doSubmit = (correct: boolean) => {
    setIsCorrect(correct);
    setSubmitted(true);
    onSubmit();
  };

  const checkText = (answer: string) => {
    if (!answer || submitted) return;
    const correct =
      ex.type === "fill_gap" || ex.type === "error_correction"
        ? answer.trim().toLowerCase() === ex.answer.toLowerCase()
        : false;
    doSubmit(correct);
  };

  const checkOddOneOut = (opt: string) => {
    if (submitted) return;
    setSelectedOption(opt);
    doSubmit(opt === (ex as OddOneOutEx).answer);
  };

  const resolveMatch = (l: string, r: string, currentMatches: [string, string][]) => {
    if (ex.type !== "matching") return;
    const isMatch = ex.pairs.some((p) => p.left === l && p.right === r);
    if (isMatch) {
      const newMatches: [string, string][] = [...currentMatches, [l, r]];
      setMatches(newMatches);
      setLeftSel(null);
      setRightSel(null);
      if (newMatches.length === ex.pairs.length) {
        doSubmit(true);
      }
    } else {
      setTimeout(() => {
        setLeftSel(null);
        setRightSel(null);
      }, 300);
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

  return (
    <div className="bg-[#f8f5f0] rounded-3xl p-6 md:p-10 border-2 border-[#f8d7cc] shadow-sm min-h-[380px]">
      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-6">
        {BADGE_LABELS[ex.type]}
      </span>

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
              <p className="text-[13px] font-semibold text-[rgb(255,55,1)] uppercase tracking-wide mb-1">
                Example
              </p>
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
          {submitted && (
            <FeedbackBox isCorrect={true} explanation="Keep it up — on to the next one!" />
          )}
        </div>
      )}

      {/* ── Theory ── */}
      {ex.type === "theory" && (
        <div className="space-y-5">
          <h3 className="text-2xl font-bold text-neutral-900">{ex.title}</h3>
          <p className="text-[17px] text-neutral-700 leading-relaxed">
            {renderBold(ex.content)}
          </p>
          <div className="overflow-hidden rounded-xl border border-[#f8d7cc] bg-white">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-[#f8d7cc]">
                {ex.table.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[rgb(255,248,246)]"}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={`px-5 py-3 text-[14px] ${j < row.length - 1 ? "border-r border-[#f8d7cc]" : ""} ${j === 0 ? "font-bold text-neutral-900" : "text-[rgb(255,55,1)] font-bold"}`}
                      >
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
                <p className="text-[15px] font-semibold text-neutral-900">
                  &ldquo;{e.sentence}&rdquo;
                </p>
                <p className="text-[13px] text-[rgb(255,55,1)] font-medium mt-1">{e.note}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => doSubmit(true)}
            disabled={submitted}
            className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-60"
          >
            Got it
          </button>
          {submitted && (
            <FeedbackBox isCorrect={true} explanation="Keep it up — on to the next one!" />
          )}
        </div>
      )}

      {/* ── Fill the gap ── */}
      {ex.type === "fill_gap" && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-neutral-900">Fill in the gap</h3>
          <p className="text-lg text-neutral-700">
            {ex.question.split(/(_+)/).map((part, i) =>
              /^_+$/.test(part) ? (
                <span
                  key={i}
                  className="inline-block border-b border-neutral-500 min-w-[60px] mx-0.5 align-bottom"
                />
              ) : (
                part
              )
            )}
          </p>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") checkText(textInput);
            }}
            disabled={submitted}
            placeholder="Type your answer..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button
              type="button"
              onClick={() => checkText(textInput)}
              disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50"
            >
              Check answer
            </button>
          ) : (
            <FeedbackBox
              isCorrect={isCorrect!}
              correctAnswer={isCorrect ? undefined : ex.answer}
            />
          )}
        </div>
      )}

      {/* ── Reorder words ── */}
      {ex.type === "reorder_words" && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-neutral-900">Put the words in order</h3>
          <div className="flex flex-wrap gap-3">
            {reorderAvailable.map((word, i) => (
              <button
                key={`a-${i}`}
                type="button"
                disabled={submitted}
                onClick={() => {
                  setReorderAvailable((prev) => prev.filter((_, j) => j !== i));
                  setReorderSelected((prev) => [...prev, word]);
                }}
                className="px-4 py-2 rounded-xl border-2 border-neutral-200 bg-white text-neutral-800 font-semibold text-lg transition-all hover:border-[rgb(255,55,1)] hover:scale-105 active:scale-95 disabled:cursor-default disabled:opacity-50"
              >
                {word}
              </button>
            ))}
          </div>
          <div className="min-h-[72px] p-3 rounded-xl border-2 border-neutral-200 bg-white flex flex-wrap gap-2 items-center">
            {reorderSelected.length === 0 ? (
              <span className="text-neutral-400 text-sm">Tap words to build the sentence</span>
            ) : (
              reorderSelected.map((word, i) => (
                <button
                  key={`s-${i}`}
                  type="button"
                  disabled={submitted}
                  onClick={() => {
                    setReorderSelected((prev) => prev.filter((_, j) => j !== i));
                    setReorderAvailable((prev) => [...prev, word]);
                  }}
                  className="px-4 py-2 rounded-xl border-2 border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)] font-semibold text-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-default"
                >
                  {word}
                </button>
              ))
            )}
          </div>
          {!submitted ? (
            <button
              type="button"
              onClick={() => {
                const correct = reorderSelected.join(" ") === ex.answer;
                doSubmit(correct);
              }}
              disabled={reorderSelected.length === 0}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50"
            >
              Check answer
            </button>
          ) : (
            <FeedbackBox
              isCorrect={isCorrect!}
              correctAnswer={isCorrect ? undefined : ex.answer}
            />
          )}
        </div>
      )}

      {/* ── Odd one out ── */}
      {ex.type === "odd_one_out" && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-neutral-900">
            Which one doesn&apos;t belong?
          </h3>
          <div className="grid gap-3">
            {ex.options.map((opt, i) => {
              const key = String.fromCharCode(97 + i);
              const isSelected = selectedOption === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => checkOddOneOut(opt)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)]"
                      : "border-neutral-200 bg-white hover:border-[#f8d7cc]"
                  } ${submitted ? "opacity-60 cursor-default" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                        isSelected
                          ? "bg-[rgb(255,55,1)] text-white"
                          : "bg-neutral-100 text-neutral-500"
                      }`}
                    >
                      {key.toUpperCase()}
                    </div>
                    <span className="text-[17px] font-medium text-neutral-800">{opt}</span>
                  </div>
                </button>
              );
            })}
          </div>
          {submitted && (
            <FeedbackBox
              isCorrect={isCorrect!}
              correctAnswer={isCorrect ? undefined : ex.answer}
              explanation={ex.explanation}
            />
          )}
        </div>
      )}

      {/* ── Matching ── */}
      {ex.type === "matching" && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-neutral-900">Match the pairs</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              {matchingLeft.map((val) => {
                const isMatched = matches.some((m) => m[0] === val);
                const isSelected = leftSel === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleMatchingLeft(val)}
                    disabled={isMatched || submitted}
                    className={`p-4 rounded-xl border-2 font-semibold text-[15px] transition-all ${
                      isMatched
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 opacity-60"
                        : isSelected
                        ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                        : "border-neutral-200 bg-white hover:border-[#f8d7cc]"
                    }`}
                  >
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
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleMatchingRight(val)}
                    disabled={isMatched || submitted}
                    className={`p-4 rounded-xl border-2 font-semibold text-[15px] transition-all ${
                      isMatched
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 opacity-60"
                        : isSelected
                        ? "border-[rgb(255,55,1)] bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                        : "border-neutral-200 bg-white hover:border-[#f8d7cc]"
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </div>
          {submitted && <FeedbackBox isCorrect={true} />}
        </div>
      )}

      {/* ── Error correction ── */}
      {ex.type === "error_correction" && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-neutral-900">Find and fix the mistake</h3>
          <p className="text-sm text-neutral-500">Type the corrected word</p>
          <p className="text-lg text-neutral-700 italic">&ldquo;{ex.sentence}&rdquo;</p>
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") checkText(textInput);
            }}
            disabled={submitted}
            placeholder="Type the corrected word..."
            className="w-full p-4 rounded-xl border-2 border-neutral-200 bg-white focus:border-[rgb(255,55,1)] focus:ring-0 outline-none text-[17px] transition-all"
          />
          {!submitted ? (
            <button
              type="button"
              onClick={() => checkText(textInput)}
              disabled={!textInput}
              className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 disabled:opacity-50"
            >
              Check answer
            </button>
          ) : (
            <FeedbackBox
              isCorrect={isCorrect!}
              correctAnswer={isCorrect ? undefined : ex.answer}
              explanation={ex.explanation}
            />
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ExerciseCarousel
// ---------------------------------------------------------------------------

export default function ExerciseCarousel() {
  const [idx, setIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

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

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-2xl px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-4">
            Try it now
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-4">
            See the exercises for yourself
          </h2>
          <p className="text-[17px] text-neutral-600 max-w-lg mx-auto">
            Real exercises from real lessons. Give one a try.
          </p>
        </div>

        {/* Carousel */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <ExerciseSlide
            key={idx}
            ex={EXERCISES[idx]}
            onSubmit={() => setInteracted(true)}
          />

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
            Start learning for free
          </Link>
          <p className="text-sm text-neutral-500 mt-3">No credit card required</p>
        </div>
      </div>
    </section>
  );
}
