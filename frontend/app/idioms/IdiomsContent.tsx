"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type Idiom = {
  idiom: string;
  definition: string;
  example: string;
};

type Category = {
  id: string;
  idioms: Idiom[];
};

// All definitions and examples are in English — they are the learning content.
const CATEGORIES: Category[] = [
  {
    id: "scope-and-planning",
    idioms: [
      {
        idiom: "boil the ocean",
        definition:
          "To try to do something so large or complex that it is practically impossible. Used as a warning against over-scoping.",
        example:
          "We only have two weeks. Let's not boil the ocean — pick the three features that matter most.",
      },
      {
        idiom: "low hanging fruit",
        definition:
          "Tasks or improvements that are easy to achieve and deliver quick wins.",
        example:
          "Before we tackle the big migration, let's fix the low hanging fruit: the slow queries on the dashboard.",
      },
      {
        idiom: "bite off more than you can chew",
        definition:
          "To take on more work or responsibility than you can realistically handle.",
        example:
          "We bit off more than we could chew by committing to three new features in one sprint.",
      },
      {
        idiom: "move the goalposts",
        definition:
          "To change the requirements or criteria for success after work has already started.",
        example:
          "The client keeps moving the goalposts. We agreed on the scope two weeks ago and now they want a mobile app too.",
      },
      {
        idiom: "kick the can down the road",
        definition:
          "To postpone dealing with a problem rather than solving it now.",
        example:
          "Skipping the tech debt conversation again is just kicking the can down the road. It will be harder to fix in six months.",
      },
      {
        idiom: "reinvent the wheel",
        definition:
          "To waste time building something that already exists instead of using an existing solution.",
        example:
          "Don't reinvent the wheel — there are three well-maintained open-source libraries that already do this.",
      },
      {
        idiom: "ballpark figure",
        definition:
          "A rough estimate, not a precise number.",
        example:
          "I can't give you an exact timeline yet, but as a ballpark figure, it's probably two to three weeks of work.",
      },
      {
        idiom: "under the hood",
        definition:
          "The internal workings of a system, not visible to end users.",
        example:
          "The UI looks the same but we completely replaced the rendering engine under the hood.",
      },
    ],
  },
  {
    id: "roles-and-workload",
    idioms: [
      {
        idiom: "wear many hats",
        definition:
          "To have multiple roles or responsibilities at the same time.",
        example:
          "At a startup you often wear many hats: I'm writing code in the morning and talking to clients in the afternoon.",
      },
      {
        idiom: "pull your weight",
        definition:
          "To contribute your fair share of work to the team.",
        example:
          "The team is stretched thin right now. Everyone needs to pull their weight to hit the deadline.",
      },
      {
        idiom: "in the weeds",
        definition:
          "Deeply focused on details, or overwhelmed by the complexity of a task.",
        example:
          "I've been in the weeds on this bug all day. I might need a second pair of eyes.",
      },
      {
        idiom: "put out fires",
        definition:
          "To spend time dealing with urgent problems rather than planned work.",
        example:
          "We planned to finish the feature this week but ended up putting out fires after the production outage.",
      },
      {
        idiom: "spinning plates",
        definition:
          "Juggling many tasks or responsibilities at the same time.",
        example:
          "I'm spinning plates right now: two active PRs, an incident to investigate, and a client call in an hour.",
      },
      {
        idiom: "hit the ground running",
        definition:
          "To start a new project or role quickly and effectively, without needing time to warm up.",
        example:
          "The new engineer hit the ground running — she shipped her first feature in her second week.",
      },
      {
        idiom: "drop the ball",
        definition:
          "To fail to follow through on a responsibility or task.",
        example:
          "I dropped the ball on the code review — it sat unread for three days. Sorry about that.",
      },
    ],
  },
  {
    id: "communication-and-alignment",
    idioms: [
      {
        idiom: "on the same page",
        definition:
          "Having the same understanding or expectations about something.",
        example:
          "Before we start writing code, let's make sure we're all on the same page about the requirements.",
      },
      {
        idiom: "touch base",
        definition:
          "To make brief contact with someone to share information or check in.",
        example:
          "I'll touch base with the design team tomorrow to make sure the mockups are ready.",
      },
      {
        idiom: "circle back",
        definition:
          "To return to a topic or conversation later.",
        example:
          "That's a good point, but it's out of scope for today. Let's circle back to it in the next planning session.",
      },
      {
        idiom: "take it offline",
        definition:
          "To move a detailed or sensitive conversation out of the current meeting and handle it privately.",
        example:
          "This discussion is getting too detailed for the standup. Let's take it offline and sync after.",
      },
      {
        idiom: "in the loop",
        definition:
          "Kept informed about what is happening. The opposite is 'out of the loop'.",
        example:
          "Keep the product manager in the loop — she needs to know if the timeline shifts.",
      },
      {
        idiom: "throw it over the wall",
        definition:
          "To hand off work to another team without proper context or collaboration.",
        example:
          "The design team threw the specs over the wall the day before the sprint started. We had no time to ask questions.",
      },
      {
        idiom: "deep dive",
        definition:
          "A thorough, detailed investigation or analysis of a topic.",
        example:
          "Can we schedule a deep dive into the performance issues? I need at least an hour with the right people in the room.",
      },
      {
        idiom: "move the needle",
        definition:
          "To make a meaningful, measurable impact on a key metric or goal.",
        example:
          "We've shipped a lot of small improvements, but none of them really moved the needle on user retention.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "English Idioms Used in Tech Teams",
    subtitle:
      "Idioms are fixed expressions whose meaning cannot be guessed from the individual words. They're everywhere in English tech conversations, and not knowing them can make meetings and Slack threads confusing. This guide covers the most common ones, grouped by the situations where you'll hear them.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "'Boil the ocean' warns against trying to do something impossibly large. Use it to push back on over-scoping.",
      "'Low hanging fruit' describes easy wins that should be tackled before bigger problems.",
      "'Move the goalposts' expresses frustration when requirements change after work has started.",
      "'Under the hood' refers to internal implementation details not visible to end users.",
      "'Put out fires' describes spending time on urgent issues instead of planned work, common after incidents.",
    ],
    categories: [
      {
        id: "scope-and-planning",
        name: "Scope and planning",
        description:
          "These idioms come up when discussing project scope, timelines, estimates, and technical decisions.",
      },
      {
        id: "roles-and-workload",
        name: "Roles and workload",
        description:
          "You'll hear these when talking about responsibilities, workload, and how people are performing on the team.",
      },
      {
        id: "communication-and-alignment",
        name: "Communication and alignment",
        description:
          "Common in meetings, standups, Slack, and any situation involving coordination between people.",
      },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Expresiones idiomáticas en equipos de tech",
    subtitle:
      "Los idioms son expresiones fijas cuyo significado no se puede deducir de las palabras que las forman. Están en todas las conversaciones técnicas en inglés, y no conocerlos puede hacer que las reuniones y los mensajes de Slack sean confusos. Esta guía cubre los más comunes, agrupados por las situaciones en las que los escucharás.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "'Boil the ocean' advierte contra intentar hacer algo imposiblemente grande. Úsalo para rechazar un alcance excesivo.",
      "'Low hanging fruit' describe logros fáciles que deben atacarse antes que los problemas grandes.",
      "'Move the goalposts' expresa frustración cuando los requisitos cambian después de que el trabajo ha comenzado.",
      "'Under the hood' se refiere a los detalles de implementación interna que los usuarios finales no ven.",
      "'Put out fires' describe pasar el tiempo en problemas urgentes en lugar del trabajo planificado.",
    ],
    categories: [
      {
        id: "scope-and-planning",
        name: "Alcance y planificación",
        description:
          "Estos idioms aparecen al hablar del alcance del proyecto, plazos, estimaciones y decisiones técnicas.",
      },
      {
        id: "roles-and-workload",
        name: "Roles y carga de trabajo",
        description:
          "Los escucharás al hablar de responsabilidades, carga de trabajo y el rendimiento de las personas en el equipo.",
      },
      {
        id: "communication-and-alignment",
        name: "Comunicación y alineación",
        description:
          "Comunes en reuniones, standups, Slack y cualquier situación que implique coordinación entre personas.",
      },
    ],
  },
} as const;

export default function IdiomsContent() {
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
                  {shared.idioms.map((item) => (
                    <div
                      key={item.idiom}
                      className="border border-gray-100 rounded-2xl p-6"
                    >
                      <p className="text-[20px] font-extrabold text-[#1a1a1a] mb-3 italic">
                        &ldquo;{item.idiom}&rdquo;
                      </p>
                      <p className="text-[15px] text-neutral-700 mb-4">
                        {item.definition}
                      </p>
                      <p className="text-[15px] text-neutral-500 italic border-l-4 border-[rgb(255,55,1)] pl-4">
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
              <p className="text-[15px] font-bold text-white mb-1">Practice these idioms for free</p>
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
              <Link href="/coding-acronyms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Coding Acronyms Every Developer Should Know</p>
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
