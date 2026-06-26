import InglesProgramadoresContent from "./InglesProgramadoresContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English for Programmers: The Complete Guide to Working at International Companies",
    description:
      "Everything you need to know to use English confidently as a software developer, from daily standups to technical interviews.",
  },
  es: {
    title: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
    description:
      "Todo lo que necesitas saber para usar el inglés con confianza como developer, desde el daily standup hasta las entrevistas técnicas.",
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
      canonical: "https://www.lingua-e.com/ingles-para-programadores",
      languages: {
        "en": "https://www.lingua-e.com/en/ingles-para-programadores",
        "es": "https://www.lingua-e.com/es/ingles-para-programadores",
        "x-default": "https://www.lingua-e.com/en/ingles-para-programadores",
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
      name: "Inglés para Programadores",
      item: "https://lingua-e.com/ingles-para-programadores",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Inglés para Programadores: La Guía Completa para Trabajar en Empresas Internacionales",
  description:
    "Todo lo que necesitas para usar el inglés como developer: standups, pull requests, emails, entrevistas técnicas y vocabulario técnico.",
  url: "https://lingua-e.com/ingles-para-programadores",
  datePublished: "2026-06-16",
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
    { "@type": "Thing", "name": "Inglés para programadores" },
    { "@type": "Thing", "name": "English for international tech companies" },
    { "@type": "Thing", "name": "Developer English for Spanish speakers" },
    { "@type": "Thing", "name": "Technical English career skills" },
  ],
  keywords: "ingles para programadores, ingles tecnico developers, ingles empresas internacionales, standup ingles, pull request descripcion ingles, entrevista tecnica ingles, nivel ingles trabajo remoto, vocabulario developer ingles",
  articleBody: "Para usar el inglés con confianza como developer necesitas dominar cinco situaciones: el daily standup, las code reviews, los emails profesionales, las entrevistas técnicas y la documentación. Practicar las frases exactas de cada contexto genera automatismo más rápido que estudiar gramática general.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What English phrases do developers need for daily standups?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For daily standups, developers need three sets of phrases: reporting yesterday ('I finished the login page yesterday', 'I wrapped up the authentication refactor'), reporting today ('Today I am working on the payment integration', 'I am picking up the bug in the checkout flow'), and reporting blockers ('I am blocked on the third-party API credentials', 'No blockers on my end'). These patterns cover the vast majority of standup situations.",
      },
    },
    {
      "@type": "Question",
      name: "How do I write a professional pull request description in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A good pull request description explains what the change does, why it was needed, and any relevant context for the reviewer. Example: 'This PR adds a rate limiter to the forgot-password endpoint. Without it, an attacker can flood a target inbox with reset emails.' Aim for short, precise sentences. Use the present tense to describe what the code does and the past tense to explain the problem that motivated the change.",
      },
    },
    {
      "@type": "Question",
      name: "What English do I need for a technical interview at an international company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a technical interview, you need vocabulary to describe your approach to a problem, explain tradeoffs, ask clarifying questions, and walk through your solution step by step. Key phrases include: 'My initial approach would be...', 'One tradeoff here is...', 'Could you clarify whether...', and 'Let me walk you through the algorithm.' Practicing these patterns out loud before the interview reduces hesitation under pressure.",
      },
    },
    {
      "@type": "Question",
      name: "Which English level is needed to work at an international tech company?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a remote role with mostly written communication, B1 is the practical minimum. For daily spoken English in standups, code reviews, and 1:1 meetings, B2 is needed. For senior roles at large US or UK companies, strong B2 to C1 allows you to present to stakeholders, lead technical discussions, and communicate persuasively under pressure.",
      },
    },
  ],
};

export default function InglesProgramadoresPage() {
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
      <InglesProgramadoresContent />
    </>
  );
}
