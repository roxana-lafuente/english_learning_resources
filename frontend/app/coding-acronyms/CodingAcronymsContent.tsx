"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type Acronym = {
  acronym: string;
  expansion: string;
  example: string;
};

type Category = {
  id: string;
  acronyms: Acronym[];
};

// Acronym expansions and examples are always in English.
const CATEGORIES: Category[] = [
  {
    id: "code-review",
    acronyms: [
      {
        acronym: "LGTM",
        expansion: "Looks Good To Me",
        example: "The logic is solid and tests pass. LGTM, merging.",
      },
      {
        acronym: "WIP",
        expansion: "Work In Progress",
        example: "WIP: don't merge yet, I'm still refactoring the auth flow.",
      },
      {
        acronym: "NIT",
        expansion: "Nitpick",
        example: "NIT: rename this variable to something more descriptive.",
      },
      {
        acronym: "RFC",
        expansion: "Request For Comments",
        example: "RFC: I'm proposing we move to a monorepo. Feedback welcome.",
      },
      {
        acronym: "ACK",
        expansion: "Acknowledged",
        example: "ACK. I'll address those comments before re-requesting review.",
      },
      {
        acronym: "NACK",
        expansion: "Negative Acknowledgement",
        example: "NACK. This approach will break backward compatibility.",
      },
    ],
  },
  {
    id: "chat-communication",
    acronyms: [
      {
        acronym: "AFK",
        expansion: "Away From Keyboard",
        example: "AFK for 30 minutes, grabbing lunch. Back at 2pm.",
      },
      {
        acronym: "OOO",
        expansion: "Out Of Office",
        example: "I'm OOO next Friday. Ping Carlos if anything is urgent.",
      },
      {
        acronym: "BRB",
        expansion: "Be Right Back",
        example: "BRB, joining the standup.",
      },
      {
        acronym: "FYI",
        expansion: "For Your Information",
        example: "FYI: the staging deployment is currently down for maintenance.",
      },
      {
        acronym: "BTW",
        expansion: "By The Way",
        example: "BTW, the API endpoint changed. Make sure to update your .env.",
      },
      {
        acronym: "ASAP",
        expansion: "As Soon As Possible",
        example: "Can you review this PR ASAP? We need to deploy before EOD.",
      },
      {
        acronym: "TBH",
        expansion: "To Be Honest",
        example: "TBH, I think this solution adds more complexity than it removes.",
      },
      {
        acronym: "IMO",
        expansion: "In My Opinion",
        example: "IMO we should start with a simple REST endpoint before adding GraphQL.",
      },
      {
        acronym: "IMHO",
        expansion: "In My Humble Opinion",
        example: "IMHO the current architecture is already hard to reason about.",
      },
      {
        acronym: "AFAIK",
        expansion: "As Far As I Know",
        example: "AFAIK the rate limit is 100 requests per minute, but double-check the docs.",
      },
      {
        acronym: "IIRC",
        expansion: "If I Recall Correctly",
        example: "IIRC we disabled that feature flag in production last quarter.",
      },
      {
        acronym: "FWIW",
        expansion: "For What It's Worth",
        example: "FWIW, I tried that approach last year and it caused flaky tests.",
      },
      {
        acronym: "TL;DR",
        expansion: "Too Long; Didn't Read",
        example: "TL;DR: the migration failed because of a missing index on the users table.",
      },
      {
        acronym: "YMMV",
        expansion: "Your Mileage May Vary",
        example: "This config works for me locally, but YMMV depending on your OS.",
      },
      {
        acronym: "DM",
        expansion: "Direct Message",
        example: "DM me the credentials — don't post them in the channel.",
      },
    ],
  },
  {
    id: "project-planning",
    acronyms: [
      {
        acronym: "ETA",
        expansion: "Estimated Time of Arrival",
        example: "What's the ETA on the hotfix? The client is waiting.",
      },
      {
        acronym: "TBD",
        expansion: "To Be Determined",
        example: "The release date is TBD — we're waiting on QA sign-off.",
      },
      {
        acronym: "POC",
        expansion: "Proof Of Concept",
        example: "Let's build a POC before we commit to this architecture.",
      },
      {
        acronym: "MVP",
        expansion: "Minimum Viable Product",
        example: "The MVP just needs login, a dashboard, and export. No notifications yet.",
      },
      {
        acronym: "EOD",
        expansion: "End Of Day",
        example: "Can you push the fix to staging by EOD?",
      },
      {
        acronym: "EOW",
        expansion: "End Of Week",
        example: "The design review needs to be done by EOW.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "Coding acronyms in English: LGTM, WIP, PR and more",
    subtitle:
      "A practical reference of the most common acronyms used in software teams, from code reviews to standups. Learn what they mean and how to use them naturally in English.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "LGTM (Looks Good To Me) is the standard approval signal in a code review.",
      "WIP (Work In Progress) marks a pull request that is not ready to review or merge.",
      "NIT signals a minor, optional comment that will never block a merge.",
      "ETA in a software team means 'When will this be ready?' not a travel arrival time.",
      "AFAIK and IIRC both soften a statement when you are not 100% sure about the facts.",
    ],
    categories: [
      {
        id: "code-review",
        name: "Code reviews",
        description:
          "These acronyms appear constantly in pull request comments, commit messages, and review tools like GitHub and GitLab.",
        labelExpansion: "Expansion",
        labelExample: "Example",
      },
      {
        id: "chat-communication",
        name: "Chat and communication",
        description:
          "You'll see these in Slack, Teams, and any async written communication within a software team.",
        labelExpansion: "Expansion",
        labelExample: "Example",
      },
      {
        id: "project-planning",
        name: "Project and planning",
        description:
          "Common in standups, tickets, and project management conversations.",
        labelExpansion: "Expansion",
        labelExample: "Example",
      },
    ],
    labelExpansion: "Stands for",
    labelExample: "Example",
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Siglas de programación que todo developer debería conocer",
    subtitle:
      "Una referencia práctica de las siglas más usadas en equipos de software, desde code reviews hasta standups. Aprende qué significan y cómo usarlas con naturalidad en inglés.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "LGTM (Looks Good To Me) es la señal estándar de aprobación en un code review.",
      "WIP (Work In Progress) marca un pull request que todavía no está listo para revisar o mergear.",
      "NIT señala un comentario menor y opcional que nunca bloqueará un merge.",
      "ETA en un equipo de software significa 'para cuándo estará listo esto', no una hora de llegada.",
      "AFAIK e IIRC sirven para suavizar una afirmación cuando no estás 100% seguro de los datos.",
    ],
    categories: [
      {
        id: "code-review",
        name: "Code reviews",
        description:
          "Estas siglas aparecen constantemente en comentarios de pull requests, mensajes de commit y herramientas de revisión como GitHub y GitLab.",
        labelExpansion: "Significado",
        labelExample: "Ejemplo",
      },
      {
        id: "chat-communication",
        name: "Chat y comunicación",
        description:
          "Las verás en Slack, Teams y cualquier comunicación escrita asíncrona dentro de un equipo de software.",
        labelExpansion: "Significado",
        labelExample: "Ejemplo",
      },
      {
        id: "project-planning",
        name: "Proyecto y planificación",
        description:
          "Comunes en standups, tickets y conversaciones de gestión de proyectos.",
        labelExpansion: "Significado",
        labelExample: "Ejemplo",
      },
    ],
    labelExpansion: "Significa",
    labelExample: "Ejemplo",
  },
} as const;

