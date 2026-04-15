"use client";

import { useRouter } from "next/navigation";

interface Props {
  newLevel: string;
  onClose: () => void;
}

export default function LevelUpModal({ newLevel, onClose }: Props) {
  const router = useRouter();

  function handleContinue() {
    onClose();
    router.push("/learn");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-sm rounded-3xl bg-white shadow-2xl p-10 text-center">
        <div className="w-24 h-24 rounded-full bg-[rgb(255,239,234)] flex items-center justify-center mx-auto mb-6">
          <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-[rgb(255,55,1)]">
            <path
              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="currentColor"
            />
          </svg>
        </div>

        <p className="text-[13px] font-bold uppercase tracking-widest text-[rgb(255,55,1)] mb-2">
          Level up
        </p>
        <h2 className="text-4xl font-extrabold text-neutral-900 mb-1">{newLevel}</h2>
        <p className="text-[16px] text-neutral-500 mb-8">
          You completed all the exercises for your level. Let&apos;s celebrate!
        </p>

        <button
          onClick={handleContinue}
          className="w-full rounded-xl bg-[rgb(255,55,1)] px-6 py-4 text-[17px] font-bold text-white shadow-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
        >
          Start {newLevel}
        </button>
      </div>
    </div>
  );
}
