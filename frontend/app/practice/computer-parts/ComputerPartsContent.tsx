"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";

type PartId =
  | "webcam"
  | "screen"
  | "headset"
  | "microphone"
  | "key"
  | "keyboard"
  | "mouse"
  | "mousepad";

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
  { id: "webcam",     cx: 350, cy: 18,  lx: 565, ly: 6,   side: "right" },
  { id: "screen",     cx: 350, cy: 120, lx: 565, ly: 75,  side: "right" },
  { id: "headset",    cx: 87,  cy: 295, lx: 5,   ly: 220, side: "left"  },
  { id: "microphone", cx: 165, cy: 375, lx: 5,   ly: 275, side: "left"  },
  { id: "key",        cx: 267, cy: 342, lx: 5,   ly: 335, side: "left"  },
  { id: "keyboard",   cx: 345, cy: 368, lx: 565, ly: 310, side: "right" },
  { id: "mouse",      cx: 535, cy: 368, lx: 565, ly: 365, side: "right" },
  { id: "mousepad",   cx: 520, cy: 430, lx: 565, ly: 420, side: "right" },
];

const WORDS_EN: Record<PartId, string> = {
  webcam:     "Webcam",
  screen:     "Screen",
  headset:    "Headset",
  microphone: "Microphone",
  key:        "Key",
  keyboard:   "Keyboard",
  mouse:      "Mouse",
  mousepad:   "Mousepad",
};

const WORD_BANK_ORDER: PartId[] = [
  "keyboard", "mouse", "screen", "headset", "key", "mousepad", "webcam", "microphone",
];

const content = {
  en: {
    backLabel:   "← English Practice",
    eyebrow:     "Computer Vocabulary",
    heading:     "Computer Parts",
    subheading:  "Label the parts of a desktop computer setup. Click a word then click its label, or drag and drop.",
    instruction: "Select a word, then click the matching label on the diagram (or drag and drop):",
    checkButton: "Check",
    resetButton: "Try again",
    correctMsg:  "Perfect! All correct.",
    wrongMsg:    "Not quite. The correct answers are shown in green.",
    score:       (n: number, total: number) => `You got ${n} out of ${total} correct.`,
  },
  es: {
    backLabel:   "← Práctica de inglés",
    eyebrow:     "Vocabulario: partes de una computadora",
    heading:     "Partes de la computadora",
    subheading:  "Etiqueta las partes de una computadora de escritorio. Haz clic en una palabra y luego en la etiqueta, o arrástrala.",
    instruction: "Selecciona una palabra y haz clic en la etiqueta (o arrástrala):",
    checkButton: "Verificar",
    resetButton: "Intentar de nuevo",
    correctMsg:  "¡Perfecto! Todo correcto.",
    wrongMsg:    "No exactamente. Las respuestas correctas se muestran en verde.",
    score:       (n: number, total: number) => `Obtuviste ${n} de ${total} correctas.`,
  },
} as const;

