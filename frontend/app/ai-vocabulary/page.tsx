import AIVocabularyContent from "./AIVocabularyContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "AI Vocabulary Every Developer Should Know",
    description:
      "AI has introduced a wave of new terminology that now appears in job descriptions, technical interviews, architecture discussions, and everyday team conversations. This guide explains the most important terms clearly, with real examples from software development work.",
  },
  es: {
    title: "Vocabulario de IA que todo developer debería conocer",
    description:
      "La IA ha introducido una ola de terminología nueva que ahora aparece en descripciones de trabajo, entrevistas técnicas, discusiones de arquitectura y conversaciones cotidianas del equipo. Esta guía explica los términos más importantes con claridad y con ejemplos reales del trabajo de desarrollo de software.",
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
      canonical: "https://www.lingua-e.com/ai-vocabulary",
      languages: {
        "en": "https://www.lingua-e.com/en/ai-vocabulary",
        "es": "https://www.lingua-e.com/es/ai-vocabulary",
        "x-default": "https://www.lingua-e.com/en/ai-vocabulary",
      },
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://lingua-e.com" },
    { "@type": "ListItem", position: 2, name: "AI Vocabulary Every Developer Should Know: LLM, RAG, hallucination, and more", item: "https://lingua-e.com/ai-vocabulary" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AI Vocabulary Every Developer Should Know: LLM, RAG, hallucination, and more",
  description:
    "A practical glossary of AI and machine learning terms used in software teams: LLM, token, context window, RAG, hallucination, fine-tuning, and more. Clear definitions with real developer examples.",
  url: "https://lingua-e.com/ai-vocabulary",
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
    "https://lingua-e.com/system-design-vocabulary",
    "https://lingua-e.com/talking-about-code",
    "https://lingua-e.com/solid-principles",
  ],
  about: [
    { "@type": "Thing", "name": "Artificial intelligence vocabulary" },
    { "@type": "Thing", "name": "Machine learning terminology" },
    { "@type": "Thing", "name": "LLM and generative AI concepts" },
    { "@type": "Thing", "name": "English for AI developers" },
  ],
  keywords: "AI vocabulary developers, LLM meaning, RAG retrieval augmented generation, hallucination AI, context window tokens, fine-tuning vs RAG, vector database, AI terms explained, machine learning glossary",
  articleBody: "AI has introduced terms like LLM (Large Language Model), RAG (Retrieval-Augmented Generation), hallucination, and context window into everyday developer conversations. RAG reduces hallucinations by retrieving real data at inference time rather than relying solely on training data.",
};

const definedTermSetSchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "AI and Machine Learning Vocabulary for Software Developers",
  description: "Key AI and ML terms used in software development: models, prompting, RAG, embeddings, agents, and more",
  url: "https://lingua-e.com/ai-vocabulary",
  hasDefinedTerm: [
    {
      "@type": "DefinedTerm",
      name: "LLM",
      description: "Large Language Model. An AI model trained on large amounts of text to understand and generate language. Examples include GPT-4, Claude, and Gemini.",
    },
    {
      "@type": "DefinedTerm",
      name: "token",
      description: "The basic unit an LLM processes, roughly a word or word fragment. Models have limits on how many tokens they can handle at once, called the context window.",
    },
    {
      "@type": "DefinedTerm",
      name: "context window",
      description: "The maximum amount of text a model can read and remember during a single interaction, measured in tokens. Text outside the window is not seen by the model.",
    },
    {
      "@type": "DefinedTerm",
      name: "hallucination",
      description: "When an AI model generates text that is confident and fluent but factually incorrect or completely made up.",
    },
    {
      "@type": "DefinedTerm",
      name: "RAG",
      description: "Retrieval-Augmented Generation. A technique that retrieves relevant documents from a database and adds them to the prompt so the model can answer based on real data.",
    },
    {
      "@type": "DefinedTerm",
      name: "fine-tuning",
      description: "Further training a pre-trained model on a smaller, specific dataset to improve its performance on a particular task or domain.",
    },
    {
      "@type": "DefinedTerm",
      name: "embedding",
      description: "A numerical vector representation of text. Similar content produces similar embeddings, making them useful for semantic search and comparison.",
    },
    {
      "@type": "DefinedTerm",
      name: "prompt",
      description: "The input you send to a model: a question, instruction, or piece of text that guides the model's response.",
    },
    {
      "@type": "DefinedTerm",
      name: "temperature",
      description: "A setting that controls how random or creative a model's output is. Low temperature produces predictable output; high temperature produces more varied output.",
    },
    {
      "@type": "DefinedTerm",
      name: "agent",
      description: "An AI system that can take a sequence of actions, such as calling tools or browsing the web, to complete a goal rather than just generating a single response.",
    },
    {
      "@type": "DefinedTerm",
      name: "guardrails",
      description: "Rules, filters, or checks applied to model input or output to prevent harmful, off-topic, or policy-violating responses.",
    },
    {
      "@type": "DefinedTerm",
      name: "vector database",
      description: "A database optimized for storing and searching embeddings by similarity rather than exact matches.",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an LLM?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "LLM stands for Large Language Model. It is a type of AI model trained on large amounts of text data to understand and generate language. GPT-4, Claude, and Gemini are all examples of LLMs. Developers use LLMs to build features like chatbots, code assistants, and document summarizers.",
      },
    },
    {
      "@type": "Question",
      name: "What does hallucination mean in AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In AI, hallucination means the model generates text that is confident and fluent but factually incorrect or completely made up. It is a key risk when using LLMs for tasks that require accuracy. Example: the model might hallucinate a function that does not exist in an SDK. Always verify AI-generated code before shipping.",
      },
    },
    {
      "@type": "Question",
      name: "What is RAG in the context of AI development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RAG stands for Retrieval-Augmented Generation. It is a technique that combines a search step with generation: relevant documents are retrieved from a database and added to the prompt so the model can answer based on real data. RAG reduces hallucinations and avoids the need to retrain the model on new information.",
      },
    },
    {
      "@type": "Question",
      name: "What is a context window in an LLM?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A context window is the maximum amount of text, measured in tokens, that a model can read and remember during a single interaction. Text outside the context window is not seen by the model. If a document is too long to fit in the context window, developers chunk it into smaller pieces before sending it to the model.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between fine-tuning and RAG?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Fine-tuning means further training a pre-trained model on a specific dataset to change its behavior or style. RAG means retrieving external data at inference time and adding it to the prompt. Fine-tuning changes the model's weights permanently; RAG provides context on each request without modifying the model. RAG is cheaper and easier to update; fine-tuning is better for changing tone or format.",
      },
    },
  ],
};

export default function AIVocabularyPage() {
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
      <AIVocabularyContent />
    </>
  );
}
