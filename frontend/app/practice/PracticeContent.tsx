"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";

type Exercise = {
  id: string;
  sentence: string;
  options: readonly [string, string, string, string];
  correct: 0 | 1 | 2 | 3;
};

type TenseGroup = {
  id: string;
  exercises: Exercise[];
};

// Sentences are always in English — they are the content being practiced.
const TENSE_GROUPS: TenseGroup[] = [
  {
    id: "present-simple",
    exercises: [
      {
        id: "ps-1",
        sentence: "Every morning, the team ___ a standup meeting.",
        options: ["has", "have", "is having", "had"],
        correct: 0,
      },
      {
        id: "ps-2",
        sentence: "She ___ code reviews before merging any PR.",
        options: ["always does", "always do", "is always doing", "always did"],
        correct: 0,
      },
      {
        id: "ps-3",
        sentence: "The API ___ a JSON object on success.",
        options: ["returns", "return", "is returning", "returned"],
        correct: 0,
      },
    ],
  },
  {
    id: "present-continuous",
    exercises: [
      {
        id: "pc-1",
        sentence: "We ___ the authentication module this week.",
        options: ["are refactoring", "refactor", "refactored", "have refactored"],
        correct: 0,
      },
      {
        id: "pc-2",
        sentence: "I ___ on the bug you reported — I should have a fix soon.",
        options: ["am working", "work", "worked", "have worked"],
        correct: 0,
      },
      {
        id: "pc-3",
        sentence: "The CI pipeline ___ the tests right now.",
        options: ["is running", "runs", "ran", "has run"],
        correct: 0,
      },
    ],
  },
  {
    id: "present-perfect",
    exercises: [
      {
        id: "pp-1",
        sentence: "I ___ the ticket to the backlog.",
        options: ["have added", "added", "am adding", "add"],
        correct: 0,
      },
      {
        id: "pp-2",
        sentence: "We ___ three PRs today and there are two more to review.",
        options: ["have merged", "merged", "are merging", "merge"],
        correct: 0,
      },
      {
        id: "pp-3",
        sentence: "She ___ this framework before, so onboarding will be quick.",
        options: ["has used", "used", "is using", "uses"],
        correct: 0,
      },
    ],
  },
  {
    id: "past-simple",
    exercises: [
      {
        id: "past-1",
        sentence: "The team ___ the feature last sprint.",
        options: ["shipped", "ships", "is shipping", "has shipped"],
        correct: 0,
      },
      {
        id: "past-2",
        sentence: "She ___ a pull request two hours ago.",
        options: ["opened", "opens", "is opening", "has opened"],
        correct: 0,
      },
      {
        id: "past-3",
        sentence: "We ___ the outage before any users noticed.",
        options: ["fixed", "fix", "are fixing", "have fixed"],
        correct: 0,
      },
    ],
  },
  {
    id: "past-continuous",
    exercises: [
      {
        id: "pcont-1",
        sentence: "I ___ the authentication module when the production alert fired.",
        options: ["was refactoring", "refactored", "am refactoring", "have refactored"],
        correct: 0,
      },
      {
        id: "pcont-2",
        sentence: "The server ___ correctly when we noticed the memory leak.",
        options: ["was not responding", "did not respond", "is not responding", "has not responded"],
        correct: 0,
      },
      {
        id: "pcont-3",
        sentence: "While she ___ the code review, the CI pipeline failed.",
        options: ["was doing", "did", "is doing", "has done"],
        correct: 0,
      },
    ],
  },
  {
    id: "past-perfect",
    exercises: [
      {
        id: "pperf-1",
        sentence: "She ___ the PR before the code review was even scheduled.",
        options: ["had already merged", "already merged", "has already merged", "was already merging"],
        correct: 0,
      },
      {
        id: "pperf-2",
        sentence: "The server ___ twice before we identified the root cause.",
        options: ["had crashed", "crashed", "has crashed", "was crashing"],
        correct: 0,
      },
      {
        id: "pperf-3",
        sentence: "I ___ the fix to staging before the standup started.",
        options: ["had pushed", "pushed", "have pushed", "was pushing"],
        correct: 0,
      },
    ],
  },
  {
    id: "future-simple",
    exercises: [
      {
        id: "fs-1",
        sentence: "Don't worry, I ___ fix that bug for you.",
        options: ["will", "am going to", "would", "should"],
        correct: 0,
      },
      {
        id: "fs-2",
        sentence: "I think this approach ___ cause performance issues later.",
        options: ["will", "is going to", "would", "shall"],
        correct: 0,
      },
      {
        id: "fs-3",
        sentence: "If you share your screen, I ___ help you debug it.",
        options: ["will", "am going to", "would", "should"],
        correct: 0,
      },
    ],
  },
  {
    id: "future-continuous",
    exercises: [
      {
        id: "fc-1",
        sentence: "This time next week, we ___ the new release.",
        options: ["will be deploying", "will deploy", "are deploying", "deploy"],
        correct: 0,
      },
      {
        id: "fc-2",
        sentence: "At the standup tomorrow, I ___ the new architecture.",
        options: ["will be presenting", "will present", "am presenting", "present"],
        correct: 0,
      },
      {
        id: "fc-3",
        sentence: "By 3pm, the pipeline ___ the full regression suite.",
        options: ["will be running", "will run", "is running", "runs"],
        correct: 0,
      },
    ],
  },
  {
    id: "future-perfect",
    exercises: [
      {
        id: "fp-1",
        sentence: "By Friday, we ___ all the features in the milestone.",
        options: ["will have shipped", "will ship", "are shipping", "have shipped"],
        correct: 0,
      },
      {
        id: "fp-2",
        sentence: "By the time you review this PR, I ___ all the comments.",
        options: ["will have addressed", "will address", "am addressing", "have addressed"],
        correct: 0,
      },
      {
        id: "fp-3",
        sentence: "We ___ to the new database before the quarter ends.",
        options: ["will have migrated", "will migrate", "are migrating", "have migrated"],
        correct: 0,
      },
    ],
  },
];

