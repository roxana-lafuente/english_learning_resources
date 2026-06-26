import EnglishForDevelopersContent from "./EnglishForDevelopersContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English for Developers: How to Practice the English You Use at Work",
    description:
      "Generic English courses teach you how to order coffee and describe your family. Here is what developers actually need, and how to practice it.",
  },
  es: {
    title: "Inglés para developers: cómo practicar el inglés que usas en el trabajo",
    description:
      "Los cursos genéricos de inglés te enseñan a pedir un café y describir tu familia. Esto es lo que los developers realmente necesitan, y cómo practicarlo.",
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
      canonical: "https://www.lingua-e.com/english-for-developers",
      languages: {
        "en": "https://www.lingua-e.com/en/english-for-developers",
        "es": "https://www.lingua-e.com/es/english-for-developers",
        "x-default": "https://www.lingua-e.com/en/english-for-developers",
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
      name: "English for Developers: How to Practice the English You Use at Work",
      item: "https://lingua-e.com/english-for-developers",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English for Developers: How to Practice the English You Use at Work",
  description:
    "Why generic English courses fail developers, and how to practice the 5 situations that matter: standups, code reviews, 1:1s, incidents, and technical docs.",
  url: "https://lingua-e.com/english-for-developers",
  datePublished: "2026-06-09",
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
    "https://lingua-e.com/cefr",
    "https://lingua-e.com/coding-acronyms",
  ],
  about: [
    { "@type": "Thing", "name": "Technical English for developers" },
    { "@type": "Thing", "name": "English language learning for programmers" },
    { "@type": "Thing", "name": "Professional English communication" },
    { "@type": "Thing", "name": "ESL software engineers" },
  ],
  keywords: "English for developers, technical English practice, developer English course, ESL programmers, English for software engineers, standup English, code review English, professional English developers",
  articleBody: "Generic English courses fail developers because they teach vocabulary for restaurants and airports, not for standups, code reviews, and technical documentation. Fluency for developers comes from practicing the exact contexts you use at work: standup phrases, PR descriptions, and incident reports.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Why do generic English courses not work for software developers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Generic English courses are designed for tourists and students. They teach vocabulary for restaurants, airports, and small talk. Developers need different English: explaining a bug in a standup, pushing back on a design decision in a code review, describing a production incident, and writing pull request descriptions. No phrasebook teaches that.",
      },
    },
    {
      "@type": "Question",
      name: "What are the most important English situations for software developers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The five situations where developer English matters most are: daily standups (describing what you did, what you are doing, and what is blocking you), code reviews (leaving precise and diplomatic comments), 1:1 meetings with your manager (advocating for yourself and discussing growth), incident response (communicating clearly under pressure), and technical documentation (README files, ADRs, and pull request descriptions).",
      },
    },
    {
      "@type": "Question",
      name: "How can a developer improve their English fluency faster?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fluency comes from repeated exposure to the same contexts, not from studying grammar rules. The fastest path for developers is to practice the exact sentences, patterns, and vocabulary used in their actual work: standup phrases, code review comments, and technical vocabulary. Context-specific practice builds automatic recall far faster than general vocabulary drills.",
      },
    },
    {
      "@type": "Question",
      name: "What English phrases do I need for a daily standup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a daily standup, you need phrases for three things: reporting what you did yesterday ('I finished the authentication refactor and opened a PR for review'), reporting what you are doing today ('Today I am starting the password reset flow'), and reporting blockers ('I am blocked on the third-party API credentials, I need access from the DevOps team'). The standup is structured, so a small set of phrases covers most situations.",
      },
    },
  ],
};

export default function EnglishForDevelopersPage() {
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
      <EnglishForDevelopersContent />
    </>
  );
}
