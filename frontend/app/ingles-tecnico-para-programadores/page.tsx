import InglesTecnicoProgramadoresContent from "./InglesTecnicoProgramadoresContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Technical English for Programmers: Error Messages, API Docs, Code Comments, and Jargon",
    description:
      "A practical vocabulary guide for Spanish-speaking developers who read error messages, API docs, and code comments in English every day.",
  },
  es: {
    title: "Inglés Técnico para Programadores: Mensajes de Error, Docs de APIs, Comentarios y Jerga",
    description:
      "Guía práctica de vocabulario para developers hispanohablantes que leen mensajes de error, documentación de APIs y comentarios de código en inglés todos los días.",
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
      canonical: "https://www.lingua-e.com/ingles-tecnico-para-programadores",
      languages: {
        en: "https://www.lingua-e.com/en/ingles-tecnico-para-programadores",
        es: "https://www.lingua-e.com/es/ingles-tecnico-para-programadores",
        "x-default": "https://www.lingua-e.com/en/ingles-tecnico-para-programadores",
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
      name: "Inglés Técnico para Programadores",
      item: "https://lingua-e.com/ingles-tecnico-para-programadores",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Inglés Técnico para Programadores: Mensajes de Error, Documentación de APIs, Comentarios de Código y Jerga",
  description:
    "Guía práctica de vocabulario técnico en inglés para developers hispanohablantes: cómo leer mensajes de error, vocabulario de documentación de APIs, convenciones de comentarios (TODO/FIXME/HACK), naming conventions y glosario de 16 términos de jerga.",
  url: "https://lingua-e.com/ingles-tecnico-para-programadores",
  datePublished: "2026-07-16",
  dateModified: "2026-07-16",
  author: {
    "@type": "Person",
    name: "Roxana Lafuente",
    url: "https://www.roxanalafuente.com",
  },
  publisher: { "@type": "Organization", name: "Lingua-e", url: "https://lingua-e.com" },
  inLanguage: ["en", "es"],
  relatedLink: [
    "https://lingua-e.com/ingles-para-programadores",
    "https://lingua-e.com/coding-acronyms",
    "https://lingua-e.com/talking-about-code",
  ],
  about: [
    { "@type": "Thing", name: "Inglés técnico para programadores" },
    { "@type": "Thing", name: "Technical English vocabulary for developers" },
    { "@type": "Thing", name: "Error messages in English" },
    { "@type": "Thing", name: "API documentation vocabulary" },
  ],
  keywords:
    "ingles tecnico para programadores, mensajes de error en ingles, documentacion api vocabulario, TODO FIXME HACK comentarios codigo, naming conventions english, tech debt legacy edge case race condition, jerga tecnica programacion ingles",
  articleBody:
    "El inglés técnico que usan los programadores tiene sus propios patrones: los mensajes de error tienen tipo, descripción y ubicación; la documentación de APIs usa términos como deprecated, nullable y throws; los comentarios de código siguen convenciones TODO/FIXME/HACK/NOTE; y la jerga técnica como 'yak shaving', 'footgun' y 'bikeshedding' aparece constantemente en equipos internacionales.",
};

export default function InglesTecnicoProgramadoresPage() {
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
      <InglesTecnicoProgramadoresContent />
    </>
  );
}
