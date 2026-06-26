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
    title: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
    subtitle:
      "CEFR is the international standard for measuring English ability. But what do A1, B2, or C1 actually mean for a developer's day-to-day work? Here is the practical answer.",
    sectionCefrTitle: "CEFR levels in 30 seconds",
    sectionCefrBody:
      "CEFR has six levels: A1 and A2 (beginner), B1 and B2 (intermediate), C1 and C2 (advanced). Each level defines what you can do with the language, not just what grammar you know.",
    sectionCefrLink: "See the full breakdown of what each level covers for developers",
    sectionCefrLinkHref: "/cefr",
    sectionRequirementsTitle: "Which level do you need?",
    sectionRequirementsIntro:
      "There is no single answer, but here is a realistic map based on common career situations for software developers:",
    requirements: [
      {
        situation: "Remote job at a local or regional company",
        minLevel: "B1",
        description:
          "You will communicate with your team mostly in writing: Slack, pull requests, Jira tickets. B1 is enough to write clear messages and understand technical documentation. Speaking is occasional, so gaps are less visible.",
      },
      {
        situation: "International team (daily spoken English)",
        minLevel: "B2",
        description:
          "Standups, code review discussions, sprint retrospectives, and 1:1s happen in English every day. At B2, you can participate actively, express opinions, and handle most situations without major effort. B1 will work but you will frequently feel limited.",
      },
      {
        situation: "FAANG / Big Tech (US or UK company)",
        minLevel: "B2+",
        description:
          "Beyond daily communication, you will need to present to stakeholders, lead technical discussions, and write documents that reach dozens of engineers. Strong B2 gets you through the door. C1 is where it becomes comfortable.",
      },
      {
        situation: "Open source contributions",
        minLevel: "B1",
        description:
          "Most open source collaboration is written: issues, pull requests, and review comments. B1 is functional here. The quality of your code matters far more than your grammar.",
      },
      {
        situation: "Conference talks",
        minLevel: "C1",
        description:
          "Preparing a 30-minute talk, handling live questions, and networking with international attendees comfortably requires C1. At B2 you can do it, but it will take significantly more preparation.",
      },
    ],
    sectionFindTitle: "How to find your current level",
    sectionFindBody:
      "You can take the Lingua-e level test for free. It covers reading comprehension and vocabulary in real developer contexts: pull request comments, standup phrases, and technical documentation. It takes about 10 minutes.",
    sectionFindLink: "Take the free level test",
    sectionFindLinkHref: "/english-for-developers-level-test",
    sectionImproveTitle: "How to improve from A1",
    sectionImproveBody:
      "If you are at A1 or A2, the most effective path is structured practice on developer-specific content. Abstract grammar exercises will not move you as fast as practicing the exact sentences, patterns, and vocabulary you will use in your actual work.",
    sectionImproveLink: "Start free A1 English lessons for developers",
    sectionImproveLinkHref: "/a1",
    labelMinLevel: "Minimum level",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "B2 is the practical minimum for international teams where standups and code reviews happen in English daily.",
      "B1 is sufficient for remote roles where most communication is written (Slack, pull requests, Jira).",
      "CEFR measures what you can do with the language, not just grammar knowledge.",
      "FAANG and Big Tech roles require strong B2 or C1 for presentations and stakeholder communication.",
      "Developer-specific practice (standups, code reviews, technical docs) improves your level faster than generic grammar exercises.",
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "CEFR para developers: qué nivel de inglés necesitas para tu carrera en tech",
    subtitle:
      "El CEFR es el estándar internacional para medir el nivel de inglés. Pero, ¿qué significa A1, B2 o C1 para el trabajo diario de un developer? Aquí tienes la respuesta práctica.",
    sectionCefrTitle: "Los niveles CEFR en 30 segundos",
    sectionCefrBody:
      "El CEFR tiene seis niveles: A1 y A2 (principiante), B1 y B2 (intermedio), C1 y C2 (avanzado). Cada nivel define lo que puedes hacer con el idioma, no solo la gramática que conoces.",
    sectionCefrLink: "Ver el desglose completo de lo que cubre cada nivel para developers",
    sectionCefrLinkHref: "/cefr",
    sectionRequirementsTitle: "¿Qué nivel necesitas?",
    sectionRequirementsIntro:
      "No hay una respuesta única, pero aquí tienes un mapa realista basado en situaciones laborales comunes para developers:",
    requirements: [
      {
        situation: "Trabajo remoto en empresa local o regional",
        minLevel: "B1",
        description:
          "Te comunicarás con tu equipo principalmente por escrito: Slack, pull requests, tickets de Jira. B1 es suficiente para escribir mensajes claros y entender documentación técnica. Las reuniones en inglés son ocasionales, así que las lagunas son menos visibles.",
      },
      {
        situation: "Equipo internacional (inglés hablado a diario)",
        minLevel: "B2",
        description:
          "Standups, discusiones de code review, retrospectivas de sprint y 1:1s ocurren en inglés cada día. Con B2 puedes participar activamente, expresar opiniones y manejar la mayoría de situaciones sin demasiado esfuerzo. Con B1 funciona, pero te sentirás limitado con frecuencia.",
      },
      {
        situation: "FAANG / Big Tech (empresa de EE.UU. o Reino Unido)",
        minLevel: "B2+",
        description:
          "Además de la comunicación diaria, tendrás que presentar ante stakeholders, liderar discusiones técnicas y escribir documentos que llegan a decenas de ingenieros. Un B2 sólido te abre la puerta. En C1 te sientes cómodo.",
      },
      {
        situation: "Contribuciones a proyectos open source",
        minLevel: "B1",
        description:
          "La mayor parte de la colaboración open source es escrita: issues, pull requests y comentarios de revisión. B1 es funcional aquí. La calidad de tu código importa mucho más que tu gramática.",
      },
      {
        situation: "Charlas en conferencias",
        minLevel: "C1",
        description:
          "Preparar una charla de 30 minutos, gestionar preguntas en directo y hacer networking con asistentes internacionales con comodidad requiere C1. Con B2 puedes hacerlo, pero necesitarás bastante más preparación.",
      },
    ],
    sectionFindTitle: "Cómo saber tu nivel actual",
    sectionFindBody:
      "Puedes hacer el test de nivel de Lingua-e gratis. Cubre comprensión lectora y vocabulario en contextos reales de developer: comentarios de pull requests, frases de standup y documentación técnica. Tarda unos 10 minutos.",
    sectionFindLink: "Hacer el test de nivel gratis",
    sectionFindLinkHref: "/english-for-developers-level-test",
    sectionImproveTitle: "Cómo mejorar desde A1",
    sectionImproveBody:
      "Si estás en A1 o A2, el camino más efectivo es la práctica estructurada sobre contenido específico para developers. Los ejercicios de gramática abstracta no te van a mover tan rápido como practicar exactamente las frases, patrones y vocabulario que usarás en tu trabajo real.",
    sectionImproveLink: "Empezar las lecciones A1 de inglés para developers gratis",
    sectionImproveLinkHref: "/a1",
    labelMinLevel: "Nivel mínimo",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "B2 es el mínimo práctico para equipos internacionales donde los standups y code reviews ocurren en inglés a diario.",
      "B1 es suficiente para roles remotos donde la mayor parte de la comunicación es escrita (Slack, pull requests, Jira).",
      "El CEFR mide lo que puedes hacer con el idioma, no solo el conocimiento gramatical.",
      "Los roles en FAANG y Big Tech requieren un B2 sólido o C1 para presentaciones y comunicación con stakeholders.",
      "La práctica específica para developers (standups, code reviews, docs técnicos) mejora tu nivel más rápido que los ejercicios de gramática genéricos.",
    ],
  },
};

