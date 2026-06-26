"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

const LEVELS = [
  {
    level: "A1",
    color: "bg-emerald-50 border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    tagColor: "bg-emerald-100 text-emerald-800",
    topics: [
      {
        name: "Greetings and Introductions",
        grammar: ["present simple", "verb to be", "subject & object pronouns", "possessive adjectives", "articles", "basic contractions"],
      },
      {
        name: "Talking about your work",
        grammar: ["singular/plural nouns", "basic adjectives", "this / that / these / those"],
      },
      {
        name: "Asking basic information",
        grammar: ["what / where questions", "yes/no questions", "basic question structure"],
      },
      {
        name: "Daily standup",
        grammar: ["there is / there are", "basic prepositions: in, on, at", "core verbs: work, do, make, fix"],
      },
    ],
  },
  {
    level: "A2",
    color: "bg-sky-50 border-sky-200",
    badge: "bg-sky-100 text-sky-700",
    tagColor: "bg-sky-100 text-sky-800",
    topics: [
      {
        name: "Daily standup",
        grammar: ["past simple", "present continuous", "going to (future plans)", "sequencing: then / after", "connectors: and, but, because, so"],
      },
      {
        name: "Talking about your work",
        grammar: ["countable/uncountable nouns", "adverbs of frequency", "a lot of / much / many"],
      },
      {
        name: "Making suggestions",
        grammar: ["comparatives and superlatives", "some / any", "how about / why don't we"],
      },
      {
        name: "Asking basic information",
        grammar: ["can (requests/permission)", "could (polite requests)", "question forms with do / does / did"],
      },
    ],
  },
  {
    level: "B1",
    color: "bg-yellow-50 border-yellow-200",
    badge: "bg-yellow-100 text-yellow-700",
    tagColor: "bg-yellow-100 text-yellow-800",
    topics: [
      {
        name: "Daily standup",
        grammar: ["present perfect", "will (future simple)", "first conditional", "already / yet / just"],
      },
      {
        name: "Sprint review",
        grammar: ["describing outcomes", "past vs present comparison", "basic passive voice"],
      },
      {
        name: "Retrospective",
        grammar: ["describing problems", "making suggestions", "giving reasons", "should / could"],
      },
      {
        name: "1:1 with manager",
        grammar: ["gerunds and infinitives", "relative clauses: who / which / that", "modals: should, might, have to, must", "connectors: although, however, because", "reflexive pronouns", "basic reported speech"],
      },
    ],
  },
  {
    level: "B2",
    color: "bg-orange-50 border-orange-200",
    badge: "bg-orange-100 text-orange-700",
    tagColor: "bg-orange-100 text-orange-800",
    topics: [
      {
        name: "Code review discussion",
        grammar: ["expressing advantages/disadvantages", "linking words: however, therefore, moreover", "non-defining relative clauses", "emphasis structures"],
      },
      {
        name: "Pair programming session",
        grammar: ["real-time instructions", "clarifying misunderstandings", "interrupting politely", "phrasal verbs"],
      },
      {
        name: "Backlog grooming",
        grammar: ["speculating", "modal verbs for possibility", "discussing edge cases"],
      },
      {
        name: "1:1 with manager",
        grammar: ["negotiating", "present perfect continuous", "past perfect", "reported speech", "modal verbs for deduction: must, might, can't", "softening language"],
      },
      {
        name: "Retrospective",
        grammar: ["second conditional", "hypotheticals", "cause and effect language"],
      },
      {
        name: "Technical writing",
        grammar: ["passive voice", "formal register", "nominalization", "structured sentences"],
      },
    ],
  },
  {
    level: "C1",
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    tagColor: "bg-purple-100 text-purple-800",
    topics: [
      {
        name: "Incident response meeting",
        grammar: ["cleft sentences: it is / what", "advanced reported speech", "discourse markers", "hedging: might, tends to, appears to", "inversion for emphasis", "ellipsis and substitution"],
      },
      {
        name: "Presenting to stakeholders",
        grammar: ["third and mixed conditionals", "advanced passive forms", "rhetorical structures", "parallelism", "emphasis and contrast", "inversion (formal)"],
      },
    ],
  },
  {
    level: "C2",
    color: "bg-rose-50 border-rose-200",
    badge: "bg-rose-100 text-rose-700",
    tagColor: "bg-rose-100 text-rose-800",
    topics: [],
    comingSoon: true,
  },
];

