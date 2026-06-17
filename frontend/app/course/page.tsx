import type { Metadata } from "next";
import { headers } from "next/headers";
import CourseRedirect from "./CourseRedirect";

export async function generateMetadata(): Promise<Metadata> {
  const headersList = await headers();
  const locale = headersList.get("x-locale") ?? "en";
  return {
    title: "Redirecting to the course",
    robots: { index: false, follow: false },
    openGraph: {
      locale: locale === "es" ? "es_ES" : "en_US",
    },
  };
}

export default function CoursePage() {
  return <CourseRedirect />;
}
