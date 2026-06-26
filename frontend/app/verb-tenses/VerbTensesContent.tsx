"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

// Developer example sentences — always in English (they are the learning content).
const TENSES = [
  {
    id: "present-simple",
    examples: [
      "She reviews pull requests every day.",
      "The API returns a 200 status on success.",
      "We deploy to production on Fridays.",
    ],
  },
  {
    id: "present-continuous",
    examples: [
      "I'm refactoring the authentication module this week.",
      "The CI pipeline is running the tests right now.",
      "We're migrating to a new database — it should be done by Friday.",
    ],
  },
  {
    id: "present-perfect",
    examples: [
      "I've added the ticket to the backlog.",
      "We've merged three PRs today.",
      "She has never used this framework before.",
    ],
  },
  {
    id: "past-simple",
    examples: [
      "She opened a pull request two hours ago.",
      "The team shipped the feature last sprint.",
      "We fixed the outage before any users noticed.",
    ],
  },
  {
    id: "past-continuous",
    examples: [
      "I was reviewing a PR when the server went down.",
      "The team was deploying the new release when the alert triggered.",
      "She was debugging the issue while the client was waiting on the call.",
    ],
  },
  {
    id: "past-perfect",
    examples: [
      "She had already merged the PR before the review was finished.",
      "The server had crashed twice before we identified the root cause.",
      "I had pushed the fix to staging before the standup started.",
    ],
  },
  {
    id: "future-simple",
    examples: [
      "Don't worry, I'll fix that bug for you.",
      "I think this approach will cause performance issues later.",
      "If you share your screen, I'll help you debug it.",
    ],
  },
  {
    id: "future-continuous",
    examples: [
      "This time next week, we will be deploying the new release.",
      "At the standup tomorrow, I will be presenting the new architecture.",
      "By 3pm, the pipeline will be running the full regression suite.",
    ],
  },
  {
    id: "future-perfect",
    examples: [
      "By Friday, we will have shipped all the features in the milestone.",
      "By the time you review this PR, I will have addressed all the comments.",
      "We will have migrated to the new database before the quarter ends.",
    ],
  },
];

