"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";

type PartId =
  | "github"
  | "pr"
  | "commit"
  | "lgtm";

interface Part {
  id: PartId;
  cx: number;
  cy: number;
  lx: number;
  ly: number;
  side: "left" | "right";
}

const BOX_W = 120;
const BOX_H = 28;
const SVG_W = 700;
const SVG_H = 500;

const PARTS: Part[] = [
  { id: "github", cx: 0,   cy: 0,   lx: 180, ly: 26,  side: "right" },
  { id: "pr",     cx: 0,   cy: 0,   lx: 155, ly: 101, side: "right" },
  { id: "commit", cx: 0,   cy: 0,   lx: 230, ly: 211, side: "right" },
  { id: "lgtm",   cx: 0,   cy: 0,   lx: 195, ly: 304, side: "right" },
];

const WORDS_EN: Record<PartId, string> = {
  github: "GitHub",
  pr:     "Pull Request",
  commit: "Commit",
  lgtm:   "LGTM",
};

const WORD_BANK_ORDER: PartId[] = [
  "pr", "commit", "lgtm", "github",
];

const content = {
  en: {
    backLabel:   "← English Practice",
    eyebrow:     "GitHub Vocabulary",
    heading:     "GitHub Vocabulary",
    subheading:  "Label the parts of the GitHub interface. Click a word then click its label, or drag and drop.",
    instruction: "Select a word, then click the matching label on the diagram:",
    checkButton: "Check",
    resetButton: "Try again",
    correctMsg:  "Perfect! All correct.",
    wrongMsg:    "Not quite. The correct answers are shown in green.",
    score:       (n: number, total: number) => `You got ${n} out of ${total} correct.`,
  },
  es: {
    backLabel:   "← Práctica de inglés",
    eyebrow:     "Vocabulario: GitHub",
    heading:     "Vocabulario: GitHub",
    subheading:  "Etiqueta las partes de la interfaz de GitHub. Haz clic en una palabra y luego en la etiqueta, o arrástrala.",
    instruction: "Selecciona una palabra y haz clic en la etiqueta (o arrástrala):",
    checkButton: "Verificar",
    resetButton: "Intentar de nuevo",
    correctMsg:  "¡Perfecto! Todo correcto.",
    wrongMsg:    "No exactamente. Las respuestas correctas se muestran en verde.",
    score:       (n: number, total: number) => `Obtuviste ${n} de ${total} correctas.`,
  },
} as const;

