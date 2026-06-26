import CefrContent from "./CefrContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "What is CEFR? English levels A1 to C2 for developers",
    description:
      "CEFR (Common European Framework of Reference for Languages) is the international standard for measuring language ability. Every lesson in Lingua-e is mapped to a level, so you always know where you stand and what to work on next.",
  },
  es: {
    title: "Niveles CEFR",
    description:
      "El CEFR (Marco Común Europeo de Referencia para las Lenguas) es el estándar internacional para medir el nivel de idioma. Cada lección en Lingua-e está mapeada a un nivel, para que siempre sepas dónde estás y en qué trabajar a continuación.",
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
      canonical: "https://www.lingua-e.com/cefr",
      languages: {
        "en": "https://www.lingua-e.com/en/cefr",
        "es": "https://www.lingua-e.com/es/cefr",
        "x-default": "https://www.lingua-e.com/en/cefr",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "CEFR Levels Explained for Software Developers", item: "https://lingua-e.com/cefr" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "CEFR Levels Explained for Software Developers",
  description:
    "Understand the CEFR language scale from A1 (Beginner) to C2 (Proficient). See the grammar, vocabulary, and developer topics covered at each level in Lingua-e.",
  url: "https://lingua-e.com/cefr",
  datePublished: "2026-04-21",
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
    "https://lingua-e.com/verb-tenses",
  ],
  about: [
    { "@type": "Thing", "name": "CEFR language levels" },
    { "@type": "Thing", "name": "English for software developers" },
    { "@type": "Thing", "name": "Language learning for programmers" },
    { "@type": "Thing", "name": "Professional English proficiency" },
  ],
  keywords: "CEFR levels, A1 B1 B2 C1 English, English for developers, language levels explained, developer English, CEFR scale, software engineer English, ESL developers",
  articleBody: "CEFR (Common European Framework of Reference for Languages) maps language ability to six levels from A1 to C2. For developers, B2 is the practical minimum for international teams with daily spoken English in standups and code reviews.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is CEFR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "CEFR stands for Common European Framework of Reference for Languages. It is the international standard for measuring language ability, with six levels: A1 and A2 (beginner), B1 and B2 (intermediate), and C1 and C2 (advanced). Every lesson in Lingua-e is mapped to a CEFR level so learners always know where they stand.",
      },
    },
    {
      "@type": "Question",
      name: "What can a developer do in English at A1 level?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At A1, a developer can introduce themselves, name their job, and handle the most basic work interactions using simple words and short sentences. Topics covered include greetings, describing your work, asking basic questions, and participating in a simple daily standup.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between B1 and B2 English for a developer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At B1, a developer can handle most everyday work situations: standups, retrospectives, and one-on-ones. They can express opinions and agree or disagree professionally. At B2, they can debate ideas, write documentation, negotiate, and express complex thoughts with precision. B2 is the level needed for international teams with daily spoken English.",
      },
    },
    {
      "@type": "Question",
      name: "Which CEFR level do I need to work on an international team?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a remote job with mostly written communication, B1 is enough. For an international team with daily spoken English (standups, code reviews, 1:1s), B2 is the practical minimum. For FAANG or presenting to stakeholders, you need strong B2 to C1.",
      },
    },
    {
      "@type": "Question",
      name: "How is CEFR used in Lingua-e?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every lesson in Lingua-e is mapped to a CEFR level and a specific developer topic. A1 lessons cover greetings, basic vocabulary, and simple standup phrases. A2 lessons cover past tense updates, making suggestions, and asking questions. Higher levels are being added progressively.",
      },
    },
  ],
};

export default function CefrPage() {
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
      <CefrContent />
    </>
  );
}
