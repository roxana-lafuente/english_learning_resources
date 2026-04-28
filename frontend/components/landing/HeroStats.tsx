"use client";

import { useT } from "@/lib/i18n";
import { useEffect, useState } from "react";

export default function HeroStats() {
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
  );
}
