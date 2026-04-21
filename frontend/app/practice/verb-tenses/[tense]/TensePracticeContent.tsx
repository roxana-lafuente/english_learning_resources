"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";
import { TENSE_CONTENT, TENSE_GROUPS, TENSE_ORDER, type TenseId } from "../data";

const content = {
  en: {
    backLabel: "← All tenses",
    labelCorrect: "Correct!",
    labelWrong: "Not quite — the correct answer is highlighted.",
    score: (correct: number, total: number) => `${correct} / ${total} correct`,
    resetLabel: "Try again",
    prevLabel: "Previous",
    nextLabel: "Next tense",
    theoryLink: "/verb-tenses",
    theoryLabel: "Read the theory",
  },
  es: {
    backLabel: "← Todos los tiempos",
    labelCorrect: "¡Correcto!",
    labelWrong: "No exactamente — la respuesta correcta está marcada.",
    score: (correct: number, total: number) => `${correct} / ${total} correctas`,
    resetLabel: "Intentar de nuevo",
    prevLabel: "Anterior",
    nextLabel: "Siguiente tiempo",
    theoryLink: "/verb-tenses",
    theoryLabel: "Leer la teoría",
  },
} as const;

export default function TensePracticeContent({ tenseId }: { tenseId: string }) {
  const { lang } = useLang();
  const C = content[lang];
  const TC = TENSE_CONTENT[lang];

  const group = TENSE_GROUPS.find((g) => g.id === tenseId);
  const currentIndex = TENSE_ORDER.indexOf(tenseId as TenseId);
  const prevId = currentIndex > 0 ? TENSE_ORDER[currentIndex - 1] : null;
  const nextId = currentIndex < TENSE_ORDER.length - 1 ? TENSE_ORDER[currentIndex + 1] : null;

  const [answers, setAnswers] = useState<Record<string, number>>({});

  function handleAnswer(exerciseId: string, optionIndex: number) {
    if (exerciseId in answers) return;
    setAnswers((prev) => ({ ...prev, [exerciseId]: optionIndex }));
  }

  function reset() {
    setAnswers({});
  }

  if (!group) return null;

  const total = group.exercises.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = group.exercises.filter((ex) => answers[ex.id] === ex.correct).length;
  const tenseName = TC.tenseNames[tenseId as TenseId];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="bg-[#1a1a1a] py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <Link href="/practice/verb-tenses" className="inline-block text-[rgb(255,55,1)] text-[14px] font-semibold mb-6 hover:underline">
              {C.backLabel}
            </Link>
            <h1 className="text-[40px] md:text-[48px] font-extrabold text-white leading-tight mb-4">
              {tenseName}
            </h1>
            <Link
              href={C.theoryLink}
              className="inline-block border border-neutral-600 text-neutral-300 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-colors text-[14px] font-semibold px-4 py-2 rounded-full"
            >
              ← {C.theoryLabel}
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-16 space-y-8">
          {answeredCount === total && (
            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl px-7 py-5 flex items-center justify-between gap-4">
              <p className="text-[17px] font-bold text-[#1a1a1a]">{C.score(correctCount, total)}</p>
              <button
                onClick={reset}
                className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
              >
                {C.resetLabel}
              </button>
            </div>
          )}

          {group.exercises.map((ex) => {
            const answered = ex.id in answers;
            const selected = answers[ex.id];
            const isCorrect = answered && selected === ex.correct;
            const [before, after] = ex.sentence.split("___");

            return (
              <div key={ex.id} className="border border-gray-100 rounded-2xl p-7">
                <p className="text-[16px] text-neutral-800 mb-5 leading-relaxed">
                  {before}
                  <span className={`font-bold px-1 rounded ${
                    answered
                      ? isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"
                      : "bg-neutral-100 text-neutral-400"
                  }`}>
                    {answered ? ex.options[selected] : <span style={{ letterSpacing: "-0.05em" }}>______</span>}
                  </span>
                  {after}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {ex.options.map((opt, i) => {
                    let style = "border border-neutral-200 text-neutral-700 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] cursor-pointer";
                    if (answered) {
                      if (i === ex.correct) style = "border-2 border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold cursor-default";
                      else if (i === selected && !isCorrect) style = "border-2 border-red-400 bg-red-50 text-red-600 cursor-default";
                      else style = "border border-neutral-100 text-neutral-400 cursor-default";
                    }
                    return (
                      <button
                        key={opt}
                        onClick={() => handleAnswer(ex.id, i as 0 | 1 | 2 | 3)}
                        disabled={answered}
                        className={`text-left px-4 py-3 rounded-xl text-[14px] transition-all ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <p className={`mt-3 text-[13px] font-semibold ${isCorrect ? "text-emerald-600" : "text-red-500"}`}>
                    {isCorrect ? C.labelCorrect : C.labelWrong}
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex justify-between pt-4">
            {prevId ? (
              <Link
                href={`/practice/verb-tenses/${prevId}`}
                onClick={reset}
                className="flex items-center gap-2 text-[14px] font-semibold text-neutral-500 hover:text-[rgb(255,55,1)] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
                {C.prevLabel}: {TC.tenseNames[prevId]}
              </Link>
            ) : <span />}
            {nextId && (
              <Link
                href={`/practice/verb-tenses/${nextId}`}
                onClick={reset}
                className="flex items-center gap-2 text-[14px] font-semibold text-[rgb(255,55,1)] hover:underline transition-colors"
              >
                {C.nextLabel}: {TC.tenseNames[nextId]}
                <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" /></svg>
              </Link>
            )}
          </div>

          <BlogCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