export default function ComputerPartsContent() {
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

          {/* Diagram */}
          <div className="relative w-full" style={{ aspectRatio: `${SVG_W} / ${SVG_H}` }}>
            <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">

              <defs>
                <linearGradient id="wg-parts" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%"   stopColor="#0f172a" />
                  <stop offset="35%"  stopColor="#4c1d95" />
                  <stop offset="65%"  stopColor="#be185d" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
                <clipPath id="screen-clip-parts">
                  <rect x="210" y="23" width="280" height="200" rx="3" />
                </clipPath>
              </defs>

              {/* Background: wall and desk surface */}
              <rect x="0" y="0" width="700" height="280" fill="#f0ece6" />
              <rect x="0" y="280" width="700" height="220" fill="#c8a872" />
              {/* Desk edge shadow */}
              <rect x="0" y="280" width="700" height="6" fill="#a07840" opacity="0.4" />

              {/* Monitor frame */}
              <rect x="200" y="15" width="300" height="220" rx="10" fill="#1f2937" />

              {/* Screen wallpaper */}
              <rect x="210" y="23" width="280" height="200" fill="url(#wg-parts)" />
              {/* Abstract blobs clipped to screen */}
              <g clipPath="url(#screen-clip-parts)">
                <ellipse cx="260" cy="80"  rx="80" ry="55" fill="#7c3aed" opacity="0.45" />
                <ellipse cx="430" cy="150" rx="90" ry="60" fill="#ec4899" opacity="0.40" />
                <ellipse cx="370" cy="55"  rx="65" ry="42" fill="#f97316" opacity="0.30" />
                <ellipse cx="460" cy="100" rx="55" ry="38" fill="#8b5cf6" opacity="0.35" />
                <ellipse cx="290" cy="175" rx="70" ry="40" fill="#db2777" opacity="0.28" />
                <ellipse cx="220" cy="155" rx="45" ry="35" fill="#4f46e5" opacity="0.35" />
              </g>
              {/* Taskbar */}
              <rect x="210" y="203" width="280" height="18" fill="#000" opacity="0.55" />
              {(["#3b82f6","#ef4444","#f59e0b","#10b981","#8b5cf6","#ec4899"] as string[]).map((color, i) => (
                <rect key={i} x={218 + i * 24} y="206" width="14" height="10" rx="2.5" fill={color} opacity="0.85" />
              ))}
              {/* Menu bar */}
              <rect x="210" y="23" width="280" height="11" fill="#000" opacity="0.6" />
              <text x="218" y="31" fontFamily="system-ui,sans-serif" fontSize="5.5" fill="#ddd" fontWeight="600">Finder</text>
              <text x="248" y="31" fontFamily="system-ui,sans-serif" fontSize="4.5" fill="#bbb">File  Edit  View</text>
              <text x="482" y="31" fontFamily="system-ui,sans-serif" fontSize="5" fill="#ddd" textAnchor="end">9:41</text>

              {/* Webcam on monitor top */}
              <circle cx="350" cy="18" r="5"   fill="#111827" />
              <circle cx="350" cy="18" r="3"   fill="#1f2937" />
              <circle cx="350" cy="18" r="1.5" fill="#6688cc" opacity="0.8" />
              <circle cx="362" cy="18" r="1.5" fill="#4ade80" />

              {/* Monitor stand pole */}
              <rect x="338" y="235" width="24" height="52" fill="#374151" />
              {/* Monitor stand base */}
              <rect x="288" y="275" width="124" height="8" rx="3" fill="#374151" />

              {/* Headset (left side of desk) */}
              {/* Headband arc */}
              <path d="M 55 318 Q 87 270 119 318" fill="none" stroke="#374151" strokeWidth="10" strokeLinecap="round" />
              {/* Left ear cup outer */}
              <ellipse cx="55" cy="332" rx="22" ry="26" fill="#1f2937" />
              <ellipse cx="55" cy="332" rx="14" ry="18" fill="#374151" />
              {/* Right ear cup outer */}
              <ellipse cx="119" cy="332" rx="22" ry="26" fill="#1f2937" />
              <ellipse cx="119" cy="332" rx="14" ry="18" fill="#374151" />
              {/* Mic boom */}
              <path d="M 43 342 Q 35 368 40 390" fill="none" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
              {/* Mic capsule */}
              <ellipse cx="40" cy="393" rx="5" ry="8" fill="#4b5563" />

              {/* Desktop microphone */}
              {/* Base */}
              <ellipse cx="165" cy="468" rx="22" ry="6" fill="#6b7280" />
              {/* Pole */}
              <rect x="161" y="400" width="8" height="70" rx="3" fill="#9ca3af" />
              {/* Capsule body */}
              <rect x="153" y="368" width="24" height="38" rx="8" fill="#1f2937" stroke="#374151" strokeWidth="1" />
              {/* Grille lines */}
              <line x1="156" y1="375" x2="174" y2="375" stroke="#374151" strokeWidth="1.2" />
              <line x1="155" y1="381" x2="175" y2="381" stroke="#374151" strokeWidth="1.2" />
              <line x1="155" y1="387" x2="175" y2="387" stroke="#374151" strokeWidth="1.2" />
              <line x1="156" y1="393" x2="174" y2="393" stroke="#374151" strokeWidth="1.2" />

              {/* Keyboard */}
              <rect x="200" y="315" width="295" height="100" rx="6" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="1" />
              {/* Row 1: 16 small keys */}
              {Array.from({ length: 16 }, (_, i) => (
                <rect key={`r1-${i}`} x={204 + i * 18} y="320" width="16" height="12" rx="2.5" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5" />
              ))}
              {/* Row 2: 14 keys, highlight key at i=3 */}
              {Array.from({ length: 14 }, (_, i) => (
                <rect key={`r2-${i}`} x={204 + i * 21} y="336" width="18" height="12" rx="2.5" fill={i === 3 ? "#c8c8c8" : "#d1d5db"} stroke="#9ca3af" strokeWidth="0.5" />
              ))}
              {/* Row 3: 13 keys */}
              {Array.from({ length: 13 }, (_, i) => (
                <rect key={`r3-${i}`} x={207 + i * 22} y="352" width="19" height="12" rx="2.5" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5" />
              ))}
              {/* Row 4: 12 keys */}
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={`r4-${i}`} x={207 + i * 24} y="368" width="20" height="12" rx="2.5" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5" />
              ))}
              {/* Row 5: modifier keys + spacebar + modifier keys */}
              <rect x="204" y="384" width="28" height="13" rx="3" fill="#c8c8c8" stroke="#9ca3af" strokeWidth="0.5" />
              <rect x="236" y="384" width="28" height="13" rx="3" fill="#c8c8c8" stroke="#9ca3af" strokeWidth="0.5" />
              <rect x="272" y="384" width="150" height="13" rx="3" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5" />
              <rect x="426" y="384" width="28" height="13" rx="3" fill="#c8c8c8" stroke="#9ca3af" strokeWidth="0.5" />
              <rect x="458" y="384" width="28" height="13" rx="3" fill="#c8c8c8" stroke="#9ca3af" strokeWidth="0.5" />

              {/* Mousepad */}
              <rect x="505" y="315" width="110" height="140" rx="5" fill="#1e1b4b" stroke="#312e81" strokeWidth="1" />

              {/* Mouse */}
              <rect x="528" y="330" width="50" height="70" rx="25" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="1" />
              <line x1="553" y1="330" x2="553" y2="370" stroke="#9ca3af" strokeWidth="1" />
              <rect x="546" y="340" width="14" height="25" rx="7" fill="#9ca3af" />

              {/* Connecting lines (label box to dot) */}
              {PARTS.map((part) => {
                const lineX = part.side === "right" ? part.lx : part.lx + BOX_W;
                const lineY = part.ly + BOX_H / 2;
                return (
                  <line key={part.id}
                    x1={lineX} y1={lineY} x2={part.cx} y2={part.cy}
                    stroke="#c8c8c8" strokeWidth="1.2" strokeDasharray="4 3"
                  />
                );
              })}

              {/* Part dots */}
              {PARTS.map((part) => {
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

            {/* Label zones (HTML absolutely positioned over SVG) */}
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
