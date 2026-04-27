import CodingAcronymsContent from "./CodingAcronymsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coding Acronyms Every Developer Should Know",
  description:
    "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
  alternates: { canonical: "/coding-acronyms" },
  openGraph: {
    title: "Coding Acronyms Every Developer Should Know — Lingua-e",
    description:
      "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
    url: "/coding-acronyms",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Acronyms Every Developer Should Know",
  description:
    "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
  url: "https://lingua-e.com/coding-acronyms",
  datePublished: "2024-01-01",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function CodingAcronymsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <CodingAcronymsContent />
    </>
  );
}
