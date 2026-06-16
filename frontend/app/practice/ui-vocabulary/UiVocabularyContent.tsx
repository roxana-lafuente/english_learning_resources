"use client";

import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";
import { useState } from "react";

type PartId =
  | "search"
  | "tab"
  | "label"
  | "input"
  | "dropdown"
  | "checkbox"
  | "sidebar"
  | "button";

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
// SVG is wider than the browser mockup so label boxes sit in the margins
// Browser occupies x=140..840 (700 wide); labels live at x=5..125 (left) and x=850..970 (right)
const SVG_W = 975;
const SVG_H = 500;

const PARTS: Part[] = [
  { id: "search",   cx: 640, cy: 52,  lx: 850, ly: 38,  side: "right" },
  { id: "tab",      cx: 335, cy: 110, lx: 5,   ly: 88,  side: "left"  },
  { id: "label",    cx: 315, cy: 172, lx: 5,   ly: 155, side: "left"  },
  { id: "input",    cx: 530, cy: 172, lx: 850, ly: 155, side: "right" },
  { id: "dropdown", cx: 530, cy: 228, lx: 850, ly: 212, side: "right" },
  { id: "checkbox", cx: 308, cy: 282, lx: 5,   ly: 265, side: "left"  },
  { id: "sidebar",  cx: 205, cy: 320, lx: 5,   ly: 325, side: "left"  },
  { id: "button",   cx: 480, cy: 437, lx: 850, ly: 420, side: "right" },
];

const WORDS_EN: Record<PartId, string> = {
  search:   "Search bar",
  tab:      "Tab",
  label:    "Label",
  input:    "Input",
  dropdown: "Dropdown",
  checkbox: "Checkbox",
  sidebar:  "Sidebar",
  button:   "Button",
};

const WORD_BANK_ORDER: PartId[] = [
  "button", "search", "label", "sidebar", "tab", "dropdown", "input", "checkbox",
];

const content = {
  en: {
    backLabel:   "← English Practice",
    eyebrow:     "UI Vocabulary",
    heading:     "Parts of a Screen",
    subheading:  "Label the parts of a user interface. Click a word then click its label, or drag and drop.",
    instruction: "Select a word, then click the matching label on the diagram (or drag and drop):",
    checkButton: "Check",
    resetButton: "Try again",
    correctMsg:  "Perfect! All correct.",
    wrongMsg:    "Not quite. The correct answers are shown in green.",
    score:       (n: number, total: number) => `You got ${n} out of ${total} correct.`,
  },
  es: {
    backLabel:   "← Práctica de inglés",
    eyebrow:     "Vocabulario de UI",
    heading:     "Partes de una pantalla",
    subheading:  "Etiqueta las partes de una interfaz de usuario. Haz clic en una palabra y luego en la etiqueta, o arrástrala.",
    instruction: "Selecciona una palabra y haz clic en la etiqueta (o arrástrala):",
    checkButton: "Verificar",
    resetButton: "Intentar de nuevo",
    correctMsg:  "¡Perfecto! Todo correcto.",
    wrongMsg:    "No exactamente. Las respuestas correctas se muestran en verde.",
    score:       (n: number, total: number) => `Obtuviste ${n} de ${total} correctas.`,
  },
} as const;

