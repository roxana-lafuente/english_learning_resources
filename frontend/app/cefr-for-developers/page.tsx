import CefrForDevelopersContent from "./CefrForDevelopersContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
    description:
      "CEFR is the international standard for measuring English ability. But what do A1, B2, or C1 actually mean for a developer's day-to-day work? Here is the practical answer.",
  },
  es: {
    title: "CEFR para developers: qué nivel de inglés necesitas para tu carrera en tech",
    description:
      "El CEFR es el estándar internacional para medir el nivel de inglés. Pero, ¿qué significa A1, B2 o C1 para el trabajo diario de un developer? Aquí tienes la respuesta práctica.",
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
      canonical: "https://www.lingua-e.com/cefr-for-developers",
      languages: {
        "en": "https://www.lingua-e.com/en/cefr-for-developers",
        "es": "https://www.lingua-e.com/es/cefr-for-developers",
        "x-default": "https://www.lingua-e.com/en/cefr-for-developers",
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
      name: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
      item: "https://lingua-e.com/cefr-for-developers",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CEFR for Developers: Which English Level Do You Need for Your Tech Career?",
  description:
    "Which CEFR level do you need for a remote job, an international team, or FAANG? A practical guide for software developers with a roadmap to improve.",
  url: "https://lingua-e.com/cefr-for-developers",
  datePublished: "2026-06-11",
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
    "https://lingua-e.com/cefr",
    "https://lingua-e.com/english-for-developers",
    "https://lingua-e.com/technical-interview-questions",
  ],
  about: [
    { "@type": "Thing", "name": "CEFR English levels for developers" },
    { "@type": "Thing", "name": "Tech career English requirements" },
    { "@type": "Thing", "name": "B2 English for remote work" },
    { "@type": "Thing", "name": "Developer English proficiency" },
  ],
  keywords: "CEFR for developers, English level remote job, B2 English tech career, FAANG English level, developer English requirement, C1 English programmer, CEFR scale software engineer, international tech job English",
  articleBody: "For a remote developer job with mostly written communication, B1 is enough. For an international team with daily spoken English in standups and code reviews, B2 is the practical minimum. For FAANG or roles presenting to stakeholders, strong B2 to C1 is needed.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What CEFR level do I need for a remote developer job?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a remote job at a local or regional company where communication is mostly written (Slack, pull requests, Jira), B1 is enough. You can write clear messages and understand technical documentation at B1. For a fully international team with daily spoken English in standups and code reviews, B2 is the practical minimum.",
      },
    },
    {
      "@type": "Question",
      name: "What English level do I need for a FAANG interview?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For FAANG or large US and UK tech companies, you need strong B2 as a minimum to get through the door. Beyond daily communication, you will need to present to stakeholders, lead technical discussions, and write documents that reach dozens of engineers. C1 is where participation becomes comfortable rather than effortful.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between B1 and B2 English for a developer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At B1, you can handle most everyday work situations in writing and can participate in simple spoken interactions. At B2, you can debate ideas, handle nuance, express complex thoughts with precision, and manage real-time conversations without major effort. B1 will get you through written pull requests and Jira tickets; B2 is what you need when meetings and disagreements happen live.",
      },
    },
    {
      "@type": "Question",
      name: "How do I find out my current English level as a developer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can take the free Lingua-e English level test at lingua-e.com/english-for-developers-level-test. It covers reading comprehension and vocabulary in real developer contexts: pull request comments, standup phrases, and technical documentation. The test takes about 10 minutes and gives you an instant result mapped to the CEFR scale.",
      },
    },
  ],
};

export default function CefrForDevelopersPage() {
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
      <CefrForDevelopersContent />
    </>
  );
}
