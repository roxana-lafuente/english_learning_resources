"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "English for Developers: How to Practice the English You Use at Work",
    subtitle:
      "Generic English courses teach you how to order coffee and describe your family. Here is what developers actually need, and how to practice it.",
    sectionWhyTitle: "Why generic English courses do not work for developers",
    sectionWhyBody:
      "Most English courses are designed for tourists and students. They teach vocabulary for restaurants, airports, and small talk. But if you are a developer working in an international team, the English you need is completely different.\n\nYou need to explain a bug in the daily standup, push back on a design decision in a code review, describe a production incident to your manager, and write a pull request description that a senior engineer can review in seconds. No phrasebook teaches you that.",
    sectionSituationsTitle: "The 5 situations where developer English matters most",
    situations: [
      {
        id: "standup",
        name: "Daily standup",
        description:
          "Three questions, 30 seconds each. You need to describe what you did yesterday, what you are doing today, and what is blocking you. The challenge is sounding natural and concise, not reading from a script.",
        example: "I finished the authentication refactor and opened a PR for review. Today I am starting the password reset flow. No blockers.",
        link: "/scrum",
        linkLabel: "Scrum English guide",
      },
      {
        id: "code-review",
        name: "Code review",
        description:
          "Leaving a comment on someone's code requires precision and diplomacy. You need to explain what is wrong, why it matters, and suggest an alternative — without sounding dismissive or unclear.",
        example: "This approach works, but it will break if the list is empty. Could we add a guard clause at the top?",
        link: "/coding-acronyms",
        linkLabel: "Coding acronyms guide",
      },
      {
        id: "one-on-one",
        name: "1:1 with your manager",
        description:
          "This is where you advocate for yourself, ask for feedback, and discuss your growth. Many developers avoid these conversations because they do not know how to express opinions and concerns professionally in English.",
        example: "I feel I am ready to take on more complex tickets. Is there a project where I could take more ownership?",
        link: null,
        linkLabel: null,
      },
      {
        id: "incident",
        name: "Incident response",
        description:
          "When something breaks in production, you need to communicate clearly under pressure: what is happening, what the impact is, what you are doing to fix it, and what caused it once it is resolved.",
        example: "We have a P1 incident. The payment service is returning 500s for all checkout requests. We are investigating the last deploy.",
        link: null,
        linkLabel: null,
      },
      {
        id: "docs",
        name: "Technical documentation",
        description:
          "README files, ADRs, pull request descriptions, and Confluence pages. Written English that is unclear costs your team hours of back-and-forth. Concise, precise writing is a senior engineering skill.",
        example: "This PR adds a rate limiter to the forgot-password endpoint. Without it, an attacker can flood a target inbox with reset emails.",
        link: null,
        linkLabel: null,
      },
    ],
    sectionPracticeTitle: "How context-based practice actually builds fluency",
    sectionPracticeBody:
      "The reason most developers plateau with English is that they practice English in general, not developer English specifically. Vocabulary drills and grammar exercises train your brain for abstract language. They do not train you to think fast when your tech lead asks \"can you walk me through your approach?\" in the middle of a live code review.\n\nThe research on second-language acquisition is clear: fluency comes from repeated exposure to the same contexts, not from studying grammar rules. The more you practice the exact sentences, patterns, and vocabulary you will use in your actual work, the faster your brain learns to produce them automatically.",
    sectionStartTitle: "Where to start",
    sectionStartBody: "Here are the Lingua-e resources that map directly to the 5 situations above:",
    resources: [
      { label: "A1 English lessons for developers", href: "/a1", description: "Start from scratch or fill gaps with structured lessons built around real developer conversations." },
      { label: "Scrum English guide", href: "/scrum", description: "Master the vocabulary for daily standups, sprint planning, reviews, and retrospectives." },
      { label: "CEFR levels explained", href: "/cefr", description: "Find out what your current level means and what to work on next." },
      { label: "Coding acronyms", href: "/coding-acronyms", description: "LGTM, WIP, PR, AFK and more: the abbreviations you see every day in pull requests and Slack." },
      { label: "Coding interview questions", href: "/coding-interviews", description: "The questions you will face in every interview type, with tips on how to answer them in English." },
    ],
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Generic English courses teach restaurant and airport vocabulary: developers need standup, code review, incident response, and documentation English.",
      "The 5 situations where developer English matters most: daily standup, code review, 1:1 with your manager, incident response, and technical documentation.",
      "Fluency comes from repeated exposure to the same contexts, not from studying grammar rules.",
      "The more you practice the exact sentences and vocabulary you use at work, the faster your brain learns to produce them automatically.",
      "Context-specific practice beats generic vocabulary drills every time for professional fluency.",
    ],
    labelExample: "Example",
    labelSeeAlso: "See also",
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Inglés para developers: cómo practicar el inglés que usas en el trabajo",
    subtitle:
      "Los cursos genéricos de inglés te enseñan a pedir un café y describir tu familia. Esto es lo que los developers realmente necesitan, y cómo practicarlo.",
    sectionWhyTitle: "Por qué los cursos genéricos de inglés no funcionan para developers",
    sectionWhyBody:
      "La mayoría de los cursos de inglés están pensados para turistas y estudiantes. Enseñan vocabulario para restaurantes, aeropuertos y charlas triviales. Pero si eres un developer trabajando en un equipo internacional, el inglés que necesitas es completamente diferente.\n\nNecesitas explicar un bug en el standup diario, rebatir una decisión de diseño en un code review, describir un incidente en producción a tu manager, y escribir una descripción de pull request que un senior engineer pueda revisar en segundos. Ningún manual de frases te enseña eso.",
    sectionSituationsTitle: "Las 5 situaciones donde el inglés para developers más importa",
    situations: [
      {
        id: "standup",
        name: "Standup diario",
        description:
          "Tres preguntas, 30 segundos cada una. Tienes que describir qué hiciste ayer, qué estás haciendo hoy y qué te bloquea. El reto es sonar natural y conciso, no leer de un guion.",
        example: "I finished the authentication refactor and opened a PR for review. Today I am starting the password reset flow. No blockers.",
        link: "/scrum",
        linkLabel: "Guía de inglés para Scrum",
      },
      {
        id: "code-review",
        name: "Code review",
        description:
          "Dejar un comentario en el código de alguien requiere precisión y tacto. Tienes que explicar qué está mal, por qué importa y sugerir una alternativa, sin sonar condescendiente ni ambiguo.",
        example: "This approach works, but it will break if the list is empty. Could we add a guard clause at the top?",
        link: "/coding-acronyms",
        linkLabel: "Guía de siglas de programación",
      },
      {
        id: "one-on-one",
        name: "1:1 con tu manager",
        description:
          "Aquí es donde te posicionas, pides feedback y hablas de tu crecimiento. Muchos developers evitan estas conversaciones porque no saben expresar opiniones y preocupaciones de forma profesional en inglés.",
        example: "I feel I am ready to take on more complex tickets. Is there a project where I could take more ownership?",
        link: null,
        linkLabel: null,
      },
      {
        id: "incident",
        name: "Respuesta a incidentes",
        description:
          "Cuando algo se rompe en producción, necesitas comunicarte con claridad bajo presión: qué está pasando, cuál es el impacto, qué estás haciendo para arreglarlo y qué lo causó una vez resuelto.",
        example: "We have a P1 incident. The payment service is returning 500s for all checkout requests. We are investigating the last deploy.",
        link: null,
        linkLabel: null,
      },
      {
        id: "docs",
        name: "Documentación técnica",
        description:
          "READMEs, ADRs, descripciones de pull requests y páginas de Confluence. Un inglés escrito poco claro le cuesta a tu equipo horas de ida y vuelta. Escribir de forma concisa y precisa es una habilidad de ingeniería senior.",
        example: "This PR adds a rate limiter to the forgot-password endpoint. Without it, an attacker can flood a target inbox with reset emails.",
        link: null,
        linkLabel: null,
      },
    ],
    sectionPracticeTitle: "Por qué la práctica contextualizada es la que realmente construye la fluidez",
    sectionPracticeBody:
      "La razón por la que la mayoría de los developers se estancan con el inglés es que practican inglés en general, no inglés para developers específicamente. Los ejercicios de vocabulario y gramática entrenan tu cerebro para el lenguaje abstracto. No te entrenan para pensar rápido cuando tu tech lead te pregunta \"can you walk me through your approach?\" en medio de un code review en directo.\n\nLa investigación en adquisición de segundas lenguas es clara: la fluidez viene de la exposición repetida a los mismos contextos, no de estudiar reglas gramaticales. Cuanto más practiques exactamente las frases, patrones y vocabulario que usarás en tu trabajo real, más rápido aprende tu cerebro a producirlos de forma automática.",
    sectionStartTitle: "Por dónde empezar",
    sectionStartBody: "Estos son los recursos de Lingua-e que se corresponden directamente con las 5 situaciones anteriores:",
    resources: [
      { label: "Lecciones A1 de inglés para developers", href: "/a1", description: "Empieza desde cero o rellena huecos con lecciones estructuradas en torno a conversaciones reales de developers." },
      { label: "Guía de inglés para Scrum", href: "/scrum", description: "Domina el vocabulario para standups diarios, planificación de sprints, revisiones y retrospectivas." },
      { label: "Niveles CEFR explicados", href: "/cefr", description: "Descubre qué significa tu nivel actual y qué trabajar a continuación." },
      { label: "Siglas de programación", href: "/coding-acronyms", description: "LGTM, WIP, PR, AFK y más: las abreviaturas que ves cada día en pull requests y Slack." },
      { label: "Preguntas de entrevistas técnicas", href: "/coding-interviews", description: "Las preguntas que encontrarás en cada tipo de entrevista, con consejos para responderlas en inglés." },
    ],
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "Los cursos genéricos de inglés enseñan vocabulario de restaurantes y aeropuertos: los developers necesitan inglés para standups, code reviews, respuesta a incidentes y documentación.",
      "Las 5 situaciones donde el inglés para developers más importa: standup diario, code review, 1:1 con tu manager, respuesta a incidentes y documentación técnica.",
      "La fluidez viene de la exposición repetida a los mismos contextos, no de estudiar reglas gramaticales.",
      "Cuanto más practiques las frases y el vocabulario exactos que usas en el trabajo, más rápido aprende tu cerebro a producirlos de forma automática.",
      "La práctica en contexto supera siempre a los ejercicios de vocabulario genérico para alcanzar la fluidez profesional.",
    ],
    labelExample: "Ejemplo",
    labelSeeAlso: "Ver también",
  },
};

