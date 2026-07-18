import type { MetadataRoute } from "next";
import { TERMS } from "@/app/glosario/terms";
import { ERRORS } from "@/app/errores/errors";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

const apiUrl =
  process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const lastModified = new Date("2026-07-16T00:00:00.000Z");

type ChangeFreq = MetadataRoute.Sitemap[0]["changeFrequency"];

function entries(path: string, changeFrequency: ChangeFreq, priority: number): MetadataRoute.Sitemap {
  const suffix = path === "/" ? "" : path;
  const enUrl = `${baseUrl}/en${suffix}`;
  const esUrl = `${baseUrl}/es${suffix}`;
  const languages = { en: enUrl, es: esUrl, "x-default": enUrl };

  return [
    { url: enUrl, lastModified, changeFrequency, priority, alternates: { languages } },
    { url: esUrl, lastModified, changeFrequency, priority, alternates: { languages } },
  ];
}

interface A1Topic {
  slug: string;
}
interface A1Lesson {
  slug: string;
}

interface A2Topic {
  slug: string;
}
interface A2Lesson {
  slug: string;
}

/**
 * Fetch the live A1 catalogue so the sitemap always matches what the
 * backend serves (covers slugs with punctuation like "help!", and any
 * lessons added after the last manual edit). Falls back to an empty list
 * if the backend is unreachable so the rest of the sitemap still ships.
 */
async function fetchA1Catalogue(): Promise<{ topic: string; lesson?: string }[]> {
  try {
    const topicsRes = await fetch(`${apiUrl}/api/v1/a1/topics`, {
      next: { revalidate: 86400 },
    });
    if (!topicsRes.ok) return [];
    const topicsData = (await topicsRes.json()) as { topics?: A1Topic[] };
    const topics = topicsData.topics ?? [];

    const out: { topic: string; lesson?: string }[] = [];
    const lessonResults = await Promise.all(
      topics.map(async (t) => {
        out.push({ topic: t.slug });
        try {
          const r = await fetch(
            `${apiUrl}/api/v1/a1/topics/${t.slug}/lessons`,
            { next: { revalidate: 86400 } },
          );
          if (!r.ok) return [] as A1Lesson[];
          const data = (await r.json()) as { lessons?: A1Lesson[] };
          return data.lessons ?? [];
        } catch {
          return [] as A1Lesson[];
        }
      }),
    );
    topics.forEach((t, i) => {
      for (const lesson of lessonResults[i]) {
        out.push({ topic: t.slug, lesson: lesson.slug });
      }
    });
    return out;
  } catch {
    return [];
  }
}

/**
 * Fetch the live A2 catalogue so the sitemap always matches what the
 * backend serves. Falls back to an empty list if the backend is unreachable.
 */
