"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

interface VocabRow {
  term: string;
  es: string;
  example: string;
}

interface Expression {
  id: string;
  phrase: string;
  meaning: string;
  meaningEs: string;
  context: string;
  contextEs: string;
  example: string;
}

const EXPRESSIONS: Expression[] = [
  {
    id: "take-this-offline",
    phrase: "Let's take this offline",
    meaning: "Let's discuss this outside of this meeting, in a separate conversation.",
    meaningEs: "Hablemos de esto fuera de esta reunión, en una conversación aparte.",
    context:
      "Said when a topic comes up in a meeting but is too detailed or only relevant to a few people. It is not rude — it is a signal to continue the discussion in a smaller forum.",
    contextEs:
      "Se dice cuando surge un tema en una reunión que es demasiado específico o solo relevante para pocas personas. No es maleducado: es una señal para continuar la discusión en un foro más pequeño.",
    example:
      "That is a great question about the database schema, but it is very specific to your team. Let's take this offline after the call.",
  },
  {
    id: "rabbit-hole",
    phrase: "That's a rabbit hole",
    meaning:
      "That topic or problem is extremely complex and could consume a lot of time without a clear end.",
    meaningEs:
      "Ese tema o problema es muy complejo y podría consumir mucho tiempo sin un final claro.",
    context:
      "Borrowed from Alice in Wonderland. Used to warn teammates that investigating something further might not be worth the time right now.",
    contextEs:
      "Tomado de Alicia en el País de las Maravillas. Se usa para advertir a los compañeros de que investigar algo más a fondo puede no valer la pena en este momento.",
    example:
      "We could try to optimize that query, but honestly it is a rabbit hole. Let's ship the feature first and revisit it later.",
  },
  {
    id: "we-are-blocked",
    phrase: "We're blocked",
    meaning:
      "The team or person cannot move forward on a task because something external is preventing progress.",
    meaningEs:
      "El equipo o persona no puede avanzar en una tarea porque algo externo impide el progreso.",
    context:
      "Very common in standups. A blocker can be a missing dependency, a decision that has not been made, access that has not been granted, or a bug in someone else's code.",
    contextEs:
      "Muy común en los standups. Un blocker puede ser una dependencia que falta, una decisión que no se ha tomado, un acceso que no se ha dado o un bug en el código de otra persona.",
    example:
      "We are blocked on the payment integration. We are waiting for the API credentials from the vendor.",
  },
  {
    id: "ship-it",
    phrase: "Ship it",
    meaning: "Release the feature or code to production. Let's deploy.",
    meaningEs: "Lanzar la funcionalidad o el código a producción. Vamos a desplegarlo.",
    context:
      "Short for 'ship the code'. Used to signal that something is ready to go live. Sometimes used as encouragement to stop over-engineering and just release.",
    contextEs:
      "Abreviatura de 'ship the code'. Se usa para señalar que algo está listo para salir. A veces se usa como ánimo para dejar de sobreingeniería y simplemente lanzar.",
    example: "The tests are green and the PR is approved. Ship it.",
  },
  {
    id: "tech-debt",
    phrase: "Tech debt",
    meaning:
      "The accumulated cost of shortcuts taken during development that will need to be addressed later.",
    meaningEs:
      "El coste acumulado de los atajos tomados durante el desarrollo que habrá que abordar más adelante.",
    context:
      "Short for 'technical debt'. Every time you write a quick fix instead of the right solution, you add to the tech debt. At some point, the interest becomes too high to ignore.",
    contextEs:
      "Abreviatura de 'technical debt'. Cada vez que escribes una solución rápida en lugar de la correcta, añades deuda técnica. En algún momento, el coste acumulado es demasiado alto para ignorarlo.",
    example:
      "We can hard-code this for now, but let's track it as tech debt and fix it properly next sprint.",
  },
  {
    id: "spike",
    phrase: "Spike",
    meaning:
      "A short, time-boxed research task to investigate a problem or technology before committing to a solution.",
    meaningEs:
      "Una tarea de investigación corta y acotada en el tiempo para investigar un problema o tecnología antes de comprometerse con una solución.",
    context:
      "Agile/Scrum term. A spike is not about building something — it is about learning enough to make a decision. Common when the team does not know how long something will take.",
    contextEs:
      "Término de Agile/Scrum. Un spike no consiste en construir algo, sino en aprender lo suficiente para tomar una decisión. Frecuente cuando el equipo no sabe cuánto tiempo llevará algo.",
    example:
      "Before we estimate this feature, let's do a spike to understand how the third-party API works. Two days should be enough.",
  },
  {
    id: "rubber-duck-debugging",
    phrase: "Rubber duck debugging",
    meaning:
      "Explaining your code or problem out loud — to a rubber duck, a teammate, or anyone — to find the bug yourself through the act of explaining.",
    meaningEs:
      "Explicar tu código o problema en voz alta, a un pato de goma, a un compañero o a cualquiera, para encontrar el bug tú mismo a través del acto de explicar.",
    context:
      "From the book 'The Pragmatic Programmer'. Often, the act of explaining a problem forces you to see it from a different angle, and you find the answer before the other person even responds.",
    contextEs:
      "Del libro 'The Pragmatic Programmer'. A menudo, el acto de explicar un problema te obliga a verlo desde un ángulo diferente, y encuentras la respuesta antes de que la otra persona responda.",
    example:
      "I have been stuck on this bug for two hours. Can I rubber duck debug with you for five minutes? Just nod occasionally.",
  },
  {
    id: "bike-shedding",
    phrase: "Bike-shedding",
    meaning:
      "Spending too much time discussing trivial or easy-to-understand details while ignoring the important, complex ones.",
    meaningEs:
      "Pasar demasiado tiempo debatiendo detalles triviales o fáciles de entender mientras se ignoran los importantes y complejos.",
    context:
      "From Parkinson's Law of Triviality. In a meeting about a nuclear plant and a bike shed, people spend all the time on the bike shed because everyone can understand it. The same happens in code reviews or planning sessions.",
    contextEs:
      "De la Ley de la Trivialidad de Parkinson. En una reunión sobre una central nuclear y un cobertizo de bicicletas, la gente pasa todo el tiempo en el cobertizo porque todo el mundo lo entiende. Lo mismo ocurre en las code reviews o en las sesiones de planificación.",
    example:
      "We spent 40 minutes arguing about variable names. That was pure bike-shedding. Let's focus on the architecture.",
  },
  {
    id: "yak-shaving",
    phrase: "Yak shaving",
    meaning:
      "Doing a chain of small, seemingly unrelated tasks in order to accomplish the original goal — and losing track of what you were trying to do.",
    meaningEs:
      "Hacer una cadena de tareas pequeñas y aparentemente no relacionadas para lograr el objetivo original, perdiendo la pista de lo que intentabas hacer.",
    context:
      "From a Ren and Stimpy episode. Classic example: you need to deploy, but first you need to update a dependency, but first that requires a new version of Node, but first you need to update Homebrew... and now you are yak shaving.",
    contextEs:
      "De un episodio de Ren y Stimpy. Ejemplo clásico: necesitas hacer un deploy, pero primero tienes que actualizar una dependencia, pero eso requiere una versión nueva de Node, pero primero hay que actualizar Homebrew... y ahora estás haciendo yak shaving.",
    example:
      "I started trying to add a new endpoint and now I am refactoring the entire auth layer. Classic yak shaving.",
  },
  {
    id: "good-enough",
    phrase: "Good enough for now",
    meaning: "The current solution meets the minimum requirements. We can improve it later.",
    meaningEs:
      "La solución actual cumple los requisitos mínimos. Podemos mejorarla más adelante.",
    context:
      "Also heard as 'good enough for government work' (a US idiom). In engineering, this is often used when debating perfectionism vs shipping. It is not about being sloppy — it is about knowing when done is better than perfect.",
    contextEs:
      "También se escucha como 'good enough for government work' (modismo estadounidense). En ingeniería, se usa a menudo al debatir entre el perfeccionismo y el lanzamiento. No se trata de ser descuidado, sino de saber cuándo es mejor terminar que perfeccionar.",
    example:
      "The UI does not need to be pixel-perfect for the beta. Good enough for now. We will polish it after user testing.",
  },
  {
    id: "north-star",
    phrase: "North star",
    meaning:
      "The single most important metric or goal that guides a product or team's decisions.",
    meaningEs:
      "La métrica u objetivo más importante que guía las decisiones de un producto o equipo.",
    context:
      "Strategic language borrowed from startup culture. You will hear it in product meetings, OKR discussions, and roadmap presentations.",
    contextEs:
      "Lenguaje estratégico tomado de la cultura startup. Lo escucharás en reuniones de producto, discusiones de OKRs y presentaciones de roadmap.",
    example:
      "Our north star is weekly active developers. Every feature we build should move that number.",
  },
  {
    id: "greenfield",
    phrase: "Greenfield project",
    meaning: "A new project built from scratch, with no existing codebase or constraints.",
    meaningEs:
      "Un proyecto nuevo construido desde cero, sin base de código existente ni restricciones.",
    context:
      "Opposite of 'brownfield' (working with legacy code). Greenfield projects are exciting but also risky because there are no existing patterns to follow.",
    contextEs:
      "Lo opuesto de 'brownfield' (trabajar con código heredado). Los proyectos greenfield son emocionantes pero también arriesgados porque no hay patrones existentes que seguir.",
    example:
      "We are lucky — this is a greenfield project. We can choose the stack and set the architecture from day one.",
  },
];

