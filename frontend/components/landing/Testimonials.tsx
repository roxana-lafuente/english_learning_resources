"use client";

import { useT } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";

interface PublishedTestimonial {
  text: string;
  author: string;
  rating: number;
}

const VISIBLE = 3;
const INTERVAL_MS = 4000;
const DURATION = 500;

function getSlice(items: PublishedTestimonial[], startIndex: number) {
  return Array.from({ length: Math.min(VISIBLE, items.length) }, (_, i) =>
    items[(startIndex + i) % items.length]
  );
}

function Card({ t }: { t: PublishedTestimonial }) {
  return (
    <div className="bg-white p-10 rounded-3xl shadow-sm flex flex-col h-full">
      <p className="text-[18px] text-neutral-700 leading-relaxed italic mb-8 flex-1">
        &ldquo;{t.text}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[rgb(255,55,1)] text-white text-[20px] font-bold flex items-center justify-center shrink-0">
          {t.author[0].toUpperCase()}
        </div>
        <div className="font-bold text-[#1a1a1a] text-[17px]">{t.author}</div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const T = useT();
  const [items, setItems] = useState<PublishedTestimonial[]>([]);
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/testimonials/published`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (items.length <= VISIBLE) return;

    timerRef.current = setInterval(() => {
      setSliding(true);
      setTimeout(() => {
        setSliding(false);
        setIndex((i) => (i + 1) % items.length);
      }, DURATION);
    }, INTERVAL_MS);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [items]);

  if (items.length === 0) return null;

  const canSlide = items.length > VISIBLE;
  const nextIndex = (index + 1) % items.length;
  const currentSlice = getSlice(items, index);
  const nextSlice = canSlide ? getSlice(items, nextIndex) : [];

  return (
    <section className="bg-[#f8d7cc] py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-[44px] font-extrabold text-[#1a1a1a] text-center mb-18 leading-tight">
          {T.testimonials.heading}
        </h2>

        {/* Sliding viewport */}
        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              display: "flex",
              width: canSlide ? "200%" : "100%",
              transform: sliding ? "translateX(-50%)" : "translateX(0)",
              transition: sliding
                ? `transform ${DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`
                : "none",
            }}
          >
            {/* Current panel */}
            <div style={{ width: canSlide ? "50%" : "100%", paddingRight: canSlide ? "0.5rem" : undefined }}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {currentSlice.map((t, i) => (
                  <Card key={i} t={t} />
                ))}
              </div>
            </div>

            {/* Incoming panel — only rendered when there are enough items to slide */}
            {canSlide && (
              <div style={{ width: "50%", paddingLeft: "0.5rem" }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {nextSlice.map((t, i) => (
                    <Card key={i} t={t} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dot indicators */}
        {items.length > VISIBLE && (
          <div className="flex justify-center gap-2 mt-10">
            {items.map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor:
                    i === index ? "rgb(255,55,1)" : "rgba(0,0,0,0.2)",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