export const content = {
  en: {
    back: "← Back to Blog",
    eyebrow: "Grammar guide",
    title: "English Verb Tenses for Developers",
    intro:
      "Understanding verb tenses is the difference between sounding fluent and sounding hesitant. These are the nine essential English tenses with real examples from standups, code reviews, and retrospectives.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Use past simple in standups for completed work: 'I fixed the bug yesterday.'",
      "Use present continuous for ongoing work: 'I am refactoring the auth module.'",
      "Use present perfect when the exact time does not matter: 'I have opened a PR for review.'",
      "Use past continuous for incidents: 'I was reviewing a PR when the server went down.'",
      "Use future perfect for sprint commitments: 'By Friday, we will have shipped all the features.'",
    ],
    practiceLabel: "Practice these tenses",
    practiceLink: "/practice/verb-tenses",
    practiceDesc: "Free interactive exercises to test what you've learned.",
    labelWhenToUse: "When to use it",
    labelExamples: "Developer examples",
    tenses: {
      "present-simple": {
        name: "Present Simple",
        whenToUse:
          "Use it for habits, routines, permanent states, and facts. In a dev context: describing what tools or systems do, daily processes, and technical facts.",
      },
      "present-continuous": {
        name: "Present Continuous",
        whenToUse:
          "Use it for actions happening right now or temporarily. In a dev context: what you're currently working on, what's running at this moment, or a project in progress this sprint.",
      },
      "present-perfect": {
        name: "Present Perfect",
        whenToUse:
          "Use it to connect the past to the present: recent actions, experience, or something that happened but the exact time doesn't matter. In a dev context: things you've done today, your experience with a technology, or the current state of a task.",
      },
      "past-simple": {
        name: "Past Simple",
        whenToUse:
          "Use it for completed actions at a specific point in the past. In a dev context: standup updates about yesterday, what happened in the last sprint, or what caused a bug.",
      },
      "past-continuous": {
        name: "Past Continuous",
        whenToUse:
          "Use it for actions that were in progress at a specific moment in the past, or two actions happening simultaneously. In a dev context: describing what you were working on when an incident happened, or what was running during an outage.",
      },
      "past-perfect": {
        name: "Past Perfect",
        whenToUse:
          "Use it for an action that was completed before another past action. In a dev context: explaining the sequence of events in a post-mortem, or clarifying what had already happened before a problem occurred.",
      },
      "future-simple": {
        name: "Future Simple (will)",
        whenToUse:
          "Use it for spontaneous decisions, offers, predictions, and promises. In a dev context: committing to help someone on the spot, making predictions about how code will behave, or promising a deliverable.",
      },
      "future-continuous": {
        name: "Future Continuous",
        whenToUse:
          "Use it for an action that will be in progress at a specific point in the future. In a dev context: describing what will be happening during a meeting, a deployment window, or a future sprint.",
      },
      "future-perfect": {
        name: "Future Perfect",
        whenToUse:
          "Use it for an action that will be completed before a specific point in the future. In a dev context: committing to deadlines, sprint goals, or milestone deliverables.",
      },
    },
  },
  es: {
    back: "← Volver al Blog",
    eyebrow: "Guía de gramática",
    title: "Los tiempos verbales en inglés para developers",
    intro:
      "Entender los tiempos verbales es la diferencia entre sonar fluido y sonar inseguro. Estos son los nueve tiempos esenciales del inglés con ejemplos reales de standups, code reviews y retrospectivas.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Usa el pasado simple en el standup para trabajo completado: 'I fixed the bug yesterday.'",
      "Usa el presente continuo para trabajo en curso: 'I am refactoring the auth module.'",
      "Usa el presente perfecto cuando el momento exacto no importa: 'I have opened a PR for review.'",
      "Usa el pasado continuo para incidentes: 'I was reviewing a PR when the server went down.'",
      "Usa el futuro perfecto para compromisos de sprint: 'By Friday, we will have shipped all the features.'",
    ],
    practiceLabel: "Practica estos tiempos",
    practiceLink: "/practice/verb-tenses",
    practiceDesc: "Ejercicios interactivos gratuitos para poner a prueba lo que aprendiste.",
    labelWhenToUse: "Cuándo usarlo",
    labelExamples: "Ejemplos de developers",
    tenses: {
      "present-simple": {
        name: "Presente Simple",
        whenToUse:
          "Úsalo para hábitos, rutinas, estados permanentes y hechos. En un contexto dev: describir qué hacen las herramientas o sistemas, procesos diarios y hechos técnicos.",
      },
      "present-continuous": {
        name: "Presente Continuo",
        whenToUse:
          "Úsalo para acciones que ocurren ahora mismo o de forma temporal. En un contexto dev: en qué estás trabajando en este momento, qué está corriendo ahora o un proyecto en progreso este sprint.",
      },
      "present-perfect": {
        name: "Presente Perfecto",
        whenToUse:
          "Úsalo para conectar el pasado con el presente: acciones recientes, experiencia o algo que ocurrió pero el momento exacto no importa. En un contexto dev: cosas que hiciste hoy, tu experiencia con una tecnología o el estado actual de una tarea.",
      },
      "past-simple": {
        name: "Pasado Simple",
        whenToUse:
          "Úsalo para acciones completadas en un momento específico del pasado. En un contexto dev: actualizaciones del standup sobre ayer, qué pasó en el último sprint o qué causó un bug.",
      },
      "past-continuous": {
        name: "Pasado Continuo",
        whenToUse:
          "Úsalo para acciones que estaban en progreso en un momento específico del pasado, o dos acciones que ocurrían al mismo tiempo. En un contexto dev: describir en qué estabas trabajando cuando ocurrió un incidente o qué estaba corriendo durante una caída.",
      },
      "past-perfect": {
        name: "Pasado Perfecto",
        whenToUse:
          "Úsalo para una acción que se completó antes de otra acción pasada. En un contexto dev: explicar la secuencia de eventos en un post-mortem o aclarar qué había ocurrido antes de que surgiera un problema.",
      },
      "future-simple": {
        name: "Futuro Simple (will)",
        whenToUse:
          "Úsalo para decisiones espontáneas, ofrecimientos, predicciones y promesas. En un contexto dev: comprometerte a ayudar a alguien en el momento, hacer predicciones sobre cómo se comportará el código o prometer una entrega.",
      },
      "future-continuous": {
        name: "Futuro Continuo",
        whenToUse:
          "Úsalo para una acción que estará en progreso en un momento específico del futuro. En un contexto dev: describir qué estará ocurriendo durante una reunión, una ventana de deployment o un sprint futuro.",
      },
      "future-perfect": {
        name: "Futuro Perfecto",
        whenToUse:
          "Úsalo para una acción que se habrá completado antes de un momento específico del futuro. En un contexto dev: comprometerse con fechas límite, objetivos de sprint o entregables de milestone.",
      },
    },
  },
} as const;

