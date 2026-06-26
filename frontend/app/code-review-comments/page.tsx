import CodeReviewCommentsContent from "./CodeReviewCommentsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Code Review Comments in English: Orders, Suggestions, and What Actually Blocks a Merge",
    description:
      "How to write pull request comments that are clear, professional, and do not accidentally sound rude or confusing.",
  },
  es: {
    title: "Comentarios en code reviews en inglés: órdenes, sugerencias y qué bloquea un merge",
    description:
      "Cómo escribir comentarios en pull requests que sean claros, profesionales y no suenen accidentalmente bruscos o confusos.",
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
      canonical: "https://www.lingua-e.com/code-review-comments",
      languages: {
        "en": "https://www.lingua-e.com/en/code-review-comments",
        "es": "https://www.lingua-e.com/es/code-review-comments",
        "x-default": "https://www.lingua-e.com/en/code-review-comments",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Code Review Comments in English",
      item: "https://lingua-e.com/code-review-comments",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Code Review Comments in English: Orders, Suggestions, and What Blocks a Merge",
  description:
    "How to write pull request comments that are clear and professional: the difference between orders and suggestions, blocking vs nice-to-have, and how to handle scope creep.",
  url: "https://lingua-e.com/code-review-comments",
  datePublished: "2026-06-13",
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
    "https://lingua-e.com/coding-acronyms",
    "https://lingua-e.com/talking-about-code",
    "https://lingua-e.com/phrasal-verbs",
  ],
  about: [
    { "@type": "Thing", "name": "Code review communication" },
    { "@type": "Thing", "name": "Pull request comments English" },
    { "@type": "Thing", "name": "Professional feedback in software teams" },
    { "@type": "Thing", "name": "Developer English writing" },
  ],
  keywords: "code review comments English, blocking PR comment, nit code review, pull request feedback, LGTM review, professional code review language, developer feedback English, PR approval phrases",
  articleBody: "The difference between an order and a suggestion in code review can change how your teammates feel about working with you. Use questions ('Could you change this?') for suggestions and reserve imperative form ('Change this') only for blocking issues. Prefix minor optional comments with 'Nit:' so the author knows they are not blockers.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the difference between an order and a suggestion in code review comments?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Orders use imperative form like 'Change this', while suggestions use questions like 'Could you change this?' Questions invite collaboration and sound more professional.",
      },
    },
    {
      "@type": "Question",
      name: "What words signal a blocking comment in code review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use 'Blocking:', 'Must fix:', or 'This needs to be fixed before merging' to mark issues that prevent the PR from being merged.",
      },
    },
    {
      "@type": "Question",
      name: "What is a nit in code review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A nit is a tiny, optional style preference that will never block a merge. Use 'Nit:' followed by the suggestion to mark minor issues.",
      },
    },
    {
      "@type": "Question",
      name: "How should I respond to code review comments I disagree with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Explain your perspective: 'I see your point, but I went with this approach because...' or ask for clarification rather than dismissing the feedback.",
      },
    },
  ],
};

export default function CodeReviewCommentsPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CodeReviewCommentsContent />
    </>
  );
}
