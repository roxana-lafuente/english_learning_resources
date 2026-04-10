"use client";

import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-[#f8d7cc]">
      <div className="mx-auto max-w-6xl px-6 flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/logo.svg"
            alt="Lingua-e"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "auto", height: "52px" }}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-[17px] font-medium text-neutral-700">
          {status === "authenticated" ? (
            <>
              <Link href="/topics" className="hover:text-[rgb(255,55,1)] transition-colors">
                Topics
              </Link>
              <Link href="/leaderboard" className="hover:text-[rgb(255,55,1)] transition-colors">
                Leaderboard
              </Link>
              <Link href="/account" className="hover:text-[rgb(255,55,1)] transition-colors">
                Account
              </Link>
            </>
          ) : (
            <>
              <Link href="/#how-it-works" className="hover:text-[rgb(255,55,1)] transition-colors">
                How it works
              </Link>
              <Link href="/#topics" className="hover:text-[rgb(255,55,1)] transition-colors">
                Topics
              </Link>
              <Link href="/#pricing" className="hover:text-[rgb(255,55,1)] transition-colors">
                Pricing
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {status === "authenticated" ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-[17px] font-semibold text-[rgb(255,55,1)] hover:underline"
            >
              Log out
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[17px] font-semibold text-[rgb(255,55,1)] hover:underline"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-[rgb(255,55,1)] px-6 py-3 text-[17px] font-bold text-white shadow-sm hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Sign up free
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
