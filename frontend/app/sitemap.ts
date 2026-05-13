import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

const lastModified = new Date("2026-05-11T00:00:00.000Z");

function entries(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"],
  priority: number
): MetadataRoute.Sitemap {
  const suffix = path === "/" ? "" : path;
  const enUrl = `${baseUrl}/en${suffix}`;
  const esUrl = `${baseUrl}/es${suffix}`;
  const languages = { en: enUrl, es: esUrl, "x-default": enUrl };

  return [
    { url: enUrl, lastModified, changeFrequency, priority, alternates: { languages } },
    { url: esUrl, lastModified, changeFrequency, priority, alternates: { languages } },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: Array<[string, MetadataRoute.Sitemap[0]["changeFrequency"], number]> = [
    ["/", "weekly", 1.0],
    ["/pricing", "monthly", 0.9],
    ["/english-for-developers-level-test", "monthly", 0.9],
    ["/about", "monthly", 0.7],
    ["/blog", "weekly", 0.8],
    ["/verb-tenses", "monthly", 0.8],
    ["/practice", "monthly", 0.8],
    ["/practice/verb-tenses", "monthly", 0.8],
    ["/practice/developer-vocabulary", "monthly", 0.8],
    ...([
      "present-simple", "present-continuous", "present-perfect",
      "past-simple", "past-continuous", "past-perfect",
      "future-simple", "future-continuous", "future-perfect",
    ] as const).map((tense) =>
      [`/practice/verb-tenses/${tense}`, "monthly", 0.7] as [
        string,
        MetadataRoute.Sitemap[0]["changeFrequency"],
        number,
      ]
    ),
    ["/a1", "monthly", 0.8],
    ...([
      "greetings-and-introductions",
      "asking-basic-information",
      "talking-about-your-work",
      "talking-about-code",
      "daily-standup",
      "sprint-review",
    ] as const).map((slug) =>
      [`/a1/${slug}`, "monthly", 0.7] as [
        string,
        MetadataRoute.Sitemap[0]["changeFrequency"],
        number,
      ]
    ),
    ...([
      "greetings-and-introductions/greetings",
      "greetings-and-introductions/your-team",
      "greetings-and-introductions/introductions",
      "asking-basic-information/question-words",
      "asking-basic-information/onboarding",
      "asking-basic-information/meeting-the-new-colleague",
      "asking-basic-information/present-simple",
      "asking-basic-information/interacting-with-colleagues",
      "talking-about-your-work/developer-work",
      "talking-about-your-work/talking-to-colleagues",
      "talking-about-your-work/the-office",
      "talking-about-your-work/your-working-hours",
      "talking-about-your-work/my-routine",
      "talking-about-code/code-structure",
      "talking-about-code/code-organization",
      "talking-about-code/code-performance",
      "talking-about-code/frontend",
      "daily-standup/blockers",
      "daily-standup/no-blockers",
      "daily-standup/help",
      "daily-standup/is-there-any-blocker",
      "daily-standup/asking-for-help",
      "sprint-review/the-demo",
      "sprint-review/the-new-features",
      "sprint-review/what-is-ready-and-what-is-not",
      "sprint-review/talking-about-the-user",
      "sprint-review/questions-during-the-demo",
      "sprint-review/bugs-and-issues-found-in-the-review",
    ] as const).map((path) =>
      [`/a1/${path}`, "monthly", 0.6] as [
        string,
        MetadataRoute.Sitemap[0]["changeFrequency"],
        number,
      ]
    ),
    ["/cefr", "monthly", 0.7],
    ["/scrum", "monthly", 0.8],
    ["/coding-acronyms", "monthly", 0.8],
    ["/phrasal-verbs", "monthly", 0.8],
    ["/idioms", "monthly", 0.8],
    ["/ai-vocabulary", "monthly", 0.8],
    ["/talking-about-code", "monthly", 0.8],
    ["/coding-interviews", "monthly", 0.8],
    ["/system-design-vocabulary", "monthly", 0.8],
    ["/job-ad-vocabulary", "monthly", 0.8],
    ["/privacy", "yearly", 0.3],
    ["/terms", "yearly", 0.3],
  ];

  return paths.flatMap(([path, changeFrequency, priority]) =>
    entries(path, changeFrequency, priority)
  );
}
