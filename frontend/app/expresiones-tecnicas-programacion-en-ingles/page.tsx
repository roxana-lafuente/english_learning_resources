import ExpresionesTecnicasContent from "./ExpresionesTecnicasContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "20 Technical Expressions Developers Hear Every Day in English",
    description:
      "Rabbit holes, yak shaving, bike-shedding, spikes, ship it. The idiomatic expressions and informal tech jargon that confuse non-native English speakers in meetings and Slack, with examples and Spanish translations.",
  },
  es: {
    title: "20 Expresiones Técnicas en Inglés que los Programadores Escuchan Todos los Días",
    description:
      "Rabbit holes, yak shaving, bike-shedding, spikes, ship it. Las expresiones idiomáticas y la jerga técnica informal en inglés que confunden a los hablantes no nativos en reuniones y en Slack, con ejemplos y traducción al español.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.en;
  const title = m.title;
  const description = m.description;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lingua-e`,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    alternates: {
      canonical: "https://www.lingua-e.com/expresiones-tecnicas-programacion-en-ingles",
      languages: {
        en: "https://www.lingua-e.com/en/expresiones-tecnicas-programacion-en-ingles",
        es: "https://www.lingua-e.com/es/expresiones-tecnicas-programacion-en-ingles",
        "x-default":
          "https://www.lingua-e.com/en/expresiones-tecnicas-programacion-en-ingles",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://lingua-e.com/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Expresiones técnicas en inglés para programadores",
      item: "https://lingua-e.com/expresiones-tecnicas-programacion-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "20 Expresiones Técnicas en Inglés que los Programadores Escuchan Todos los Días",
  description:
    "Las expresiones idiomáticas y la jerga técnica informal en inglés que confunden a los hablantes no nativos en reuniones y en Slack, con ejemplos y traducción al español.",
  url: "https://lingua-e.com/expresiones-tecnicas-programacion-en-ingles",
  datePublished: "2026-07-15",
  dateModified: "2026-07-15",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".prose p:first-of-type"],
  },
  relatedLink: [
    "https://lingua-e.com/phrasal-verbs",
    "https://lingua-e.com/talking-about-code",
    "https://lingua-e.com/ingles-para-programadores",
  ],
  about: [
    { "@type": "Thing", name: "Technical English expressions for developers" },
    { "@type": "Thing", name: "Expresiones técnicas en inglés programación" },
    { "@type": "Thing", name: "Developer team jargon English" },
    { "@type": "Thing", name: "Informal tech English meetings Slack" },
  ],
  keywords:
    "expresiones técnicas en inglés para programadores, expresiones en inglés programación, frases técnicas en inglés desarrollo de software, jerga técnica inglés developers, rabbit hole inglés, yak shaving, bike-shedding, tech debt inglés, ship it, take offline inglés",
  articleBody:
    "Los equipos de desarrollo de software usan una capa de lenguaje entre el inglés formal y el argot puro. Expresiones como 'let's take this offline', 'that's a rabbit hole', 'we're blocked', 'ship it', 'tech debt', 'spike', 'rubber duck debugging', 'bike-shedding' y 'yak shaving' son comunes en reuniones y Slack pero no aparecen en ningún diccionario. Esta guía explica 12 de las expresiones más comunes con su significado, contexto de uso y ejemplos reales.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Qué significa 'let's take this offline' en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Let's take this offline' significa 'hablemos de esto fuera de esta reunión, en una conversación aparte'. Se dice cuando un tema es demasiado específico para la reunión actual y es mejor discutirlo en un foro más pequeño. No tiene nada que ver con internet.",
      },
    },
    {
      "@type": "Question",
      name: "Qué es un 'spike' en desarrollo de software en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un 'spike' es una tarea de investigación técnica corta y acotada en el tiempo (time-boxed) para investigar un problema o tecnología antes de comprometerse con una solución. Es vocabulario Agile/Scrum estándar. Se usa cuando el equipo no sabe cuánto tiempo llevará algo.",
      },
    },
    {
      "@type": "Question",
      name: "Qué significa 'bike-shedding' en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Bike-shedding' viene de la Ley de la Trivialidad de Parkinson y describe el fenómeno de pasar demasiado tiempo debatiendo detalles triviales mientras se ignoran los importantes. En code reviews o reuniones de planificación, es común discutir mucho sobre nombres de variables (bike-shedding) e ignorar los problemas de arquitectura.",
      },
    },
    {
      "@type": "Question",
      name: "Qué significa 'yak shaving' en programación?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'Yak shaving' describe la cadena de tareas secundarias y aparentemente no relacionadas que tienes que hacer para lograr tu objetivo original, perdiendo de vista lo que querías hacer. Ejemplo: necesitas hacer un deploy, pero primero tienes que actualizar una dependencia, pero eso requiere una versión nueva de Node, pero primero hay que actualizar Homebrew... eso es yak shaving.",
      },
    },
  ],
};

export default function ExpresionesTecnicasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ExpresionesTecnicasContent />
    </>
  );
}
