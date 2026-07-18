"use client";

import { useLang, useT } from "@/lib/i18n";
import Link from "next/link";

interface A1Topic {
  slug: string;
  title: string;
  description: string | null;
  description_es: string | null;
}

interface Props {
  topics: A1Topic[];
}

export default function A1IndexContent({ topics }: Props) {
  const T = useT();
  const { lang } = useLang();

  return (
    <main className="min-h-screen bg-[#f8f5f0]">
      {/* Hero */}
      <section className="px-6 py-14 md:py-20 text-center max-w-2xl mx-auto">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[rgb(255,239,234)] text-[rgb(255,55,1)] mb-4">
          {T.a1.indexBadge}
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-900 leading-tight mb-4">
          {T.a1.indexHeadline.before}
          <span className="text-[rgb(255,55,1)]">{T.a1.indexHeadline.highlight}</span>
        </h1>
        <p className="text-[17px] text-neutral-600 leading-relaxed mb-8">{T.a1.indexBody}</p>
        <Link
          href="/signup"
          className="inline-block rounded-xl bg-[rgb(255,55,1)] px-8 py-3.5 text-[16px] font-bold text-white shadow-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
        >
          {T.a1.indexCta}
        </Link>
      </section>

      {/* Topic grid */}
      <section className="px-6 pb-12 max-w-3xl mx-auto">
        {topics.length === 0 ? (
          <p className="text-center text-neutral-500">{T.a1.indexEmpty}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => (
              <Link
                key={topic.slug}
                href={`/a1/${topic.slug}`}
                className="group block bg-white rounded-2xl border-2 border-[#f8d7cc] p-6 hover:border-[rgb(255,55,1)] hover:shadow-md transition-all duration-200"
              >
                <h2 className="text-[18px] font-bold text-neutral-900 mb-2 group-hover:text-[rgb(255,55,1)] transition-colors">
                  {topic.title}
                </h2>
                {(lang === "es" ? topic.description_es : topic.description) && (
                  <p className="text-[14px] text-neutral-500 leading-relaxed">
                    {lang === "es" ? topic.description_es : topic.description}
                  </p>
                )}
                <span className="inline-flex items-center gap-1 mt-4 text-[13px] font-semibold text-[rgb(255,55,1)]">
                  {T.a1.indexStart}
                  <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Level-up nudge */}
      <section className="px-6 pb-20 max-w-3xl mx-auto text-center">
        <p className="text-[15px] text-neutral-500">
          {T.a1.levelUpPrompt}{" "}
          <Link
            href={`/${lang}/a2`}
            className="font-semibold text-[rgb(255,55,1)] hover:underline"
          >
            {T.a1.levelUpCta} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </section>
    </main>
  );
}
