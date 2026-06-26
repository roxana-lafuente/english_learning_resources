import ComoExplicarUnBugContent from "./ComoExplicarUnBugContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "How to Explain a Bug in English",
    description:
      "The vocabulary, sentence structures, and templates you need to explain bugs clearly in standups, tickets, Slack, and code reviews.",
  },
  es: {
    title: "Cómo Explicar un Bug en Inglés",
    description:
      "El vocabulario, las estructuras y las plantillas que necesitas para explicar bugs con claridad en standups, tickets, Slack y code reviews.",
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
      canonical: "https://www.lingua-e.com/como-explicar-un-bug",
      languages: {
        "en": "https://www.lingua-e.com/en/como-explicar-un-bug",
        "es": "https://www.lingua-e.com/es/como-explicar-un-bug",
        "x-default": "https://www.lingua-e.com/en/como-explicar-un-bug",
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
      name: "How to Explain a Bug in English",
      item: "https://lingua-e.com/como-explicar-un-bug",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Explain a Bug in English: Vocabulary and Phrases for Developers",
  description:
    "Learn how to explain bugs clearly in English: in standups, Slack, Jira tickets, and to non-technical people. Vocabulary table, example phrases, and a full ticket template.",
  url: "https://lingua-e.com/como-explicar-un-bug",
  datePublished: "2026-05-20",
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
    "https://lingua-e.com/talking-about-code",
    "https://lingua-e.com/standup-phrases",
    "https://lingua-e.com/code-review-comments",
  ],
  about: [
    { "@type": "Thing", "name": "Bug reporting in English" },
    { "@type": "Thing", "name": "Software debugging communication" },
    { "@type": "Thing", "name": "Incident description vocabulary" },
    { "@type": "Thing", "name": "Technical English for developers" },
  ],
  keywords: "explain bug English, bug report English, regression meaning, severity levels English, bug ticket template, explain error English, steps to reproduce English, Jira bug English, developer bug vocabulary",
  articleBody: "A good bug report in English has five parts: what you expected to happen, what actually happened, steps to reproduce, environment or context, and severity or impact. For non-technical stakeholders, remove jargon and focus on user impact: 'The checkout button stops working when the cart has more than 10 items.'",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the five parts of a good bug report?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "What you expected to happen, what actually happened, steps to reproduce, environment or context, and severity or impact.",
      },
    },
    {
      "@type": "Question",
      name: "How do I explain a bug to a non-technical person?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Remove jargon and focus on user impact. Instead of 'null pointer in checkout' say 'The checkout button stops working when the cart has more than 10 items.'",
      },
    },
    {
      "@type": "Question",
      name: "What phrases signal different bug severity levels?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Critical: 'This is blocking all users'; High: 'It affects 20% of users on mobile'; Medium: 'It is inconvenient but has a workaround.'",
      },
    },
    {
      "@type": "Question",
      name: "What is a regression in software?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A bug that was not present before and appeared after a recent change. Example: 'The new deploy introduced a regression in the payment flow.'",
      },
    },
  ],
};

export default function ComoExplicarUnBugPage() {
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
      <ComoExplicarUnBugContent />
    </>
  );
}
