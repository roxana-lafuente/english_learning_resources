"use client";

import IconBadge from "@/components/IconBadge";
import { useT } from "@/lib/i18n";
import Link from "next/link";

const TOPIC_ICONS = [
  // Chat bubble — Daily Standup
  <svg key="chat" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M20 2H4C2.9 2 2 2.9 2 4v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
  </svg>,
  // Check circle — Code Reviews
  <svg key="check" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>,
  // Pencil — Technical Writing
  <svg key="pencil" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
  </svg>,
  // Warning triangle — Incident Response
  <svg key="warning" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
  </svg>,
  // Person — Job Interviews
  <svg key="person" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
  </svg>,
  // Bar chart — Presenting to Stakeholders
  <svg key="barchart" viewBox="0 0 24 24" fill="currentColor" width={32} height={32}>
    <path d="M4 9h4v11H4zm6-4h4v15h-4zm6 7h4v8h-4z" />
  </svg>,
];

const TOPIC_LEVELS = ["A1 – B2", "B1 – B2", "B1 – B2", "B2", "B1 – B2", "B2"];

export default function Topics() {
  const T = useT();
  const items = T.topicsSection.items;

  return (
    <section id="topics" className="bg-white py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-18">
          <h2 className="text-[44px] font-extrabold text-[rgb(255,55,1)] mb-5">
            {T.topicsSection.heading}
          </h2>
          <p className="text-[20px] text-neutral-600 max-w-2xl mx-auto">
            {T.topicsSection.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="rounded-2xl border-2 border-[#f8d7cc] p-8 hover:border-[rgb(255,55,1)] hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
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
            </div>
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
