import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start for free with A1 English lessons. Upgrade to Premium for unlimited exercises and access to all A1-A2 developer topics including code reviews, standups, and technical writing.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing — Lingua-e",
    description:
      "Start for free with A1 English lessons. Upgrade to Premium for unlimited exercises and access to all A1-A2 developer topics including code reviews, standups, and technical writing.",
    url: "/pricing",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
