"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type PhrasalVerb = {
  verb: string;
  definition: string;
  example: string;
};

type Category = {
  id: string;
  verbs: PhrasalVerb[];
};

// All definitions and examples are in English — they are the learning content.
const CATEGORIES: Category[] = [
  {
    id: "code-and-development",
    verbs: [
      {
        verb: "set up",
        definition: "To install and configure something so it is ready to use.",
        example: "Can you set up the local environment before the new developer starts on Monday?",
      },
      {
        verb: "roll back",
        definition: "To revert a deployment or change to a previous working version.",
        example: "The release broke the checkout flow, so we had to roll back to last week's build.",
      },
      {
        verb: "check in",
        definition: "To commit or push code to a shared repository.",
        example: "Make sure you check in your changes before the end of the day.",
      },
      {
        verb: "pull in",
        definition: "To include or incorporate a dependency, branch, or change.",
        example: "I pulled in the latest changes from main before opening the PR.",
      },
      {
        verb: "spin up",
        definition: "To start or launch an instance, service, or environment.",
        example: "We can spin up a new staging environment for the client demo.",
      },
      {
        verb: "tear down",
        definition: "To shut down and remove an environment or infrastructure.",
        example: "Remember to tear down the test cluster when you're done — it costs money to run.",
      },
      {
        verb: "hook up",
        definition: "To connect two systems, services, or components together.",
        example: "I need to hook up the frontend to the new API endpoint.",
      },
      {
        verb: "wire up",
        definition: "To connect the parts of a system so they work together.",
        example: "The components are ready — I just need to wire up the state management.",
      },
      {
        verb: "break down",
        definition: "To split something complex into smaller, simpler parts.",
        example: "Let's break down this epic into smaller stories before sprint planning.",
      },
      {
        verb: "wrap up",
        definition: "To finish or bring something to a close.",
        example: "I'm wrapping up the refactor today. The PR should be ready for review by 3pm.",
      },
    ],
  },
  {
    id: "collaboration-and-review",
    verbs: [
      {
        verb: "hand off",
        definition: "To transfer responsibility for a task or project to someone else.",
        example: "She's handing off the feature to the backend team now that the API is done.",
      },
      {
        verb: "pick up",
        definition: "To take on a task or continue work that someone else left.",
        example: "Can someone pick up this ticket? The original dev is out this week.",
      },
      {
        verb: "sign off",
        definition: "To give formal approval for something to proceed.",
        example: "We need the product manager to sign off before we deploy to production.",
      },
      {
        verb: "follow up",
        definition: "To check on the progress of something or take further action after an initial step.",
        example: "I sent the question to the client on Tuesday — I'll follow up if I don't hear back by Friday.",
      },
      {
        verb: "bring up",
        definition: "To mention or raise a topic in a conversation or meeting.",
        example: "I'll bring up the performance issue at the retrospective.",
      },
      {
        verb: "point out",
        definition: "To draw attention to something, often a problem or detail.",
        example: "The reviewer pointed out that the function has no error handling.",
      },
      {
        verb: "look into",
        definition: "To investigate or research something.",
        example: "I'll look into why the tests are failing on the CI server.",
      },
      {
        verb: "go over",
        definition: "To review or examine something carefully.",
        example: "Let's go over the requirements one more time before we start building.",
      },
      {
        verb: "walk through",
        definition: "To explain something step by step.",
        example: "Can you walk me through how the authentication flow works?",
      },
      {
        verb: "reach out",
        definition: "To contact someone, especially to ask for help or information.",
        example: "If you're blocked, reach out to the platform team — they own that service.",
      },
    ],
  },
  {
    id: "projects-and-progress",
    verbs: [
      {
        verb: "kick off",
        definition: "To start a project, sprint, or meeting.",
        example: "We're kicking off the new sprint on Monday with a planning session.",
      },
      {
        verb: "ship out",
        definition: "To release or deploy a feature to users.",
        example: "The team is aiming to ship out the new onboarding flow before the end of the quarter.",
      },
      {
        verb: "push back",
        definition: "To resist or delay something, or to disagree with a decision.",
        example: "The engineering team pushed back on the timeline — two weeks is not enough for this feature.",
      },
      {
        verb: "fall behind",
        definition: "To make slower progress than expected.",
        example: "We've fallen behind on the backlog since two developers were out sick.",
      },
      {
        verb: "catch up",
        definition: "To reach the expected level after falling behind.",
        example: "We'll need to catch up this sprint to hit the milestone.",
      },
      {
        verb: "put off",
        definition: "To postpone or delay something.",
        example: "We put off the migration until we have a proper rollback plan.",
      },
      {
        verb: "scale up",
        definition: "To increase capacity, infrastructure, or team size to handle more load.",
        example: "We'll need to scale up the database cluster before the Black Friday traffic spike.",
      },
      {
        verb: "run into",
        definition: "To unexpectedly encounter a problem or obstacle.",
        example: "We ran into a compatibility issue with the new version of the library.",
      },
      {
        verb: "work out",
        definition: "To solve a problem or figure out the details of something.",
        example: "We need to work out the data model before we start writing any code.",
      },
      {
        verb: "move on",
        definition: "To stop focusing on something and proceed to the next topic or task.",
        example: "We're out of time on this — let's move on and revisit it after the standup.",
      },
    ],
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "Phrasal Verbs for Developers",
    subtitle:
      "Phrasal verbs are everywhere in English tech conversations, but they can be hard to learn because their meaning is rarely obvious from the individual words. This guide covers the most common ones in software teams, grouped by the context where you'll hear them.",
    categories: [
      {
        id: "code-and-development",
        name: "Code and development",
        description:
          "These phrasal verbs come up when talking about building, configuring, and deploying software.",
      },
      {
        id: "collaboration-and-review",
        name: "Collaboration and review",
        description:
          "You'll hear these in code reviews, standups, and any back-and-forth between teammates.",
      },
      {
        id: "projects-and-progress",
        name: "Projects and progress",
        description:
          "Common when discussing timelines, blockers, releases, and how the work is going.",
      },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Phrasal verbs cannot be guessed from their individual words: 'roll back' means to revert, not to move backward.",
      "'Set up' means to install and configure; 'tear down' means to shut down and remove.",
      "'Hand off' transfers responsibility to someone else; 'pick up' means to take on a task someone else left.",
      "'Push back' is a professional way to express disagreement or resistance without sounding confrontational.",
      "'Walk through' means to explain something step by step, commonly used in code reviews and demos.",
    ],
    labelDefinition: "Meaning",
    labelExample: "Example",
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Phrasal verbs para developers",
    subtitle:
      "Los phrasal verbs están en todas las conversaciones técnicas en inglés, pero pueden ser difíciles de aprender porque su significado rara vez se deduce de las palabras que los forman. Esta guía cubre los más comunes en equipos de software, agrupados por el contexto en el que los escucharás.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Los phrasal verbs no se pueden deducir de sus palabras individuales: 'roll back' significa revertir, no retroceder.",
      "'Set up' significa instalar y configurar; 'tear down' significa apagar y eliminar.",
      "'Hand off' transfiere la responsabilidad a otra persona; 'pick up' significa tomar una tarea que otra persona dejó.",
      "'Push back' es una forma profesional de expresar desacuerdo o resistencia sin sonar confrontacional.",
      "'Walk through' significa explicar algo paso a paso, común en code reviews y demos.",
    ],
    categories: [
      {
        id: "code-and-development",
        name: "Código y desarrollo",
        description:
          "Estos phrasal verbs aparecen cuando se habla de construir, configurar y desplegar software.",
      },
      {
        id: "collaboration-and-review",
        name: "Colaboración y revisión",
        description:
          "Los escucharás en code reviews, standups y cualquier comunicación entre compañeros de equipo.",
      },
      {
        id: "projects-and-progress",
        name: "Proyectos y progreso",
        description:
          "Comunes al hablar de plazos, bloqueos, lanzamientos y cómo va el trabajo.",
      },
    ],
    labelDefinition: "Significado",
    labelExample: "Ejemplo",
  },
} as const;

