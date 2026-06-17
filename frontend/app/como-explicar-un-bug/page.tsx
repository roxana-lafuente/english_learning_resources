import ComoExplicarUnBugContent from "./ComoExplicarUnBugContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Explain a Bug in English: Vocabulary and Phrases for Developers",
  description:
    "Learn how to explain bugs clearly in English: in standups, Slack, Jira tickets, and to non-technical people. Vocabulary table, example phrases, and a full ticket template.",
  openGraph: {
    title:
      "How to Explain a Bug in English: Vocabulary and Phrases for Developers | Lingua-e",
    description:
      "Learn how to explain bugs clearly in English: in standups, Slack, Jira tickets, and to non-technical people. Vocabulary table, example phrases, and a full ticket template.",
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
      name: "How to Explain a Bug in English",
      item: "https://lingua-e.com/como-explicar-un-bug",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Explain a Bug in English: Vocabulary and Phrases for Developers",
  description:
    "Learn how to explain bugs clearly in English: in standups, Slack, Jira tickets, and to non-technical people. Vocabulary table, example phrases, and a full ticket template.",
  url: "https://lingua-e.com/como-explicar-un-bug",
  datePublished: "2026-05-20",
  dateModified: "2026-05-20",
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
      name: "What are the five parts of a good bug report?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "What you expected to happen, what actually happened, steps to reproduce, environment or context, and severity or impact.",
      },
    },
    {
      "@type": "Question",
      name: "How do I explain a bug to a non-technical person?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Remove jargon and focus on user impact. Instead of 'null pointer in checkout' say 'The checkout button stops working when the cart has more than 10 items.'",
      },
    },
    {
      "@type": "Question",
      name: "What phrases signal different bug severity levels?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Critical: 'This is blocking all users'; High: 'It affects 20% of users on mobile'; Medium: 'It is inconvenient but has a workaround.'",
      },
    },
    {
      "@type": "Question",
      name: "What is a regression in software?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A bug that was not present before and appeared after a recent change. Example: 'The new deploy introduced a regression in the payment flow.'",
      },
    },
  ],
};

export default function ComoExplicarUnBugPage() {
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
      <ComoExplicarUnBugContent />
    </>
  );
}
