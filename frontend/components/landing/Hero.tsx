"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const T = useT();
  const [counts, setCounts] = useState<{ exercises: number | null; topics: number | null }>({
    exercises: null,
    topics: null,
  });

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/stats`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d) return;
        setCounts({
          exercises: d.exercise_count || null,
          topics: d.topic_count || null,
        });
      })
      .catch(() => {});
  }, []);

  const stats = T.hero.stats.map((s) => {
    if (s.key === "exercises" && counts.exercises !== null)
      return { ...s, value: `${counts.exercises}+` };
    if (s.key === "topics" && counts.topics !== null)
      return { ...s, value: `${counts.topics}+ topics` };
    return s;
  });

  return (
    <>
      <section className="bg-[rgb(255,239,234)] pt-16 pb-20 px-6 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40">
        <div className="mx-auto max-w-6xl text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div style={{ width: 32, height: 2, background: "rgb(255,55,1)" }} />
            <span
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "0.95rem",
                color: "rgb(255,55,1)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {T.hero.badge}
            </span>
          </div>

          <h1 className="text-[36px] sm:text-[48px] md:text-[56px] leading-[1.1] font-extrabold text-[#1a1a1a] mb-8 tracking-tight">
            {T.hero.headline1.before}<span className="text-[rgb(255,55,1)]">{T.hero.headline1.highlight}</span>
            <br />
            {T.hero.headline2.before}<span className="italic underline decoration-[rgb(255,55,1)] decoration-[6px] sm:decoration-[10px] underline-offset-4"><span className="text-[rgb(255,55,1)]">{T.hero.headline2.highlight.split(" ")[0]}</span>{" "}{T.hero.headline2.highlight.split(" ").slice(1).join(" ")}</span>
          </h1>

          <p className="text-lg sm:text-[22px] text-neutral-700 leading-relaxed max-w-2xl mx-auto mb-12">
            {T.hero.body}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="rounded-xl bg-[rgb(255,55,1)] px-10 py-5 text-[20px] font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all duration-200"
            >
              {T.hero.startFree}
            </Link>
            <Link
              href="#how-it-works"
              className="rounded-xl border-2 border-[rgb(255,55,1)] px-10 py-5 text-[20px] font-bold text-[rgb(255,55,1)] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              {T.hero.seeHow}
            </Link>
          </div>

          <p className="mt-6 text-[15px] text-neutral-500">
            {T.hero.disclaimer}
          </p>

          <p className="mt-4 text-[14px]">
            <Link
              href="/a1"
              className="text-[rgb(255,55,1)] font-medium hover:underline underline-offset-2"
            >
              {T.hero.tryFree} →
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-[rgb(255,55,1)] py-10 sm:py-16 px-6">
        <div className="mx-auto max-w-3xl grid grid-cols-3 gap-4 sm:gap-8 text-center">
          {stats.map(({ key, value, label }) => (
            <div key={key}>
              <div className="text-[28px] sm:text-[40px] font-extrabold text-white leading-tight">{value}</div>
              <div className="text-[13px] sm:text-[17px] text-white/80 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
