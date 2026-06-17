"use client";

import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";

const STEPS = [
  {
    number: "01",
    title: "Check your inbox",
    body: "Look out for your first email with Day 1's listening exercise. Each day, you'll receive a different challenge designed to elevate your listening comprehension.",
  },
  {
    number: "02",
    title: "Schedule time to learn",
    body: "Add a reminder in your calendar to be consistent. Dedicate time each day to focus on the exercises, understanding that consistent effort is key to improvement.",
  },
  {
    number: "03",
    title: "Be perseverant always",
    body: "Stay determined even when the exercises become challenging. It'll get easier with practice. Persistence is crucial for learning English.",
  },
];

export default function ListeningChallengeThankYouContent() {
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
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
            You&apos;re <span className="text-[rgb(255,55,1)]">in!</span>
          </h1>
          <p className="text-lg text-neutral-600 mb-4 leading-relaxed">
            Thank you for joining the{" "}
            <strong>English Listening Mastery Challenge for Developers!</strong>{" "}
            You&apos;ve taken the first step towards enhancing your listening skills and
            preparing yourself for effective communication in international development teams.
          </p>
          <p className="text-base text-neutral-500 mb-10">
            The challenge starts on Monday!
          </p>

          {/* Post-it note */}
          <div
            className="inline-block max-w-sm mx-auto text-left px-6 py-5 rounded-sm shadow-md rotate-1"
            style={{ backgroundColor: "rgb(255,243,100)", fontFamily: "inherit" }}
          >
            <p className="text-neutral-800 font-semibold text-sm leading-relaxed">
              But just signing up is not enough.
            </p>
            <p className="text-neutral-700 text-sm leading-relaxed mt-1">
              Daily action is needed to successfully complete this listening challenge!
            </p>
          </div>
        </div>
      </section>

      {/* What's next */}
      <section className="bg-[rgb(255,243,238)] py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-[rgb(255,55,1)] mb-3 text-center">
            What&apos;s next?
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {STEPS.map((step) => (
              <div key={step.number} className="flex flex-col gap-3">
                <span className="text-3xl font-extrabold text-[rgb(255,55,1)] opacity-40 leading-none">
                  {step.number}
                </span>
                <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-900">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special offer */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <a
                href="https://www.udemy.com/course/daily-standup-de-0-a-master-ingles-para-programadores/?referralCode=F5C8C6115499A3825A1F"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/udemy.png"
                  alt="Inglés para Programadores en Udemy"
                  width={600}
                  height={400}
                  className="rounded-2xl object-cover w-full hover:opacity-90 transition-opacity"
                />
              </a>
            </div>
            <div className="flex flex-col gap-4">
              <span className="inline-block self-start text-xs font-bold uppercase tracking-widest text-[rgb(255,55,1)] border border-[rgb(255,55,1)] rounded-full px-3 py-1">
                Special offer
              </span>
              <h2 className="text-xl font-bold text-neutral-900 leading-snug">
                Si te ganan los <span className="text-[rgb(255,55,1)]">nervios al hablar en la daily stand-up meeting</span>, en este curso te
                enseño a expresarte en inglés con confianza
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Si esta guía te ayudó, en mi curso de Inglés para Programadores en Udemy
                trabajamos paso a paso cómo hablar en las daily stand-ups, qué tiempos verbales
                usar y cómo responder sin quedarte en blanco.
              </p>
              <a
                href="https://www.udemy.com/course/daily-standup-de-0-a-master-ingles-para-programadores/?referralCode=F5C8C6115499A3825A1F"
                target="_blank"
                rel="noopener noreferrer"
                className="self-start bg-[rgb(255,55,1)] hover:bg-[rgb(220,44,0)] text-white font-semibold py-3 px-6 rounded-lg transition-colors text-sm"
              >
                Ver el curso de Udemy
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