export default function VerbTensesContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        {/* Hero */}
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <Link href="/blog" className="inline-block text-[rgb(255,55,1)] text-[15px] font-semibold mb-6 hover:underline">
              {C.back}
            </Link>
            <p className="text-[rgb(255,55,1)] text-[15px] font-semibold uppercase tracking-widest mb-6">
              {C.eyebrow}
            </p>
            <h1 className="text-[40px] md:text-[52px] font-extrabold text-white leading-tight mb-3">
              {C.title}
            </h1>
            <p className="text-[14px] text-neutral-500 mb-6">April 21, 2026</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.intro}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-16">
          {/* Practice callout */}
          <div className="flex items-center justify-between gap-4 bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl px-7 py-5">
            <div>
              <p className="text-[15px] font-bold text-[#1a1a1a] mb-0.5">{C.practiceLabel}</p>
              <p className="text-[14px] text-neutral-500">{C.practiceDesc}</p>
            </div>
            <Link
              href={C.practiceLink}
              className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
            >
              {C.practiceLabel} →
            </Link>
          </div>

          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-8">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-neutral-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tense sections */}
          {TENSES.map((tense) => {
            const T = C.tenses[tense.id as keyof typeof C.tenses];
            return (
              <section key={tense.id} id={tense.id}>
                <h2 className="text-[28px] font-extrabold text-[#1a1a1a] mb-4">{T.name}</h2>

                <div className="mb-6">
                  <h3 className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-2">
                    {C.labelWhenToUse}
                  </h3>
                  <p className="text-[16px] text-neutral-700 leading-relaxed">{T.whenToUse}</p>
                </div>

                <div>
                  <h3 className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-3">
                    {C.labelExamples}
                  </h3>
                  <ul className="space-y-2">
                    {tense.examples.map((ex) => (
                      <li key={ex} className="flex items-start gap-3 text-[15px] text-neutral-800">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                        <span className="italic">&ldquo;{ex}&rdquo;</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-b border-neutral-100" />
              </section>
            );
          })}

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/cefr" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Guide</p>
                <p className="text-[15px] font-semibold text-neutral-900">CEFR Levels Explained for Software Developers</p>
              </Link>
              <Link href="/talking-about-code" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Guide</p>
                <p className="text-[15px] font-semibold text-neutral-900">How to Talk About Code in English</p>
              </Link>
              <Link href="/scrum" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Scrum Meetings in English</p>
              </Link>
            </div>
          </div>
          <BlogCTA />
          <BlogAuthor />
        </div>
      </main>
      <Footer />
    </>
  );
}
