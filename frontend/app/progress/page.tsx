import ProgressContent from "./ProgressContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My progress — Lingua-e",
  robots: { index: false },
};

export default function ProgressPage() {
  return <ProgressContent />;
}
