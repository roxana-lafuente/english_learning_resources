"use client";

import Header from "@/components/layout/Header";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface LeaderboardEntry {
  rank: number;
  display_name: string;
  level: string | null;
  fl_score: number;
  is_me: boolean;
}

export default function LeaderboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/leaderboard`, {
      headers: { Authorization: `Bearer ${(session as any).accessToken}` },
    })
      .then((r) => r.ok ? r.json() : null)
      .then((data) => { if (data) setEntries(data.entries); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [status, session, router]);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] px-6 py-14">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-[36px] font-extrabold text-neutral-900 mb-2 mt-8">
            Leaderboard
          </h1>
          <p className="text-[17px] text-neutral-500 mb-10">
            Congrats! Keep going
          </p>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
            </div>
          ) : entries.length === 0 ? (
            <p className="text-neutral-400 text-center py-20">No scores yet — start practicing!</p>
          ) : (
            <div className="flex flex-col gap-3">
              {entries.map((entry) => (
                <div
                  key={entry.rank}
                  className={`flex items-center gap-5 rounded-2xl border-2 px-6 py-4 ${
                    entry.is_me
                      ? "border-[rgb(255,55,1)] bg-[#fff5f2]"
                      : "border-[#f8d7cc] bg-white"
                  }`}
                >
                  {/* Rank */}
                  <span className="w-8 shrink-0 text-center text-[17px] font-extrabold text-neutral-400">
                    {entry.rank}
                  </span>

                  {/* Name + level */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-neutral-900 text-[15px] font-medium">
                        {entry.display_name}
                      </p>
                      {entry.is_me && (
                        <span className="shrink-0 text-[11px] font-bold text-[rgb(255,55,1)] bg-[#ffe8e0] px-2 py-0.5 rounded-full uppercase tracking-wide">
                          You
                        </span>
                      )}
                    </div>
                    {entry.level && (
                      <span className="text-[12px] font-semibold text-neutral-400 uppercase tracking-wide">
                        {entry.level}
                      </span>
                    )}
                  </div>

                  {/* FL score */}
                  <div className="text-right shrink-0">
                    <p className="font-extrabold text-[rgb(255,55,1)] text-[17px]">
                      {entry.fl_score.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-neutral-400 font-medium uppercase tracking-wide">Fluency Score</p>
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
