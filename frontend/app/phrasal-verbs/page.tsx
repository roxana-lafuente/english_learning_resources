import PhrasalVerbsContent from "./PhrasalVerbsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phrasal Verbs for Developers",
  description:
    "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
  alternates: { canonical: "/phrasal-verbs" },
  openGraph: {
    title: "Phrasal Verbs for Developers — Lingua-e",
    description:
      "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
    url: "/phrasal-verbs",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Phrasal Verbs for Developers: set up, roll back, hand off, and more", item: "https://lingua-e.com/phrasal-verbs" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Phrasal Verbs for Developers: set up, roll back, hand off, and more",
  description:
    "The most common phrasal verbs used in tech and development work: set up, roll back, hand off, check in, and many more. Meanings and real examples from standups, code reviews, and project work.",
  url: "https://lingua-e.com/phrasal-verbs",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function PhrasalVerbsPage() {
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
      <PhrasalVerbsContent />
    </>
  );
}
