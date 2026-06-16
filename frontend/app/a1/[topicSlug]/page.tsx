import type { Metadata } from "next";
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

const apiUrl =
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

async function getLessons(topicSlug: string): Promise<A1LessonListOut | null> {
  try {
    const res = await fetch(`${apiUrl}/api/v1/a1/topics/${topicSlug}/lessons`, {
      next: { revalidate: 3600 },
    });
    if (res.status === 404) return null;
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateStaticParams(): Promise<{ topicSlug: string }[]> {
  try {
    const res = await fetch(`${apiUrl}/api/v1/a1/topics`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { topics?: { slug: string }[] };
    return (data.topics ?? []).map((t) => ({ topicSlug: t.slug }));
  } catch {
    console.warn("[generateStaticParams] A1 topics API unreachable — falling back to SSR");
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}): Promise<Metadata> {
  const { topicSlug } = await params;
  const cleanSlug = topicSlug.replace(/-[abc][12]$/i, "");
  const data = await getLessons(cleanSlug);

  const topicTitle = data?.topic_title ?? slugToTitle(topicSlug.replace(/-[abc][12]$/i, ""));
  const title = `${topicTitle}: A1 English for Developers`;
  const description = `Free A1 English exercises for software developers on ${topicTitle.toLowerCase()}. No sign-up required.`;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
  };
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}` },
      { "@type": "ListItem", position: 2, name: "A1 English", item: `${SITE_URL}/en/a1` },
      { "@type": "ListItem", position: 3, name: data.topic_title, item: `${SITE_URL}/en/a1/${topicSlug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />
      <A1TopicContent
        topicSlug={topicSlug}
        topicTitle={data.topic_title}
        lessons={data.lessons}
      />
    </>
  );
}
