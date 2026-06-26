"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

type GlossaryTerm = {
  term: string;
  spanishMeaning: string;
  example: string;
  category: string;
};

const GLOSSARY: GlossaryTerm[] = [
  { term: "PR (Pull Request)", spanishMeaning: "Solicitud de revisión de código", example: "I opened a PR for the login refactor. Can you take a look?", category: "code" },
  { term: "WIP (Work in Progress)", spanishMeaning: "Trabajo en curso", example: "This PR is still WIP — do not merge yet.", category: "code" },
  { term: "LGTM (Looks Good To Me)", spanishMeaning: "Me parece bien / Aprobado", example: "LGTM. Nice work on the error handling.", category: "code" },
  { term: "Deploy", spanishMeaning: "Desplegar / Publicar en producción", example: "We are going to deploy to production at 3pm. Make sure your branch is merged.", category: "infra" },
  { term: "Staging", spanishMeaning: "Entorno de pruebas previo a producción", example: "The feature is working on staging. Let's test it there before going live.", category: "infra" },
  { term: "Hotfix", spanishMeaning: "Corrección urgente en producción", example: "We need a hotfix — the payment flow is broken for users on iOS.", category: "infra" },
  { term: "Standup", spanishMeaning: "Reunión diaria de sincronización", example: "We do our standup at 10am every day. It only takes 15 minutes.", category: "agile" },
  { term: "Sprint", spanishMeaning: "Período de trabajo en metodología ágil (normalmente 2 semanas)", example: "We have three stories left in this sprint. Can we finish them by Friday?", category: "agile" },
  { term: "Backlog", spanishMeaning: "Lista de tareas pendientes por priorizar", example: "That feature is in the backlog. We will get to it next quarter.", category: "agile" },
  { term: "Branch", spanishMeaning: "Rama de código en el repositorio", example: "Create a new branch from main and open a PR when you are ready.", category: "code" },
  { term: "Merge", spanishMeaning: "Integrar código de una rama en otra", example: "The PR was approved. You can merge it now.", category: "code" },
  { term: "Rebase", spanishMeaning: "Reescribir el historial de commits sobre otra rama", example: "Please rebase your branch on main before merging.", category: "code" },
  { term: "Fork", spanishMeaning: "Copia de un repositorio para trabajar de forma independiente", example: "I forked the open source project to add Spanish language support.", category: "code" },
  { term: "Commit", spanishMeaning: "Guardar cambios en el repositorio con un mensaje", example: "I made three commits today: refactor, fix, and update tests.", category: "code" },
  { term: "Issue", spanishMeaning: "Tarea, bug o solicitud de mejora en el repositorio", example: "There is an open issue for this bug. I will link my PR to it.", category: "code" },
  { term: "Release", spanishMeaning: "Versión publicada del software", example: "We are cutting the next release at the end of the sprint.", category: "infra" },
  { term: "CI/CD", spanishMeaning: "Integración y despliegue continuos (automatización)", example: "The CI/CD pipeline runs all tests on every PR before it can be merged.", category: "infra" },
  { term: "Bug", spanishMeaning: "Error en el código", example: "There is a bug in the checkout flow — it is not validating the email field.", category: "code" },
  { term: "Scope creep", spanishMeaning: "Aumento gradual e imprevisto del alcance de un proyecto", example: "We started with one feature and now have five. Classic scope creep.", category: "agile" },
  { term: "On call", spanishMeaning: "De guardia / disponible para incidentes", example: "I am on call this week. I have to keep my phone nearby.", category: "infra" },
];

