import AccountContent from "./AccountContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account — Lingua-e",
  robots: { index: false },
};

export default function AccountPage() {
  return <AccountContent />;
}
