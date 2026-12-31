// ============================================================
// Tableau comparatif (Figma 497:12912) : critère · ATS classique · Hiry.
// Colonne Hiry sur fond Soft Sky Blue. Aucun jugement sur un concurrent
// nommé. Sous 768 px, chaque ligne devient un bloc empilé.
// ============================================================
import type { CSSProperties } from "react";
import Logo from "./Logo";

export interface ComparisonRow {
  label: string;
  other: string;
  hiry: string;
}

export default function ComparisonTable({
  rows,
  otherLabel = "ATS classique",
  caption,
  animated = false,
  split = false,
}: {
  rows: ComparisonRow[];
  otherLabel?: string;
  /** Légende lue par les lecteurs d'écran. */
  caption: string;
  /**
   * Home, transition 3 : la colonne Hiry se déroule (clip-path) et ses
   * lignes apparaissent l'une après l'autre (site.css, « .cmp-anim »).
   */
  animated?: boolean;
  /** Sous 768 px : 2 cellules côte à côte sous le critère (page comparatif). */
  split?: boolean;
}) {
  const sky = animated ? "bg-sky md:bg-transparent" : "bg-sky";
  const table = (
    <table className="relative w-full border-collapse text-left max-md:block">
      <caption className="sr-only">{caption}</caption>
      <thead className={split ? "max-md:block" : "max-md:sr-only"}>
        <tr className={split ? "max-md:grid max-md:grid-cols-2" : undefined}>
          <td className="w-[30%] pb-5 max-md:hidden" />
          <th scope="col" className={`w-[32%] px-6 pt-6 pb-5 align-top ${split ? "max-md:w-auto max-md:px-0 max-md:py-3" : ""}`}>
            <span className="t-eyebrow text-muted">{otherLabel}</span>
          </th>
          <th scope="col" className={`rounded-t-[16px] ${sky} px-6 pt-6 pb-5 align-top ${split ? "max-md:px-3 max-md:py-3" : ""}`}>
            <span className={animated ? "cmp-y block" : "block"} style={{ "--i": 0 } as CSSProperties}>
              <Logo className="h-[22px] w-auto text-text" />
            </span>
          </th>
        </tr>
      </thead>
      <tbody className={split ? "max-md:block" : "max-md:flex max-md:flex-col max-md:gap-4"}>
        {rows.map((r, i) => (
          <tr
            key={r.label}
            className={
              split
                ? "max-md:grid max-md:grid-cols-2 max-md:border-t max-md:border-line"
                : "max-md:flex max-md:flex-col max-md:gap-2 max-md:border-b max-md:border-line max-md:pb-4"
            }
          >
            <th
              scope="row"
              className={`border-b border-line py-5 pr-6 align-top text-[15px] leading-6 font-medium text-text max-md:border-0 ${split ? "max-md:col-span-2 max-md:p-0 max-md:py-3" : "max-md:p-0"}`}
            >
              {r.label}
            </th>
            <td className={`border-b border-line px-6 py-5 align-top text-[16px] leading-[26px] text-muted max-md:border-0 lg:text-[17px] lg:leading-7 ${split ? "max-md:py-3 max-md:pr-3 max-md:pl-0 max-md:text-[14.5px] max-md:leading-5" : "max-md:p-0"}`}>
              <span className={split ? "sr-only md:hidden" : "t-eyebrow mb-1 block text-[11.5px] text-muted md:hidden"}>{otherLabel}</span>
              {r.other}
            </td>
            <td className={`border-b border-white/70 ${sky} px-6 py-5 align-top text-[16px] leading-[26px] text-text max-md:border-0 lg:text-[17px] lg:leading-7 ${split ? "max-md:p-3 max-md:text-[14.5px] max-md:leading-5" : "max-md:rounded-[12px] max-md:p-4"}`}>
              <span className={animated ? "cmp-y block" : undefined} style={animated ? ({ "--i": i + 1 } as CSSProperties) : undefined}>
                <span className={split ? "sr-only md:hidden" : "t-eyebrow mb-1 block text-[11.5px] text-atlantic md:hidden"}>Hiry</span>
                {r.hiry}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  if (!animated) return table;
  return (
    <div className="cmp-anim relative" data-t=".82,.3" style={{ "--n": rows.length } as CSSProperties}>
      <span aria-hidden="true" className="cmp-col max-md:hidden" />
      {table}
    </div>
  );
}
