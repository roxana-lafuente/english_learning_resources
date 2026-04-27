import IdiomsContent from "./IdiomsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "English Idioms Used in Tech Teams",
  description:
    "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
  alternates: { canonical: "/idioms" },
  openGraph: {
    title: "English Idioms Used in Tech Teams — Lingua-e",
    description:
      "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
    url: "/idioms",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "English Idioms Used in Tech Teams: boil the ocean, low hanging fruit, and more",
  description:
    "The most common English idioms in software and tech work: boil the ocean, low hanging fruit, wear many hats, move the needle, and more. Plain explanations and real examples from developer conversations.",
  url: "https://lingua-e.com/idioms",
  datePublished: "2024-01-01",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function IdiomsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <IdiomsContent />
    </>
  );
}
