import TechnicalInterviewQuestionsContent from "./TechnicalInterviewQuestionsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "10 Technical Interview Questions Every Developer Should Know How to Answer in English",
  description:
    "10 common technical interview questions with example answers in English, key vocabulary, and what the interviewer is really looking for. Designed for Spanish-speaking developers.",
  openGraph: {
    title:
      "10 Technical Interview Questions Every Developer Should Know | Lingua-e",
    description:
      "10 common technical interview questions with example answers in English, key vocabulary, and what the interviewer is really looking for. Designed for Spanish-speaking developers.",
  },
  alternates: {
    canonical: "https://lingua-e.com/technical-interview-questions",
  },
};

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
