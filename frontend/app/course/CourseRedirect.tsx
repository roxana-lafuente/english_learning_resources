"use client";

import { useEffect } from "react";

export const UDEMY_COURSE_URL =
  "https://www.udemy.com/course/daily-standup-de-0-a-master-ingles-para-programadores/?referralCode=F5C8C6115499A3825A1F";

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function buildDestinationUrl(incoming: URLSearchParams): string {
  const url = new URL(UDEMY_COURSE_URL);
  for (const key of TRACKED_PARAMS) {
    const value = incoming.get(key);
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}

export default function CourseRedirect() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const destination = buildDestinationUrl(params);

    const eventParams: Record<string, string> = {
      destination: "udemy_daily_standup",
      referrer: document.referrer || "(none)",
    };
    for (const key of TRACKED_PARAMS) {
      const value = params.get(key);
      if (value) eventParams[key] = value;
    }

    let redirected = false;
    const go = () => {
      if (redirected) return;
      redirected = true;
      window.location.replace(destination);
    };

    if (typeof window.gtag === "function") {
      window.gtag("event", "course_redirect", {
        ...eventParams,
        event_callback: go,
      });
    }

    const fallback = window.setTimeout(go, 800);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-3">
        <p className="text-lg font-medium text-neutral-700">
          Redirecting to the course on Udemy...
        </p>
        <noscript>
          <a
            href={UDEMY_COURSE_URL}
            className="underline text-[rgb(255,55,1)]"
          >
            Click here to continue to the course
          </a>
        </noscript>
      </div>
    </main>
  );
}
