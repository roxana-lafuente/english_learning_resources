import CodigosEnInglesContent from "./CodigosEnInglesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
  description:
    "The most common dev terms in English for Spanish-speaking developers: PR, WIP, LGTM, deploy, staging, standup, sprint, and 15 more with usage examples.",
  openGraph: {
    title: "Coding Terms in English: The Developer's Spanish-to-English Glossary | Lingua-e",
    description:
      "The most common dev terms in English for Spanish-speaking developers: PR, WIP, LGTM, deploy, staging, standup, sprint, and 15 more with usage examples.",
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
      name: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
      item: "https://lingua-e.com/codigos-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
  description:
    "The most common dev terms in English for Spanish-speaking developers: PR, WIP, LGTM, deploy, staging, standup, sprint, and 15 more with usage examples.",
  url: "https://lingua-e.com/codigos-en-ingles",
  datePublished: "2026-06-10",
  dateModified: "2026-06-10",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
};

export default function CodigosEnInglesPage() {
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
      <CodigosEnInglesContent />
    </>
  );
}
