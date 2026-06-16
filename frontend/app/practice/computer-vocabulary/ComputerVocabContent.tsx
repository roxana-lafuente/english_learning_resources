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
  | "speaker"
  | "keyboard"
  | "touchpad";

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
  { id: "webcam",   cx: 350, cy: 30,  lx: 560, ly: 16,  side: "right" },
  { id: "screen",   cx: 350, cy: 137, lx: 560, ly: 85,  side: "right" },
  { id: "speaker",  cx: 154, cy: 278, lx: 5,   ly: 264, side: "left"  },
  { id: "keyboard", cx: 350, cy: 305, lx: 560, ly: 271, side: "right" },
  { id: "touchpad", cx: 350, cy: 363, lx: 560, ly: 337, side: "right" },
];

const WORDS_EN: Record<PartId, string> = {
  webcam:   "Webcam",
  screen:   "Screen",
  speaker:  "Speaker",
  keyboard: "Keyboard",
  touchpad: "Touchpad",
};

const WORD_BANK_ORDER: PartId[] = [
  "keyboard", "screen", "touchpad", "webcam", "speaker",
];

// ─── Keyboard layout ────────────────────────────────────────────────────────
// KU = key unit in px (key + right gap); actual drawn key width = w*KU - 2
const KBD_X = 170;   // left edge of key area
const KBD_Y = 266;   // top edge of first key row
const KU    = 24;    // key unit
const KH    = 14;    // key height
const KP    = 16;    // row pitch (KH + 2px gap)
const KR    = 2.5;   // corner radius

// Each row must total exactly 15 units = 360 px (fits 170–530)
const KB_ROWS: { label: string; w: number }[][] = [
  // ── Number row (15 units) ──
  [
    { label: "~", w: 1 }, { label: "1", w: 1 }, { label: "2", w: 1 },
    { label: "3", w: 1 }, { label: "4", w: 1 }, { label: "5", w: 1 },
    { label: "6", w: 1 }, { label: "7", w: 1 }, { label: "8", w: 1 },
    { label: "9", w: 1 }, { label: "0", w: 1 }, { label: "-", w: 1 },
    { label: "=", w: 1 }, { label: "⌫", w: 2 },
  ],
  // ── QWERTY row (15 units) ──
  [
    { label: "⇥", w: 1.5 },
    { label: "Q", w: 1 }, { label: "W", w: 1 }, { label: "E", w: 1 },
    { label: "R", w: 1 }, { label: "T", w: 1 }, { label: "Y", w: 1 },
    { label: "U", w: 1 }, { label: "I", w: 1 }, { label: "O", w: 1 },
    { label: "P", w: 1 }, { label: "[", w: 1 }, { label: "]", w: 1 },
    { label: "\\", w: 1.5 },
  ],
  // ── ASDF row (15 units) ──
  [
    { label: "⇪", w: 1.75 },
    { label: "A", w: 1 }, { label: "S", w: 1 }, { label: "D", w: 1 },
    { label: "F", w: 1 }, { label: "G", w: 1 }, { label: "H", w: 1 },
    { label: "J", w: 1 }, { label: "K", w: 1 }, { label: "L", w: 1 },
    { label: ";", w: 1 }, { label: "'", w: 1 },
    { label: "↵", w: 2.25 },
  ],
  // ── ZXCV row (15 units) ──
  [
    { label: "⇧", w: 2.25 },
    { label: "Z", w: 1 }, { label: "X", w: 1 }, { label: "C", w: 1 },
    { label: "V", w: 1 }, { label: "B", w: 1 }, { label: "N", w: 1 },
    { label: "M", w: 1 }, { label: ",", w: 1 }, { label: ".", w: 1 },
    { label: "/", w: 1 }, { label: "⇧", w: 2.75 },
  ],
  // ── Space row (15 units) ──
  [
    { label: "fn",   w: 0.75 }, { label: "ctrl", w: 1.25 }, { label: "⌘", w: 1.25 },
    { label: "⌥",   w: 1    }, { label: "",      w: 5.75 }, { label: "⌥", w: 1    },
    { label: "⌘",   w: 1.25 }, { label: "ctrl",  w: 1.25 },
    { label: "←",   w: 0.5  }, { label: "↕",     w: 0.5  }, { label: "→", w: 0.5  },
  ],
];

// Wide or symbol keys get darker fill
const IS_MODIFIER: Record<string, boolean> = {
  "⌫": true, "⇥": true, "⇪": true, "↵": true, "⇧": true,
  "fn": true, "ctrl": true, "⌘": true, "⌥": true,
  "←": true, "↕": true, "→": true,
};

interface ComputedKey { x: number; y: number; w: number; label: string; mod: boolean; }

