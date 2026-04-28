import VerbTensesContent from "./VerbTensesContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Verb Tenses for Developers",
  description:
    "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
  alternates: { canonical: "/verb-tenses" },
  openGraph: {
    title: "English Verb Tenses for Developers — Lingua-e",
    description:
      "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
    url: "/verb-tenses",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "English Verb Tenses for Developers: Real Examples from Standups and Code Reviews", item: "https://lingua-e.com/verb-tenses" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English Verb Tenses for Developers: Real Examples from Standups and Code Reviews",
  description:
    "The seven most important English verb tenses explained with real developer examples: standups, code reviews, retrospectives, and more.",
  url: "https://lingua-e.com/verb-tenses",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function VerbTensesPage() {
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
      <VerbTensesContent />
    </>
  );
}
