import TalkingAboutCodeContent from "./TalkingAboutCodeContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Talk About Code in English",
  description:
    "Learn how to explain, present, and discuss code in English: the verbs developers use to describe what code does, sentence patterns for walkthroughs, and phrases for code reviews and pair programming.",
  alternates: { canonical: "/talking-about-code" },
  openGraph: {
    title: "How to Talk About Code in English — Lingua-e",
    description:
      "Learn how to explain, present, and discuss code in English: the verbs developers use to describe what code does, sentence patterns for walkthroughs, and phrases for code reviews and pair programming.",
    url: "/talking-about-code",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "How to Talk About Code in English: Verbs, Patterns, and Phrases for Developers", item: "https://lingua-e.com/talking-about-code" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Talk About Code in English: Verbs, Patterns, and Phrases for Developers",
  description:
    "Learn how to explain, present, and discuss code in English: the verbs developers use to describe what code does, sentence patterns for walkthroughs, and phrases for code reviews and pair programming.",
  url: "https://lingua-e.com/talking-about-code",
  datePublished: "2026-04-21",
  dateModified: "2026-04-27",
  author: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
};

export default function TalkingAboutCodePage() {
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
      <TalkingAboutCodeContent />
    </>
  );
}
