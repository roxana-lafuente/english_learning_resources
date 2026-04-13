"use client";

import Header from "@/components/layout/Header";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface SkillStat {
  skill: string;
  correct: number;
  total: number;
  accuracy: number | null;
}

interface StreakData {
  current_streak: number;
  practiced_today: boolean;
  week_practiced: boolean[];
}

interface LeaderboardRanks {
  all_time_rank: number | null;
  weekly_rank: number | null;
}

interface ProgressData {
  skills: SkillStat[];
  streak: StreakData;
  leaderboard: LeaderboardRanks;
}

const SKILL_LABELS: Record<string, string> = {
  grammar: "Grammar",
  listening: "Listening",
  speaking: "Speaking",
  reading: "Reading",
  writing: "Writing",
};

const SKILL_ICONS: Record<string, React.ReactNode> = {
  grammar: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
      <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
    </svg>
  ),
  listening: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  ),
  speaking: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
      <path d="M12 15c1.66 0 2.99-1.34 2.99-3L15 6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.42 2.72 6.23 6 6.72V22h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z" />
    </svg>
  ),
  reading: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
      <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z" />
    </svg>
  ),
  writing: (
    <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}>
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </svg>
  ),
};

const WEEK_DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
}

export default function ProgressPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [data, setData] = useState<ProgressData | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/progress/me`, {
      headers: { Authorization: `Bearer ${session?.accessToken}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setData(d as ProgressData);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, [status, session, router]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] px-6 py-14">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-[36px] font-extrabold text-neutral-900 mb-8 mt-8">
            Progress
          </h1>

          {!loaded ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
            </div>
          ) : !data ? (
            <p className="text-neutral-400 text-center py-20">
              Could not load progress. Try again later.
            </p>
          ) : (
            <div className="flex flex-col gap-8">
              {/* Skills */}
              <section>
                <h2 className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  Skills
                </h2>
                <div className="flex flex-col gap-6">
                  {data.skills.filter(({ correct, total }) => total > 0 && Math.round((correct / total) * 100) >= 1).map(({ skill, correct, total, accuracy }) => {
                    const pct = Math.round((correct / total) * 100);
                    return (
                      <div
                        key={skill}
                        className="relative bg-white rounded-2xl border-2 border-[#f8d7cc] px-6 py-4"
                      >
                        {accuracy !== null && (
                          <span className="absolute -top-3.5 right-4 px-2.5 py-0.5 rounded-full bg-white border-2 border-[#f8d7cc] text-[12px] font-bold text-neutral-500">
                            {accuracy}% accuracy
                          </span>
                        )}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <span className="text-[rgb(255,55,1)]">
                              {SKILL_ICONS[skill]}
                            </span>
                            <span className="text-[15px] font-semibold text-neutral-800">
                              {SKILL_LABELS[skill] ?? skill}
                            </span>
                          </div>
                          <span className="text-[13px] text-neutral-400">
                            {total === 0 ? (
                              "No exercises yet"
                            ) : process.env.NODE_ENV === "development" ? (
                              <>
                                <span className="font-bold text-neutral-700">{pct}% completion</span>
                                <span className="ml-1.5">· {correct}/{total}</span>
                              </>
                            ) : (
                              <span className="font-bold text-neutral-700">{pct}% completion</span>
                            )}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-neutral-100 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[rgb(255,55,1)] transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Streak */}
              <section>
                <h2 className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  Streak
                </h2>
                <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] px-6 py-5">
                  <div className="flex items-center gap-3 mb-5">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width={28}
                      height={28}
                      className={
                        data.streak.practiced_today
                          ? "text-orange-500"
                          : "text-neutral-300"
                      }
                    >
                      <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
                    </svg>
                    <div>
                      <p
                        className={`text-[28px] font-extrabold leading-none ${
                          data.streak.practiced_today
                            ? "text-orange-500"
                            : "text-neutral-400"
                        }`}
                      >
                        {data.streak.current_streak}
                      </p>
                      <p className="text-[12px] text-neutral-400 font-medium mt-0.5">
                        {data.streak.current_streak === 1 ? "day streak" : "day streak"}
                        {!data.streak.practiced_today && " — practice today!"}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {WEEK_LABELS.map((label, i) => {
                      const practiced = data.streak.week_practiced[i] ?? false;
                      const todayIdx =
                        new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
                      const isToday = i === todayIdx;
                      const isFuture = i > todayIdx;
                      return (
                        <div key={label} className="flex flex-col items-center gap-1 flex-1">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-bold ${
                              practiced
                                ? "bg-orange-500 text-white"
                                : isFuture
                                ? "bg-neutral-100 text-neutral-300"
                                : isToday
                                ? "border-2 border-orange-400 text-orange-400"
                                : "bg-neutral-100 text-neutral-400"
                            }`}
                          >
                            {practiced ? (
                              <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                width={16}
                                height={16}
                              >
                                <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
                              </svg>
                            ) : (
                              WEEK_DAYS[i]
                            )}
                          </div>
                          <span
                            className={`text-[10px] font-semibold ${
                              isToday ? "text-orange-500" : "text-neutral-400"
                            }`}
                          >
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Leaderboard position */}
              <section>
                <h2 className="text-[13px] font-bold text-neutral-400 uppercase tracking-wider mb-4">
                  Leaderboard
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] px-6 py-5 flex flex-col items-center gap-1">
                    <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide">
                      All Time
                    </p>
                    {data.leaderboard.all_time_rank !== null ? (
                      <p className="text-[36px] font-extrabold text-[rgb(255,55,1)] leading-none">
                        {ordinal(data.leaderboard.all_time_rank)}
                      </p>
                    ) : (
                      <p className="text-[24px] font-extrabold text-neutral-300">—</p>
                    )}
                  </div>
                  <div className="bg-white rounded-2xl border-2 border-[#f8d7cc] px-6 py-5 flex flex-col items-center gap-1">
                    <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-wide">
                      This Week
                    </p>
                    {data.leaderboard.weekly_rank !== null ? (
                      <p className="text-[36px] font-extrabold text-[rgb(255,55,1)] leading-none">
                        {ordinal(data.leaderboard.weekly_rank)}
                      </p>
                    ) : (
                      <p className="text-[24px] font-extrabold text-neutral-300">—</p>
                    )}
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
