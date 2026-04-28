import ScrumContent from "./ScrumContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scrum Meetings in English",
  description:
    "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
  alternates: { canonical: "/scrum" },
  openGraph: {
    title: "Scrum Meetings in English — Lingua-e",
    description:
      "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
    url: "/scrum",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Scrum Meetings in English: Vocabulary and Phrases for Developers", item: "https://lingua-e.com/scrum" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Scrum Meetings in English: Vocabulary and Phrases for Developers",
  description:
    "A practical guide to every Scrum ceremony in English: daily standup, sprint planning, sprint review, retrospective, and backlog refinement. Vocabulary, phrases, and tips for developers.",
  url: "https://lingua-e.com/scrum",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function ScrumPage() {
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
      <ScrumContent />
    </>
  );
}
