"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import type { HighlightedExample } from "@/lib/highlight";
import type { CodingError } from "@/app/errores/errors";
import { ERRORS } from "@/app/errores/errors";
import Link from "next/link";

const LANG_LABEL: Record<"python" | "javascript" | "both", string> = {
  python: "Python",
  javascript: "JavaScript",
  both: "Python + JavaScript",
};

const PL_LABEL: Record<"python" | "javascript", string> = {
  python: "Python",
  javascript: "JavaScript",
};

interface Props {
  error: CodingError;
  highlightedExamples?: HighlightedExample[];
}

export default function ErrorContent({ error, highlightedExamples }: Props) {
  const { lang } = useLang();

  const backHref = lang === "es" ? "/errores" : "/errors";
  const backLabel = lang === "es" ? "Errores" : "Errors";

  const heading =
    lang === "es"
      ? `¿Qué significa ${error.es.name}?`
      : `What is a ${error.en.name}?`;

  const causesHeading = lang === "es" ? "Por qué ocurre" : "Why it happens";
  const examplesHeading = lang === "es" ? "Ejemplos" : "Examples";
  const triggerLabel = lang === "es" ? "Código que causa el error" : "Code that triggers the error";
  const outputLabel = lang === "es" ? "Error en la terminal" : "Error output";
  const fixLabel = lang === "es" ? "Cómo solucionarlo" : "How to fix it";
  const fixCodeLabel = lang === "es" ? "Código corregido" : "Fixed code";
  const relatedLabel = lang === "es" ? "Errores relacionados" : "Related errors";

  return (
    <>
      <Header />
      <div className="bg-[#1a1a1a] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-neutral-800 text-neutral-300 mb-6">
            {LANG_LABEL[error.language]}
          </span>
          <h1 className="text-4xl font-bold text-white leading-tight">{heading}</h1>
        </div>
      </div>

      <main className="min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-6 py-20 space-y-12">
          <Link
            href={backHref}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors inline-block"
          >
            {`← ${backLabel}`}
          </Link>

          {/* Definition */}
          <section>
            <p className="text-lg text-gray-600 leading-relaxed">
              {error[lang].definition}
            </p>
          </section>

          {/* Causes */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{causesHeading}</h2>
            <ul className="space-y-2">
              {error[lang].causes.map((cause, i) => (
                <li key={i} className="flex gap-3 text-gray-600">
                  <span className="text-[rgb(255,55,1)] font-bold mt-0.5 shrink-0">•</span>
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Examples */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">{examplesHeading}</h2>
            <div className="space-y-12">
              {error.examples.map((example, i) => {
                const highlighted = highlightedExamples?.[i];
                return (
                  <div key={i} className="space-y-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-600 border border-neutral-200">
                      {PL_LABEL[example.programmingLanguage]}
                    </span>

                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">{triggerLabel}</p>
                      {highlighted ? (
                        <div
                          className="rounded-xl overflow-hidden text-sm [&_pre]:p-4 [&_pre]:m-0 [&_pre]:overflow-x-auto [&_code]:font-mono"
                          dangerouslySetInnerHTML={{ __html: highlighted.triggerHtml }}
                        />
                      ) : (
                        <pre className="bg-[#24292e] text-green-300 rounded-xl p-4 text-sm font-mono overflow-x-auto">
                          <code>{example.triggerCode}</code>
                        </pre>
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">{outputLabel}</p>
                      <pre className="bg-red-950 text-red-300 rounded-xl p-4 text-sm font-mono overflow-x-auto">
                        {example.output}
                      </pre>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">{fixLabel}</p>
                      <p className="text-gray-600 leading-relaxed">{error[lang].fix}</p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-2">{fixCodeLabel}</p>
                      {highlighted ? (
                        <div
                          className="rounded-xl overflow-hidden border border-neutral-200 text-sm [&_pre]:p-4 [&_pre]:m-0 [&_pre]:overflow-x-auto [&_code]:font-mono"
                          dangerouslySetInnerHTML={{ __html: highlighted.fixHtml }}
                        />
                      ) : (
                        <pre className="bg-[#f6f8fa] text-gray-800 border border-neutral-200 rounded-xl p-4 text-sm font-mono overflow-x-auto">
                          <code>{example.fixCode}</code>
                        </pre>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Related errors */}
          {error.related.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{relatedLabel}</h2>
              <ul className="flex flex-wrap gap-3">
                {error.related.map((slug) => {
                  const related = ERRORS.find((e) => e.slug === slug);
                  const label = related
                    ? lang === "es"
                      ? related.es.name
                      : related.en.name
                    : slug;
                  const href = lang === "es" ? `/errores/${slug}` : `/errors/${slug}`;
                  return (
                    <li key={slug}>
                      <Link
                        href={href}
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
