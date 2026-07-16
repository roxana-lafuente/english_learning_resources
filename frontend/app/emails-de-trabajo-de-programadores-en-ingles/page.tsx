import EmailsDeTrabajoContent from "./EmailsDeTrabajoContent";
import { headers } from "next/headers";
import type { Metadata } from "next";

const META = {
  en: {
    title: "Work Emails Every Developer Needs to Write in English",
    description:
      "Access requests, deployment notifications, incident reports, code review requests, blocked task escalations, sprint updates. Real developer email examples you can adapt today.",
  },
  es: {
    title: "Emails de Trabajo en Ingles para Programadores: Los 6 Tipos que Escribes Todos los Dias",
    description:
      "Solicitudes de acceso, notificaciones de despliegue, reportes de incidentes, peticiones de code review, escalacion de bloqueos y actualizaciones de sprint. Ejemplos reales de emails en ingles que puedes adaptar hoy.",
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
      canonical: "https://www.lingua-e.com/emails-de-trabajo-de-programadores-en-ingles",
      languages: {
        "en": "https://www.lingua-e.com/en/emails-de-trabajo-de-programadores-en-ingles",
        "es": "https://www.lingua-e.com/es/emails-de-trabajo-de-programadores-en-ingles",
        "x-default": "https://www.lingua-e.com/en/emails-de-trabajo-de-programadores-en-ingles",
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
      name: "Emails de trabajo en ingles para programadores",
      item: "https://lingua-e.com/emails-de-trabajo-de-programadores-en-ingles",
    },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Emails de Trabajo en Ingles para Programadores: Los 6 Tipos que Escribes Todos los Dias",
  description:
    "Solicitudes de acceso, notificaciones de despliegue, reportes de incidentes, peticiones de code review, escalacion de bloqueos y actualizaciones de sprint. Ejemplos reales de emails en ingles para developers.",
  url: "https://lingua-e.com/emails-de-trabajo-de-programadores-en-ingles",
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
    "https://lingua-e.com/emails-in-english",
    "https://lingua-e.com/ingles-para-programadores",
    "https://lingua-e.com/standup-phrases",
  ],
  about: [
    { "@type": "Thing", name: "Developer work emails in English" },
    { "@type": "Thing", name: "Emails de programadores en ingles" },
    { "@type": "Thing", name: "Technical English for developers" },
    { "@type": "Thing", name: "Incident report email English" },
  ],
  keywords:
    "emails de trabajo en ingles, emails de programadores en ingles, como escribir emails en ingles para trabajo, email solicitud de acceso ingles, email incidente ingles, email code review ingles, email sprint update ingles",
  articleBody:
    "Los developers escriben seis tipos de emails en ingles constantemente: solicitudes de acceso, notificaciones de despliegue, reportes de incidentes, solicitudes de code review, escalaciones de bloqueos y actualizaciones de sprint para stakeholders. Cada tipo sigue una estructura diferente. Los emails de incidentes deben ser factuales y sin culpas. Las solicitudes de code review deben decirle al revisor en que enfocarse. Las actualizaciones de sprint necesitan lenguaje de negocio, no jerga tecnica.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Como escribo un email de solicitud de acceso en ingles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Incluye: a que sistema necesitas acceso y por que, a que cuenta concederlo, si hay urgencia y si necesitas aprobacion del manager. Ejemplo: 'I need read access to the staging database to investigate a data issue. Could you grant access to my account ([email]) when you get a chance?'",
      },
    },
    {
      "@type": "Question",
      name: "Como reporto un incidente en produccion en ingles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usa esta estructura: estado actual (ongoing / resolved), cuando empezo, cual es el impacto para los usuarios, lo que sabes hasta ahora y cuando sera la proxima actualizacion. Evita asignar culpa. Se factual.",
      },
    },
    {
      "@type": "Question",
      name: "Como pido una revision de codigo en ingles?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Incluye el enlace al PR, que hace el cambio, cuanto tiempo llevara la revision y especificamente en que debe enfocarse el revisor. Ejemplo: 'Could you review this PR? It adds rate limiting to the API. Focus on the middleware logic in src/middleware/rateLimiter.ts. The review should take about 15 minutes.'",
      },
    },
  ],
};

export default function EmailsDeTrabajoPage() {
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
      <EmailsDeTrabajoContent />
    </>
  );
}