const content = {
  en: {
    eyebrow: "Free English Practice",
    title: "Verb Tenses Practice",
    subtitle:
      "Choose the correct verb form for each sentence. All examples come from real developer conversations.",
    theoryLink: "/verb-tenses",
    theoryLabel: "Read the theory first",
    score: (correct: number, total: number) => `${correct} / ${total} correct`,
    labelCorrect: "Correct!",
    labelWrong: "Not quite — the correct answer is highlighted.",
    resetLabel: "Try again",
    tenseNames: {
      "present-simple": "Present Simple",
      "present-continuous": "Present Continuous",
      "present-perfect": "Present Perfect",
      "past-simple": "Past Simple",
      "past-continuous": "Past Continuous",
      "past-perfect": "Past Perfect",
      "future-simple": "Future Simple",
      "future-continuous": "Future Continuous",
      "future-perfect": "Future Perfect",
    },
  },
  es: {
    eyebrow: "Práctica gratuita de inglés",
    title: "Practica los tiempos verbales",
    subtitle:
      "Elige la forma verbal correcta para cada oración. Todos los ejemplos vienen de conversaciones reales de developers.",
    theoryLink: "/verb-tenses",
    theoryLabel: "Leer la teoría primero",
    score: (correct: number, total: number) => `${correct} / ${total} correctas`,
    labelCorrect: "¡Correcto!",
    labelWrong: "No exactamente — la respuesta correcta está marcada.",
    resetLabel: "Intentar de nuevo",
    tenseNames: {
      "present-simple": "Presente Simple",
      "present-continuous": "Presente Continuo",
      "present-perfect": "Presente Perfecto",
      "past-simple": "Pasado Simple",
      "past-continuous": "Pasado Continuo",
      "past-perfect": "Pasado Perfecto",
      "future-simple": "Futuro Simple",
      "future-continuous": "Futuro Continuo",
      "future-perfect": "Futuro Perfecto",
    },
  },
} as const;

export default function PracticeContent() {
  const { lang } = useLang();
  const C = content[lang];

  const allExercises = TENSE_GROUPS.flatMap((g) => g.exercises);
  const total = allExercises.length;

  const [answers, setAnswers] = useState<Record<string, number>>({});

  function handleAnswer(exerciseId: string, optionIndex: number) {
    if (exerciseId in answers) return;
    setAnswers((prev) => ({ ...prev, [exerciseId]: optionIndex }));
  }

  function reset() {
    setAnswers({});
  }

  const answeredCount = Object.keys(answers).length;
  const correctCount = allExercises.filter(
    (ex) => answers[ex.id] === ex.correct
  ).length;

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        {/* Hero */}
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              {C.eyebrow}
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight mb-6">
              {C.title}
            </h1>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl mb-8">
              {C.subtitle}
            </p>
            <Link
              href={C.theoryLink}
              className="inline-block border border-neutral-600 text-neutral-300 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] transition-colors text-[15px] font-semibold px-5 py-2.5 rounded-full"
            >
              ← {C.theoryLabel}
            </Link>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-20">
          {/* Score banner — shows once all answered */}
          {answeredCount === total && (
            <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl px-7 py-5 flex items-center justify-between gap-4">
              <p className="text-[17px] font-bold text-[#1a1a1a]">
                {C.score(correctCount, total)}
              </p>
              <button
                onClick={reset}
                className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
              >
                {C.resetLabel}
              </button>
            </div>
          )}

          {TENSE_GROUPS.map((group) => (
            <section key={group.id}>
              <h2 className="text-[22px] font-extrabold text-[#1a1a1a] mb-8 pb-3 border-b-2 border-[rgb(255,55,1)]">
                {C.tenseNames[group.id as keyof typeof C.tenseNames]}
              </h2>
              <div className="space-y-8">
                {group.exercises.map((ex) => {
                  const answered = ex.id in answers;
                  const selected = answers[ex.id];
                  const isCorrect = answered && selected === ex.correct;

                  const [before, after] = ex.sentence.split("___");

                  return (
                    <div key={ex.id}>
                      <p className="text-[16px] text-neutral-800 mb-4 leading-relaxed">
                        {before}
                        <span className={`font-bold px-1 rounded ${
                          answered
                            ? isCorrect
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-600"
                            : "bg-neutral-100 text-neutral-400"
                        }`}>
                          {answered ? ex.options[selected] : "___"}
                        </span>
                        {after}
                      </p>

                      <div className="grid grid-cols-2 gap-2">
                        {ex.options.map((opt, i) => {
                          let style =
                            "border border-neutral-200 text-neutral-700 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)] cursor-pointer";
                          if (answered) {
                            if (i === ex.correct) {
                              style = "border-2 border-emerald-500 bg-emerald-50 text-emerald-700 font-semibold cursor-default";
                            } else if (i === selected && !isCorrect) {
                              style = "border-2 border-red-400 bg-red-50 text-red-600 cursor-default";
                            } else {
                              style = "border border-neutral-100 text-neutral-400 cursor-default";
                            }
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
                        <p className={`mt-2 text-[13px] font-semibold ${isCorrect ? "text-emerald-600" : "text-red-500"}`}>
                          {isCorrect ? C.labelCorrect : C.labelWrong}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          <BlogCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
