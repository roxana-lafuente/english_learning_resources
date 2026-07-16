"use client";

import IconBadge from "@/components/IconBadge";
import { useT } from "@/lib/i18n";
import Link from "next/link";

const TOPIC_ICONS = [
  // Chat bubble — Daily Standup
  <svg key="chat" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
  </svg>,
  // Code brackets — Talking about Code
  <svg key="code" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
  </svg>,
  // Presentation screen — Sprint Review
  <svg key="review" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" />
  </svg>,
  // Calendar — Sprint Planning
  <svg key="calendar" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
  </svg>,
  // Refresh arrows — Sprint Retrospective
  <svg key="retro" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M12 6v3l4-4-4-4v3c-4.42 0-8 3.58-8 8 0 1.57.46 3.03 1.24 4.26L6.7 14.8c-.45-.83-.7-1.79-.7-2.8 0-3.31 2.69-6 6-6zm6.76 1.74L17.3 9.2c.44.84.7 1.79.7 2.8 0 3.31-2.69 6-6 6v-3l-4 4 4 4v-3c4.42 0 8-3.58 8-8 0-1.57-.46-3.03-1.24-4.26z" />
  </svg>,
  // Thumbs up — Feedback
  <svg key="thumbsup" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
  </svg>,
];

const TOPIC_LEVELS = ["A1 – A2", "A1 – A2", "A1 – A2", "A2", "A2", "A2"];

const TOPIC_HREFS = [
  "/a1/daily-standup-a1",
  "/a1/talking-about-code-a1",
  "/a1/sprint-review-a1",
  "/signup",
  "/signup",
  "/signup",
];

export default function Topics() {
  const T = useT();
  const items = T.topicsSection.items;

  return (
    <section
      id="topics"
      className="py-28 px-6"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 50%, rgb(255,220,200) 0%, rgb(255,235,220) 30%, rgb(255,248,244) 60%, white 85%)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[#1a1a1a] mb-5">
            {T.topicsSection.heading.before}
            <span className="text-[rgb(255,55,1)]">{T.topicsSection.heading.highlight}</span>
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-2xl mx-auto">
            {T.topicsSection.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {items.map((item, i) => (
            <Link
              key={item.title}
              href={TOPIC_HREFS[i]}
              className="block bg-white rounded-2xl border-2 border-[#f8d7cc] p-8 hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="[&>div]:mb-0">
                  <IconBadge>{TOPIC_ICONS[i]}</IconBadge>
                </div>
                <h3 className="text-[22px] font-bold text-[#1a1a1a]">
                  {item.title}
                </h3>
              </div>
              <p className="text-[16px] text-neutral-600 leading-relaxed mb-6">
                {item.description}
              </p>
              <div className="flex items-center justify-end text-[15px] text-neutral-500">
                <span className="rounded-full bg-[rgb(255,239,234)] px-3 py-1 text-[rgb(255,55,1)] font-medium">
                  {TOPIC_LEVELS[i]}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-center text-[17px] text-neutral-500">
          {T.topicsSection.moreTopics.before}
          <Link href="/signup" className="text-[rgb(255,55,1)] font-semibold hover:underline">
            {T.topicsSection.moreTopics.link}
          </Link>
          {T.topicsSection.moreTopics.after}
        </p>
      </div>
    </section>
  );
}