export const content = {
  en: {
    back: "← Back",
    title: "What is CEFR? English levels A1 to C2 for developers",
    intro:
      "CEFR (Common European Framework of Reference for Languages) is the international standard for measuring language ability. Every lesson in Lingua-e is mapped to a level, so you always know where you stand and what to work on next.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "CEFR has six levels: A1 and A2 (beginner), B1 and B2 (intermediate), C1 and C2 (advanced).",
      "For a remote job with mostly written communication (Slack, PRs), B1 is enough.",
      "For daily spoken English in standups and code reviews, B2 is the practical minimum.",
      "For FAANG or roles presenting to stakeholders, you need strong B2 to C1.",
      "Every lesson in Lingua-e is mapped to a CEFR level and a specific developer topic.",
    ],
    comingSoon: "Coming soon",
    levels: {
      A1: { label: "Beginner", description: "You can introduce yourself, name your job, and handle the most basic work interactions using simple words and short sentences." },
      A2: { label: "Elementary", description: "You can report on what you did, what you're doing, and what's coming next. You can make simple requests and suggestions in everyday work situations." },
      B1: { label: "Intermediate", description: "You can handle most everyday work situations: standups, retrospectives, one-on-ones. You can express opinions, give reasons, and agree or disagree professionally." },
      B2: { label: "Upper Intermediate", description: "You can debate ideas, write documentation, negotiate, and express complex thoughts with precision. You handle nuance and manage real-time conversations with confidence." },
      C1: { label: "Advanced", description: "You can handle high-stakes, fast-moving conversations: incident calls, executive presentations. You use sophisticated grammar naturally and persuade with precision." },
      C2: { label: "Proficient", description: "You communicate with the same ease and precision as a native speaker. You understand everything you hear and read, handle any professional situation without effort, and express yourself spontaneously, fluently, and exactly." },
    },
  },
  es: {
    back: "← Volver",
    title: "Niveles CEFR",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "El CEFR tiene seis niveles: A1 y A2 (principiante), B1 y B2 (intermedio), C1 y C2 (avanzado).",
      "Para un trabajo remoto con comunicación mayormente escrita (Slack, PRs), el B1 es suficiente.",
      "Para el inglés hablado diario en standups y code reviews, el B2 es el mínimo práctico.",
      "Para FAANG o roles con presentaciones a stakeholders, necesitas un B2 alto o C1.",
      "Cada lección en Lingua-e está mapeada a un nivel CEFR y a un tema específico de developer.",
    ],
    intro:
      "El CEFR (Marco Común Europeo de Referencia para las Lenguas) es el estándar internacional para medir el nivel de idioma. Cada lección en Lingua-e está mapeada a un nivel, para que siempre sepas dónde estás y en qué trabajar a continuación.",
    comingSoon: "Próximamente",
    levels: {
      A1: { label: "Principiante", description: "Puedes presentarte, nombrar tu trabajo y manejar las interacciones laborales más básicas usando palabras simples y oraciones cortas." },
      A2: { label: "Elemental", description: "Puedes informar sobre lo que hiciste, lo que estás haciendo y lo que viene después. Puedes hacer solicitudes y sugerencias simples en situaciones laborales cotidianas." },
      B1: { label: "Intermedio", description: "Puedes manejar la mayoría de las situaciones laborales del día a día: standups, retrospectivas, one-on-ones. Puedes expresar opiniones, dar razones y estar de acuerdo o en desacuerdo de forma profesional." },
      B2: { label: "Intermedio Alto", description: "Puedes debatir ideas, escribir documentación, negociar y expresar pensamientos complejos con precisión. Manejas los matices y gestionas conversaciones en tiempo real con confianza." },
      C1: { label: "Avanzado", description: "Puedes manejar conversaciones de alto riesgo y ritmo rápido: llamadas de incidentes, presentaciones ejecutivas. Usas gramática sofisticada de forma natural y persuades con precisión." },
      C2: { label: "Competente", description: "Te comunicas con la misma facilidad y precisión que un hablante nativo. Entiendes todo lo que escuchas y lees, manejas cualquier situación profesional sin esfuerzo y te expresas de forma espontánea, fluida y exacta." },
    },
  },
} as const;

export default function CefrContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="mb-14">
            <Link href="/blog" className="text-[15px] text-neutral-500 hover:text-neutral-800 transition-colors">
              {C.back}
            </Link>
            <h1 className="text-[42px] font-extrabold text-[#1a1a1a] mt-6 mb-2">
              {C.title}
            </h1>
            <p className="text-[14px] text-neutral-400 mb-4">April 21, 2026</p>
            <p className="text-[18px] text-neutral-600 leading-relaxed max-w-2xl">
              {C.intro}
            </p>
          </div>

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

          <div className="space-y-8">
            {LEVELS.map(({ level, color, badge, tagColor, topics, comingSoon }) => {
              const levelData = C.levels[level as keyof typeof C.levels];
              return (
                <div key={level} className={`rounded-2xl border-2 ${color} p-8`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`text-[14px] font-bold px-3 py-1 rounded-full ${badge}`}>
                      {level}
                    </span>
                    <span className="text-[20px] font-bold text-[#1a1a1a]">{levelData.label}</span>
                    {comingSoon && (
                      <span className="text-[13px] font-medium px-3 py-1 rounded-full bg-neutral-100 text-neutral-500">
                        {C.comingSoon}
                      </span>
                    )}
                  </div>
                  <p className="text-[16px] text-neutral-600 leading-relaxed mb-7">{levelData.description}</p>

                  {topics.length > 0 && (
                    <div className="space-y-5">
                      {topics.map((topic) => (
                        <div key={topic.name}>
                          <p className="text-[15px] font-semibold text-[#1a1a1a] mb-2">{topic.name}</p>
                          <div className="flex flex-wrap gap-2">
                            {topic.grammar.map((g) => (
                              <span key={g} className={`text-[13px] px-2.5 py-1 rounded-full ${tagColor}`}>
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-16 rounded-2xl bg-[rgb(255,239,234)] border border-[rgb(255,200,180)] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="text-[15px] font-bold text-[#1a1a1a] mb-1">Not sure what level you are?</p>
              <p className="text-[14px] text-neutral-600">Take the free English level test built for software developers. 10 questions, instant result.</p>
            </div>
            <Link href="/english-for-developers-level-test" className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors whitespace-nowrap">
              Take the free test →
            </Link>
          </div>

          <div className="mt-16 border-t border-neutral-200 pt-12">
            <h2 className="text-[20px] font-bold text-[#1a1a1a] mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/verb-tenses" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Grammar</p>
                <p className="text-[15px] font-semibold text-[#1a1a1a]">English Verb Tenses for Developers</p>
              </Link>
              <Link href="/scrum" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-[#1a1a1a]">Scrum Meetings in English</p>
              </Link>
              <Link href="/talking-about-code" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Guide</p>
                <p className="text-[15px] font-semibold text-[#1a1a1a]">How to Talk About Code in English</p>
              </Link>
            </div>
          </div>
          <div className="mt-16">
            <BlogCTA />
            <BlogAuthor />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
