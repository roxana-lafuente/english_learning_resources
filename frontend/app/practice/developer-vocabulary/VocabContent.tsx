"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { useMemo, useState } from "react";
import { TOTAL, VOCAB_EXERCISES } from "./data";

const content = {
  en: {
    backLabel: "← English Practice",
    eyebrow: "Developer Vocabulary",
    heading: "Developer Vocabulary",
    subheading: "30 words developers use every day. Put the words in the correct order to build the sentence.",
    instruction: "Put the words in the correct order:",
    checkButton: "Check",
    nextButton: "Next word",
    correctLabel: "Correct!",
    wrongLabel: "Not quite. Here is the correct sentence:",
    definitionLabel: "Definition",
    progressLabel: (current: number, total: number) => `${current} / ${total}`,
    finishHeading: "All done!",
    finishBody: (n: number, total: number) => `You got ${n} out of ${total} correct.`,
    resetLabel: "Try again",
  },
  es: {
    backLabel: "← Práctica de inglés",
    eyebrow: "Vocabulario para developers",
    heading: "Vocabulario para developers",
    subheading: "30 palabras que los developers usan todos los días. Ordena las palabras para formar la oración correcta.",
    instruction: "Ordena las palabras correctamente:",
    checkButton: "Verificar",
    nextButton: "Siguiente palabra",
    correctLabel: "¡Correcto!",
    wrongLabel: "No exactamente. Esta es la oración correcta:",
    definitionLabel: "Definición",
    progressLabel: (current: number, total: number) => `${current} / ${total}`,
    finishHeading: "¡Completado!",
    finishBody: (n: number, total: number) => `Obtuviste ${n} de ${total} correctas.`,
    resetLabel: "Intentar de nuevo",
  },
} as const;

const CATEGORY_COLORS: Record<string, string> = {
  Git: "bg-blue-50 text-blue-700",
  Agile: "bg-purple-50 text-purple-700",
  Architecture: "bg-green-50 text-green-700",
  General: "bg-orange-50 text-[rgb(255,55,1)]",
};

function shuffleTokens(tokens: string[], seed: string): string[] {
  const result = [...tokens];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash * 31) + seed.charCodeAt(i)) | 0;
  }
  for (let i = result.length - 1; i > 0; i--) {
    hash = ((hash * 1664525) + 1013904223) | 0;
    const j = Math.abs(hash) % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  // Ensure shuffled order differs from original
  if (result.length > 1 && result.every((t, i) => t === tokens[i])) {
    [result[0], result[1]] = [result[1], result[0]];
  }
  return result;
}

