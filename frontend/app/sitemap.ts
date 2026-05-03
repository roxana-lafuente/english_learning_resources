import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.NEXTAUTH_URL ??
  "https://www.lingua-e.com";

function entry(
  path: string,
  changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"],
  priority: number
): MetadataRoute.Sitemap[0] {
  const enUrl = `${baseUrl}/en${path === "/" ? "" : path}`;
  const esUrl = `${baseUrl}/es${path === "/" ? "" : path}`;
  return {
    url: enUrl,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        en: enUrl,
        es: esUrl,
        "x-default": enUrl,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", "weekly", 1.0),
    entry("/pricing", "monthly", 0.9),
    entry("/english-for-developers-level-test", "monthly", 0.9),
    entry("/about", "monthly", 0.7),
    entry("/blog", "weekly", 0.8),
    entry("/verb-tenses", "monthly", 0.8),
    entry("/practice", "monthly", 0.8),
    entry("/practice/verb-tenses", "monthly", 0.8),
    entry("/practice/developer-vocabulary", "monthly", 0.8),
    ...([
      "present-simple", "present-continuous", "present-perfect",
      "past-simple", "past-continuous", "past-perfect",
      "future-simple", "future-continuous", "future-perfect",
    ] as const).map((tense) => entry(`/practice/verb-tenses/${tense}`, "monthly", 0.7)),
    entry("/a1", "monthly", 0.8),
    ...([
      "greetings-and-introductions-a1",
      "asking-basic-information-a1",
      "talking-about-your-work-a1",
      "talking-about-code-a1",
      "daily-standup-a1",
      "sprint-review-a1",
    ] as const).map((slug) => entry(`/a1/${slug}`, "monthly", 0.7)),
    ...([
      "greetings-and-introductions-a1/greetings-and-introductions-a1-greetings",
      "greetings-and-introductions-a1/greetings-and-introductions-a1-your-team",
      "greetings-and-introductions-a1/greetings-and-introductions-a1-introductions",
      "asking-basic-information-a1/asking-basic-information-a1-question-words",
      "asking-basic-information-a1/asking-basic-information-a1-onboarding",
      "asking-basic-information-a1/asking-basic-information-a1-meeting-the-new-colleague",
      "asking-basic-information-a1/asking-basic-information-a1-present-simple",
      "asking-basic-information-a1/asking-basic-information-a1-interacting-with-colleagues",
      "talking-about-your-work-a1/talking-about-your-work-a1-developer-work",
      "talking-about-your-work-a1/talking-about-your-work-a1-talking-to-colleagues",
      "talking-about-your-work-a1/talking-about-your-work-a1-the-office",
      "talking-about-your-work-a1/talking-about-your-work-a1-your-working-hours",
      "talking-about-your-work-a1/talking-about-your-work-a1-my-routine",
      "talking-about-code-a1/talking-about-code-a1-code-structure",
      "talking-about-code-a1/talking-about-code-a1-code-organization",
      "talking-about-code-a1/talking-about-code-a1-code-performance",
      "talking-about-code-a1/talking-about-code-a1-frontend",
      "daily-standup-a1/daily-standup-a1-blockers",
      "daily-standup-a1/daily-standup-a1-no-blockers",
      "daily-standup-a1/daily-standup-a1-help",
      "daily-standup-a1/daily-standup-a1-is-there-any-blocker",
      "daily-standup-a1/daily-standup-a1-asking-for-help",
      "sprint-review-a1/sprint-review-a1-the-demo",
      "sprint-review-a1/sprint-review-a1-the-new-features",
      "sprint-review-a1/sprint-review-a1-what-is-ready-and-what-is-not",
      "sprint-review-a1/sprint-review-a1-talking-about-the-user",
      "sprint-review-a1/sprint-review-a1-questions-during-the-demo",
      "sprint-review-a1/sprint-review-a1-bugs-and-issues-found-in-the-review",
    ] as const).map((path) => entry(`/a1/${path}`, "monthly", 0.6)),
    entry("/cefr", "monthly", 0.7),
    entry("/scrum", "monthly", 0.8),
    entry("/coding-acronyms", "monthly", 0.8),
    entry("/phrasal-verbs", "monthly", 0.8),
    entry("/idioms", "monthly", 0.8),
    entry("/ai-vocabulary", "monthly", 0.8),
    entry("/talking-about-code", "monthly", 0.8),
    entry("/coding-interviews", "monthly", 0.8),
    entry("/system-design-vocabulary", "monthly", 0.8),
    entry("/privacy", "yearly", 0.3),
    entry("/terms", "yearly", 0.3),
  ];
}
