import CheckoutPendingContent from "./CheckoutPendingContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment pending",
  robots: { index: false },
};

export default function CheckoutPendingPage() {
  return <CheckoutPendingContent />;
}
