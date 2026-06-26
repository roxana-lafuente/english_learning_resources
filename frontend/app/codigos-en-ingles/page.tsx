import CodigosEnInglesContent from "./CodigosEnInglesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
    description:
      "If you learned to code in Spanish, these are the terms you encounter every day at work in English teams. Here is what they mean and how to use them.",
  },
  es: {
    title: "Códigos en inglés: glosario técnico para developers hispanohablantes",
    description:
      "Si aprendiste a programar en español, estos son los términos que encuentras cada día en equipos que trabajan en inglés. Esto es lo que significan y cómo usarlos.",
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
      canonical: "https://www.lingua-e.com/codigos-en-ingles",
      languages: {
        "en": "https://www.lingua-e.com/en/codigos-en-ingles",
        "es": "https://www.lingua-e.com/es/codigos-en-ingles",
        "x-default": "https://www.lingua-e.com/en/codigos-en-ingles",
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
      name: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
      item: "https://lingua-e.com/codigos-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
  description:
    "The most common dev terms in English for Spanish-speaking developers: PR, WIP, LGTM, deploy, staging, standup, sprint, and 15 more with usage examples.",
  url: "https://lingua-e.com/codigos-en-ingles",
  datePublished: "2026-06-10",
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
    "https://lingua-e.com/coding-acronyms",
    "https://lingua-e.com/talking-about-code",
    "https://lingua-e.com/code-review-comments",
  ],
  about: [
    { "@type": "Thing", "name": "Technical vocabulary Spanish to English" },
    { "@type": "Thing", "name": "Programming terms in English" },
    { "@type": "Thing", "name": "English for Spanish-speaking developers" },
    { "@type": "Thing", "name": "Software development glossary" },
  ],
  keywords: "codigos en ingles, terminos programacion ingles, glosario developer español ingles, pull request español, deploy en ingles, standup ingles, vocabulario tecnico ingles, programacion en ingles",
  articleBody: "Si aprendiste a programar en español, las palabras del trabajo diario como deploy, pull request, standup y sprint pueden ser confusas en contexto. Este glosario cubre los 20 términos más usados en equipos de software que trabajan en inglés.",
};

export default function CodigosEnInglesPage() {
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
      <CodigosEnInglesContent />
    </>
  );
}