// Pre-compute all key rects at module level (avoids recomputing on every render)
const ALL_KEYS: ComputedKey[] = [];
KB_ROWS.forEach((row, ri) => {
  const y = KBD_Y + ri * KP;
  let x = KBD_X;
  row.forEach(key => {
    ALL_KEYS.push({ x, y, w: key.w * KU - 2, label: key.label, mod: !!IS_MODIFIER[key.label] || key.label === "" || key.w > 1.1 });
    x += key.w * KU;
  });
});

function keyFontSize(label: string): number {
  if (label.length <= 1) return 7;
  if (label.length === 2) return 6;
  return 5;
}

// ────────────────────────────────────────────────────────────────────────────

const content = {
  en: {
    backLabel:   "← English Practice",
    eyebrow:     "Computer Vocabulary",
    heading:     "Computer Vocabulary",
    subheading:  "Label the parts of a laptop. Click a word then click its label, or drag and drop.",
    instruction: "Select a word, then click the matching label on the diagram (or drag and drop):",
    checkButton: "Check",
    resetButton: "Try again",
    correctMsg:  "Perfect! All correct.",
    wrongMsg:    "Not quite. The correct answers are shown in green.",
    score:       (n: number, total: number) => `You got ${n} out of ${total} correct.`,
  },
  es: {
    backLabel:   "← Práctica de inglés",
    eyebrow:     "Vocabulario: partes de una laptop",
    heading:     "Vocabulario: partes de una laptop",
    subheading:  "Etiqueta las partes de una laptop. Haz clic en una palabra y luego en la etiqueta, o arrástrala.",
    instruction: "Selecciona una palabra y haz clic en la etiqueta (o arrástrala):",
    checkButton: "Verificar",
    resetButton: "Intentar de nuevo",
    correctMsg:  "¡Perfecto! Todo correcto.",
    wrongMsg:    "No exactamente. Las respuestas correctas se muestran en verde.",
    score:       (n: number, total: number) => `Obtuviste ${n} de ${total} correctas.`,
  },
} as const;

