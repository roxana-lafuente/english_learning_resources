import TalkingAboutCodeContent from "./TalkingAboutCodeContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "How to Talk About Code in English",
    description:
      "Whether you're doing a code review, pairing with a colleague, presenting a PR, or explaining a bug in a standup, you need specific language to describe what code does and why. This guide covers the verbs, patterns, and phrases that make code explanations clear and professional.",
  },
  es: {
    title: "Cómo hablar sobre código en inglés",
    description:
      "Ya sea en una code review, haciendo pair programming, presentando un PR o explicando un bug en el standup, necesitas vocabulario específico para describir qué hace el código y por qué. Esta guía cubre los verbos, patrones y frases que hacen que las explicaciones de código sean claras y profesionales.",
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
      canonical: "https://www.lingua-e.com/talking-about-code",
      languages: {
        "en": "https://www.lingua-e.com/en/talking-about-code",
        "es": "https://www.lingua-e.com/es/talking-about-code",
        "x-default": "https://www.lingua-e.com/en/talking-about-code",
      },
    },
  };
}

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
    "https://lingua-e.com/coding-acronyms",
    "https://lingua-e.com/standup-phrases",
  ],
  about: [
    { "@type": "Thing", "name": "Code explanation in English" },
    { "@type": "Thing", "name": "Code review communication" },
    { "@type": "Thing", "name": "Developer English vocabulary" },
    { "@type": "Thing", "name": "Technical presentation skills" },
  ],
  keywords: "talking about code English, code review phrases, explain code English, developer verbs English, walk through code, pair programming English, PR description English, technical communication developers",
  articleBody: "When explaining code in English, use the verb pattern 'This function [verb] [object]': 'This function initializes the database connection.' The most common verbs are: declare, initialize, call, invoke, pass, return, iterate, check, validate, handle, throw, and parse.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What verbs do developers use to describe what code does in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The most common verbs are: declare (to introduce a variable or function), initialize (to set an initial value), call or invoke (to execute a function), pass (to provide an argument), return (to send a value back), iterate or loop through (to go through a collection), check or validate (to verify a condition), handle (to deal with an error or edge case), throw (to raise an exception), and parse (to read and interpret structured data).",
      },
    },
    {
      "@type": "Question",
      name: "How do I explain a function in English during a code review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use the verb pattern 'This function [verb] [object]': 'This function initializes the database connection and sets the default timeout.' or 'This middleware is called on every request before it reaches the route handler.' For explaining what happens when something goes wrong: 'This catch block handles the case where the external API is unreachable.'",
      },
    },
    {
      "@type": "Question",
      name: "What does 'implement' mean in an English code review?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In English code reviews, 'implement' means to provide the actual code for an interface, abstract class, or function signature. Example: 'The PaymentService class implements the IPaymentProvider interface.' It is also used more generally to mean 'build' or 'write the code for': 'We implemented a rate limiter on the login endpoint.'",
      },
    },
    {
      "@type": "Question",
      name: "How do I ask someone to explain their code in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Common ways to ask for a code explanation in English include: 'Can you walk me through how this works?', 'What does this function do exactly?', 'Can you explain the logic here?', and 'Why did you choose this approach over X?'. These are natural phrases in code reviews and pair programming sessions.",
      },
    },
  ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <TalkingAboutCodeContent />
    </>
  );
}