const VOCAB_TABLE: VocabRow[] = [
  {
    term: "to take offline",
    es: "hablar en privado, fuera de la reunión",
    example: "Let's take this offline after the call.",
  },
  {
    term: "rabbit hole",
    es: "camino sin fin, tema muy complejo",
    example: "That optimization is a rabbit hole — skip it for now.",
  },
  {
    term: "blocked",
    es: "bloqueado, sin poder avanzar",
    example: "We are blocked waiting for API access.",
  },
  {
    term: "to ship",
    es: "lanzar, desplegar a producción",
    example: "The feature is ready. Let's ship it.",
  },
  {
    term: "tech debt",
    es: "deuda técnica",
    example: "We have a lot of tech debt in the auth module.",
  },
  {
    term: "spike",
    es: "investigación técnica acotada",
    example: "Let's do a spike before we estimate this task.",
  },
  {
    term: "rubber duck debugging",
    es: "depuración explicando en voz alta",
    example: "Can I rubber duck debug with you for a minute?",
  },
  {
    term: "bike-shedding",
    es: "debatir lo trivial e ignorar lo importante",
    example: "We spent an hour on naming — pure bike-shedding.",
  },
  {
    term: "yak shaving",
    es: "cadena de tareas secundarias que alejan del objetivo",
    example: "I started with one fix and ended up yak shaving all afternoon.",
  },
  {
    term: "greenfield",
    es: "proyecto nuevo desde cero",
    example: "This is a greenfield project — no legacy code.",
  },
];

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Technical English for developers",
    title: "20 Technical Expressions Developers Hear Every Day in English",
    subtitle:
      "Rabbit holes, yak shaving, bike-shedding, spikes. This guide explains the idiomatic expressions and informal tech jargon that confuse non-native speakers in meetings and Slack.",
    date: "July 15, 2026",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Many English expressions used by dev teams are not in any dictionary. You have to learn them from context.",
      "'Let's take this offline' does not mean going somewhere. It means 'let's discuss this outside this meeting'.",
      "'Blocked' and 'spike' and 'ship it' have technical meanings in a dev team context that differ from everyday English.",
      "Bike-shedding and yak shaving describe patterns of behavior that every team recognizes — but rarely discusses openly.",
      "Understanding these expressions will make you a more effective participant in meetings, code reviews, and Slack conversations.",
    ],

    introTitle: "The English that no course teaches you",
    introSubtitle: "El inglés que ningún curso te enseña",
    introBody:
      "You can pass a B2 English exam and still not understand half of what your team says in Slack.\n\nThe reason is that software development teams use a layer of language that sits between formal English and pure slang. It has its own vocabulary: rabbit holes, north stars, spikes, and greenfield projects. It has expressions that sound perfectly normal to a native speaker but are completely opaque to someone who learned English in a classroom.\n\nThis guide covers 12 of the most common expressions developers actually use in meetings, code reviews, and Slack — with context for when you will hear them and examples of how to use them yourself.\n\nFor the phrasal verbs developers use (roll back, spin up, hand off), see the companion article on phrasal verbs for developers. For the formal vocabulary of code reviews, see how to talk about code in English.",

    expressionsTitle: "12 expressions every developer needs to know",
    expressionsSubtitle: "12 expresiones que todo developer necesita conocer",
    expressionsLabelMeaning: "Meaning",
    expressionsLabelContext: "When you hear it",
    expressionsLabelExample: "Example",

    vocabTitle: "Quick reference: tech jargon vocabulary",
    vocabSubtitle: "Referencia rápida: vocabulario de jerga técnica",
    vocabBody:
      "These are the terms from this article in a format you can scan quickly. Save this table for your next meeting.",

    usageTitle: "How to use these expressions yourself",
    usageSubtitle: "Cómo usar estas expresiones tú mismo",
    usageTips: [
      "Start by recognizing them. You do not have to use them immediately. Just understanding what your teammates mean is the first win.",
      "Use 'we are blocked' in your standup when something is preventing you from moving forward. It is the most practical expression in this list.",
      "Use 'let's take this offline' to redirect a long discussion in a meeting. It is polite and signals good meeting hygiene.",
      "Use 'spike' when you need time to research before estimating a task. It is standard Agile vocabulary that any team will understand.",
      "Avoid 'bike-shedding' and 'yak shaving' until you are comfortable. They are great words but can sound awkward if used without confidence.",
    ],

    relatedTitle: "Related articles",
    related: [
      {
        href: "/phrasal-verbs",
        tag: "Vocabulary",
        title: "Phrasal Verbs for Developers",
      },
      {
        href: "/talking-about-code",
        tag: "Guide",
        title: "How to Talk About Code in English",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "English for Programmers: The Complete Guide",
      },
    ],
  },

  es: {
    back: "← Volver",
    eyebrow: "Inglés técnico para developers",
    title: "20 Expresiones Técnicas en Inglés que los Programadores Escuchan Todos los Días",
    subtitle:
      "Rabbit holes, yak shaving, bike-shedding, spikes. Esta guía explica las expresiones idiomáticas y la jerga técnica informal que confunden a los hablantes no nativos en reuniones y en Slack.",
    date: "15 de julio de 2026",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Muchas expresiones en inglés que usan los equipos de dev no aparecen en ningún diccionario. Las tienes que aprender del contexto.",
      "'Let's take this offline' no significa ir a ningún sitio. Significa 'hablemos de esto fuera de esta reunión'.",
      "'Blocked', 'spike' y 'ship it' tienen significados técnicos en el contexto de un equipo de dev que difieren del inglés cotidiano.",
      "Bike-shedding y yak shaving describen patrones de comportamiento que todo equipo reconoce, pero que raramente se discuten abiertamente.",
      "Entender estas expresiones te hará participar de forma más efectiva en reuniones, code reviews y conversaciones de Slack.",
    ],

    introTitle: "The English that no course teaches you",
    introSubtitle: "El inglés que ningún curso te enseña",
    introBody:
      "Puedes superar un examen de inglés B2 y aun así no entender la mitad de lo que dice tu equipo en Slack.\n\nEl motivo es que los equipos de desarrollo de software usan una capa de lenguaje que está entre el inglés formal y el argot puro. Tiene su propio vocabulario: rabbit holes, north stars, spikes y proyectos greenfield. Tiene expresiones que suenan perfectamente normales para un hablante nativo pero que son completamente opacas para alguien que aprendió inglés en un aula.\n\nEsta guía cubre 12 de las expresiones más comunes que los developers usan en reuniones, code reviews y Slack, con contexto sobre cuándo las escucharás y ejemplos de cómo usarlas tú mismo.\n\nPara los phrasal verbs que usan los developers (roll back, spin up, hand off), consulta el artículo sobre phrasal verbs para developers. Para el vocabulario formal de las code reviews, consulta cómo hablar sobre código en inglés.",

    expressionsTitle: "12 expressions every developer needs to know",
    expressionsSubtitle: "12 expresiones que todo developer necesita conocer",
    expressionsLabelMeaning: "Significado",
    expressionsLabelContext: "Cuándo la escuchas",
    expressionsLabelExample: "Ejemplo",

    vocabTitle: "Quick reference: tech jargon vocabulary",
    vocabSubtitle: "Referencia rápida: vocabulario de jerga técnica",
    vocabBody:
      "Estos son los términos de este artículo en un formato que puedes revisar rápidamente. Guarda esta tabla para tu próxima reunión.",

    usageTitle: "How to use these expressions yourself",
    usageSubtitle: "Cómo usar estas expresiones tú mismo",
    usageTips: [
      "Empieza por reconocerlas. No tienes que usarlas inmediatamente. Simplemente entender lo que dicen tus compañeros ya es un gran avance.",
      "Usa 'we are blocked' en tu standup cuando algo te impide avanzar. Es la expresión más práctica de esta lista.",
      "Usa 'let's take this offline' para redirigir una discusión larga en una reunión. Es educado y demuestra buena gestión de reuniones.",
      "Usa 'spike' cuando necesites tiempo para investigar antes de estimar una tarea. Es vocabulario Agile estándar que cualquier equipo entenderá.",
      "Evita 'bike-shedding' y 'yak shaving' hasta que te sientas cómodo. Son palabras geniales pero pueden sonar forzadas sin confianza.",
    ],

    relatedTitle: "Artículos relacionados",
    related: [
      {
        href: "/phrasal-verbs",
        tag: "Vocabulary",
        title: "Phrasal Verbs for Developers",
      },
      {
        href: "/talking-about-code",
        tag: "Guide",
        title: "How to Talk About Code in English",
      },
      {
        href: "/ingles-para-programadores",
        tag: "Guide",
        title: "Inglés para Programadores: La Guía Completa",
      },
    ],
  },
} as const;

