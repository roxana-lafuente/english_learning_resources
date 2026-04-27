"use client";

import { useT } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";

export default function BlogAuthor() {
  const T = useT();
  const B = T.blog;

  return (
    <section className="border-t border-neutral-200 pt-10 mt-10">
      <div className="flex items-start gap-5">
        <Image
          src="/RoxyBlog.png"
          alt="Roxana Lafuente"
          width={72}
          height={72}
          className="rounded-full shrink-0 object-cover"
        />
        <div>
          <p className="text-[12px] font-bold uppercase tracking-widest text-neutral-400 mb-1">
            {B.authorWrittenBy}
          </p>
          <Link
            href="https://www.roxanalafuente.com/?utm_source=linguae"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[18px] font-extrabold text-[#1a1a1a] hover:text-[rgb(255,55,1)] transition-colors"
          >
            Roxana Lafuente
          </Link>
          <p className="text-[13px] font-semibold text-neutral-500 mt-0.5 mb-2">
            {B.authorTitle}
          </p>
          <p className="text-[15px] text-neutral-600 leading-relaxed">
            {B.authorBio}
          </p>
        </div>
      </div>
    </section>
  );
}
