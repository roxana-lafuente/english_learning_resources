import OneOnOneEnInglesContent from "./OneOnOneEnInglesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Talk to Your Manager in English in 1-on-1s",
  description:
    "Phrases and strategies for Spanish-speaking developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
  openGraph: {
    title: "How to Talk to Your Manager in English in 1-on-1s | Lingua-e",
    description:
      "Phrases and strategies for Spanish-speaking developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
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
      name: "How to Talk to Your Manager in English in 1-on-1s",
      item: "https://lingua-e.com/one-on-one-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Talk to Your Manager in English in 1-on-1s",
  description:
    "Phrases and strategies for Spanish-speaking developers to make the most of their 1-on-1 meetings in English: status updates, asking for feedback, discussing blockers, and asking for a promotion.",
  url: "https://lingua-e.com/one-on-one-en-ingles",
  datePublished: "2026-06-16",
  dateModified: "2026-06-16",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function OneOnOneEnInglesPage() {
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
      <OneOnOneEnInglesContent />
    </>
  );
}