export default function ExpresionesTecnicasContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        {/* Hero */}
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
            <p className="text-[14px] text-neutral-500 mb-6">{C.date}</p>
            <p className="text-[18px] text-neutral-400 leading-relaxed max-w-2xl">
              {C.subtitle}
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-20 space-y-20">
          {/* Key Takeaways */}
          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 -mt-8">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span className="text-[15px] text-[#1a1a1a]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Intro */}
          <section>
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.introTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.introSubtitle}
              </p>
            )}
            {C.introBody.split("\n\n").map((para, i) => {
              if (
                para.includes("phrasal verbs for developers") ||
                para.includes("phrasal verbs para developers")
              ) {
                return (
                  <p key={i} className="text-[17px] text-neutral-600 leading-relaxed mb-4">
                    {lang === "es" ? (
                      <>
                        Para los phrasal verbs que usan los developers (roll back, spin up, hand
                        off), consulta el artículo sobre{" "}
                        <Link
                          href="/phrasal-verbs"
                          className="text-[rgb(255,55,1)] font-semibold hover:underline"
                        >
                          phrasal verbs para developers
                        </Link>
                        . Para el vocabulario formal de las code reviews, consulta{" "}
                        <Link
                          href="/talking-about-code"
                          className="text-[rgb(255,55,1)] font-semibold hover:underline"
                        >
                          cómo hablar sobre código en inglés
                        </Link>
                        .
                      </>
                    ) : (
                      <>
                        For the phrasal verbs developers use (roll back, spin up, hand off), see
                        the companion article on{" "}
                        <Link
                          href="/phrasal-verbs"
                          className="text-[rgb(255,55,1)] font-semibold hover:underline"
                        >
                          phrasal verbs for developers
                        </Link>
                        . For the formal vocabulary of code reviews, see{" "}
                        <Link
                          href="/talking-about-code"
                          className="text-[rgb(255,55,1)] font-semibold hover:underline"
                        >
                          how to talk about code in English
                        </Link>
                        .
                      </>
                    )}
                  </p>
                );
              }
              return (
                <p key={i} className="text-[17px] text-neutral-600 leading-relaxed mb-4">
                  {para}
                </p>
              );
            })}
          </section>

          {/* Expressions */}
          <section id="expressions">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">
              {C.expressionsTitle}
            </h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-6">
                {C.expressionsSubtitle}
              </p>
            )}

            <div className="space-y-8 mt-6">
              {EXPRESSIONS.map((expr) => (
                <div
                  key={expr.id}
                  id={expr.id}
                  className="border border-neutral-200 rounded-2xl p-6 scroll-mt-8"
                >
                  <p className="text-[22px] font-bold text-[#1a1a1a] mb-1">
                    &ldquo;{expr.phrase}&rdquo;
                  </p>

                  <div className="mt-3 space-y-3">
                    <div className="flex gap-2 items-start">
                      <span className="text-[12px] font-bold uppercase tracking-wide text-[rgb(255,55,1)] shrink-0 mt-0.5 min-w-[80px]">
                        {C.expressionsLabelMeaning}:
                      </span>
                      <p className="text-[15px] text-[#1a1a1a] font-medium leading-relaxed">
                        {lang === "es" ? expr.meaningEs : expr.meaning}
                      </p>
                    </div>

                    <div className="flex gap-2 items-start">
                      <span className="text-[12px] font-bold uppercase tracking-wide text-neutral-400 shrink-0 mt-0.5 min-w-[80px]">
                        {C.expressionsLabelContext}:
                      </span>
                      <p className="text-[14px] text-neutral-500 leading-relaxed">
                        {lang === "es" ? expr.contextEs : expr.context}
                      </p>
                    </div>

                    <div className="bg-neutral-50 rounded-xl px-4 py-3 mt-2">
                      <span className="text-[12px] font-bold uppercase tracking-wide text-neutral-400 block mb-1">
                        {C.expressionsLabelExample}:
                      </span>
                      <p className="text-[15px] text-[#1a1a1a] italic leading-relaxed">
                        &ldquo;{expr.example}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Vocabulary Table */}
          <section id="vocabulary">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.vocabTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.vocabSubtitle}
              </p>
            )}
            <p className="text-[17px] text-neutral-600 leading-relaxed mb-6">{C.vocabBody}</p>
            <div className="overflow-x-auto rounded-2xl border border-neutral-200">
              <table className="w-full text-[14px]">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200">
                    <th className="text-left px-5 py-3 font-bold text-neutral-700">English</th>
                    <th className="text-left px-5 py-3 font-bold text-neutral-700">Español</th>
                    <th className="text-left px-5 py-3 font-bold text-neutral-700">Example</th>
                  </tr>
                </thead>
                <tbody>
                  {VOCAB_TABLE.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b border-neutral-100 ${i % 2 === 0 ? "bg-white" : "bg-neutral-50"}`}
                    >
                      <td className="px-5 py-3 font-semibold text-[#1a1a1a]">{row.term}</td>
                      <td className="px-5 py-3 text-neutral-500">{row.es}</td>
                      <td className="px-5 py-3 text-neutral-600 italic">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Usage Tips */}
          <section id="usage">
            <h2 className="text-[32px] font-extrabold text-[#1a1a1a] mb-1">{C.usageTitle}</h2>
            {lang === "es" && (
              <p className="text-[20px] font-semibold text-neutral-400 italic mb-3">
                {C.usageSubtitle}
              </p>
            )}
            <ol className="space-y-4 mt-6">
              {C.usageTips.map((tip, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[rgb(255,55,1)] text-white text-[14px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <p className="text-[16px] text-neutral-600 leading-relaxed">{tip}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Related Articles */}
          <div className="border-t border-neutral-200 pt-12">
            <h2 className="text-[20px] font-bold text-neutral-900 mb-6">{C.relatedTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {C.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                >
                  <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
                    {r.tag}
                  </p>
                  <p className="text-[15px] font-semibold text-neutral-900">{r.title}</p>
                </Link>
              ))}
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
