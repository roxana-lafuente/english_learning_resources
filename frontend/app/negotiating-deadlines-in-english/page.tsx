import NegotiatingDeadlinesContent from "./NegotiatingDeadlinesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Negotiate Deadlines in English: Phrases and Strategies for Developers",
  description:
    "Learn how to push back on unrealistic deadlines, flag risks early, ask for more time, and negotiate scope in professional English. Exact phrases for Spanish-speaking developers.",
  openGraph: {
    title: "How to Negotiate Deadlines in English | Lingua-e",
    description:
      "Learn how to push back on unrealistic deadlines, flag risks early, ask for more time, and negotiate scope in professional English. Exact phrases for Spanish-speaking developers.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    {
      "@type": "ListItem",
      position: 2,
      name: "How to Negotiate Deadlines in English",
      item: "https://lingua-e.com/negotiating-deadlines-in-english",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Negotiate Deadlines in English: Phrases and Strategies for Developers",
  description:
    "Learn how to push back on unrealistic deadlines, flag risks early, ask for more time, and negotiate scope in professional English. Exact phrases for Spanish-speaking developers.",
  url: "https://lingua-e.com/negotiating-deadlines-in-english",
  datePublished: "2026-06-18",
  dateModified: "2026-06-18",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I tell my manager I cannot meet a deadline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Always explain why and offer an alternative date or reduced scope. Say: 'I can deliver X by Friday, but Y would need to move to next sprint.'",
      },
    },
    {
      "@type": "Question",
      name: "What should I say when I need more time to finish a task?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Acknowledge, give a reason, and propose a new date: 'I hit an unexpected blocker. Can we move the deadline to Thursday?'",
      },
    },
    {
      "@type": "Question",
      name: "How do I push back on an unrealistic deadline professionally?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "'I want to be realistic with you rather than commit to something I cannot deliver. Can we talk about scope or timeline?'",
      },
    },
  ],
};

export default function NegotiatingDeadlinesPage() {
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
      <NegotiatingDeadlinesContent />
    </>
  );
}
