import { TERMS } from "@/app/glosario/terms";
import type { GlosarioTerm } from "@/app/glosario/terms";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glosario de programación en español | Lingua-e",
  description:
    "Glosario completo de términos de programación en español. Aprende qué significa cada palabra técnica con definiciones claras y ejemplos reales.",
  alternates: {
    canonical: "https://www.lingua-e.com/glosario",
  },
};

type Category = GlosarioTerm["category"];

const CATEGORY_ORDER: Category[] = [
  "git",
  "debugging",
  "architecture",
  "data",
  "infrastructure",
  "networking",
  "security",
  "programming",
  "oop",
  "cs",
  "general",
  "testing",
  "frontend",
  "backend",
  "cloud",
  "agile",
  "code-review",
  "docs",
  "performance",
  "soft-skills",
  "symbols",
  "syntax",
  "keywords",
  "code-actions",
  "data-structures",
  "algorithms",
  "quality",
  "engineering",
  "distributed-systems",
  "experimentation",
];

const CATEGORY_LABELS: Record<Category, string> = {
  git: "Git y control de versiones",
  debugging: "Debugging y errores",
  architecture: "Arquitectura de software",
  data: "Bases de datos y datos",
  infrastructure: "Infraestructura y DevOps",
  networking: "Redes y protocolos",
  security: "Seguridad",
  programming: "Programación",
  oop: "Programación orientada a objetos",
  cs: "Ciencias de la computación",
  general: "General",
  testing: "Testing",
  frontend: "Frontend",
  backend: "Backend",
  cloud: "Cloud",
  agile: "Agile y trabajo en equipo",
  "code-review": "Code Reviews",
  docs: "Documentacion",
  performance: "Performance",
  "soft-skills": "Comunicacion y soft skills",
  symbols: "Simbolos y puntuacion",
  syntax: "Sintaxis y conceptos",
  keywords: "Palabras clave",
  "code-actions": "Acciones de codigo",
  "data-structures": "Estructuras de datos",
  algorithms: "Algoritmos",
  quality: "Calidad del software",
  engineering: "Buenas practicas de ingenieria",
  "distributed-systems": "Sistemas distribuidos",
  experimentation: "Datos y experimentacion",
};

export default function GlosarioPage() {
  const byCategory = CATEGORY_ORDER.reduce<Record<Category, GlosarioTerm[]>>(
    (acc, cat) => {
      acc[cat] = TERMS.filter((t) => t.category === cat).sort((a, b) =>
        a.en.word.localeCompare(b.en.word),
      );
      return acc;
    },
    {} as Record<Category, GlosarioTerm[]>,
  );

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
            Vocabulario técnico
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
            Glosario de programación en español
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-16">
            Definiciones claras de los términos técnicos más comunes en el desarrollo de software,
            con ejemplos reales y contexto para developers hispanohablantes.
          </p>

          <div className="space-y-14">
            {CATEGORY_ORDER.map((cat) => {
              const terms = byCategory[cat];
              if (!terms || terms.length === 0) return null;
              return (
                <section key={cat}>
                  <h2 className="text-xl font-bold text-gray-900 mb-5 pb-2 border-b border-gray-100">
                    {CATEGORY_LABELS[cat]}
                  </h2>
                  <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
                    {terms.map((term) => (
                      <li key={term.slug}>
                        <Link
                          href={`/glosario/${term.slug}`}
                          className="text-[rgb(255,55,1)] hover:underline font-medium text-[15px]"
                        >
                          {term.en.word}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
