import Header from "@/components/layout/Header";
import { notFound, redirect } from "next/navigation";
import A1TopicContent from "./A1TopicContent";

interface A1LessonOut {
  slug: string;
  title: string | null;
  difficulty_level: number;
  exercise_count: number;
}

interface A1LessonListOut {
  topic_title: string;
  lessons: A1LessonOut[];
}

async function getLessons(topicSlug: string): Promise<A1LessonListOut | null> {
  const apiUrl =
    process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
  try {
    const res = await fetch(`${apiUrl}/api/v1/a1/topics/${topicSlug}/lessons`, {
      cache: "no-store",
    });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function A1TopicPage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const { topicSlug } = await params;

  // Redirect old full slugs (e.g. greetings-and-introductions-a1) to display slugs.
  const cleanSlug = topicSlug.replace(/-[abc][12]$/i, "");
  if (cleanSlug !== topicSlug) redirect(`/a1/${cleanSlug}`);

  const data = await getLessons(topicSlug);

  if (!data || !data.lessons) notFound();

  return (
    <>
      <Header />
      <A1TopicContent
        topicSlug={topicSlug}
        topicTitle={data.topic_title}
        lessons={data.lessons}
      />
    </>
  );
}