async function fetchA2Catalogue(): Promise<{ topic: string; lesson?: string }[]> {
  try {
    const topicsRes = await fetch(`${apiUrl}/api/v1/a2/topics`, {
      next: { revalidate: 86400 },
    });
    if (!topicsRes.ok) return [];
    const topicsData = (await topicsRes.json()) as { topics?: A2Topic[] };
    const topics = topicsData.topics ?? [];

    const out: { topic: string; lesson?: string }[] = [];
    const lessonResults = await Promise.all(
      topics.map(async (t) => {
        out.push({ topic: t.slug });
        try {
          const r = await fetch(
            `${apiUrl}/api/v1/a2/topics/${t.slug}/lessons`,
            { next: { revalidate: 86400 } },
          );
          if (!r.ok) return [] as A2Lesson[];
          const data = (await r.json()) as { lessons?: A2Lesson[] };
          return data.lessons ?? [];
        } catch {
          return [] as A2Lesson[];
        }
      }),
    );
    topics.forEach((t, i) => {
      for (const lesson of lessonResults[i]) {
        out.push({ topic: t.slug, lesson: lesson.slug });
      }
    });
    return out;
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const a1 = await fetchA1Catalogue();
  const a2 = await fetchA2Catalogue();

  const paths: Array<[string, ChangeFreq, number]> = [
    ["/", "weekly", 1.0],
    ["/pricing", "monthly", 0.9],
    ["/english-for-developers-level-test", "monthly", 0.9],
    ["/about", "monthly", 0.7],

    // Blog index + every published article (these are the same paths
    // BlogContent.tsx links to from the index).
    ["/blog", "weekly", 0.8],
    ["/cefr", "monthly", 0.7],
    ["/scrum", "monthly", 0.8],
    ["/verb-tenses", "monthly", 0.8],
    ["/coding-acronyms", "monthly", 0.8],
    ["/phrasal-verbs", "monthly", 0.8],
    ["/idioms", "monthly", 0.8],
    ["/ai-vocabulary", "monthly", 0.8],
    ["/talking-about-code", "monthly", 0.8],
    ["/coding-interviews", "monthly", 0.8],
    ["/system-design-vocabulary", "monthly", 0.8],
    ["/job-ad-vocabulary", "monthly", 0.8],
    ["/english-for-developers", "monthly", 0.8],
    ["/codigos-en-ingles", "monthly", 0.8],
    ["/cefr-for-developers", "monthly", 0.8],
    ["/code-review-comments", "monthly", 0.8],
    ["/emails-in-english", "monthly", 0.8],
    ["/standup-phrases", "monthly", 0.8],
    ["/solid-principles", "monthly", 0.8],
    ["/ingles-para-programadores", "monthly", 0.9],
    ["/como-explicar-un-bug", "monthly", 0.8],
    ["/one-on-one-en-ingles", "monthly", 0.8],
    ["/duolingo-ingles-tecnico", "monthly", 0.9],
    ["/negotiating-deadlines-in-english", "monthly", 0.8],
    ["/behavioral-interview-questions", "monthly", 0.9],
    ["/technical-interview-questions", "monthly", 0.9],
    ["/listening-challenge", "monthly", 0.9],
    ["/ingles-para-el-standup", "monthly", 0.8],
    ["/emails-de-trabajo-de-programadores-en-ingles", "monthly", 0.8],
    ["/expresiones-tecnicas-programacion-en-ingles", "monthly", 0.8],
    ["/entrevistas-tecnicas-programacion-en-ingles", "monthly", 0.8],
    ["/ingles-tecnico-para-programadores", "monthly", 0.8],
    ["/glosario", "monthly", 0.8],
    ...TERMS.map((t): [string, "monthly", number] => [`/glosario/${t.slug}`, "monthly", 0.7]),
    ["/errores", "monthly", 0.8],
    ["/errors", "monthly", 0.8],
    ...ERRORS.map((e): [string, "monthly", number] => [`/errores/${e.slug}`, "monthly", 0.7]),
    ...ERRORS.map((e): [string, "monthly", number] => [`/errors/${e.slug}`, "monthly", 0.7]),

    // Practice hubs (TENSE_ORDER lives in app/practice/verb-tenses/data.ts;
    // keep this list in sync with it).
    ["/practice", "monthly", 0.8],
    ["/practice/verb-tenses", "monthly", 0.8],
    ["/practice/developer-vocabulary", "monthly", 0.8],
    ["/practice/computer-vocabulary", "monthly", 0.7],
    ["/practice/github-vocabulary", "monthly", 0.7],
    ["/practice/computer-parts", "monthly", 0.7],
    ["/practice/ui-vocabulary", "monthly", 0.7],
    ...(
      [
        "present-simple",
        "present-continuous",
        "present-perfect",
        "past-simple",
        "past-continuous",
        "past-perfect",
        "future-simple",
        "future-continuous",
        "future-perfect",
      ] as const
    ).map(
      (tense) => [`/practice/verb-tenses/${tense}`, "monthly", 0.7] as [string, ChangeFreq, number],
    ),

    // A1 catalogue: topics + lessons fetched from the live backend so
    // any new content (or punctuation in a lesson slug like "help!")
    // is included automatically.
    ["/a1", "monthly", 0.8],
    ...a1.map(({ topic, lesson }) =>
      lesson
        ? ([`/a1/${topic}/${lesson}`, "monthly", 0.6] as [string, ChangeFreq, number])
        : ([`/a1/${topic}`, "monthly", 0.7] as [string, ChangeFreq, number]),
    ),

    // A2 catalogue: same pattern as A1.
    ["/a2", "monthly", 0.8],
    ...a2.map(({ topic, lesson }) =>
      lesson
        ? ([`/a2/${topic}/${lesson}`, "monthly", 0.6] as [string, ChangeFreq, number])
        : ([`/a2/${topic}`, "monthly", 0.7] as [string, ChangeFreq, number]),
    ),

    ["/privacy", "yearly", 0.3],
    ["/terms", "yearly", 0.3],
  ];

  return paths.flatMap(([path, changeFrequency, priority]) =>
    entries(path, changeFrequency, priority),
  );
}
