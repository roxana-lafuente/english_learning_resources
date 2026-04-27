import Image from "next/image";
import Link from "next/link";

export default function BlogAuthor() {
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
            Written by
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
            Lingua-e&apos;s founder
          </p>
          <p className="text-[15px] text-neutral-600 leading-relaxed">
            Roxana Lafuente is a software engineer with 8+ years of experience.
            She has worked in 3 different countries: Argentina, Germany and the
            Netherlands. She is enthusiastic about the intersection of tech,
            languages and business.
          </p>
        </div>
      </div>
    </section>
  );
}
