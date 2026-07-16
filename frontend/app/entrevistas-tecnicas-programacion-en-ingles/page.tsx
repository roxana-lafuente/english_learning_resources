import EntrevistasTecnicasContent from "./EntrevistasTecnicasContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "How to Ace a Technical Interview in English: Scripts for Every Stage",
    description:
      "Exact phrases for introducing yourself, thinking out loud while coding, asking for clarification, handling questions you do not know, and negotiating salary. For Spanish-speaking developers.",
  },
  es: {
    title: "Cómo superar una entrevista técnica en inglés: guiones para cada etapa",
    description:
      "Frases exactas para presentarte, pensar en voz alta mientras programas, pedir aclaraciones, manejar preguntas que no sabes responder y negociar el salario. Para developers hispanohablantes.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-locale") ?? "es") as "en" | "es";
  const m = META[locale as "en" | "es"] ?? META.es;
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
      canonical: "https://www.lingua-e.com/entrevistas-tecnicas-programacion-en-ingles",
      languages: {
        en: "https://www.lingua-e.com/en/entrevistas-tecnicas-programacion-en-ingles",
        es: "https://www.lingua-e.com/es/entrevistas-tecnicas-programacion-en-ingles",
        "x-default":
          "https://www.lingua-e.com/es/entrevistas-tecnicas-programacion-en-ingles",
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
      name: "Blog",
      item: "https://lingua-e.com/blog",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Cómo superar una entrevista técnica en inglés",
      item: "https://lingua-e.com/entrevistas-tecnicas-programacion-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Cómo superar una entrevista técnica en inglés: guiones para cada etapa",
  description:
    "Frases exactas para presentarte, pensar en voz alta mientras programas, pedir aclaraciones, manejar preguntas que no sabes responder y negociar el salario. Para developers hispanohablantes.",
  url: "https://lingua-e.com/entrevistas-tecnicas-programacion-en-ingles",
  datePublished: "2026-07-15",
  dateModified: "2026-07-15",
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
    "https://lingua-e.com/coding-interviews",
    "https://lingua-e.com/behavioral-interview-questions",
    "https://lingua-e.com/ingles-para-programadores",
  ],
  about: [
    { "@type": "Thing", name: "Entrevistas técnicas en inglés para programadores" },
    { "@type": "Thing", name: "Technical interview English phrases" },
    { "@type": "Thing", name: "Inglés para entrevistas de trabajo programador" },
    { "@type": "Thing", name: "Salary negotiation English developers" },
  ],
  keywords:
    "entrevistas técnicas en inglés programación, inglés para entrevistas de trabajo programador, cómo preparar una entrevista técnica en inglés, frases entrevista técnica inglés, pensar en voz alta entrevista inglés, negociar salario en inglés desarrollador, preguntas coding interview inglés",
  articleBody:
    "Una entrevista técnica en inglés tiene cinco momentos clave: la presentación personal, la fase de aclaraciones antes del coding, el pensamiento en voz alta mientras programas, las respuestas a preguntas que no sabes y la negociación salarial. Este artículo ofrece frases exactas y guiones para cada uno de esos momentos, escritos específicamente para developers hispanohablantes.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Qué decir cuando no sé la respuesta en una entrevista técnica en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "La frase más importante es: 'I have not worked with that directly, but I would approach it by [método general].' Reconoce la brecha honestamente y luego razona en voz alta. Los entrevistadores valoran más la capacidad de razonar que el conocimiento perfecto.",
      },
    },
    {
      "@type": "Question",
      name: "Cómo pedir aclaración en una entrevista técnica en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Puedes decir: 'Just to make sure I understand the problem: we are given [input] and we need to return [output], right?' o 'When you say [X], do you mean [Y] or [Z]?' Pedir aclaración antes de programar es una señal de seniority, no de incertidumbre.",
      },
    },
    {
      "@type": "Question",
      name: "Cómo negociar el salario en una entrevista en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Antes de dar un número, intenta preguntar: 'Before I give you a number, could you tell me what the budgeted range for this role is?' Si debes dar un rango, di algo como: 'Based on my research and my experience level, I am looking at a range of [X] to [Y].'",
      },
    },
    {
      "@type": "Question",
      name: "Cómo pensar en voz alta durante un coding challenge en inglés?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usa frases como: 'I am going to start with a brute-force solution to get something working, and then we can optimize from there.' o 'So the time complexity here would be O(n log n) because of the sort.' El objetivo es que el entrevistador entienda tu razonamiento en todo momento.",
      },
    },
  ],
};

export default function EntrevistasTecnicasPage() {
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
      <EntrevistasTecnicasContent />
    </>
  );
}
