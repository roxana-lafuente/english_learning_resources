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
  slug: string;
  description: string | null;
  order_index: number;
  lesson_count: number;
  level: string | null;
};

// ---------------------------------------------------------------------------
// Icon map — keyed by topic title (matches seeded data)
// ---------------------------------------------------------------------------

const TOPIC_ICONS: Record<string, React.ReactNode> = {
  "Greetings and Introductions": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M21 6.5c0-.83-.67-1.5-1.5-1.5h-15C3.67 5 3 5.67 3 6.5v11c0 .83.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5v-11zM12 13c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm6 4H6v-.57c0-1.29 2.01-2.43 6-2.43s6 1.14 6 2.43V17z" />
    </svg>
  ),
  "Talking about your work": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.05 15.96 0 13.36 0c-1.46 0-2.78.6-3.73 1.6L8 3.27 6.37 1.6C5.42.6 4.1 0 2.64 0 1.18 0 0 1.18 0 2.64c0 .48.1.92.18 1.36H0v15c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8 12H6v-2h6v2zm0-4H6v-2h6v2zm0-4H6V8h6v2zm6 8h-4v-2h4v2zm0-4h-4v-2h4v2zm0-4h-4V8h4v2z" />
    </svg>
  ),
  "Asking basic information": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
    </svg>
  ),
  "Daily standup": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
    </svg>
  ),
  "Making suggestions": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" />
    </svg>
  ),
  "Sprint review": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17V7h2v7.17l3.59-3.58L19 12l-7 5z" />
    </svg>
  ),
  "Sprint planning": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
    </svg>
  ),
  "Retrospective": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
    </svg>
  ),
  "1:1 with manager": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  ),
  "Code review discussion": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  ),
  "Pair programming": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    </svg>
  ),
  "Backlog grooming": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z" />
    </svg>
  ),
  "Technical writing": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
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
                  Coming up next
                </h2>
                <p className="text-[16px] text-neutral-500">
                  Keep practising to unlock these topics at the next level.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {upcomingTopics.map((topic) => (
                  <LockedTopicCard key={topic.id} topic={topic} />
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

function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Link href={`/topics/${topic.slug}`}>
      <div className="flex flex-col rounded-2xl border-2 border-[#f8d7cc] bg-white p-8 transition-all duration-200 hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group cursor-pointer">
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
          <span className="flex items-center gap-1 text-[rgb(255,55,1)] font-semibold group-hover:gap-2 transition-all">
            Start
            <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Locked topic card (upcoming level)
// ---------------------------------------------------------------------------

function LockedTopicCard({ topic }: { topic: Topic }) {
  return (
    <div className="relative flex items-center gap-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 shadow-sm px-4 py-4">
      <span className="absolute -top-4 left-[85%] -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm">
        <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18} className="text-amber-500">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
        </svg>
      </span>
      <div className="w-10 h-10 rounded-full bg-amber-200/60 flex items-center justify-center text-amber-900 shrink-0">
        <div className="scale-75">{TOPIC_ICONS[topic.title] ?? DEFAULT_ICON}</div>
      </div>
      <p className="text-[15px] font-semibold text-amber-900 leading-tight pr-6">
        {topic.title}
      </p>
    </div>
  );
}
