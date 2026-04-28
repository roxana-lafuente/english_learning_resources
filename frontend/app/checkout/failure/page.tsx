import CheckoutFailureContent from "./CheckoutFailureContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment failed — Lingua-e",
  robots: { index: false },
};

export default function CheckoutFailurePage() {
  return <CheckoutFailureContent />;
}
