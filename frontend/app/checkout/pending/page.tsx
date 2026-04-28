import CheckoutPendingContent from "./CheckoutPendingContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment pending — Lingua-e",
  robots: { index: false },
};

export default function CheckoutPendingPage() {
  return <CheckoutPendingContent />;
}
