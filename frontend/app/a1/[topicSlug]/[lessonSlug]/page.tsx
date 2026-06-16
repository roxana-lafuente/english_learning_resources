import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, permanentRedirect } from "next/navigation";
import LessonClient from "./LessonClient";
import LessonAbout from "./LessonAbout";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

interface A1Lesson {
  slug: string;
  title: string | null;
  difficulty_level: number;
  exercise_count: number;
}

interface A1LessonList {
  topic_title: string;
  lessons: A1Lesson[];
}

interface ExerciseTranslation {
  question?: string;
  content?: string;
  options?: unknown;
}

export interface LessonExercise {
  id: string;
  type: string;
  question: string;
  content?: string;
  options?: unknown;
  translations?: Record<string, ExerciseTranslation>;
}

interface LessonExercises {
  exercises: LessonExercise[];
  total: number;
}

interface LessonData {
  topicTitle: string;
  lessonTitle: string;
  exerciseCount: number;
  exercises: LessonExercise[];
}

const LEVEL_SUFFIX_RE = /-[abc][12]$/i;

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateStaticParams(): Promise<{ topicSlug: string; lessonSlug: string }[]> {
  const apiUrl =
    process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  try {
    const topicsRes = await fetch(`${apiUrl}/api/v1/a1/topics`, {
      next: { revalidate: 86400 },
    });
    if (!topicsRes.ok) return [];
    const topicsData = (await topicsRes.json()) as { topics?: { slug: string }[] };
    const topics = topicsData.topics ?? [];

    const pairs: { topicSlug: string; lessonSlug: string }[] = [];
    await Promise.all(
      topics.map(async (t) => {
        try {
          const r = await fetch(`${apiUrl}/api/v1/a1/topics/${t.slug}/lessons`, {
            next: { revalidate: 86400 },
          });
          if (!r.ok) return;
          const data = (await r.json()) as { lessons?: { slug: string }[] };
          for (const lesson of data.lessons ?? []) {
            pairs.push({ topicSlug: t.slug, lessonSlug: lesson.slug });
          }
        } catch {
          // skip this topic if its lessons are unreachable
        }
      }),
    );
    return pairs;
  } catch {
    console.warn("[generateStaticParams] A1 lessons API unreachable — falling back to SSR");
    return [];
  }
}

function normalizeSlugs(topicSlug: string, lessonSlug: string): { topicSlug: string; lessonSlug: string } | null {
  const cleanTopic = topicSlug.replace(LEVEL_SUFFIX_RE, "");
  let cleanLesson = lessonSlug;
  for (const lvl of ["a1", "a2", "b1", "b2", "c1", "c2"]) {
    const prefix = `${cleanTopic}-${lvl}-`;
    if (lessonSlug.startsWith(prefix)) {
      cleanLesson = lessonSlug.slice(prefix.length);
      break;
    }
  }
  if (cleanTopic === topicSlug && cleanLesson === lessonSlug) return null;
  return { topicSlug: cleanTopic, lessonSlug: cleanLesson };
}

async function fetchLessonData(topicSlug: string, lessonSlug: string): Promise<LessonData | null> {
  const apiUrl =
    process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  try {
    const [lessonsRes, exercisesRes] = await Promise.all([
      fetch(`${apiUrl}/api/v1/a1/topics/${topicSlug}/lessons`, {
        next: { revalidate: 3600 },
      }),
      fetch(`${apiUrl}/api/v1/a1/topics/${topicSlug}/lessons/${lessonSlug}/exercises`, {
        next: { revalidate: 3600 },
      }),
    ]);
    if (!lessonsRes.ok || !exercisesRes.ok) return null;
    const lessonsData = (await lessonsRes.json()) as A1LessonList;
    const exercisesData = (await exercisesRes.json()) as LessonExercises;
    const lesson = lessonsData.lessons.find((l) => l.slug === lessonSlug);
    if (!lesson) return null;
    return {
      topicTitle: lessonsData.topic_title,
      lessonTitle: lesson.title ?? lessonSlug.replace(/-/g, " "),
      exerciseCount: lesson.exercise_count,
      exercises: exercisesData.exercises,
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topicSlug: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const { topicSlug, lessonSlug } = await params;
  const normalized = normalizeSlugs(topicSlug, lessonSlug);
  if (normalized) {
    // This URL will 308 redirect; return a slug-derived fallback so metadata
    // is never the generic root title even if Google follows the old URL.
    const fallbackTitle = `${slugToTitle(normalized.lessonSlug)}: ${slugToTitle(normalized.topicSlug)} | A1 English for Developers`;
    return { title: fallbackTitle };
  }
  const data = await fetchLessonData(topicSlug, lessonSlug);
  if (!data) {
    const fallbackTitle = `${slugToTitle(lessonSlug)}: ${slugToTitle(topicSlug)} | A1 English for Developers`;
    return {
      title: fallbackTitle,
      description: `Free A1 English exercises for software developers on ${slugToTitle(lessonSlug).toLowerCase()}.`,
    };
  }

  const title = `${data.lessonTitle}: ${data.topicTitle} | A1 English for Developers`;
  const description = `Free A1 English exercise for software developers: ${data.lessonTitle}. ${data.exerciseCount} interactive ${data.exerciseCount === 1 ? "exercise" : "exercises"} on ${data.topicTitle.toLowerCase()}, no sign-up required.`;

  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
  };
}

export default async function A1LessonPage({
  params,
}: {
  params: Promise<{ topicSlug: string; lessonSlug: string }>;
}) {
  const { topicSlug, lessonSlug } = await params;
  const hdrs = await headers();
  const locale = (hdrs.get("x-locale") ?? "en") as "en" | "es";

  const normalized = normalizeSlugs(topicSlug, lessonSlug);
  if (normalized) {
    // Include the locale prefix so this collapses to one redirect instead of
    // bouncing through the locale rewrite a second time.
    permanentRedirect(`/${locale}/a1/${normalized.topicSlug}/${normalized.lessonSlug}`);
  }

  const data = await fetchLessonData(topicSlug, lessonSlug);

  if (!data || data.exercises.length === 0) {
    notFound();
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}` },
      { "@type": "ListItem", position: 2, name: "A1 English", item: `${SITE_URL}/en/a1` },
      { "@type": "ListItem", position: 3, name: data.topicTitle, item: `${SITE_URL}/en/a1/${topicSlug}` },
      { "@type": "ListItem", position: 4, name: data.lessonTitle, item: `${SITE_URL}/en/a1/${topicSlug}/${lessonSlug}` },
    ],
  };

  const learningResourceSchema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `${data.lessonTitle}: ${data.topicTitle}`,
    description: `Free A1 English exercise on ${data.lessonTitle.toLowerCase()} for software developers.`,
    url: `${SITE_URL}/en/a1/${topicSlug}/${lessonSlug}`,
    inLanguage: "en",
    educationalLevel: "A1",
    learningResourceType: "Exercise",
    teaches: `English vocabulary and phrases for ${data.topicTitle.toLowerCase()}`,
    isAccessibleForFree: true,
    isPartOf: {
      "@type": "Course",
      name: "A1 English for Software Developers",
      url: `${SITE_URL}/en/a1`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }}
      />
      <LessonClient topicSlug={topicSlug} lessonSlug={lessonSlug} />
      <LessonAbout
        topicSlug={topicSlug}
        lessonSlug={lessonSlug}
        topicTitle={data.topicTitle}
        lessonTitle={data.lessonTitle}
        exerciseCount={data.exerciseCount}
        exercises={data.exercises}
        locale={locale}
      />
    </>
  );
}
