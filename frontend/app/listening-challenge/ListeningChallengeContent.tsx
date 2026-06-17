"use client";

import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-neutral-200 rounded-xl bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-sm font-semibold text-neutral-900">{q}</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          width={16}
          height={16}
          className={`flex-shrink-0 text-[rgb(255,55,1)] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <p className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">{a}</p>
      )}
    </div>
  );
}

const HOW_IT_WORKS = [
  "We begin this challenge the Monday following your sign-up.",
  "The challenge lasts for 5 days. Each day, you will receive an email with a new English listening exercise.",
  "The exercises vary daily and increase in difficulty as the challenge progresses.",
  "The listenings are tech-related, presenting scenarios typical for software developers in their work.",
  "Throughout the challenge, you will listen to both native speakers with different accents and non-native speakers. This mirrors the international nature of teamwork, where developers collaborate globally.",
  "You will benefit from this challenge if you have an upper intermediate level of English or above.",
  "Don't get discouraged if this is too difficult; practice makes perfect.",
];


const FAQ = [
  {
    q: "Is this challenge for me?",
    a: "This challenge is for Software Developers with an upper intermediate (B2) level of English or above. It will elevate your listening skills to the level needed to work in an international development team.",
  },
  {
    q: "Is it free?",
    a: "Yes, it is completely free. With your improved English, you can aim for a higher-paying job.",
  },
  {
    q: "Why is it only for developers?",
    a: "This listening challenge is exclusively for Software Developers due to the highly technical nature of the audios.",
  },
  {
    q: "How can I participate?",
    a: "Fill out the form at the top of the page to join the challenge.",
  },
];

function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function ListeningChallengeContent() {
  const router = useRouter();
  const submittingRef = useRef(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    let valid = true;
    if (!name.trim()) {
      setNameError("Please enter your name");
      valid = false;
    } else {
      setNameError("");
    }
    if (!email.trim() || !validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      valid = false;
    } else {
      setEmailError("");
    }
    return valid;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;
    if (submittingRef.current) return;
    submittingRef.current = true;

    setSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
      const res = await fetch(`${apiUrl}/api/v1/challenge/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });
      if (res.ok) {
        router.push("/listening-challenge-thank-you");
      } else {
        setSubmitError("Something went wrong, please try again");
      }
    } catch {
      setSubmitError("Something went wrong, please try again");
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  }

  return (
    <>
      {/* Funnel header: logo only */}
      <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur border-b border-[#f8d7cc]">
        <div className="flex h-20 items-center justify-center px-4">
          <Link href="/">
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
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-white pt-20 pb-16 px-4 overflow-hidden">
        {/* Dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,55,1,0.2) 1.5px, transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Fade dots toward the centre */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 50%, rgba(255,255,255,0.92), transparent 80%)",
          }}
        />
        <div className="relative max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[rgb(255,55,1)] mb-3">
            Free 5-day challenge
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4 leading-tight">
            Better English <span className="text-[rgb(255,55,1)]">Listening Skills</span> in Just 5 Days
          </h1>
          <p className="text-xl text-neutral-600 mb-3">
            Open doors to international projects and bigger paychecks
          </p>
          <p className="text-base text-neutral-500 mb-10">
            Learn the English you need to work confidently in international dev teams.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 max-w-md mx-auto"
          >
            <div className="text-left">
              <label
                htmlFor="challenge-name"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Name
              </label>
              <input
                id="challenge-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full border border-neutral-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
              />
              {nameError && (
                <p className="text-sm text-red-600 mt-1">{nameError}</p>
              )}
            </div>

            <div className="text-left">
              <label
                htmlFor="challenge-email"
                className="block text-sm font-medium text-neutral-700 mb-1"
              >
                Email
              </label>
              <input
                id="challenge-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-neutral-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(255,55,1)] focus:border-transparent"
              />
              {emailError && (
                <p className="text-sm text-red-600 mt-1">{emailError}</p>
              )}
            </div>

            {submitError && (
              <p className="text-sm text-red-600">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[rgb(255,55,1)] hover:bg-[rgb(220,44,0)] text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-60"
            >
              {submitting ? "Joining..." : "Join the challenge"}
            </button>
          </form>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[rgb(255,243,238)] py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">How does the <span className="text-[rgb(255,55,1)]">challenge</span> work?</h2>
          <ul className="space-y-4">
            {HOW_IT_WORKS.map((item, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[rgb(255,55,1)] text-white flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" width={14} height={14}>
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-neutral-700 pt-0.5">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-neutral-900 mb-8">About your instructor</h2>
          <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-shrink-0 w-full md:w-56">
              <Image
                src="/roxyblog.png"
                alt="Roxana Lafuente"
                width={224}
                height={280}
                className="rounded-2xl object-cover w-full md:w-56"
              />
            </div>
            <div className="space-y-4 text-neutral-700 leading-relaxed">
              <p>
                I am a Software Developer with 8 years of experience working in three different
                countries: Argentina, Germany, and The Netherlands.
              </p>
              <p>
                I have worked for prominent companies such as Intel, Electronic Arts, Booking.com,
                and Yelp.
              </p>
              <p>
                After a successful career as a Software Developer, I am now pursuing my
                entrepreneurial dreams. I would love to share what I have learned to help make
                your international software career a success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-neutral-50 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-[rgb(255,55,1)] mb-3 text-center">
            Frequently Asked Questions
          </p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-8 text-center">
            What you <span className="text-[rgb(255,55,1)]">need to know</span> before signing up
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQ.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