export default function PhrasalVerbsContent() {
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
                  {shared.verbs.map((item) => (
                    <div
                      key={item.verb}
                      className="border border-gray-100 rounded-2xl p-6"
                    >
                      <div className="flex flex-wrap items-baseline gap-3 mb-3">
                        <span className="text-[20px] font-extrabold text-[#1a1a1a] italic">
                          to {item.verb}
                        </span>
                      </div>
                      <p className="text-[15px] text-neutral-700 mb-3">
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
              <p className="text-[15px] font-bold text-white mb-1">Practice these phrasal verbs for free</p>
              <p className="text-[14px] text-neutral-400">Interactive exercises with real developer scenarios. No account required.</p>
            </div>
            <Link href="/practice" className="shrink-0 bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full hover:bg-[rgb(230,48,0)] transition-colors whitespace-nowrap">
              Start free practice →
            </Link>
          </div>

          <div className="border-t border-neutral-200 pt-12 mb-16">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link href="/idioms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">English Idioms Used in Tech Teams</p>
              </Link>
              <Link href="/coding-acronyms" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Coding Acronyms Every Developer Should Know</p>
              </Link>
              <Link href="/talking-about-code" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Guide</p>
                <p className="text-[15px] font-semibold text-neutral-900">How to Talk About Code in English</p>
              </Link>
              <Link href="/expresiones-tecnicas-programacion-en-ingles" className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all">
                <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">Vocabulary</p>
                <p className="text-[15px] font-semibold text-neutral-900">Technical Expressions Developers Use Every Day in English</p>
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
