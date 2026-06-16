import SolidPrinciplesContent from "./SolidPrinciplesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SOLID Principles Explained in English: A Guide for Developers",
  description:
    "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
  openGraph: {
    title: "SOLID Principles Explained in English: A Guide for Developers | Lingua-e",
    description:
      "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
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
      name: "SOLID Principles in English",
      item: "https://lingua-e.com/solid-principles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "SOLID Principles Explained in English: A Guide for Developers",
  description:
    "What each SOLID letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",
  url: "https://lingua-e.com/solid-principles",
  datePublished: "2026-06-15",
  dateModified: "2026-06-15",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function SolidPrinciplesPage() {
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
      <SolidPrinciplesContent />
    </>
  );
}