export default function ComputerVocabContent() {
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

          {/* ── Diagram ── */}
          <div className="relative w-full" style={{ aspectRatio: `${SVG_W} / ${SVG_H}` }}>
            <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">

              {/* ══ LID ══════════════════════════════════════════════════════ */}
              {/* Lid body */}
              <rect x="160" y="20" width="380" height="228" rx="9" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="0.5" />
              {/* Screen bezel */}
              <rect x="178" y="37" width="344" height="201" rx="4" fill="#141414" />
              {/* ── Desktop ─────────────────────────────────────────────── */}
              <defs>
                <linearGradient id="wg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%"   stopColor="#0f172a" />
                  <stop offset="35%"  stopColor="#4c1d95" />
                  <stop offset="65%"  stopColor="#be185d" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
                <clipPath id="screen-clip">
                  <rect x="186" y="44" width="328" height="187" rx="3" />
                </clipPath>
              </defs>

              {/* Wallpaper base */}
              <rect x="186" y="44" width="328" height="187" rx="3" fill="url(#wg)" />
              {/* Abstract blobs clipped to screen */}
              <g clipPath="url(#screen-clip)">
                <ellipse cx="230" cy="90"  rx="80" ry="55" fill="#7c3aed" opacity="0.45" />
                <ellipse cx="430" cy="160" rx="90" ry="60" fill="#ec4899" opacity="0.40" />
                <ellipse cx="370" cy="65"  rx="65" ry="42" fill="#f97316" opacity="0.30" />
                <ellipse cx="470" cy="105" rx="55" ry="38" fill="#8b5cf6" opacity="0.35" />
                <ellipse cx="290" cy="185" rx="70" ry="40" fill="#db2777" opacity="0.28" />
                <ellipse cx="200" cy="160" rx="45" ry="35" fill="#4f46e5" opacity="0.35" />
              </g>

              {/* Menu bar */}
              <rect x="186" y="44" width="328" height="11" fill="#000" opacity="0.6" />
              <circle cx="194" cy="49.5" r="2.5" fill="#ccc" />
              <text x="201" y="52.5" fontFamily="system-ui,sans-serif" fontSize="5.5" fill="#ddd" fontWeight="600">Finder</text>
              <text x="230" y="52.5" fontFamily="system-ui,sans-serif" fontSize="4.5" fill="#bbb">File  Edit  View  Go  Window</text>
              <text x="510" y="52.5" fontFamily="system-ui,sans-serif" fontSize="5" fill="#ddd" textAnchor="end">9:41</text>
              <rect x="494" y="47" width="10" height="5" rx="1" fill="none" stroke="#bbb" strokeWidth="0.7" />
              <rect x="485.5" y="48.5" width="1.5" height="2" rx="0.5" fill="#bbb" />
              <rect x="494.5" y="47.5" width="7.5" height="4" rx="0.5" fill="#4ade80" opacity="0.65" />

              {/* ── Background window: code editor ── */}
              {/* Shadow */}
              <rect x="357" y="73" width="152" height="104" rx="5" fill="#000" opacity="0.32" />
              {/* Frame */}
              <rect x="355" y="70" width="150" height="102" rx="4" fill="#252526" stroke="#3c3c3c" strokeWidth="0.7" />
              {/* Body */}
              <rect x="355.5" y="80" width="149" height="91.5" fill="#1e1e1e" />
              {/* Traffic lights */}
              <circle cx="363" cy="75" r="2" fill="#ff5f57" />
              <circle cx="369" cy="75" r="2" fill="#febc2e" />
              <circle cx="375" cy="75" r="2" fill="#28c840" />
              {/* Tab bar */}
              <rect x="355" y="80" width="149.5" height="7" fill="#2d2d2d" />
              <rect x="358" y="80" width="42" height="7" fill="#1e1e1e" />
              <text x="379" y="85.5" fontFamily="system-ui,sans-serif" fontSize="4.5" fill="#ccc" textAnchor="middle">App.tsx</text>
              {/* Activity bar */}
              <rect x="355" y="87" width="9" height="84.5" fill="#2d2d2d" />
              {[0,1,2,3].map((i) => (
                <rect key={i} x="356.5" y={91 + i * 14} width="6" height="6" rx="1" fill="#555" />
              ))}
              {/* Code lines */}
              {([
                [365, 94,  72, "#569cd6"],
                [365, 101, 52, "#9cdcfe"],
                [365, 108, 88, "#ce9178"],
                [365, 115, 44, "#4ec9b0"],
                [365, 122, 96, "#dcdcaa"],
                [365, 129, 32, "#6a9955"],
                [365, 136, 78, "#9cdcfe"],
                [365, 143, 60, "#569cd6"],
                [365, 150, 84, "#ce9178"],
                [365, 157, 48, "#4ec9b0"],
                [365, 164, 68, "#dcdcaa"],
              ] as [number, number, number, string][]).map(([x, y, w, c], i) => (
                <rect key={i} x={x} y={y} width={w} height="4" rx="1.5" fill={c} opacity="0.72" />
              ))}

              {/* ── Terminal window (foreground) ── */}
              {/* Shadow */}
              <rect x="196" y="65" width="183" height="112" rx="5" fill="#000" opacity="0.45" />
              {/* Frame (title bar colour) */}
              <rect x="194" y="62" width="181" height="110" rx="4" fill="#2e2e2e" stroke="#555" strokeWidth="0.7" />
              {/* Terminal body */}
              <rect x="194.5" y="73" width="180" height="98.5" fill="#0c0c0c" />
              {/* Traffic lights */}
              <circle cx="202" cy="67.5" r="2.5" fill="#ff5f57" />
              <circle cx="209" cy="67.5" r="2.5" fill="#febc2e" />
              <circle cx="216" cy="67.5" r="2.5" fill="#28c840" />
              {/* Window title */}
              <text x="285" y="70" fontFamily="system-ui,sans-serif" fontSize="5" fill="#888" textAnchor="middle">terminal — bash</text>
              {/* Terminal content */}
              <text y="84" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#22d3ee">~/dev</tspan><tspan fill="#4ade80"> $ </tspan><tspan fill="#e2e2e2">npm run dev</tspan>
              </text>
              <text y="93" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#f59e0b">  ▲</tspan><tspan fill="#9ca3af"> Next.js 15.1.0</tspan>
              </text>
              <text y="102" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#6b7280">  - Local: </tspan><tspan fill="#60a5fa">http://localhost:3000</tspan>
              </text>
              <text y="111" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#4ade80">  ✓ Ready in 523ms</tspan>
              </text>
              <text y="125" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#22d3ee">~/dev</tspan><tspan fill="#4ade80"> $ </tspan><tspan fill="#e2e2e2">git log --oneline</tspan>
              </text>
              <text y="134" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#fbbf24">a3f2c1e </tspan><tspan fill="#9ca3af">feat: add vocab page</tspan>
              </text>
              <text y="143" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#fbbf24">b8d4a2f </tspan><tspan fill="#9ca3af">fix: update sitemap</tspan>
              </text>
              <text y="156" fontFamily="Consolas,'Courier New',monospace" fontSize="6.5">
                <tspan x="201" fill="#22d3ee">~/dev</tspan><tspan fill="#4ade80"> $ </tspan>
              </text>
              {/* Cursor block */}
              <rect x="230" y="148" width="4.5" height="9" rx="0.5" fill="#4ade80" opacity="0.9" />

              {/* ── Dock ── */}
              <rect x="240" y="222" width="220" height="8" rx="3"
                fill="#fff" fillOpacity="0.07" stroke="#fff" strokeWidth="0.4" strokeOpacity="0.18" />
              {(["#3b82f6","#ef4444","#f59e0b","#10b981","#8b5cf6","#ec4899","#06b6d4","#6366f1"] as string[]).map((color, i) => (
                <rect key={i} x={246 + i * 27} y="223.5" width="7" height="6" rx="1.5" fill={color} />
              ))}

              {/* ── Desktop icons (top-right corner) ── */}
              {/* Folder */}
              <rect x="493" y="61" width="14" height="12" rx="2" fill="#f59e0b" opacity="0.85" />
              <rect x="493" y="61" width="6" height="3" rx="1" fill="#fbbf24" />
              {/* Code file */}
              <rect x="493" y="78" width="14" height="12" rx="2" fill="#3b82f6" opacity="0.85" />
              <text x="500" y="86.5" fontFamily="Consolas,monospace" fontSize="4" fill="#fff" textAnchor="middle">{"{}"}</text>
              {/* Terminal icon */}
              <rect x="493" y="95" width="14" height="12" rx="2" fill="#6d28d9" opacity="0.85" />
              <text x="500" y="103.5" fontFamily="Consolas,monospace" fontSize="4" fill="#4ade80" textAnchor="middle">{">_"}</text>
              {/* Webcam */}
              <circle cx="350" cy="30" r="6"   fill="#000" />
              <circle cx="350" cy="30" r="3.5" fill="#1a1a1a" />
              <circle cx="350" cy="30" r="1.5" fill="#6688cc" opacity="0.8" />
              {/* Recording light */}
              <circle cx="362" cy="30" r="1.5" fill="#4ade80" />
              {/* Lid bottom edge highlight */}
              <rect x="160" y="244" width="380" height="2" rx="1" fill="#f3f4f6" />

              {/* ══ HINGE ════════════════════════════════════════════════════ */}
              <rect x="140" y="246" width="420" height="7" rx="3" fill="#d1d5db" stroke="#9ca3af" strokeWidth="0.5" />

              {/* ══ BASE ═════════════════════════════════════════════════════ */}
              <rect x="140" y="252" width="420" height="132" rx="9" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="0.5" />
              {/* Base top strip — slightly lighter seam below hinge */}
              <rect x="140" y="252" width="420" height="4" rx="0" fill="#f9fafb" />

              {/* ── Left speaker grilles (dots) ── */}
              {[0,1,2,3].map(col => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(row => (
                <circle key={`ls${col}-${row}`} cx={146 + col * 5.5} cy={265 + row * 4} r="1" fill="#4b5563" />
              )))}
              {/* ── Right speaker grilles (dots) ── */}
              {[0,1,2,3].map(col => [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(row => (
                <circle key={`rs${col}-${row}`} cx={538 + col * 5.5} cy={265 + row * 4} r="1" fill="#4b5563" />
              )))}

              {/* ══ KEYBOARD ═════════════════════════════════════════════════ */}
              {ALL_KEYS.map((k, i) => {
                const fill = k.label === "" ? "#d6d6d6" : k.mod ? "#b4b4b4" : "#d0d0d0";
                const fs = keyFontSize(k.label);
                return (
                  <g key={i}>
                    {/* Key body */}
                    <rect x={k.x} y={k.y} width={k.w} height={KH} rx={KR} fill={fill} stroke="#8a8a8a" strokeWidth="0.4" />
                    {/* Subtle bottom shadow on key */}
                    <rect x={k.x + 1} y={k.y + KH - 3} width={k.w - 2} height="3" rx={KR} fill="rgba(0,0,0,0.12)" />
                    {k.label && (
                      <text
                        x={k.x + k.w / 2} y={k.y + KH - 4}
                        textAnchor="middle" fill="#383838"
                        fontSize={fs} fontFamily="system-ui,sans-serif"
                        fontWeight={k.mod ? "400" : "600"}
                      >
                        {k.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* ══ TOUCHPAD ═════════════════════════════════════════════════ */}
              {/* Clear gap above: last key row bottom = KBD_Y + 4*KP + KH = 266+64+14 = 344; touchpad at 352 → 8px gap */}
              <rect x="260" y="352" width="180" height="26" rx="7"
                fill="#262626" stroke="#525252" strokeWidth="1.5" />
              {/* Left/right click divider */}
              <line x1="350" y1="352" x2="350" y2="378" stroke="#404040" strokeWidth="1" />

              {/* ══ CONNECTING LINES (label box → dot) ══════════════════════ */}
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

              {/* ══ PART DOTS ════════════════════════════════════════════════ */}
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

            {/* ── Label zones (HTML absolutely positioned over SVG) ── */}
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
