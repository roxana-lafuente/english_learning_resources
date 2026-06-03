"use client";

import Header from "@/components/layout/Header";
import { useLang, useT } from "@/lib/i18n";
import { useSession } from "next-auth/react";
import { apiFetch } from "@/lib/apiFetch";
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
  description_es: string | null;
  order_index: number;
  lesson_count: number;
  level: string | null;
  completed: boolean;
  total_exercises: number;
  completed_exercises: number;
  is_premium: boolean;
};

// ---------------------------------------------------------------------------
// Icon map — keyed by topic title (matches seeded data)
// ---------------------------------------------------------------------------

const TOPIC_ICONS: Record<string, React.ReactNode> = {
  "Greetings and Introductions": (
    <svg viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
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

export default function LearnContent() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const T = useT();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [upcomingTopics, setUpcomingTopics] = useState<Topic[]>([]);
  const [subscriptionStatus, setSubscriptionStatus] = useState<string>("free");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    apiFetch(`${apiUrl}/api/v1/topics`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => {
        if (!r.ok) throw new Error("Failed to load topics");
        return r.json();
      })
      .then((data) => {
        if (!data.user_level) {
          router.replace("/onboarding");
          return;
        }
        setTopics(data.topics);
        setUpcomingTopics(data.upcoming_topics ?? []);
        setSubscriptionStatus(data.user_subscription_status ?? "free");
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
            {/* Level progress bar */}
            {(() => {
              const totalEx = topics.reduce((s, t) => s + t.total_exercises, 0);
              const doneEx = topics.reduce((s, t) => s + t.completed_exercises, 0);
              const currentLevel = topics[0]?.level ?? null;
              const nextLevel = upcomingTopics[0]?.level ?? null;
              if (totalEx === 0 || !currentLevel) return null;
              const pct = Math.min(100, Math.round((doneEx / totalEx) * 100));
              return (
                <div className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[14px] font-bold text-neutral-700 uppercase tracking-wide">
                      {T.learn.levelProgress(currentLevel)}
                    </span>
                    <span className="text-[13px] font-semibold text-neutral-400">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-neutral-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[rgb(255,55,1)] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  {nextLevel && (
                    <div className="flex justify-between mt-1.5 text-[12px] text-neutral-400 font-medium">
                      <span>{currentLevel}</span>
                      <span>{nextLevel}</span>
                    </div>
                  )}
                </div>
              );
            })()}

            <h1 className="text-[40px] font-extrabold text-neutral-900 mb-3 mt-10">
              {T.learn.heading}
            </h1>
            <p className="text-[18px] text-neutral-500">
              {T.learn.subheading}
            </p>
          </div>

          {error && (
            <p className="mb-8 text-red-500 text-sm">{error}</p>
          )}

          {/* Topic grid */}
          {(() => {
            const isPremiumUser = subscriptionStatus === "paid" || subscriptionStatus === "trial";
            const accessibleTopics = topics.filter((t) => !t.is_premium || isPremiumUser);
            const premiumLockedTopics = topics.filter((t) => t.is_premium && !isPremiumUser);
            return (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {accessibleTopics.map((topic, i) => (
                    <TopicCard key={topic.id} topic={topic} isPremiumUser={isPremiumUser} index={i + 1} />
                  ))}
                </div>

                {premiumLockedTopics.length > 0 && (
                  <div className="mt-16">
                    <div className="mb-8">
                      <h2 className="text-[28px] font-extrabold text-neutral-900 mb-2">
                        {T.learn.premiumTopics}
                      </h2>
                      <p className="text-[16px] text-neutral-500">
                        {T.learn.premiumTopicsDesc}
                      </p>
                    </div>
                    <div className="md:hidden -mx-6 px-6 overflow-x-auto flex gap-4 pt-5 pb-4 snap-x snap-mandatory scrollbar-none">
                      {premiumLockedTopics.map((topic) => (
                        <Link key={topic.id} href="/pricing" className="snap-start shrink-0 w-[72vw] max-w-[260px]">
                          <LockedTopicCard topic={topic} />
                        </Link>
                      ))}
                    </div>
                    <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {premiumLockedTopics.map((topic) => (
                        <Link key={topic.id} href="/pricing">
                          <LockedTopicCard topic={topic} />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </>
            );
          })()}

          {/* Upcoming level section */}
          {upcomingTopics.length > 0 && (
            <div className="mt-16">
              <div className="mb-8">
                <h2 className="text-[28px] font-extrabold text-neutral-900 mb-2">
                  {T.learn.comingUpNext}
                </h2>
                <p className="text-[16px] text-neutral-500">
                  {T.learn.comingUpNextDesc}
                </p>
              </div>
              {/* Mobile: horizontal scroll carousel; desktop: grid */}
              <div className="md:hidden -mx-6 px-6 overflow-x-auto flex gap-4 pt-5 pb-4 snap-x snap-mandatory scrollbar-none">
                {upcomingTopics.map((topic) => (
                  <div key={topic.id} className="snap-start shrink-0 w-[72vw] max-w-[260px]">
                    <LockedTopicCard topic={topic} />
                  </div>
                ))}
              </div>
              <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 gap-4">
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

function TopicCard({
  topic,
  isPremiumUser,
  index,
}: {
  topic: Topic;
  isPremiumUser: boolean;
  index: number;
}) {
  const T = useT();
  const { lang } = useLang();
  const locked = topic.is_premium && !isPremiumUser;

  if (locked) {
    return <PremiumLockedTopicCard topic={topic} />;
  }

  return (
    <Link href={`/learn/${topic.slug.replace(/-[abc][12]$/, "")}`}>
      <div className={`relative flex flex-col rounded-2xl border-2 p-8 transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group cursor-pointer ${
        topic.completed
          ? "border-emerald-300 bg-emerald-50 hover:border-emerald-400"
          : "border-[#f8d7cc] bg-white hover:border-[rgb(255,55,1)]"
      }`}>
        <span className={`absolute -top-4 left-6 w-8 h-8 rounded-full flex items-center justify-center shadow-sm text-[13px] font-extrabold text-white ${
          topic.completed ? "bg-emerald-700" : "bg-[rgb(255,55,1)]"
        }`}>
          {index}
        </span>
        {topic.level && (
          <span className={`absolute -top-4 right-6 px-3 py-1 rounded-full shadow-sm text-[13px] font-extrabold text-white tracking-wide ${
            topic.completed ? "bg-emerald-700" : "bg-[rgb(255,55,1)]"
          }`}>
            {topic.level}
          </span>
        )}
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-16 h-16 shrink-0 rounded-full flex items-center justify-center ${
            topic.completed
              ? "bg-emerald-100 text-emerald-700"
              : "bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
          }`}>
            {TOPIC_ICONS[topic.title] ?? DEFAULT_ICON}
          </div>
          <h2 className="text-[20px] font-bold text-[#1a1a1a] leading-snug">
            {topic.title}
          </h2>
        </div>
        <p className="text-[16px] text-neutral-600 leading-relaxed mb-6 flex-1">
          {(lang === "es" && topic.description_es) ? topic.description_es : topic.description}
        </p>

        {(() => {
          const pct = topic.total_exercises > 0
            ? Math.round((topic.completed_exercises / topic.total_exercises) * 100)
            : 0;
          return (
            <div className="mb-4">
              <div className="flex justify-between text-[13px] text-neutral-400 mb-1">
                <span>{pct}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${topic.completed ? "bg-emerald-500" : "bg-[rgb(255,55,1)]"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })()}

        <div className="flex items-center justify-between text-[15px] text-neutral-500">
          <span />
          {topic.completed ? (
            <span className="flex items-center gap-1 text-emerald-700 font-semibold">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width={16} height={16}>
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {T.learn.completed}
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[rgb(255,55,1)] font-semibold group-hover:gap-2 transition-all">
              {T.learn.start}
              <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
              </svg>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Premium locked topic card (paid plan required)
// ---------------------------------------------------------------------------

function PremiumLockedTopicCard({ topic }: { topic: Topic }) {
  const { lang } = useLang();
  return (
    <Link href="/pricing">
      <div className="relative flex flex-col rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-yellow-50 p-8 cursor-pointer hover:shadow-lg hover:border-amber-400 hover:from-amber-100 hover:to-yellow-100 transition-all duration-200 group">
        {topic.level && (
          <span className="absolute -top-4 right-6 px-3 py-1 rounded-full shadow-sm text-[13px] font-extrabold text-white tracking-wide bg-amber-500">
            {topic.level}
          </span>
        )}
        <span className="absolute -top-4 left-6 flex items-center justify-center w-8 h-8 rounded-full bg-amber-500 shadow-sm">
          <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14} className="text-white">
            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
          </svg>
        </span>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 shrink-0 rounded-full flex items-center justify-center bg-amber-100 text-amber-600">
            {TOPIC_ICONS[topic.title] ?? DEFAULT_ICON}
          </div>
          <h2 className="text-[20px] font-bold text-amber-900 leading-snug">
            {topic.title}
          </h2>
        </div>
        <p className="text-[16px] text-amber-800/70 leading-relaxed mb-6 flex-1">
          {(lang === "es" && topic.description_es) ? topic.description_es : topic.description}
        </p>
        <div className="flex items-center justify-between text-[15px]">
          <span className="text-[14px] text-amber-700 font-semibold">
            Pro feature
          </span>
          <span className="text-[13px] text-amber-700 font-semibold group-hover:underline">
            Upgrade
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
    <div className="relative flex items-center gap-3 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-yellow-50 shadow-sm px-4 py-4">
      <span className="absolute -top-3.5 left-4 flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 shadow-sm">
        <svg viewBox="0 0 24 24" fill="currentColor" width={13} height={13} className="text-white">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
        </svg>
      </span>
      {topic.level && (
        <span className="absolute -top-3.5 right-4 px-2.5 py-0.5 rounded-full text-[12px] font-extrabold text-white bg-amber-500 shadow-sm tracking-wide">
          {topic.level}
        </span>
      )}
      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 mt-2">
        <div className="scale-75">{TOPIC_ICONS[topic.title] ?? DEFAULT_ICON}</div>
      </div>
      <p className="text-[15px] font-semibold text-amber-900 leading-tight mt-2">
        {topic.title}
      </p>
    </div>
  );
}