export default function UiVocabularyContent() {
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

              {/* ── Browser mockup — shifted 140px right so labels fit in margins ── */}
              <g transform="translate(140, 0)">

                {/* Browser chrome (y=0–35) */}
                <rect x="0" y="0" width="700" height="35" fill="#e8eaed" />
                <circle cx="14" cy="17" r="5" fill="#ff5f57" />
                <circle cx="28" cy="17" r="5" fill="#febc2e" />
                <circle cx="42" cy="17" r="5" fill="#28c840" />
                <rect x="75" y="9" width="500" height="17" rx="8" fill="white" stroke="#d1d5db" strokeWidth="0.5" />
                <text x="99" y="21" fontFamily="system-ui,sans-serif" fontSize="7.5" fill="#5f6368">🔒  app.example.com/dashboard</text>

                {/* App navbar (y=35–70) */}
                <rect x="0" y="35" width="700" height="35" fill="#1e293b" />
                <text x="20" y="57" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700" fill="white">AppName</text>
                <text x="300" y="57" fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8" textAnchor="middle">Home</text>
                <text x="350" y="57" fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8" textAnchor="middle">Projects</text>
                <text x="400" y="57" fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8" textAnchor="middle">Team</text>
                {/* Search bar */}
                <rect x="430" y="45" width="160" height="18" rx="9" fill="#334155" stroke="#475569" strokeWidth="0.5" />
                <circle cx="444" cy="54" r="4" fill="none" stroke="#64748b" strokeWidth="1.2" />
                <line x1="447" y1="57" x2="450" y2="60" stroke="#64748b" strokeWidth="1.2" />
                <text x="452" y="57" fontFamily="system-ui,sans-serif" fontSize="8" fill="#64748b">Search...</text>
                {/* Avatar */}
                <circle cx="685" cy="52" r="11" fill="#475569" />
                <text x="685" y="56" fontFamily="system-ui,sans-serif" fontSize="7" fill="white" textAnchor="middle">RG</text>

                {/* Left sidebar (x=0–130, y=70–500) */}
                <rect x="0" y="70" width="130" height="430" fill="#f8fafc" />
                <line x1="130" y1="70" x2="130" y2="500" stroke="#e2e8f0" strokeWidth="1" />
                <rect x="8" y="83" width="114" height="26" rx="4" fill="#eff6ff" />
                <rect x="14" y="89" width="14" height="14" rx="2" fill="#3b82f6" />
                <text x="34" y="100" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#1d4ed8" fontWeight="600">Dashboard</text>
                <rect x="14" y="112" width="14" height="14" rx="2" fill="#cbd5e1" />
                <text x="34" y="123" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#64748b">Analytics</text>
                <rect x="14" y="140" width="14" height="14" rx="2" fill="#cbd5e1" />
                <text x="34" y="151" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#64748b">Projects</text>
                <rect x="14" y="168" width="14" height="14" rx="2" fill="#cbd5e1" />
                <text x="34" y="179" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#64748b">Team</text>
                <rect x="14" y="196" width="14" height="14" rx="2" fill="#cbd5e1" />
                <text x="34" y="207" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#64748b">Settings</text>

                {/* Tab bar (x=130–700, y=70–105) */}
                <rect x="130" y="70" width="570" height="35" fill="white" />
                <line x1="130" y1="105" x2="700" y2="105" stroke="#e2e8f0" strokeWidth="1" />
                <rect x="138" y="78" width="72" height="27" rx="4" fill="white" />
                <line x1="138" y1="104" x2="210" y2="104" stroke="#3b82f6" strokeWidth="2" />
                <text x="174" y="95" fontFamily="system-ui,sans-serif" fontSize="9" fill="#1e293b" fontWeight="600" textAnchor="middle">Profile</text>
                <text x="248" y="95" fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8">Settings</text>
                <text x="310" y="95" fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8">Billing</text>
                <text x="368" y="95" fontFamily="system-ui,sans-serif" fontSize="9" fill="#94a3b8">Security</text>

                {/* Main content area (x=130–700, y=105–500) */}
                <rect x="130" y="105" width="570" height="395" fill="white" />
                <text x="160" y="140" fontFamily="system-ui,sans-serif" fontSize="13" fontWeight="700" fill="#0f172a">Edit Profile</text>
                <text x="160" y="156" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#64748b">Update your personal details.</text>

                {/* Row 1: Label + Input */}
                <text x="160" y="176" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="600" fill="#374151">Full name</text>
                <rect x="278" y="162" width="220" height="25" rx="5" fill="white" stroke="#d1d5db" strokeWidth="1" />
                <text x="288" y="178" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#9ca3af">Jane Smith</text>

                {/* Row 2: Label + Dropdown */}
                <text x="160" y="231" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="600" fill="#374151">Country</text>
                <rect x="278" y="218" width="220" height="25" rx="5" fill="white" stroke="#d1d5db" strokeWidth="1" />
                <text x="288" y="234" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#374151">Spain</text>
                <path d="M 486 228 L 491 233 L 496 228" fill="none" stroke="#9ca3af" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

                {/* Row 3: Checkbox */}
                <rect x="160" y="272" width="14" height="14" rx="3" fill="#3b82f6" stroke="#3b82f6" strokeWidth="1" />
                <path d="M 163 279 L 166 282 L 171 276" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <text x="182" y="282" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#374151">Receive email notifications</text>

                {/* Divider */}
                <line x1="160" y1="315" x2="560" y2="315" stroke="#f1f5f9" strokeWidth="1" />

                {/* Row 4: Label + Input */}
                <text x="160" y="341" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="600" fill="#374151">Job title</text>
                <rect x="278" y="328" width="220" height="25" rx="5" fill="white" stroke="#d1d5db" strokeWidth="1" />
                <text x="288" y="343" fontFamily="system-ui,sans-serif" fontSize="8.5" fill="#9ca3af">Software Engineer</text>

                {/* Button */}
                <rect x="278" y="423" width="120" height="28" rx="6" fill="#3b82f6" />
                <text x="338" y="441" fontFamily="system-ui,sans-serif" fontSize="9" fontWeight="600" fill="white" textAnchor="middle">Save changes</text>

              </g>{/* end translate group */}

              {/* ── Connector lines (label box edge → dot) ── */}
              {PARTS.map((part) => {
                const lineX = part.side === "right" ? part.lx : part.lx + BOX_W;
                const lineY = part.ly + BOX_H / 2;
                return (
                  <line key={part.id}
                    x1={lineX} y1={lineY} x2={part.cx} y2={part.cy}
                    stroke="rgb(255,55,1)" strokeWidth="1.2" strokeDasharray="4 3"
                  />
                );
              })}

              {/* ── Part dots ── */}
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
