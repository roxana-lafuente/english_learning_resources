import VerbTensesContent from "./VerbTensesContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "English Verb Tenses for Developers",
    description:
      "Understanding verb tenses is the difference between sounding fluent and sounding hesitant. These are the nine essential English tenses with real examples from standups, code reviews, and retrospectives.",
  },
  es: {
    title: "Los tiempos verbales en inglés para developers",
    description:
      "Entender los tiempos verbales es la diferencia entre sonar fluido y sonar inseguro. Estos son los nueve tiempos esenciales del inglés con ejemplos reales de standups, code reviews y retrospectivas.",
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
      canonical: "https://www.lingua-e.com/verb-tenses",
      languages: {
        "en": "https://www.lingua-e.com/en/verb-tenses",
        "es": "https://www.lingua-e.com/es/verb-tenses",
        "x-default": "https://www.lingua-e.com/en/verb-tenses",
      },
    },
  };
}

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
    "https://lingua-e.com/cefr",
    "https://lingua-e.com/english-for-developers",
    "https://lingua-e.com/talking-about-code",
  ],
  about: [
    { "@type": "Thing", "name": "English verb tenses" },
    { "@type": "Thing", "name": "Grammar for software developers" },
    { "@type": "Thing", "name": "Technical English communication" },
    { "@type": "Thing", "name": "Standup meeting English" },
  ],
  keywords: "English verb tenses developers, present perfect standup, past simple code review, future tense sprint, grammar for developers, ESL programmers, English tenses examples, developer English grammar",
  articleBody: "For standups, use past simple for completed work ('I fixed the bug'), present continuous for ongoing work ('I am refactoring the auth module'), and present perfect when the exact time does not matter ('I have opened a PR for review'). Choosing the right tense signals fluency immediately.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which English verb tense should I use in a daily standup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use past simple for what you did yesterday (\"I fixed the bug\"), present continuous for what you are doing today (\"I am refactoring the auth module\"), and going to or present continuous for future plans. Present perfect is useful when the exact time does not matter: \"I have opened a PR for review.\"",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between present perfect and past simple in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Past simple refers to a completed action at a specific point in the past: \"I fixed the bug yesterday.\" Present perfect connects the past to the present: \"I have fixed the bug\" (it is done and relevant now). In standups, use past simple when you mention a specific time (yesterday, this morning) and present perfect when the time is not the point.",
      },
    },
    {
      "@type": "Question",
      name: "When do developers use future perfect in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Future perfect describes an action that will be completed before a specific future point. Developers use it for sprint commitments and deadlines: \"By Friday, we will have shipped all the features in the milestone.\" or \"By the time you review this PR, I will have addressed all the comments.\"",
      },
    },
    {
      "@type": "Question",
      name: "How do I talk about something that was in progress when an incident happened?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use past continuous for the action in progress and past simple for the interrupting event: \"I was reviewing a PR when the server went down.\" or \"The team was deploying the new release when the alert triggered.\" This tense is essential for incident post-mortems.",
      },
    },
  ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <VerbTensesContent />
    </>
  );
}
