import type { Metadata } from "next";
import { headers } from "next/headers";
import { permanentRedirect } from "next/navigation";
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
  if (normalized) return {};
  const data = await fetchLessonData(topicSlug, lessonSlug);
  if (!data) return {};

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

  const normalized = normalizeSlugs(topicSlug, lessonSlug);
  if (normalized) {
    // Include the locale prefix so this collapses to one redirect instead of
    // bouncing through the locale rewrite a second time.
    const hdrs = await headers();
    const locale = (hdrs.get("x-locale") ?? "en") as "en" | "es";
    permanentRedirect(`/${locale}/a1/${normalized.topicSlug}/${normalized.lessonSlug}`);
  }

  const data = await fetchLessonData(topicSlug, lessonSlug);

  const learningResourceSchema = data
    ? {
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
      }
    : null;

  return (
    <>
      {learningResourceSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(learningResourceSchema) }}
        />
      )}
      <LessonClient topicSlug={topicSlug} lessonSlug={lessonSlug} />
      {data && (
        <LessonAbout
          topicSlug={topicSlug}
          lessonSlug={lessonSlug}
          topicTitle={data.topicTitle}
          lessonTitle={data.lessonTitle}
          exerciseCount={data.exerciseCount}
          exercises={data.exercises}
        />
      )}
    </>
  );
}
