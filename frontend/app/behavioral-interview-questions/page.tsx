import BehavioralInterviewQuestionsContent from "./BehavioralInterviewQuestionsContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const SITE_URL = "https://lingua-e.com";

const META = {
  en: {
    title: "The 10 Most Frequently Asked Behavioral Interview Questions (and How to Answer Them in English)",
    description:
      "Behavioral interviews are hard enough in your native language. This guide gives you the 10 most common questions with example answers in English that you can adapt and practice.",
  },
  es: {
    title: "Las 10 Preguntas Más Frecuentes en Entrevistas de Comportamiento (y Cómo Responderlas en Inglés)",
    description:
      "Las entrevistas de comportamiento ya son difíciles en tu idioma. Esta guía te da las 10 preguntas más comunes con respuestas de ejemplo en inglés que puedes adaptar y practicar.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "en") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.en;
  const title = m.title;
  const description = m.description;
  const canonical =
    locale === "es"
      ? `${SITE_URL}/es/behavioral-interview-questions`
      : `${SITE_URL}/en/behavioral-interview-questions`;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | Lingua-e`,
      description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
    alternates: {
      canonical: "https://www.lingua-e.com/behavioral-interview-questions",
      languages: {
        "en": "https://www.lingua-e.com/en/behavioral-interview-questions",
        "es": "https://www.lingua-e.com/es/behavioral-interview-questions",
        "x-default": "https://www.lingua-e.com/en/behavioral-interview-questions",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://lingua-e.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Blog",
      item: "https://lingua-e.com/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "The 10 Most Frequently Asked Behavioral Interview Questions",
      item: "https://lingua-e.com/behavioral-interview-questions",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "The 10 Most Frequently Asked Behavioral Interview Questions (and How to Answer Them in English)",
  description:
    "The 10 most common behavioral interview questions with example answers in English, key phrases to remember, and common mistakes to avoid. Designed for Spanish-speaking developers.",
  url: "https://lingua-e.com/behavioral-interview-questions",
  datePublished: "2026-06-19",
  dateModified: "2026-06-20",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Lingua-e",
    url: "https://lingua-e.com",
  },
  inLanguage: ["en", "es"],
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", ".prose p:first-of-type"],
  },
  relatedLink: [
    "https://lingua-e.com/technical-interview-questions",
    "https://lingua-e.com/coding-interviews",
    "https://lingua-e.com/standup-phrases",
  ],
  about: [
    { "@type": "Thing", "name": "Behavioral interview questions" },
    { "@type": "Thing", "name": "STAR method interview English" },
    { "@type": "Thing", "name": "Job interview English for developers" },
    { "@type": "Thing", "name": "Software engineer interview preparation" },
  ],
  keywords: "behavioral interview questions English, STAR method interview, tell me about yourself developer, behavioral questions software engineer, interview phrases English, developer job interview, conflict at work interview, leadership interview question",
  articleBody: "Behavioral interview questions start with 'Tell me about a time when...' and require a real story from your experience. Use the STAR method: Situation (set the context), Task (your responsibility), Action (what you specifically did), and Result (the outcome, ideally with numbers). Always say 'I' not 'we' to make your contribution clear.",
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Answer Behavioral Interview Questions in English",
  description:
    "A step-by-step guide to answering behavioral interview questions in English using the STAR method.",
  step: [
    {
      "@type": "HowToStep",
      name: "Understand the question type",
      text: "Recognize that behavioral questions start with 'Tell me about a time when...' or 'Give me an example of...' and require a real story from your experience.",
    },
    {
      "@type": "HowToStep",
      name: "Use the STAR method",
      text: "Structure your answer: Situation (set the context), Task (your responsibility), Action (what you specifically did), Result (the outcome, ideally with numbers).",
    },
    {
      "@type": "HowToStep",
      name: "Start with your current or most recent role",
      text: "Open with: 'In my previous role as...' or 'When I was working at...' to immediately establish credibility.",
    },
    {
      "@type": "HowToStep",
      name: "Use 'I' not 'we'",
      text: "Interviewers want to know your contribution. Say 'I refactored the module' not 'We refactored the module'.",
    },
    {
      "@type": "HowToStep",
      name: "Close with a quantified result",
      text: "End with: 'As a result, we reduced deployment time by 40%' or 'The bug was resolved within two hours and no data was lost'.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What should I say when asked Tell me about yourself in a behavioral interview?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Give a 2-minute professional summary: your current role, relevant experience, and why you are interviewing. Avoid your life story. Start with your current or most recent role and focus on what is relevant to the position.",
      },
    },
    {
      "@type": "Question",
      name: "How do I answer behavioral questions in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the STAR method: Situation, Task, Action, Result. Start with 'In my previous role...' to set context, describe your specific action using 'I' not 'we', and end with a clear and quantified result when possible.",
      },
    },
    {
      "@type": "Question",
      name: "What should I say if I do not know the answer in a coding interview?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Think out loud: 'Let me think through this. My first instinct is... but let me check the edge cases.' Silence is worse than thinking out loud.",
      },
    },
  ],
};

export default function BehavioralInterviewQuestionsPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BehavioralInterviewQuestionsContent />
    </>
  );
}
