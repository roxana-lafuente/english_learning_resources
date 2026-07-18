"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";

interface A2Lesson {
  slug: string;
  title: string | null;
  difficulty_level: number;
  exercise_count: number;
}

interface Props {
  topicSlug: string;
  topicTitle: string;
  lessons: A2Lesson[];
}

export default function A2TopicContent({ topicSlug, topicTitle, lessons }: Props) {
  const T = useT();

  return (
    <main className="min-h-screen bg-[#f8f5f0]">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Back link */}
        <Link
          href="/a2"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-neutral-500 hover:text-[rgb(255,55,1)] transition-colors mb-8"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
          {T.topic.backToTopics}
        </Link>

        <h1 className="text-2xl md:text-3xl font-extrabold text-neutral-900 mb-2">
          {topicTitle}
        </h1>
        <p className="text-[15px] text-neutral-500 mb-8">
          {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
        </p>

        <div className="flex flex-col gap-3">
          {lessons.map((lesson, i) => (
            <Link
              key={lesson.slug}
              href={`/a2/${topicSlug}/${lesson.slug}`}
              className="group flex items-center justify-between bg-white rounded-2xl border-2 border-[#f8d7cc] px-6 py-5 hover:border-[rgb(255,55,1)] hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-[rgb(255,239,234)] text-[rgb(255,55,1)] text-[13px] font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-[16px] font-bold text-neutral-900 group-hover:text-[rgb(255,55,1)] transition-colors">
                    {lesson.title ?? `Lesson ${i + 1}`}
                  </h2>
                </div>
              </div>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                width={18}
                height={18}
                className="text-[rgb(255,55,1)] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