export default function EnglishForDevelopersContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link href="/blog" className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block">
            {C.back}
          </Link>

          <p className="text-sm font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
            {C.eyebrow}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{C.title}</h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-8">{C.subtitle}</p>

          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-10">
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

          {/* Section 1: Why generic courses fail */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionWhyTitle}</h2>
            {C.sectionWhyBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">{para}</p>
            ))}
          </section>

          {/* Section 2: 5 situations */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{C.sectionSituationsTitle}</h2>
            <div className="space-y-10">
              {C.situations.map((situation, idx) => (
                <div key={situation.id} className="border border-gray-100 rounded-2xl p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xl font-bold text-[rgb(255,55,1)]">{idx + 1}.</span>
                    <h3 className="text-xl font-semibold text-gray-900">{situation.name}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-5">{situation.description}</p>
                  <div className="bg-gray-50 rounded-xl px-5 py-4 mb-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-2">{C.labelExample}</p>
                    <p className="text-gray-700 italic">&quot;{situation.example}&quot;</p>
                  </div>
                  {situation.link && (
                    <p className="text-sm">
                      <span className="text-gray-400">{C.labelSeeAlso}: </span>
                      <Link href={situation.link} className="text-[rgb(255,55,1)] hover:underline font-medium">
                        {situation.linkLabel}
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: How practice works */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.sectionPracticeTitle}</h2>
            {C.sectionPracticeBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">{para}</p>
            ))}
          </section>

          {/* Section 4: Where to start */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{C.sectionStartTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionStartBody}</p>
            <ul className="space-y-4">
              {C.resources.map((resource) => (
                <li key={resource.href}>
                  <Link
                    href={resource.href}
                    className="group flex items-start gap-4 border border-gray-100 rounded-xl p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                  >
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-[rgb(255,55,1)] transition-colors mb-1">
                        {resource.label}
                      </p>
                      <p className="text-sm text-gray-500">{resource.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <BlogCTA />
          <div className="mt-16">
            <BlogAuthor />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
