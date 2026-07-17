import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 min-h-screen bg-white flex items-center">
        <div className="mx-auto max-w-3xl px-6 py-24 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Left: magnifier icon */}
            <div className="flex justify-center md:justify-end">
              <div className="w-40 h-40 rounded-full bg-[rgb(255,239,234)] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-20 h-20 text-[rgb(255,55,1)]"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <line x1="16.5" y1="16.5" x2="22" y2="22" />
                </svg>
              </div>
            </div>

            {/* Right: message */}
            <div>
              <p className="text-[13px] font-bold uppercase tracking-widest text-[rgb(255,55,1)] mb-4">
                404
              </p>
              <h1 className="text-[32px] md:text-[40px] font-extrabold text-[#1a1a1a] leading-tight mb-4">
                We couldn&apos;t find what you were looking for.
              </h1>
              <p className="text-[17px] text-neutral-500 leading-relaxed mb-8">
                The page may have moved or the link might be broken.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-block bg-[rgb(255,55,1)] text-white font-semibold text-[15px] px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
                >
                  Go to home
                </Link>
                <Link
                  href="/english-for-developers-level-test"
                  className="inline-block bg-white border border-[rgb(255,55,1)] text-[rgb(255,55,1)] font-semibold text-[15px] px-6 py-3 rounded-xl hover:bg-[rgb(255,239,234)] transition-colors"
                >
                  Take the level test
                </Link>
                <Link
                  href="/practice"
                  className="inline-block bg-white border border-neutral-300 text-neutral-700 font-semibold text-[15px] px-6 py-3 rounded-xl hover:bg-neutral-50 transition-colors"
                >
                  Practice for free
                </Link>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
