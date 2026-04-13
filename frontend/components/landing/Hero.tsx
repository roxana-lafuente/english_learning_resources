"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const T = useT();
  const [exerciseCount, setExerciseCount] = useState<number | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/stats`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.exercise_count) setExerciseCount(d.exercise_count); })
      .catch(() => {});
  }, []);

  const stats = T.hero.stats.map((s) =>
    s.label === "interactive exercises" || s.label === "ejercicios interactivos"
      ? { ...s, value: exerciseCount !== null ? `${exerciseCount}+` : s.value }
      : s
  );

  return (
    <>
      <section className="bg-[rgb(255,239,234)] pt-16 pb-20 px-6 sm:pt-20 sm:pb-24 md:pt-28 md:pb-32 lg:pt-36 lg:pb-40">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full bg-[#f8d7cc] border border-[rgb(255,55,1)]/20 px-5 py-2 text-[16px] font-semibold text-[rgb(255,55,1)] mb-8">
            {T.hero.badge}
          </span>

          <h1 className="text-[56px] leading-[1.1] font-extrabold text-[rgb(255,55,1)] mb-8 tracking-tight">
            {T.hero.headline1}
            <br />
            <span className="text-[#1a1a1a]">{T.hero.headline2}</span>
          </h1>

          <p className="text-[22px] text-neutral-700 leading-relaxed max-w-2xl mx-auto mb-12">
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
        </div>
      </section>

      <section className="bg-[rgb(255,55,1)] py-16 px-6">
        <div className="mx-auto max-w-3xl grid grid-cols-3 gap-8 text-center">
          {stats.map(({ value, label }) => (
            <div key={value}>
              <div className="text-[40px] font-extrabold text-white">{value}</div>
              <div className="text-[17px] text-white/80 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
