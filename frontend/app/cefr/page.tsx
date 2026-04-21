import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CEFR Levels",
  description:
    "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
  alternates: { canonical: "/cefr" },
  openGraph: {
    title: "CEFR Levels — Lingua-e",
    description:
      "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
    url: "/cefr",
  },
};

const LEVELS = [
  {
    level: "A1",
    label: "Beginner",
    description: "You can introduce yourself, name your job, and handle the most basic work interactions using simple words and short sentences.",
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
    label: "Elementary",
    description: "You can report on what you did, what you're doing, and what's coming next. You can make simple requests and suggestions in everyday work situations.",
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
    label: "Intermediate",
    description: "You can handle most everyday work situations: standups, retrospectives, one-on-ones. You can express opinions, give reasons, and agree or disagree professionally.",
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
    label: "Upper Intermediate",
    description: "You can debate ideas, write documentation, negotiate, and express complex thoughts with precision. You handle nuance and manage real-time conversations with confidence.",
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
    label: "Advanced",
    description: "You can handle high-stakes, fast-moving conversations: incident calls, executive presentations. You use sophisticated grammar naturally and persuade with precision.",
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
    label: "Proficient",
    description: "You communicate with the same ease and precision as a native speaker. You understand everything you hear and read, handle any professional situation without effort, and express yourself spontaneously, fluently, and exactly.",
    color: "bg-rose-50 border-rose-200",
    badge: "bg-rose-100 text-rose-700",
    tagColor: "bg-rose-100 text-rose-800",
    topics: [],
    comingSoon: true,
  },
];

export default function CefrPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="mb-14">
            <Link href="/" className="text-[15px] text-neutral-500 hover:text-neutral-800 transition-colors">
              ← Back
            </Link>
            <h1 className="text-[42px] font-extrabold text-[#1a1a1a] mt-6 mb-4">
              CEFR Levels
            </h1>
            <p className="text-[18px] text-neutral-600 leading-relaxed max-w-2xl">
              CEFR (Common European Framework of Reference for Languages) is the international standard for measuring language ability. Every lesson in Lingua-e is mapped to a level, so you always know where you stand and what to work on next.
            </p>
          </div>

          <div className="space-y-8">
            {LEVELS.map(({ level, label, description, color, badge, tagColor, topics, comingSoon }) => (
              <div key={level} className={`rounded-2xl border-2 ${color} p-8`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-[14px] font-bold px-3 py-1 rounded-full ${badge}`}>
                    {level}
                  </span>
                  <span className="text-[20px] font-bold text-[#1a1a1a]">{label}</span>
                  {comingSoon && (
                    <span className="text-[13px] font-medium px-3 py-1 rounded-full bg-neutral-100 text-neutral-500">
                      Coming soon
                    </span>
                  )}
                </div>
                <p className="text-[16px] text-neutral-600 leading-relaxed mb-7">{description}</p>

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
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
