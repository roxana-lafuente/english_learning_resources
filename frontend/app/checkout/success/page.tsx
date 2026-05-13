import CheckoutSuccessContent from "./CheckoutSuccessContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment confirmed",
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  return <CheckoutSuccessContent />;
}
