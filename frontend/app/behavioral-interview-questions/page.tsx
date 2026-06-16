import BehavioralInterviewQuestionsContent from "./BehavioralInterviewQuestionsContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "The 10 Most Frequently Asked Behavioral Interview Questions (and How to Answer Them in English)",
  description:
    "The 10 most common behavioral interview questions with example answers in English, key phrases to remember, and common mistakes to avoid. Designed for Spanish-speaking developers.",
  openGraph: {
    title:
      "The 10 Most Frequently Asked Behavioral Interview Questions | Lingua-e",
    description:
      "The 10 most common behavioral interview questions with example answers in English, key phrases to remember, and common mistakes to avoid. Designed for Spanish-speaking developers.",
  },
  alternates: {
    canonical: "https://lingua-e.com/behavioral-interview-questions",
  },
};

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
  dateModified: "2026-06-19",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <BehavioralInterviewQuestionsContent />
    </>
  );
}