export default function GithubVocabContent() {
  const { lang } = useLang();
  const C = content[lang];

  const [placements, setPlacements] = useState<Partial<Record<PartId, PartId>>>({});
  const [selected, setSelected] = useState<PartId | null>(null);
  const [checked, setChecked] = useState(false);
  const [dragoverZone, setDragoverZone] = useState<PartId | null>(null);

  const usedWords = new Set(Object.values(placements) as PartId[]);
  const allPlaced = PARTS.every((p) => placements[p.id] !== undefined);
  const score = PARTS.filter((p) => placements[p.id] === p.id).length;

  function placeWordInZone(wordId: PartId, zoneId: PartId) {
    setPlacements((prev) => {
      const next: Partial<Record<PartId, PartId>> = {};
      for (const [zone, word] of Object.entries(prev) as [PartId, PartId][]) {
        if (zone !== zoneId && word !== wordId) next[zone] = word;
      }
      next[zoneId] = wordId;
      return next;
    });
  }

  function handleWordClick(wordId: PartId) {
    if (checked) return;
    setSelected((prev) => (prev === wordId ? null : wordId));
  }

  function handleZoneClick(partId: PartId) {
    if (checked) return;
    if (selected !== null) {
      placeWordInZone(selected, partId);
      setSelected(null);
    } else if (placements[partId]) {
      setPlacements((prev) => { const n = { ...prev }; delete n[partId]; return n; });
    }
  }

  function handleReset() {
    setPlacements({});
    setSelected(null);
    setChecked(false);
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f8f5f0]">
        <div className="bg-[#1a1a1a] py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <Link href="/practice" className="inline-block text-[rgb(255,55,1)] text-[14px] font-semibold mb-6 hover:underline">
              {C.backLabel}
            </Link>
            <p className="text-[rgb(255,55,1)] text-[13px] font-semibold uppercase tracking-widest mb-3">{C.eyebrow}</p>
            <h1 className="text-[40px] md:text-[48px] font-extrabold text-white leading-tight mb-3">{C.heading}</h1>
            <p className="text-[16px] text-neutral-400 max-w-2xl">{C.subheading}</p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-12 space-y-8">
          {checked && (
            <div className={`rounded-2xl px-7 py-5 ${score === PARTS.length ? "bg-emerald-50 border border-emerald-300" : "bg-orange-50 border border-[rgb(255,55,1)]"}`}>
              <p className={`font-bold text-[15px] ${score === PARTS.length ? "text-emerald-700" : "text-[rgb(255,55,1)]"}`}>
                {score === PARTS.length ? C.correctMsg : C.wrongMsg}
              </p>
              <p className="text-neutral-600 text-[14px] mt-1">{C.score(score, PARTS.length)}</p>
            </div>
          )}

          <div className="relative w-full" style={{ aspectRatio: `${SVG_W} / ${SVG_H}` }}>
            <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
              {/* GitHub Interface Mockup - Centered (140 to 560) */}
              <rect x="140" y="20" width="420" height="460" rx="8" fill="white" stroke="#e1e4e8" strokeWidth="1.5" />
              
              {/* Top Bar */}
              <rect x="140" y="20" width="420" height="40" rx="8" fill="#24292e" />
              <rect x="140" y="50" width="420" height="10" fill="#24292e" /> {/* Square corners bottom of bar */}
              <circle cx="164" cy="40" r="10" fill="white" /> {/* Logo */}
              <text x="305" y="44" fontFamily="system-ui, sans-serif" fontSize="12" fill="#9ca3af">- Code Repositories</text>
              <rect x="440" y="32" width="80" height="16" rx="4" fill="#3f4448" /> {/* Search */}

              {/* Repo Header */}
              <rect x="155" y="75" width="280" height="16" rx="4" fill="#f6f8fa" />
              <text x="165" y="87" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="400" fill="#586069">github.com / user / repository / pull / 124</text>
              
              {/* PR Title Gap area */}
              <text x="285" y="119" fontFamily="system-ui, sans-serif" fontSize="16" fontWeight="600" fill="#24292e">
                #124
              </text>
              <rect x="155" y="145" width="45" height="18" rx="9" fill="#2cbe4e" />
              <text x="164" y="158" fontFamily="system-ui, sans-serif" fontSize="9" fontWeight="600" fill="white">Open</text>
              <text x="205" y="158" fontFamily="system-ui, sans-serif" fontSize="10" fill="#586069">user wants to merge...</text>

              {/* Tabs */}
              <line x1="155" y1="180" x2="545" y2="180" stroke="#e1e4e8" strokeWidth="1" />
              <text x="160" y="175" fontFamily="system-ui, sans-serif" fontSize="10" fill="#24292e">Conversation</text>
              <text x="240" y="175" fontFamily="system-ui, sans-serif" fontSize="10" fill="#586069">Commits</text>

              {/* Timeline */}
              <line x1="170" y1="195" x2="170" y2="400" stroke="#e1e4e8" strokeWidth="1.5" />
              
              {/* Commit item */}
              <circle cx="170" cy="225" r="3" fill="#e1e4e8" />
              <rect x="185" y="210" width="350" height="30" rx="4" fill="#f6f8fa" stroke="#e1e4e8" />
              <text x="195" y="230" fontFamily="system-ui, sans-serif" fontSize="10" fill="#24292e">Initial</text>
              <text x="355" y="230" fontFamily="system-ui, sans-serif" fontSize="10" fill="#24292e">for auth flow</text>

              {/* Review item */}
              <circle cx="170" cy="300" r="3" fill="#e1e4e8" />
              <rect x="185" y="285" width="350" height="45" rx="4" fill="white" stroke="#e1e4e8" />
              <text x="195" y="303" fontFamily="system-ui, sans-serif" fontSize="10" fontWeight="600" fill="#24292e">senior-dev</text>
              <text x="320" y="318" fontFamily="system-ui, sans-serif" fontSize="10" fill="#24292e">{", I\u2019d just wait for Monday to deploy."}</text>
              
              {/* Sidebar hint */}
              <rect x="520" y="75" width="25" height="150" rx="3" fill="#f6f8fa" />
              
              {/* Merge box */}
              <rect x="155" y="410" width="390" height="80" rx="6" fill="#f6f8fa" stroke="#e1e4e8" />
              <rect x="175" y="445" width="130" height="28" rx="6" fill="#2cbe4e" />
              <text x="195" y="464" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="600" fill="white">Merge pull request</text>

              {/* Labels connecting lines */}
              {PARTS.map((part) => {
                if (part.id === "pr" || part.id === "github" || part.id === "commit" || part.id === "lgtm") return null;
                const lineX = part.side === "right" ? part.lx : part.lx + BOX_W;
                const lineY = part.ly + BOX_H / 2;
                return (
                  <line key={part.id}
                    x1={lineX} y1={lineY} x2={part.cx} y2={part.cy}
                    stroke="#c8c8c8" strokeWidth="1.2" strokeDasharray="4 3"
                  />
                );
              })}

              {/* Points on diagram */}
              {PARTS.map((part) => {
                if (part.id === "pr" || part.id === "github" || part.id === "commit" || part.id === "lgtm") return null;
                const isCorrect = checked && placements[part.id] === part.id;
                const isWrong   = checked && placements[part.id] !== undefined && placements[part.id] !== part.id;
                return (
                  <circle key={part.id}
                    cx={part.cx} cy={part.cy} r="5"
                    fill={isCorrect ? "#10b981" : isWrong ? "#ef4444" : "rgb(255,55,1)"}
                  />
                );
              })}
            </svg>

            {/* Labels */}
            {PARTS.map((part) => {
              const placed  = placements[part.id];
              const word    = placed ? WORDS_EN[placed] : null;
              const isCorrect  = checked && placed === part.id;
              const isWrong    = checked && placed !== undefined && placed !== part.id;
              const isDragover = dragoverZone === part.id && !checked;

              const leftPct   = (part.lx / SVG_W) * 100;
              const topPct    = (part.ly / SVG_H) * 100;
              const widthPct  = (BOX_W / SVG_W) * 100;
              const heightPct = (BOX_H / SVG_H) * 100;
              const displayText = checked && !word ? WORDS_EN[part.id] : word ?? "···";

              return (
                <button key={part.id}
                  onClick={() => handleZoneClick(part.id)}
                  draggable={!!placed && !checked}
                  onDragStart={(e) => {
                    if (!placed || checked) return;
                    e.dataTransfer.setData("wordId", placed);
                    setPlacements((prev) => { const n = { ...prev }; delete n[part.id]; return n; });
                    setSelected(null);
                  }}
                  onDragOver={(e) => { if (!checked) { e.preventDefault(); setDragoverZone(part.id); } }}
                  onDragEnter={() => { if (!checked) setDragoverZone(part.id); }}
                  onDragLeave={() => setDragoverZone(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragoverZone(null);
                    if (checked) return;
                    const wordId = e.dataTransfer.getData("wordId") as PartId;
                    if (wordId) { placeWordInZone(wordId, part.id); setSelected(null); }
                  }}
                  style={{
                    position: "absolute",
                    left: `${leftPct}%`, top: `${topPct}%`,
                    width: `${widthPct}%`, height: `${heightPct}%`,
                    fontSize: "clamp(7px, 1.5vw, 12px)",
                  }}
                  className={`font-semibold rounded-lg border-2 border-dashed flex items-center justify-center
                    transition-colors select-none
                    ${checked
                      ? isCorrect
                        ? "border-emerald-400 bg-emerald-50 text-emerald-700 cursor-default"
                        : isWrong
                          ? "border-red-400 bg-red-50 text-red-600 cursor-default"
                          : "border-emerald-400 bg-emerald-50 text-emerald-700 cursor-default"
                      : isDragover
                        ? "border-[rgb(255,55,1)] bg-orange-100 text-neutral-600"
                        : word
                          ? "border-[rgb(255,55,1)] bg-orange-50 text-neutral-800 cursor-grab active:cursor-grabbing hover:bg-orange-100"
                          : selected !== null
                            ? "border-[rgb(255,55,1)] bg-orange-50/30 text-neutral-400 cursor-pointer"
                            : "border-neutral-300 bg-white/90 text-neutral-300 cursor-pointer hover:border-neutral-400"
                    }`}
                >
                  {displayText}
                </button>
              );
            })}
          </div>

          {/* Word bank */}
          {!checked && (
            <div className="space-y-3">
              <p className="text-[13px] text-neutral-500 font-medium">{C.instruction}</p>
              <div className="flex flex-wrap gap-2">
                {WORD_BANK_ORDER.map((wordId) => {
                  if (usedWords.has(wordId)) return null;
                  const isSelected = selected === wordId;
                  return (
                    <button key={wordId} draggable
                      onClick={() => handleWordClick(wordId)}
                      onDragStart={(e) => { e.dataTransfer.setData("wordId", wordId); setSelected(null); }}
                      className={`px-4 py-2 rounded-lg text-[14px] font-medium border transition-all cursor-grab active:cursor-grabbing
                        ${isSelected
                          ? "bg-[rgb(255,55,1)] text-white border-[rgb(255,55,1)]"
                          : "bg-white border-neutral-200 text-neutral-700 hover:border-[rgb(255,55,1)] hover:text-[rgb(255,55,1)]"
                        }`}
                    >
                      {WORDS_EN[wordId]}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex justify-end">
            {!checked ? (
              <button onClick={() => setChecked(true)} disabled={!allPlaced}
                className="bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full
                  hover:bg-[rgb(230,48,0)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {C.checkButton}
              </button>
            ) : (
              <button onClick={handleReset}
                className="bg-[rgb(255,55,1)] text-white font-bold text-[14px] px-5 py-2.5 rounded-full
                  hover:bg-[rgb(230,48,0)] transition-colors"
              >
                {C.resetButton}
              </button>
            )}
          </div>

          <BlogCTA />
        </div>
      </main>
      <Footer />
    </>
  );
}
