import type { Metadata } from "next";

interface Props {
  params: Promise<{ topicSlug: string }>;
  children: React.ReactNode;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topicSlug } = await params;
  const apiUrl =
    process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

  try {
    const res = await fetch(`${apiUrl}/api/v1/a1/topics`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = await res.json();
      const topic = (data.topics ?? []).find(
        (t: { slug: string; title: string; description: string | null }) =>
          t.slug === topicSlug
      );
      if (topic) {
        return {
          title: `${topic.title} — Free A1 English Exercises | Lingua-e`,
          description:
            topic.description ??
            `Practice ${topic.title} English exercises for developers, no sign-up required.`,
        };
      }
    }
  } catch {
    // fall through to default
  }

  return {
    title: "Free A1 English Exercises | Lingua-e",
    description: "Practice A1-level English for software developers, no account needed.",
  };
}

export default function A1TopicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
