"use client";

import { useT } from "@/lib/i18n";
import Link from "next/link";

interface PracticeLink {
  level: "A1" | "A2";
  topicTitle: string;
  href: string;
}

interface Props {
  links: PracticeLink[];
}

export default function PracticeLinksSection({ links }: Props) {
  const T = useT();

  return (
    <div className="border-t border-neutral-200 pt-12 mb-16">
      <h2 className="text-[20px] font-bold text-neutral-900 mb-2">
        {T.blog.practiceTitle}
      </h2>
      <p className="text-[15px] text-neutral-500 mb-6">{T.blog.practiceSubtitle}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-xl border border-neutral-200 p-5 hover:border-[rgb(255,55,1)] hover:shadow-sm transition-all"
          >
            <p className="text-[13px] font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-2">
              {link.level} · Free
            </p>
            <p className="text-[15px] font-semibold text-neutral-900">{link.topicTitle}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
