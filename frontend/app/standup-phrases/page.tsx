import StandupPhrasesContent from "./StandupPhrasesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "50 English Phrases for Your Daily Standup",
  description:
    "A ready-to-use phrase bank for software developers: what you did yesterday, what you are doing today, what is coming up, and how to communicate blockers in English.",
  openGraph: {
    title: "50 English Phrases for Your Daily Standup | Lingua-e",
    description:
      "A ready-to-use phrase bank for software developers: what you did yesterday, what you are doing today, what is coming up, and how to communicate blockers in English.",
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
      name: "50 English Phrases for Your Daily Standup",
      item: "https://lingua-e.com/standup-phrases",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "50 English Phrases for Your Daily Standup",
  description:
    "A ready-to-use phrase bank for software developers: what you did yesterday, what you are doing today, what is coming up, and how to communicate blockers in English.",
  url: "https://lingua-e.com/standup-phrases",
  datePublished: "2026-06-12",
  dateModified: "2026-06-12",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function StandupPhrasesPage() {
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
      <StandupPhrasesContent />
    </>
  );
}