export default function CefrForDevelopersContent() {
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

          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-12">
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

          {/* CEFR quick summary */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{C.sectionCefrTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-4">{C.sectionCefrBody}</p>
            <p className="text-gray-600">
              <Link href={C.sectionCefrLinkHref} className="text-[rgb(255,55,1)] hover:underline font-medium">
                {C.sectionCefrLink} →
              </Link>
            </p>
          </section>

          {/* Level requirements by situation */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{C.sectionRequirementsTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.sectionRequirementsIntro}</p>
            <div className="space-y-6">
              {C.requirements.map((req) => (
                <div key={req.situation} className="border border-gray-100 rounded-2xl p-7">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{req.situation}</h3>
                    <span className="shrink-0 inline-block bg-[rgb(255,55,1)] text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                      {C.labelMinLevel}: {req.minLevel}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{req.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Find your level */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{C.sectionFindTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-5">{C.sectionFindBody}</p>
            <Link
              href={C.sectionFindLinkHref}
              className="inline-block border border-[rgb(255,55,1)] text-[rgb(255,55,1)] font-semibold px-6 py-3 rounded-full hover:bg-[rgb(255,55,1)] hover:text-white transition-colors"
            >
              {C.sectionFindLink} →
            </Link>
          </section>

          {/* How to improve */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{C.sectionImproveTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-5">{C.sectionImproveBody}</p>
            <Link
              href={C.sectionImproveLinkHref}
              className="inline-block bg-[rgb(255,55,1)] text-white font-semibold px-6 py-3 rounded-full hover:bg-[rgb(230,48,0)] transition-colors"
            >
              {C.sectionImproveLink} →
            </Link>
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
