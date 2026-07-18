"use client";

import { useLang } from "@/lib/i18n";
import { TERMS } from "@/app/glosario/terms";
import Link from "next/link";

interface Props {
  slugs: string[];
}

export default function GlosarioTermsSection({ slugs }: Props) {
  const { lang } = useLang();
  const terms = slugs
    .map((slug) => TERMS.find((t) => t.slug === slug))
    .filter(Boolean);

  if (terms.length === 0) return null;

  const title = lang === "es" ? "Vocabulario clave" : "Key vocabulary";
  const subtitle =
    lang === "es"
      ? "Estos términos aparecen con frecuencia en este contexto. Haz click en cualquiera para ver la definición completa."
      : "These terms come up often in this context. Click any to see the full definition.";

  return (
    <div className="border border-neutral-200 rounded-2xl p-6 bg-neutral-50">
      <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-1">
        {title}
      </p>
      <p className="text-[14px] text-neutral-500 mb-5">{subtitle}</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {terms.map((term) => {
          if (!term) return null;
          const data = term[lang];
          const firstSentence = data.definition.split(".")[0] + ".";
          return (
            <Link
              key={term.slug}
              href={`/glosario/${term.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl border border-neutral-200 bg-white p-4 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
            >
              <p className="text-[15px] font-bold text-[#1a1a1a] mb-1">
                {data.word}
              </p>
              <p className="text-[13px] text-neutral-500 leading-snug line-clamp-3">
                {firstSentence}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
