import ErrorsIndexContent from "@/components/errores/ErrorsIndexContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Python and JavaScript Errors Explained | Lingua-e",
  description:
    "Learn what common Python and JavaScript errors mean: KeyError, TypeError, IndexError, and more. Simple explanations with code examples.",
  alternates: {
    canonical: "https://www.lingua-e.com/errors",
  },
};

export default function ErrorsPage() {
  return <ErrorsIndexContent />;
}
