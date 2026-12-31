"use client";

// Règle graduée « Combien de postes ouvrez-vous en même temps ? » (Figma
// 240:364) : curseur déplaçable, 5 postes au départ. Les 3 plages et leurs
// prix sont écrits dans la page, au-dessus.
import { useState } from "react";
import { planFor } from "@/lib/site/roi";
import { cx } from "../ui";

const MARKS = Array.from({ length: 11 }, (_, i) => i + 1);
const at = (n: number) => `${((n - 0.5) / 11) * 100}%`;

export default function RegleOffres() {
  const [n, setN] = useState(5);
  const text = `${n > 10 ? "10+" : n} poste${n > 1 ? "s" : ""} → ${planFor(n)?.name ?? "ETI"}`;
  return (
    <div className="relative mt-5 h-[86px]">
      <span aria-hidden="true" className="absolute inset-x-0 top-[9px] h-1 rounded-[2px] bg-line" />
      <span aria-hidden="true" className="absolute top-[9px] left-0 h-1 rounded-[2px] bg-[linear-gradient(90deg,#c4f8ff,#0f4b70)]" style={{ width: at(n) }} />
      {MARKS.map((m) => (
        <span key={m} aria-hidden="true" className="absolute top-0 flex h-[42px] -translate-x-1/2 flex-col items-center justify-between" style={{ left: at(m) }}>
          <span className={cx("w-0.5 bg-[#d5dde3]", m % 5 === 0 || m === 1 ? "mt-0.5 h-[18px]" : "mt-[5px] h-3")} />
          <span className="font-mono text-[12px] leading-[15px] font-medium text-faint">{m > 10 ? "10+" : m}</span>
        </span>
      ))}
      <input
        type="range"
        min={1}
        max={11}
        value={n}
        onChange={(e) => setN(Number(e.target.value))}
        aria-label="Postes ouverts en même temps"
        aria-valuetext={text}
        className="range range-bare absolute -top-[11px]"
        style={{ left: "calc(100% / 22 - 11px)", width: "calc(100% * 10 / 11 + 22px)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[50px] -translate-x-1/2 rounded-pill bg-text px-2.5 py-[5px] text-[12px] leading-[15px] font-medium whitespace-nowrap text-white"
        style={{ left: at(n) }}
      >
        {text}
      </span>
    </div>
  );
}
