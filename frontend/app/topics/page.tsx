"use client";

import Header from "@/components/layout/Header";
import IconBadge from "@/components/IconBadge";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Topic = {
  id: string;
  title: string;
  description: string | null;
  order_index: number;
  lesson_count: number;
  level: string | null;
};

// ---------------------------------------------------------------------------
// Icon map — keyed by topic title (matches seeded data)
// ---------------------------------------------------------------------------

const TOPIC_ICONS: Record<string, React.ReactNode> = {
  "Daily Standup": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
    </svg>
  ),
  "Code Reviews": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  ),
  "Technical Writing": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </svg>
  ),
  "Incident Response": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
    </svg>
  ),
  "Job Interviews": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  ),
  "Presenting to Stakeholders": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M4 9h4v11H4zm6-4h4v15h-4zm6 7h4v8h-4z" />
    </svg>
  ),
  "Documentation": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8 11h8v2H8zm0 4h8v2H8zm0-8h3v2H8z" />
    </svg>
  ),
  "Sprint Review": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17V7h2v7.17l3.59-3.58L19 12l-7 5z" />
    </svg>
  ),
  "Retrospective": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    </svg>
  ),
  "Grooming": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
    </svg>
  ),
  "1-1 with Manager": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  ),
};

const DEFAULT_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z" />
  </svg>
);

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function TopicsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [upcomingTopics, setUpcomingTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/topics`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load topics");
        return r.json();
      })
      .then((data) => {
        setTopics(data.topics);
        setUpcomingTopics(data.upcoming_topics ?? []);
      })
      .catch(() => setError("Could not load topics. Please try again."))
      .finally(() => setLoading(false));
  }, [status, session, router]);

  if (status === "loading" || loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
          <div className="w-8 h-8 rounded-full border-4 border-[rgb(255,55,1)] border-t-transparent animate-spin" />
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] px-6 py-14">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-[40px] font-extrabold text-neutral-900 mb-3">
              Learning paths
            </h1>
            <p className="text-[18px] text-neutral-500">
              Choose a topic and start practising the English you use every day at work.
            </p>
          </div>

          {error && (
            <p className="mb-8 text-red-500 text-sm">{error}</p>
          )}

          {/* Topic grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>

          {/* Upcoming level section */}
          {upcomingTopics.length > 0 && (
            <div className="mt-16">
              <div className="mb-8">
                <h2 className="text-[28px] font-extrabold text-neutral-900 mb-2">
                  Coming up: {upcomingTopics[0].level}
                </h2>
                <p className="text-[16px] text-neutral-500">
                  Keep practising to unlock these topics at the next level.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingTopics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} locked />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

// ---------------------------------------------------------------------------
// Topic card
// ---------------------------------------------------------------------------

function TopicCard({ topic, locked = false }: { topic: Topic; locked?: boolean }) {
  const card = (
    <div
      className={`flex flex-col rounded-2xl border-2 p-8 transition-all duration-200 ${
        locked
          ? "border-neutral-200 bg-neutral-50 opacity-70"
          : "border-[#f8d7cc] bg-white hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
      }`}
    >
      <div className="flex items-start justify-between mb-1">
        <IconBadge>
          {TOPIC_ICONS[topic.title] ?? DEFAULT_ICON}
        </IconBadge>
        {topic.level && (
          <span className="text-[13px] font-bold px-2.5 py-1 rounded-full bg-[#fff3ef] text-[rgb(255,55,1)]">
            {topic.level}
          </span>
        )}
      </div>

      <h2 className="text-[22px] font-bold text-[#1a1a1a] mb-2">
        {topic.title}
      </h2>
      <p className="text-[16px] text-neutral-600 leading-relaxed mb-6 flex-1">
        {topic.description}
      </p>

      <div className="flex items-center justify-between text-[15px] text-neutral-500">
        <span>{topic.lesson_count} lesson{topic.lesson_count !== 1 ? "s" : ""}</span>
        {locked ? (
          <span className="text-neutral-400 font-semibold">Locked</span>
        ) : (
          <span className="flex items-center gap-1 text-[rgb(255,55,1)] font-semibold group-hover:gap-2 transition-all">
            Start
            <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
            </svg>
          </span>
        )}
      </div>
    </div>
  );

  if (locked) return card;
  return (
    <Link href={`/topics/${topic.id}`}>
      {card}
    </Link>
  );
}
