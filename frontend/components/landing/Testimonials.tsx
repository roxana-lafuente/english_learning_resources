"use client";

import { useT } from "@/lib/i18n";
import { useEffect, useState } from "react";

interface PublishedTestimonial {
  text: string;
  author: string;
  rating: number;
}

export default function Testimonials() {
  const T = useT();
  const [items, setItems] = useState<PublishedTestimonial[]>([]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
    fetch(`${apiUrl}/api/v1/testimonials/published`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="bg-[#f8d7cc] py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-[44px] font-extrabold text-[#1a1a1a] text-center mb-18 leading-tight">
          {T.testimonials.heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((t, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-3xl shadow-sm flex flex-col"
            >
              <p className="text-[18px] text-neutral-700 leading-relaxed italic mb-8 flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[rgb(255,55,1)] text-white text-[20px] font-bold flex items-center justify-center shrink-0">
                  {t.author[0].toUpperCase()}
                </div>
                <div className="font-bold text-[#1a1a1a] text-[17px]">
                  {t.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
