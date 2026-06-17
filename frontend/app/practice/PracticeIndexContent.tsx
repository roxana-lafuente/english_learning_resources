"use client";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

const content = {
  en: {
    eyebrow: "Free English Practice",
    heading: "English Practice",
    subheading: "Free interactive exercises to practise the English you need at work.",
    categories: [
      {
        slug: "/practice/verb-tenses",
        title: "Verb Tenses",
        description: "Master the 9 essential English verb tenses with exercises built around real developer conversations: standups, code reviews, and more.",
        tag: "Grammar",
        count: "9 tenses · 27 exercises",
      },
      {
        slug: "/practice/developer-vocabulary",
        title: "Developer Vocabulary",
        description: "Put 30 essential developer words in context. Learn the language of code reviews, sprints, git, and architecture.",
        tag: "Vocabulary",
        count: "30 words · 30 exercises",
      },
      {
        slug: "/practice/computer-parts",
        title: "Computer Parts",
        description: "Label the parts of a desktop computer setup: screen, keyboard, mouse, webcam, headset, microphone, and more.",
        tag: "Vocabulary",
        count: "8 parts · 1 exercise",
      },
      {
        slug: "/practice/ui-vocabulary",
        title: "Parts of a Screen",
        description: "Learn the English names for UI elements: search bar, button, dropdown, checkbox, input, sidebar and more.",
        tag: "Vocabulary",
        count: "8 parts · 1 exercise",
      },
    ],
  },
  es: {
    eyebrow: "Práctica gratuita de inglés",
    heading: "Práctica de inglés",
    subheading: "Ejercicios interactivos gratuitos para practicar el inglés que necesitas en el trabajo.",
    categories: [
      {
        slug: "/practice/verb-tenses",
        title: "Tiempos Verbales",
        description: "Domina los 9 tiempos verbales esenciales del inglés con ejercicios basados en conversaciones reales de developers: standups, code reviews y más.",
        tag: "Gramática",
        count: "9 tiempos · 27 ejercicios",
      },
      {
        slug: "/practice/developer-vocabulary",
        title: "Vocabulario para Developers",
        description: "Practica 30 palabras esenciales del mundo del desarrollo. Aprende el lenguaje de los code reviews, sprints, git y arquitectura.",
        tag: "Vocabulario",
        count: "30 palabras · 30 ejercicios",
      },
      {
        slug: "/practice/computer-parts",
        title: "Partes de la computadora",
        description: "Etiqueta las partes de una computadora de escritorio: pantalla, teclado, mouse, webcam, auriculares, micrófono y más.",
        tag: "Vocabulario",
        count: "8 partes · 1 ejercicio",
      },
      {
        slug: "/practice/ui-vocabulary",
        title: "Partes de una pantalla",
        description: "Aprende los nombres en inglés de los elementos de una interfaz: search bar, button, dropdown, checkbox, input, sidebar y más.",
        tag: "Vocabulario",
        count: "8 partes · 1 ejercicio",
      },
    ],
  },
} as const;

export default function PracticeIndexContent() {
  const { lang } = useLang();
  const C = content[lang];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <p className="text-[rgb(255,55,1)] text-[13px] font-semibold uppercase tracking-widest mb-3">
            {C.eyebrow}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{C.heading}</h1>
          <p className="text-lg text-gray-500 mb-12">{C.subheading}</p>

          <ul className="space-y-8">
            {C.categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={cat.slug}
                  className="group block border border-gray-100 rounded-2xl p-7 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block text-xs font-semibold uppercase tracking-wide text-[rgb(255,55,1)] bg-orange-50 px-3 py-1 rounded-full mb-3">
                        {cat.tag}
                      </span>
                      <h2 className="text-xl font-semibold text-gray-900 group-hover:text-[rgb(255,55,1)] transition-colors mb-2">
                        {cat.title}
                      </h2>
                      <p className="text-gray-500 leading-relaxed mb-3">{cat.description}</p>
                      <p className="text-[13px] text-neutral-400 font-medium">{cat.count}</p>
                    </div>
                    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20} className="shrink-0 mt-1 text-gray-300 group-hover:text-[rgb(255,55,1)] transition-colors">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                    </svg>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
