import TechnicalInterviewQuestionsContent from "./TechnicalInterviewQuestionsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const SITE_URL = "https://lingua-e.com";

const META = {
  en: {
    title:
      "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
    description:
      "You know the concepts. The challenge is explaining them clearly, using the right vocabulary, and sounding confident while thinking out loud. This guide gives you the example answers and vocabulary you need.",
  },
  es: {
    title:
      "10 Preguntas de Entrevistas Técnicas que Todo Developer Debe Saber Responder en Inglés",
    description:
      "Ya sabes los conceptos. El desafío es explicarlos con claridad, usar el vocabulario correcto y sonar seguro mientras piensas en voz alta. Esta guía te da las respuestas de ejemplo y el vocabulario que necesitas.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.en;
  const title = m.title;
  const description = m.description;
  const canonical =
    locale === "es"
      ? `${SITE_URL}/es/technical-interview-questions`
      : `${SITE_URL}/en/technical-interview-questions`;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lingua-e`,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    alternates: {
      canonical,
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://lingua-e.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://lingua-e.com/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
      item: "https://lingua-e.com/technical-interview-questions",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
  description:
    "10 common technical interview questions with example answers in English, key vocabulary, and what the interviewer is really looking for. Designed for Spanish-speaking developers.",
  url: "https://lingua-e.com/technical-interview-questions",
  datePublished: "2026-06-20",
  dateModified: "2026-06-20",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://lingua-e.com",
  },
  inLanguage: ["en", "es"],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between a monolith and microservices?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A monolith is a single deployable unit. Microservices split the system into independent services. Monoliths are simpler to start; microservices scale better but add operational complexity.",
      },
    },
    {
      "@type": "Question",
      name: "How do you handle two users buying the same item at the same time?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use a database transaction with locking: either optimistic locking with a version field that fails on conflict, or pessimistic locking that blocks concurrent writes to the same row.",
      },
    },
    {
      "@type": "Question",
      name: "What is cache invalidation and why is it hard?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cache invalidation is deciding when to remove or update a cached value. It is hard because the cache and the source of truth can diverge, causing stale data bugs that are difficult to reproduce.",
      },
    },
  ],
};

export default function TechnicalInterviewQuestionsPage() {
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
      <TechnicalInterviewQuestionsContent />
    </>
  );
}
