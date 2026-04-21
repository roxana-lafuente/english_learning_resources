"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { TENSE_CONTENT, TENSE_GROUPS, TENSE_ORDER, type TenseId } from "./data";

const content = {
  en: {
    back: "← English Practice",
    eyebrow: "Free English Practice",
    title: "Verb Tenses",
    subtitle: "Choose a tense to practise. Three exercises per tense, all based on real developer conversations.",
    theoryLink: "/verb-tenses",
    theoryLabel: "Read the theory first",
    exercises: (n: number) => `${n} exercises`,
  },
  es: {
    back: "← Práctica de inglés",
    eyebrow: "Práctica gratuita de inglés",
    title: "Tiempos Verbales",
    subtitle: "Elige un tiempo verbal para practicar. Tres ejercicios por tiempo, basados en conversaciones reales de developers.",
    theoryLink: "/verb-tenses",
    theoryLabel: "Leer la teoría primero",
    exercises: (n: number) => `${n} ejercicios`,
  },
} as const;

export default function VerbTensesIndexContent() {
  const { lang } = useLang();
  const C = content[lang];
  const TC = TENSE_CONTENT[lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link href="/practice" className="text-[15px] text-neutral-500 hover:text-neutral-800 transition-colors">
            {C.back}
          </Link>
          <p className="text-[rgb(255,55,1)] text-[13px] font-semibold uppercase tracking-widest mt-8 mb-3">
            {C.eyebrow}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{C.title}</h1>
          <p className="text-lg text-gray-500 mb-3">{C.subtitle}</p>
          <Link
            href={C.theoryLink}
            className="inline-block text-[14px] font-semibold text-[rgb(255,55,1)] hover:underline mb-12"
          >
            ← {C.theoryLabel}
          </Link>

          <ul className="space-y-4">
            {TENSE_ORDER.map((id) => {
              const group = TENSE_GROUPS.find((g) => g.id === id)!;
              return (
                <li key={id}>
                  <Link
                    href={`/practice/verb-tenses/${id}`}
                    className="group flex items-center justify-between border border-gray-100 rounded-2xl px-7 py-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                  >
                    <div>
                      <h2 className="text-[17px] font-semibold text-gray-900 group-hover:text-[rgb(255,55,1)] transition-colors mb-1">
                        {TC.tenseNames[id as TenseId]}
                      </h2>
                      <p className="text-[14px] text-gray-400">
                        {TC.tenseDescriptions[id as TenseId]} · {C.exercises(group.exercises.length)}
                      </p>
                    </div>
                    <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} className="shrink-0 text-gray-300 group-hover:text-[rgb(255,55,1)] transition-colors">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
