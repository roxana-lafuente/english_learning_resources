"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import { ERRORS } from "@/app/errores/errors";
import Link from "next/link";

const LANG_LABEL: Record<"python" | "javascript" | "both", string> = {
  python: "Python",
  javascript: "JavaScript",
  both: "Python + JavaScript",
};

export default function ErrorsIndexContent() {
  const { lang } = useLang();

  const title =
    lang === "es"
      ? "Errores de programación explicados"
      : "Programming Errors Explained";

  const subtitle =
    lang === "es"
      ? "Aprende qué significan los errores más comunes de Python y JavaScript con definiciones claras, ejemplos reales y cómo solucionarlos."
      : "Learn what common Python and JavaScript errors mean with clear definitions, real code examples, and how to fix them.";

  return (
    <>
      <Header />
      <div className="bg-[#1a1a1a] py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
            {lang === "es" ? "Referencia de errores" : "Error reference"}
          </p>
          <h1 className="text-4xl font-bold text-white leading-tight mb-6">{title}</h1>
          <p className="text-xl text-neutral-400 leading-relaxed">{subtitle}</p>
        </div>
      </div>

      <main className="min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ERRORS.map((error) => {
              const name = lang === "es" ? error.es.name : error.en.name;
              const definition =
                lang === "es" ? error.es.definition : error.en.definition;
              const firstSentence = definition.split(". ")[0] + ".";
              const href =
                lang === "es" ? `/errores/${error.slug}` : `/errors/${error.slug}`;

              return (
                <Link
                  key={error.slug}
                  href={href}
                  className="group block rounded-xl border border-gray-100 p-5 hover:border-[rgb(255,55,1)] hover:bg-orange-50 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="font-bold text-gray-900 font-mono text-base group-hover:text-[rgb(255,55,1)] transition-colors">
                      {name}
                    </span>
                    <span className="shrink-0 inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-neutral-100 text-neutral-500 border border-neutral-200">
                      {LANG_LABEL[error.language]}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                    {firstSentence}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
