import BlogContent from "./BlogContent";
import type { Metadata } from "next";
import { headers } from "next/headers";

const META = {
  en: {
    title: "English for Developers Blog",
    description:
      "Guides, vocabulary, and grammar resources for software developers learning English: CEFR levels, Scrum vocabulary, verb tenses, phrasal verbs, idioms, and more.",
  },
  es: {
    title: "Blog de inglés para desarrolladores",
    description:
      "Guías, vocabulario y recursos de gramática para desarrolladores de software que aprenden inglés: niveles CEFR, vocabulario de Scrum, tiempos verbales, phrasal verbs, expresiones y más.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  const m = META[locale as "en" | "es"] ?? META.en;
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: m.title,
      description: m.description,
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.lingua-e.com/blog" },
  ],
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "English for Developers Blog",
  description:
    "Guides, vocabulary, and grammar resources for software developers learning English.",
  url: "https://www.lingua-e.com/blog",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "10 Technical Interview Questions for Software Engineers: English Answers",
      url: "https://www.lingua-e.com/technical-interview-questions",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Behavioral Interview Questions for Developers: English Answers Using the STAR Method",
      url: "https://www.lingua-e.com/behavioral-interview-questions",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Negotiating Deadlines in English: How to Push Back Without Damaging the Relationship",
      url: "https://www.lingua-e.com/negotiating-deadlines-in-english",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Duolingo vs Technical English: Why Developers Need More Than Vocabulary Practice",
      url: "https://www.lingua-e.com/duolingo-ingles-tecnico",
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "1:1 en inglés: cómo hablar de tu carrera, pedir feedback y gestionar tu crecimiento",
      url: "https://www.lingua-e.com/one-on-one-en-ingles",
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Inglés para programadores: la guía completa para hablar en equipos de tecnología",
      url: "https://www.lingua-e.com/ingles-para-programadores",
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "SOLID Principles in English: What They Mean and How Developers Talk About Them",
      url: "https://www.lingua-e.com/solid-principles",
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "Emails in English for Developers: Phrases, Templates, and What to Avoid",
      url: "https://www.lingua-e.com/emails-in-english",
    },
    {
      "@type": "ListItem",
      position: 9,
      name: "Code Review Comments in English: Orders, Suggestions, and What Actually Blocks a Merge",
      url: "https://www.lingua-e.com/code-review-comments",
    },
    {
      "@type": "ListItem",
      position: 10,
      name: "50+ Standup Phrases in English for Developers: Report Blockers, Progress, and Plans",
      url: "https://www.lingua-e.com/standup-phrases",
    },
    {
      "@type": "ListItem",
      position: 11,
      name: "CEFR Levels for Developers: Which Level Do You Need for International Teams?",
      url: "https://www.lingua-e.com/cefr-for-developers",
    },
    {
      "@type": "ListItem",
      position: 12,
      name: "Códigos en inglés: guía completa de abreviaciones técnicas para desarrolladores",
      url: "https://www.lingua-e.com/codigos-en-ingles",
    },
    {
      "@type": "ListItem",
      position: 13,
      name: "English for Developers: Why Generic Courses Fail and What Actually Works",
      url: "https://www.lingua-e.com/english-for-developers",
    },
    {
      "@type": "ListItem",
      position: 14,
      name: "Cómo explicar un bug en inglés: frases para standups e incidentes",
      url: "https://www.lingua-e.com/como-explicar-un-bug",
    },
    {
      "@type": "ListItem",
      position: 15,
      name: "Job Ad Vocabulary: Decode the English Words in Tech Job Postings",
      url: "https://www.lingua-e.com/job-ad-vocabulary",
    },
    {
      "@type": "ListItem",
      position: 16,
      name: "System Design Vocabulary in English: Key Terms Every Senior Developer Needs",
      url: "https://www.lingua-e.com/system-design-vocabulary",
    },
    {
      "@type": "ListItem",
      position: 17,
      name: "Coding Interviews in English: Types, What to Expect, and How to Communicate",
      url: "https://www.lingua-e.com/coding-interviews",
    },
    {
      "@type": "ListItem",
      position: 18,
      name: "CEFR Levels A1 to C2 Explained: What Each Level Means for Developer English",
      url: "https://www.lingua-e.com/cefr",
    },
    {
      "@type": "ListItem",
      position: 19,
      name: "Scrum Vocabulary in English: Every Ceremony, Role, and Phrase You Need",
      url: "https://www.lingua-e.com/scrum",
    },
    {
      "@type": "ListItem",
      position: 20,
      name: "English Verb Tenses for Developers: The 9 Tenses You Actually Need",
      url: "https://www.lingua-e.com/verb-tenses",
    },
    {
      "@type": "ListItem",
      position: 21,
      name: "Coding Acronyms in English: WIP, LGTM, AFK, TBD, ASAP, and More",
      url: "https://www.lingua-e.com/coding-acronyms",
    },
    {
      "@type": "ListItem",
      position: 22,
      name: "Phrasal Verbs for Developers: Set Up, Roll Back, Hand Off, and More",
      url: "https://www.lingua-e.com/phrasal-verbs",
    },
    {
      "@type": "ListItem",
      position: 23,
      name: "English Idioms for Tech Teams: Low Hanging Fruit, Boil the Ocean, and More",
      url: "https://www.lingua-e.com/idioms",
    },
    {
      "@type": "ListItem",
      position: 24,
      name: "AI and Machine Learning Vocabulary in English: LLM, RAG, Hallucination, and More",
      url: "https://www.lingua-e.com/ai-vocabulary",
    },
    {
      "@type": "ListItem",
      position: 25,
      name: "Talking About Code in English: Verbs and Phrases for Code Reviews and Standups",
      url: "https://www.lingua-e.com/talking-about-code",
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <BlogContent />
    </>
  );
}
