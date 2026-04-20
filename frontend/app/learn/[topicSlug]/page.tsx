"use client";

import Header from "@/components/layout/Header";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Lesson = {
  id: string;
  slug: string;
  title: string | null;
  difficulty_level: number;
  exercise_count: number;
  exercises_attempted: number;
  completed: boolean;
};

type TopicDetail = {
  topic_id: string;
  topic_slug: string;
  topic_title: string;
  topic_description: string | null;
  lessons: Lesson[];
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function difficultyLabel(level: number): string {
  if (level <= 2) return "Beginner";
  if (level <= 4) return "Elementary";
  if (level <= 6) return "Intermediate";
  if (level <= 8) return "Upper-intermediate";
  return "Advanced";
}

function difficultyColor(level: number): string {
  if (level <= 2) return "bg-emerald-50 text-emerald-700";
  if (level <= 4) return "bg-blue-50 text-blue-700";
  if (level <= 6) return "bg-orange-50 text-[rgb(255,55,1)]";
  if (level <= 8) return "bg-red-50 text-[rgb(255,55,1)]";
  return "bg-purple-50 text-purple-700";
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function TopicDetailPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const topicSlug = params.topicSlug as string;

  const [detail, setDetail] = useState<TopicDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
      return;
    }
    if (status !== "authenticated") return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/topics/${topicSlug}/lessons`, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
      .then((r) => {
        if (r.status === 404) throw new Error("not_found");
        if (r.status === 403) throw new Error("premium_required");
        if (!r.ok) throw new Error("fetch_failed");
        return r.json();
      })
      .then(setDetail)
      .catch((e) => {
        if (e.message === "premium_required") {
          router.replace("/pricing");
          return;
        }
        setError(
          e.message === "not_found"
            ? "Topic not found."
            : "Could not load lessons. Please try again."
        );
      })
      .finally(() => setLoading(false));
  }, [status, session, router, topicSlug]);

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

  if (error) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center bg-[#f8f5f0] px-6">
          <div className="text-center">
            <p className="text-neutral-500 mb-4">{error}</p>
            <Link href="/learn" className="text-[rgb(255,55,1)] font-semibold hover:underline">
              ← Back to topics
            </Link>
          </div>
        </main>
      </>
    );
  }

  if (!detail) return null;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8f5f0] px-6 py-14">
        <div className="mx-auto max-w-2xl">
          {/* Back */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-1 text-sm font-medium text-neutral-500 hover:text-neutral-800 transition-colors mb-10"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
              <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z" />
            </svg>
            All topics
          </Link>

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-[36px] font-extrabold text-neutral-900 mb-3">
              {detail.topic_title}
            </h1>
            {detail.topic_description && (
              <p className="text-[18px] text-neutral-500 leading-relaxed">
                {detail.topic_description}
              </p>
            )}
          </div>

          {/* Lessons */}
          {detail.lessons.length === 0 ? (
            <p className="text-neutral-400 text-[16px]">
              No lessons yet — check back soon.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {detail.lessons.map((lesson, i) => (
                <Link
                  key={lesson.id}
                  href={`/learn/${detail.topic_slug}/lessons/${lesson.slug}`}
                  className={`flex items-center justify-between rounded-2xl border-2 px-7 py-5 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ${
                    lesson.completed
                      ? "border-emerald-300 bg-emerald-50 hover:border-emerald-400"
                      : "border-[#f8d7cc] bg-white hover:border-[rgb(255,55,1)]"
                  }`}
                >
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    {/* Step number / check */}
                    <span className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-[15px] shrink-0 ${
                      lesson.completed
                        ? "bg-emerald-700 text-white"
                        : "bg-[rgb(255,239,234)] text-[rgb(255,55,1)]"
                    }`}>
                      {lesson.completed ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width={18} height={18}>
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        i + 1
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[17px] font-semibold text-neutral-900">
                        {lesson.title ?? `Lesson ${i + 1}`}
                      </p>
                      {lesson.exercise_count > 0 && (
                        <div className="mt-1.5 w-3/4 min-w-[140px]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[12px] text-neutral-400">
                              {lesson.exercises_attempted} / {lesson.exercise_count} exercises
                            </span>
                            <span className="text-[12px] font-medium text-neutral-500">
                              {Math.round((lesson.exercises_attempted / lesson.exercise_count) * 100)}%
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${lesson.completed ? "bg-emerald-500" : "bg-[rgb(255,55,1)]"}`}
                              style={{ width: `${Math.round((lesson.exercises_attempted / lesson.exercise_count) * 100)}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[13px] font-medium ${difficultyColor(lesson.difficulty_level)}`}
                    >
                      {difficultyLabel(lesson.difficulty_level)}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      width={20}
                      height={20}
                      className="text-neutral-300"
                    >
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