const CATEGORIES = {
  code: { en: "Code and version control", es: "Código y control de versiones" },
  infra: { en: "Infrastructure and deployment", es: "Infraestructura y despliegue" },
  agile: { en: "Agile and teamwork", es: "Ágil y trabajo en equipo" },
};

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Developer English guide",
    title: "Coding Terms in English: The Developer's Spanish-to-English Glossary",
    subtitle:
      "If you learned to code in Spanish, these are the terms you encounter every day at work in English teams. Here is what they mean and how to use them.",
    introBody:
      "Software development is done mostly in English: the documentation, the pull requests, the Slack messages, the commit history. Even if your team is Spanish-speaking, the tools and workflows are English-first.\n\nThis glossary covers the 20 terms that come up most often in day-to-day developer work. For each one: the English term, the Spanish meaning, and a realistic usage example.",
    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "Software development is English-first: documentation, pull requests, commit messages, and most tools use English by default.",
      "PR, WIP, LGTM, deploy, staging, and standup are the terms you will encounter most in your first weeks on an international team.",
      "Knowing what a word means is different from knowing how to use it in a sentence: context matters.",
      "CI/CD, on call, scope creep, and hotfix are concepts without direct Spanish equivalents: learn them in English.",
    ],
    labelSpanishMeaning: "In Spanish",
    labelExample: "Example",
    seeAlsoTitle: "Want to go deeper?",
    seeAlso: [
      { label: "Coding acronyms: LGTM, WIP, PR and more", href: "/coding-acronyms" },
      { label: "Scrum English: vocabulary for every ceremony", href: "/scrum" },
      { label: "Start A1 English lessons for developers", href: "/a1" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Guía de inglés para developers",
    title: "Códigos en inglés: glosario técnico para developers hispanohablantes",
    subtitle:
      "Si aprendiste a programar en español, estos son los términos que encuentras cada día en equipos que trabajan en inglés. Esto es lo que significan y cómo usarlos.",
    introBody:
      "El desarrollo de software se hace principalmente en inglés: la documentación, los pull requests, los mensajes de Slack, el historial de commits. Aunque tu equipo sea hispanohablante, las herramientas y los flujos de trabajo son en inglés primero.\n\nEste glosario cubre los 20 términos que aparecen con más frecuencia en el trabajo diario de un developer. Para cada uno: el término en inglés, su significado en español y un ejemplo de uso realista.",
    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "El desarrollo de software es inglés primero: la documentación, los pull requests, los commits y la mayoría de herramientas usan inglés por defecto.",
      "PR, WIP, LGTM, deploy, staging y standup son los términos que más encontrarás en tus primeras semanas en un equipo internacional.",
      "Saber lo que significa una palabra es diferente a saber usarla en una frase: el contexto importa.",
      "CI/CD, on call, scope creep y hotfix son conceptos sin equivalente directo en español: apréndelos en inglés.",
    ],
    labelSpanishMeaning: "En español",
    labelExample: "Ejemplo",
    seeAlsoTitle: "¿Quieres profundizar más?",
    seeAlso: [
      { label: "Siglas de programación: LGTM, WIP, PR y más", href: "/coding-acronyms" },
      { label: "Inglés para Scrum: vocabulario para cada ceremonia", href: "/scrum" },
      { label: "Empieza las lecciones A1 de inglés para developers", href: "/a1" },
    ],
  },
};

export default function CodigosEnInglesContent() {
  const { lang } = useLang();
  const C = content[lang];

  const grouped = (Object.keys(CATEGORIES) as Array<keyof typeof CATEGORIES>).map((cat) => ({
    id: cat,
    label: CATEGORIES[cat][lang],
    terms: GLOSSARY.filter((t) => t.category === cat),
  }));

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link href="/blog" className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block">
            {C.back}
          </Link>

          <p className="text-sm font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
            {C.eyebrow}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{C.title}</h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-8">{C.subtitle}</p>

          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-8">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span className="text-[15px] text-[#1a1a1a]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-12">
            {C.introBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">{para}</p>
            ))}
          </div>

          {grouped.map((group) => (
            <section key={group.id} className="mb-12">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-100">
                {group.label}
              </h2>
              <div className="space-y-6">
                {group.terms.map((item) => (
                  <div key={item.term} className="border border-gray-100 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.term}</h3>
                    <p className="text-sm text-gray-500 mb-4">
                      <span className="font-medium text-gray-600">{C.labelSpanishMeaning}:</span>{" "}
                      {item.spanishMeaning}
                    </p>
                    <div className="bg-gray-50 rounded-lg px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400 mb-1">
                        {C.labelExample}
                      </p>
                      <p className="text-gray-700 italic">&quot;{item.example}&quot;</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section className="mb-16">
            <h2 className="text-xl font-bold text-gray-900 mb-6">{C.seeAlsoTitle}</h2>
            <ul className="space-y-3">
              {C.seeAlso.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[rgb(255,55,1)] hover:underline font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <BlogCTA />
          <div className="mt-16">
            <BlogAuthor />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
