import InglesParaElStandupContent from "./InglesParaElStandupContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "How to Survive Your Daily Standup in English: A Practical Guide for Developers",
    description:
      "A survival guide for Spanish-speaking developers who need to speak in English standups every day. What to say, common mistakes, and how to handle moments when you do not understand.",
  },
  es: {
    title: "Inglés para el Standup: Guía de Supervivencia para Developers Hispanohablantes",
    description:
      "Guia practica para developers hispanohablantes que necesitan hablar en ingles en el standup diario. Que decir, errores comunes y como salir del paso cuando no entiendes algo.",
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
      canonical: "https://www.lingua-e.com/ingles-para-el-standup",
      languages: {
        "en": "https://www.lingua-e.com/en/ingles-para-el-standup",
        "es": "https://www.lingua-e.com/es/ingles-para-el-standup",
        "x-default": "https://www.lingua-e.com/en/ingles-para-el-standup",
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
      name: "Ingles para el Standup",
      item: "https://lingua-e.com/ingles-para-el-standup",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Ingles para el Standup: Guia de Supervivencia para Developers Hispanohablantes",
  description:
    "Guia practica para developers hispanohablantes que necesitan hablar en ingles en el standup diario. Que decir, errores comunes y como salir del paso cuando no entiendes algo.",
  url: "https://lingua-e.com/ingles-para-el-standup",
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
    "https://lingua-e.com/standup-phrases",
    "https://lingua-e.com/ingles-para-programadores",
    "https://lingua-e.com/code-review-comments",
  ],
  about: [
    { "@type": "Thing", name: "Daily standup in English" },
    { "@type": "Thing", name: "Standup en ingles" },
    { "@type": "Thing", name: "Developer English for Spanish speakers" },
    { "@type": "Thing", name: "Technical English at work" },
  ],
  keywords:
    "ingles para el standup, standup en ingles, como hablar en el standup en ingles, daily standup ingles, standup developers hispanohablantes, ingles tecnico developers",
  articleBody:
    "El standup diario tiene tres partes: lo que hiciste ayer, lo que haces hoy y los bloqueos. Una vez que tienes las frases para cada parte, el standup se vuelve predecible. Los errores mas comunes son hablar demasiado, no saber como decir que estas bloqueado y bloquearse cuando no entiendes algo de lo que dicen los demas. Para ese ultimo caso, hay frases estandar que cualquier equipo internacional entiende y respeta.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Que digo en el standup en ingles si estoy bloqueado?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Di: 'I am blocked on [what is blocking you]. I need [what you need] from [who].' Por ejemplo: 'I am blocked on the API credentials. I need access from the DevOps team.' Si no estas seguro de quien puede ayudarte, di: 'I have a blocker and I am not sure who to reach out to. Can we sync after the standup?'",
      },
    },
    {
      "@type": "Question",
      name: "Que hago si no entiendo algo que dice alguien en el standup en ingles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Di: 'Sorry, could you repeat that?' o 'I did not catch that, could you say it again?' Si entiendes las palabras pero no el contexto, di: 'Could you clarify what you mean by [term]?' Estos pedidos son completamente normales en equipos internacionales y nadie los ve como una debilidad.",
      },
    },
    {
      "@type": "Question",
      name: "Cuanto tiempo deberia hablar en el standup?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "El standup entero dura 15 minutos para todo el equipo. Tu turno deberia ser de 30 a 60 segundos como maximo. Una o dos oraciones por cada seccion: ayer, hoy, bloqueos. Si tienes algo mas que contar, di 'Let us sync after the standup' y lo hablas aparte.",
      },
    },
  ],
};

export default function InglesParaElStandupPage() {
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
      <InglesParaElStandupContent />
    </>
  );
}
