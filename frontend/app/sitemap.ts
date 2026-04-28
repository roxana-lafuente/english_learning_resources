import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXTAUTH_URL ?? "https://lingua-e.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/pricing`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/verb-tenses`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/practice`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/practice/verb-tenses`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/practice/developer-vocabulary`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...([
      "present-simple", "present-continuous", "present-perfect",
      "past-simple", "past-continuous", "past-perfect",
      "future-simple", "future-continuous", "future-perfect",
    ] as const).map((tense) => ({
      url: `${baseUrl}/practice/verb-tenses/${tense}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/english-for-developers-level-test`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/a1`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...([
      "greetings-and-introductions-a1",
      "asking-basic-information-a1",
      "talking-about-your-work-a1",
      "talking-about-code-a1",
      "daily-standup-a1",
      "sprint-review-a1",
    ] as const).map((slug) => ({
      url: `${baseUrl}/a1/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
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
    ] as const).map((path) => ({
      url: `${baseUrl}/a1/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${baseUrl}/cefr`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/scrum`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/coding-acronyms`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/phrasal-verbs`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/idioms`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ai-vocabulary`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/talking-about-code`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
