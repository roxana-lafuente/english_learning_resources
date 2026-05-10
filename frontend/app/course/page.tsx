import type { Metadata } from "next";
import CourseRedirect from "./CourseRedirect";

export const metadata: Metadata = {
  title: "Redirecting to the course",
  robots: { index: false, follow: false },
};

export default function CoursePage() {
  return <CourseRedirect />;
}
