"use client";

import Header from "@/components/layout/Header";
import { CEFR_LABELS } from "@/lib/cefr";
import { useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Period = "all_time" | "weekly";

function formatScore(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}m`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 1)}k`;
  return n.toString();
}

interface LeaderboardEntry {
  rank: number;
  display_name: string;
  level: string | null;
  fl_score: number;
  is_me: boolean;
  gap_before: boolean;
}

export default function LeaderboardPage() {
  const T = useT();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [period, setPeriod] = useState<Period>("all_time");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [fetchedPeriod, setFetchedPeriod] = useState<Period | null>(null);
  const loading = fetchedPeriod !== period;

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    apiFetch(`${apiUrl}/api/v1/leaderboard?period=${period}`, {
      headers: { Authorization: `Bearer ${session?.accessToken}` },
    })
      .then((r) => r.ok ? r.json() : null)
      .then((data) => { if (data) setEntries(data.entries); })
      .catch(() => {})
      .finally(() => setFetchedPeriod(period));
  }, [status, session, router, period]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] px-6 py-14">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-[36px] font-extrabold text-neutral-900 mb-2 mt-8">
            {T.leaderboard.title}
          </h1>
          {/* Tabs */}
          <div className="flex gap-1 bg-neutral-200 rounded-xl p-1 mb-8 w-fit">
            {(["all_time", "weekly"] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-5 py-2 rounded-lg text-[14px] font-semibold transition-colors ${
                  period === p
                    ? "bg-white text-neutral-900 shadow-sm"
                    : "text-neutral-500 hover:text-neutral-700"
                }`}
              >
                {p === "all_time" ? T.leaderboard.allTime : T.leaderboard.thisWeek}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
            </div>
          ) : entries.length === 0 || (period === "weekly" && !entries.some((e) => e.is_me)) ? (
            <p className="text-neutral-400 text-center py-20">{T.leaderboard.noScores}</p>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-5 px-6 pb-1">
                <span className="w-20 shrink-0 text-center text-[13px] font-normal text-neutral-400 uppercase tracking-wide">{T.leaderboard.rank}</span>
                <span className="flex-1 text-[13px] font-normal text-neutral-400 uppercase tracking-wide">{T.leaderboard.user}</span>
                <span className="w-28 shrink-0 text-[13px] font-normal text-neutral-400 uppercase tracking-wide">{T.leaderboard.level}</span>
                <span className="w-24 shrink-0 text-right text-[13px] font-normal text-neutral-400 uppercase tracking-wide whitespace-nowrap">{T.leaderboard.fluencyScore}</span>
              </div>
              {entries.map((entry) => (
                <div key={entry.rank}>
                  {entry.gap_before && (
                    <div className="text-center text-neutral-400 text-lg tracking-widest py-1 select-none">
                      • • •
                    </div>
                  )}
                  <div
                    className={`relative flex items-center gap-3 md:gap-5 rounded-2xl border-2 px-4 md:px-6 py-4 ${
                      entry.is_me
                        ? "border-[rgb(255,55,1)] bg-[#fff5f2]"
                        : "border-[#f8d7cc] bg-white"
                    }`}
                  >
                  {entry.is_me && (
                    <span className="md:hidden absolute -top-[11px] left-1/2 -translate-x-1/2 text-[11px] font-bold text-[rgb(255,55,1)] bg-[#fff5f2] px-2 py-0.5 rounded-full uppercase tracking-wide border border-[rgb(255,55,1)]">
                      {T.leaderboard.you}
                    </span>
                  )}
                  {entry.rank === 1 && (
                    <span className="absolute -top-4 -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} className="text-amber-400">
                        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                      </svg>
                    </span>
                  )}
                  {entry.rank === 2 && (
                    <span className="absolute -top-4 -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} className="text-slate-400">
                        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                      </svg>
                    </span>
                  )}
                  {entry.rank === 3 && (
                    <span className="absolute -top-4 -left-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
                      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} className="text-amber-700">
                        <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                      </svg>
                    </span>
                  )}
                  {/* Rank */}
                  <span className="w-20 shrink-0 text-center text-[17px] font-extrabold text-[rgb(255,55,1)]">
                    {entry.rank}
                  </span>

                  {/* Name */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-neutral-900 text-[15px] font-medium">
                        {entry.display_name}
                      </p>
                      {entry.is_me && (
                        <span className="hidden md:inline shrink-0 text-[11px] font-bold text-[rgb(255,55,1)] bg-[#ffe8e0] px-2 py-0.5 rounded-full uppercase tracking-wide">
                          {T.leaderboard.you}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Level */}
                  <div className="w-16 md:w-28 shrink-0">
                    {entry.level ? (
                      <>
                        <p className="text-[15px] font-extrabold text-neutral-700">{entry.level}</p>
                        <p className="text-[11px] text-neutral-400 font-medium uppercase tracking-wide">
                          {CEFR_LABELS[entry.level] ?? entry.level}
                        </p>
                      </>
                    ) : (
                      <p className="text-[13px] text-neutral-300">—</p>
                    )}
                  </div>

                  {/* FL score */}
                  <div className="w-16 md:w-24 shrink-0 text-right">
                    <p className="font-extrabold text-[rgb(255,55,1)] text-[17px]">
                      {formatScore(entry.fl_score)}
                    </p>
                  </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
