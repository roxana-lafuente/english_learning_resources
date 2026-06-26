import CodingAcronymsContent from "./CodingAcronymsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Coding acronyms in English: LGTM, WIP, PR and more",
    description:
      "A practical reference of the most common acronyms used in software teams, from code reviews to standups. Learn what they mean and how to use them naturally in English.",
  },
  es: {
    title: "Siglas de programación que todo developer debería conocer",
    description:
      "Una referencia práctica de las siglas más usadas en equipos de software, desde code reviews hasta standups. Aprende qué significan y cómo usarlas con naturalidad en inglés.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.en;
  const title = m.title;
  const description = m.description;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lingua-e`,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    alternates: {
      canonical: "https://www.lingua-e.com/coding-acronyms",
      languages: {
        "en": "https://www.lingua-e.com/en/coding-acronyms",
        "es": "https://www.lingua-e.com/es/coding-acronyms",
        "x-default": "https://www.lingua-e.com/en/coding-acronyms",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Coding Acronyms Every Developer Should Know", item: "https://lingua-e.com/coding-acronyms" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Coding Acronyms Every Developer Should Know",
  description:
    "A practical reference of the most common acronyms used in software teams: WIP, LGTM, AFK, ASAP, TBD, and many more. Meanings, usage examples, and context for each.",
  url: "https://lingua-e.com/coding-acronyms",
  datePublished: "2026-04-21",
  dateModified: "2026-06-20",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".prose p:first-of-type"],
  },
  relatedLink: [
    "https://lingua-e.com/code-review-comments",
    "https://lingua-e.com/scrum",
    "https://lingua-e.com/standup-phrases",
  ],
  about: [
    { "@type": "Thing", "name": "Software development acronyms" },
    { "@type": "Thing", "name": "Code review vocabulary" },
    { "@type": "Thing", "name": "Developer team communication" },
    { "@type": "Thing", "name": "Technical English abbreviations" },
  ],
  keywords: "coding acronyms, LGTM meaning, WIP pull request, NIT code review, AFAIK meaning, ETA software, developer abbreviations, tech team acronyms, programming slang",
  articleBody: "LGTM (Looks Good To Me) signals approval in a code review. WIP (Work In Progress) marks a pull request not yet ready to merge. NIT signals a minor optional suggestion. These acronyms are used daily in English-speaking software teams and not knowing them creates confusion.",
};

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Coding Acronyms Used in Software Teams",
  description: "Common abbreviations used in software development: code reviews, standups, project management, and team chat",
  url: "https://lingua-e.com/coding-acronyms",
  hasDefinedTerm: [
    {
      "@type": "DefinedTerm",
      name: "LGTM",
      description: "Looks Good To Me. Used in code reviews to signal approval and readiness to merge.",
    },
    {
      "@type": "DefinedTerm",
      name: "WIP",
      description: "Work In Progress. Used to mark pull requests or tasks that are not yet ready for review or merging.",
    },
    {
      "@type": "DefinedTerm",
      name: "NIT",
      description: "Nitpick. A minor, optional suggestion in a code review that is not a blocker.",
    },
    {
      "@type": "DefinedTerm",
      name: "RFC",
      description: "Request For Comments. Used when proposing an idea or change and inviting feedback from the team.",
    },
    {
      "@type": "DefinedTerm",
      name: "AFK",
      description: "Away From Keyboard. Used in Slack or chat to indicate you are temporarily unavailable.",
    },
    {
      "@type": "DefinedTerm",
      name: "OOO",
      description: "Out Of Office. Used to indicate you are on vacation or unavailable for an extended period.",
    },
    {
      "@type": "DefinedTerm",
      name: "TL;DR",
      description: "Too Long; Didn't Read. A short summary placed at the top or bottom of a long message or document.",
    },
    {
      "@type": "DefinedTerm",
      name: "AFAIK",
      description: "As Far As I Know. Used when sharing information you believe to be true but cannot fully confirm.",
    },
    {
      "@type": "DefinedTerm",
      name: "ETA",
      description: "Estimated Time of Arrival. In software teams, the expected time a task, fix, or release will be ready.",
    },
    {
      "@type": "DefinedTerm",
      name: "TBD",
      description: "To Be Determined. Used when a decision or detail has not yet been finalized.",
    },
    {
      "@type": "DefinedTerm",
      name: "IMO",
      description: "In My Opinion. Used to flag a personal view rather than a statement of fact.",
    },
    {
      "@type": "DefinedTerm",
      name: "FYI",
      description: "For Your Information. Used to share information without requiring action from the recipient.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does LGTM mean in a code review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "LGTM stands for Looks Good To Me. It is used in code reviews to signal approval. When a reviewer writes LGTM, it means the code is ready to merge. Example: \"The logic is solid and tests pass. LGTM, merging.\"",
      },
    },
    {
      "@type": "Question",
      name: "What does WIP mean on a pull request?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "WIP stands for Work In Progress. A WIP pull request is not ready for review. It is opened early to get early feedback, share progress, or prevent someone else from working on the same thing. Example: \"WIP: don't merge yet, I'm still refactoring the auth flow.\"",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between AFAIK and IIRC in Slack?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AFAIK means As Far As I Know, used when you are sharing information you believe to be true but cannot fully confirm. IIRC means If I Recall Correctly, used when relying on memory. Example: \"AFAIK the rate limit is 100 requests per minute\" vs \"IIRC we disabled that feature flag last quarter.\"",
      },
    },
    {
      "@type": "Question",
      name: "What does ETA mean in a software team context?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ETA stands for Estimated Time of Arrival, but in software teams it means the expected time something will be done. \"What's the ETA on the hotfix?\" means \"When will the hotfix be ready?\" It is used for releases, fixes, responses, and feature delivery.",
      },
    },
    {
      "@type": "Question",
      name: "What does NIT mean in a code review comment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "NIT stands for Nitpick. It signals that the comment is minor and optional, not a blocker. Reviewers use it to suggest small stylistic or naming improvements without requiring the author to make the change before merging. Example: \"NIT: rename this variable to something more descriptive.\"",
      },
    },
  ],
};

export default function CodingAcronymsPage() {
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CodingAcronymsContent />
    </>
  );
}