export default function VocabContent() {
  const { lang } = useLang();
  const C = content[lang];

  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [placed, setPlaced] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const exercise = VOCAB_EXERCISES[exerciseIdx];
  const tokens = useMemo(() => exercise.sentence.split(" "), [exercise.sentence]);
  const shuffled = useMemo(() => shuffleTokens(tokens, exercise.id), [tokens, exercise.id]);

  const placedTokens = placed.map((i) => shuffled[i]);
  const allPlaced = placed.length === tokens.length;
  const isCorrect = allPlaced && placedTokens.join(" ") === tokens.join(" ");
  const availableIndices = shuffled.map((_, i) => i).filter((i) => !placed.includes(i));

  function addToken(shuffledIdx: number) {
    if (checked) return;
    setPlaced((prev) => [...prev, shuffledIdx]);
  }

  function removeToken(placedPosition: number) {
    if (checked) return;
    setPlaced((prev) => prev.filter((_, i) => i !== placedPosition));
  }

  function handleCheck() {
    if (isCorrect) setScore((s) => s + 1);
    setChecked(true);
  }

  function handleNext() {
    if (exerciseIdx + 1 >= TOTAL) {
      setDone(true);
    } else {
      setExerciseIdx((i) => i + 1);
      setPlaced([]);
      setChecked(false);
    }
  }

  function handleReset() {
    setExerciseIdx(0);
    setPlaced([]);
    setChecked(false);
    setScore(0);
    setDone(false);
  }

  if (done) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-white">
          <div className="bg-[#1a1a1a] py-20 px-6">
            <div className="mx-auto max-w-3xl">
              <Link
                href="/practice"
                className="inline-block text-[rgb(255,55,1)] text-[14px] font-semibold mb-6 hover:underline"
              >
                {C.backLabel}
              </Link>
              <h1 className="text-[40px] font-extrabold text-white">{C.finishHeading}</h1>
            </div>
          </div>
          <div className="mx-auto max-w-3xl px-6 py-16 space-y-8">
            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl px-7 py-8 flex flex-col items-center gap-5 text-center">
              <p className="text-[26px] font-extrabold text-[#1a1a1a]">{C.finishBody(score, TOTAL)}</p>
              <button
                onClick={handleReset}
                className="bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-6 py-3 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
              >
                {C.resetLabel}
              </button>
            </div>
            <BlogCTA />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="bg-[#1a1a1a] py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/practice"
              className="inline-block text-[rgb(255,55,1)] text-[14px] font-semibold mb-6 hover:underline"
            >
              {C.backLabel}
            </Link>
            <p className="text-[rgb(255,55,1)] text-[13px] font-semibold uppercase tracking-widest mb-3">
              {C.eyebrow}
            </p>
            <h1 className="text-[40px] md:text-[48px] font-extrabold text-white leading-tight mb-3">
              {C.heading}
            </h1>
            <p className="text-[16px] text-neutral-400 max-w-2xl">{C.subheading}</p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-12 space-y-6">
          {/* Progress */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-[13px] font-semibold text-neutral-400">
              {C.progressLabel(exerciseIdx + 1, TOTAL)}
            </span>
          </div>
          <div className="w-full bg-neutral-100 rounded-full h-1.5 mb-6">
            <div
              className="bg-[rgb(255,55,1)] h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${(exerciseIdx / TOTAL) * 100}%` }}
            />
          </div>

          {/* Exercise card */}
          <div className="border border-gray-100 rounded-2xl p-7 space-y-5">
            {/* Term header */}
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={`text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full ${CATEGORY_COLORS[exercise.category]}`}
              >
                {exercise.category}
              </span>
              <h2 className="text-[22px] font-extrabold text-[#1a1a1a]">{exercise.term}</h2>
            </div>

            <p className="text-[14px] text-neutral-500 font-medium">{C.instruction}</p>

            {/* Answer area */}
            <div className="min-h-[52px] border-2 border-dashed border-neutral-200 rounded-xl p-3 flex flex-wrap gap-2 items-start">
              {placedTokens.length === 0 && (
                <span className="text-[14px] text-neutral-300 select-none leading-8">...</span>
              )}
              {placedTokens.map((token, i) => (
                <button
                  key={i}
                  onClick={() => removeToken(i)}
                  disabled={checked}
                  className={`px-3 py-1.5 rounded-lg text-[14px] font-medium border transition-all ${
                    checked
                      ? isCorrect
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700 cursor-default"
                        : "bg-red-50 border-red-300 text-red-600 cursor-default"
                      : "bg-white border-neutral-300 text-neutral-700 hover:border-[rgb(255,55,1)] cursor-pointer"
                  }`}
                >
                  {token}
                </button>
              ))}
            </div>

            {/* Feedback */}
            {checked && (
              <div className="space-y-2">
                <p className={`text-[14px] font-bold ${isCorrect ? "text-emerald-600" : "text-red-500"}`}>
                  {isCorrect ? C.correctLabel : C.wrongLabel}
                </p>
                {!isCorrect && (
                  <p className="text-[15px] text-neutral-700 italic">{exercise.sentence}</p>
                )}
                <p className="text-[12px] text-neutral-400 uppercase tracking-wide font-semibold pt-1">
                  {C.definitionLabel}
                </p>
                <p className="text-[15px] text-neutral-700 leading-relaxed">
                  {exercise.definition[lang]}
                </p>
              </div>
            )}

            {/* Available tiles */}
            {!checked && availableIndices.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {availableIndices.map((shuffledIdx) => (
                  <button
                    key={shuffledIdx}
                    onClick={() => addToken(shuffledIdx)}
                    className="px-3 py-1.5 rounded-lg text-[14px] font-medium border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-all"
                  >
                    {shuffled[shuffledIdx]}
                  </button>
                ))}
              </div>
            )}

            {/* Action button */}
            <div className="flex justify-end pt-1">
              {!checked ? (
                <button
                  onClick={handleCheck}
                  disabled={!allPlaced}
                  className="bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {C.checkButton}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
                >
                  {C.nextButton} →
                </button>
              )}
            </div>
          </div>

          <BlogCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