export default function CodingAcronymsContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="bg-[#1a1a1a] py-24 px-6">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-block text-[rgb(255,55,1)] text-[15px] font-semibold mb-6 hover:underline"
            >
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
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-24">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 !mt-0 !mb-0">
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

          {C.categories.map((cat, i) => {
            const shared = CATEGORIES[i];
            return (
              <section key={cat.id} id={cat.id}>
                <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-3">
                  {cat.name}
                </h2>
                <p className="text-[17px] text-neutral-500 leading-relaxed mb-10">
                  {cat.description}
                </p>

                <div className="space-y-6">
                  {shared.acronyms.map((item) => (
                    <div
                      key={item.acronym}
                      className="border border-gray-100 rounded-2xl p-6"
                    >
                      <div className="flex flex-wrap items-baseline gap-3 mb-3">
                        <span className="text-[22px] font-extrabold text-[#1a1a1a]">
                          {item.acronym}
                        </span>
                        <span className="text-[15px] font-semibold text-[rgb(255,55,1)]">
                          {item.expansion}
                        </span>
                      </div>
                      <p className="text-[15px] text-neutral-500 italic">
                        &ldquo;{item.example}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          <div className="rounded-2xl bg-neutral-800 border border-neutral-700 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16">
            <div className="flex-1">
              <p className="text-[15px] font-bold text-white mb-1">Practice these acronyms for free</p>
              <p className="text-[14px] text-neutral-400">Interactive exercises with real developer scenarios. No account required.</p>
            </div>
            <Link href="/practice" className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors whitespace-nowrap">
              Start free practice →
            </Link>
          </div>

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/phrasal-verbs" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Phrasal Verbs for Developers</p>
              </Link>
              <Link href="/idioms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">English Idioms Used in Tech Teams</p>
              </Link>
              <Link href="/ai-vocabulary" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">AI Vocabulary Every Developer Should Know</p>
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
