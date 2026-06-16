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
      <ComoExplicarUnBugContent />
    </>
  );
}
