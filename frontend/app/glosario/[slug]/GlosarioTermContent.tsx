"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import type { GlosarioTerm } from "@/app/glosario/terms";
import { TERMS } from "@/app/glosario/terms";
import Link from "next/link";

export default function GlosarioTermContent({ term }: { term: GlosarioTerm }) {
  const { lang } = useLang();

  const intro = {
    es: `${term.en.word} es uno de los términos más comunes en el desarrollo de software. Si alguna vez te preguntaste qué significa exactamente, en qué contexto se usa y por qué importa, esta guía te lo explica con definiciones claras y ejemplos reales.`,
    en: `${term.en.word} is one of the most common terms in software development. This guide explains what it means, how it is used in practice, and why it matters, with real examples from the developer world.`,
  };

  const labels = {
    definition: { es: "Definición", en: "Definition" },
    example: { es: "Ejemplo en inglés", en: "Example" },
    wordForms: { es: "Formas de la palabra", en: "Word forms" },
    related: { es: "Términos relacionados", en: "Related terms" },
    formCol: { es: "Forma", en: "Form" },
    typeCol: { es: "Tipo", en: "Type" },
    meaningCol: { es: "Significado", en: "Meaning" },
    exampleCol: { es: "Ejemplo", en: "Example" },
  };

  const L = (key: keyof typeof labels) => labels[key][lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link
            href="/glosario"
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block"
          >
            {lang === "es" ? "← Glosario" : "← Glossary"}
          </Link>

          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
            {lang === "es"
              ? `¿Qué significa "${term.en.word}" en programación?`
              : `What does "${term.en.word}" mean in programming?`}
          </h1>

          <p className="text-xl text-gray-500 leading-relaxed mb-12">{intro[lang]}</p>

          {/* Definition */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{L("definition")}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{term[lang].definition}</p>
          </section>

          {/* Example */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{L("example")}</h2>
            <blockquote className="border-l-4 border-[rgb(255,55,1)] pl-5 py-2 bg-orange-50 rounded-r-xl">
              <p className="text-lg text-gray-700 italic">{`"${term.en.example}"`}</p>
            </blockquote>
          </section>

          {/* Word forms (optional) */}
          {term.wordForms && term.wordForms.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{L("wordForms")}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                        {L("formCol")}
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                        {L("typeCol")}
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                        {L("meaningCol")}
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-gray-700 border border-gray-100">
                        {L("exampleCol")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {term.wordForms.map((wf, i) => (
                      <tr key={i} className="border-b border-gray-100">
                        <td className="px-4 py-3 font-mono font-semibold text-[rgb(255,55,1)] border border-gray-100 whitespace-nowrap align-top">
                          {wf.form}
                        </td>
                        <td className="px-4 py-3 text-gray-500 text-xs border border-gray-100 align-top whitespace-nowrap">
                          {wf.partOfSpeech}
                        </td>
                        <td className="px-4 py-3 text-gray-600 border border-gray-100 align-top">
                          {lang === "es" ? wf.es : wf.en}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-gray-700 border border-gray-100 align-top">
                          {`"${wf.example}"`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Related terms */}
          {term.related.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{L("related")}</h2>
              <ul className="flex flex-wrap gap-3">
                {term.related.map((slug) => {
                  const related = TERMS.find((t) => t.slug === slug);
                  const label = related ? related.en.word : slug;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/glosario/${slug}`}
                        className="inline-block px-4 py-2 rounded-lg border border-[rgb(255,55,1)] text-[rgb(255,55,1)] text-sm font-medium hover:bg-orange-50 transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <BlogCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
