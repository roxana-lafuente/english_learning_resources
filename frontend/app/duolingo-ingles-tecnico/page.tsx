import DuolingoInglesTecnicoContent from "./DuolingoInglesTecnicoContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Why Duolingo Is Not Improving Your Technical English",
    description:
      "You have a streak. You complete every lesson. But you still freeze in standups and code reviews. Here is why Duolingo is not the right tool for a developer's English goals.",
  },
  es: {
    title: "Por Qué Duolingo No Está Mejorando Tu Inglés Técnico",
    description:
      "Tienes racha. Completas cada lección. Pero en el standup y el code review todavía te bloqueas. Aquí está el motivo por el que Duolingo no es la herramienta adecuada para los objetivos de inglés de un developer.",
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
      canonical: "https://www.lingua-e.com/duolingo-ingles-tecnico",
      languages: {
        "en": "https://www.lingua-e.com/en/duolingo-ingles-tecnico",
        "es": "https://www.lingua-e.com/es/duolingo-ingles-tecnico",
        "x-default": "https://www.lingua-e.com/en/duolingo-ingles-tecnico",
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
      name: "Por Qué Duolingo No Mejora Tu Inglés Técnico",
      item: "https://lingua-e.com/duolingo-ingles-tecnico",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Por Qué Duolingo No Mejora Tu Inglés Técnico: Guía para Developers",
  description:
    "Duolingo es bueno para principiantes, pero no enseña el inglés que necesitas como developer. Descubre por qué y qué hacer en cambio para mejorar tu inglés técnico.",
  url: "https://lingua-e.com/duolingo-ingles-tecnico",
  datePublished: "2026-06-17",
  dateModified: "2026-06-20",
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
    "https://lingua-e.com/cefr-for-developers",
    "https://lingua-e.com/english-for-developers",
    "https://lingua-e.com/coding-acronyms",
  ],
  about: [
    { "@type": "Thing", "name": "Duolingo limitations for developers" },
    { "@type": "Thing", "name": "Technical English learning" },
    { "@type": "Thing", "name": "Developer English courses" },
    { "@type": "Thing", "name": "English learning for programmers" },
  ],
  keywords: "Duolingo ingles tecnico, alternativa Duolingo programadores, ingles tecnico developers, por que Duolingo no funciona, aprender ingles trabajo tech, ingles standup, curso ingles programadores, Duolingo nivel developer",
  articleBody: "Duolingo enseña vocabulario general como comida y viajes, pero un developer necesita inglés para standups, pull requests, code reviews y entrevistas técnicas. Duolingo rara vez lleva a los estudiantes más allá del nivel A2, y ninguna de sus lecciones cubre el vocabulario técnico que se usa a diario en equipos de software.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does Duolingo teach technical English for developers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Duolingo focuses on general vocabulary like food and travel. Developer English requires terms like pull request, regression, sprint, and code review.",
      },
    },
    {
      "@type": "Question",
      name: "What English level do I need to work at an international tech company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most international tech companies require at least B2 level. Duolingo rarely gets learners past A2, and its content does not target developer contexts.",
      },
    },
    {
      "@type": "Question",
      name: "What should I use instead of Duolingo to learn technical English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Practice the English you actually use at work: standup phrases, code review comments, professional emails, and developer vocabulary in your specific field.",
      },
    },
  ],
};

export default function DuolingoInglesTecnicoPage() {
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
      <DuolingoInglesTecnicoContent />
    </>
  );
}
