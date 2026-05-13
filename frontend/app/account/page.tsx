import AccountContent from "./AccountContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false },
};

export default function AccountPage() {
  return <AccountContent />;
}
