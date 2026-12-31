// ============================================================
// Briques des pages Matching, Profil à 360° et Comment ça marche
// (Figma 185:2413, 225:2981, 266:4). Composants serveur.
// ============================================================
import type { ReactNode } from "react";
import { cx, Eyebrow } from "../ui";

/** Surtitre mono, H2 et phrase d'introduction. */
export function RichHead({
  eyebrow,
  title,
  intro,
  id,
  center = false,
  large = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id: string;
  center?: boolean;
  /** Titre en 44 px (Comment ça marche). */
  large?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("e flex flex-col", center && "items-center text-center", className)} data-t=".95,.7">
      <Eyebrow className="max-lg:text-[12px]">{eyebrow}</Eyebrow>
      <h2 id={id} className={cx("t-h2 mt-4 lg:mt-5", large && "lg:text-[42px] lg:leading-[1.16] lg:tracking-[-0.02em]")}>
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-[820px] text-[16px] leading-6 text-muted lg:mt-5 lg:text-[18px] lg:leading-[27px]">{intro}</p>}
    </div>
  );
}

/** Pastille à point placée dans le H1, au-dessus du titre. */
export function DotEyebrow({ children, dot = "bg-culture", className }: { children: ReactNode; dot?: string; className?: string }) {
  return (
    <span
      className={cx(
        "mb-3.5 flex w-fit items-center gap-2 rounded-pill border border-line bg-white py-[5px] pr-3.5 pl-[11px] text-[13px] leading-[18px] font-medium tracking-normal text-atlantic lg:mb-5 lg:py-1.5 lg:text-[13.5px]",
        className,
      )}
    >
      <span aria-hidden="true" className={cx("size-2 shrink-0 rounded-full", dot)} />
      {children}
    </span>
  );
}

export interface StepCard {
  title: string;
  text: string;
}

/** 4 étapes numérotées sur une rangée. */
export function StepCards({ steps }: { steps: StepCard[] }) {
  return (
    <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:gap-5 xl:grid-cols-4">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="e flex flex-col rounded-[20px] border border-line bg-white px-5 py-6 lg:p-6 lg:pt-7 lg:pb-8"
          data-t=".95,.7"
        >
          <span className="font-mono text-[12.5px] leading-4 font-medium text-atlantic">0{i + 1}</span>
          <span aria-hidden="true" className="mt-3 h-0.5 w-8 bg-atlantic" />
          <h3 className="mt-3.5 text-[18px] leading-6 font-semibold text-text lg:text-[19px]">{s.title}</h3>
          <p className="mt-2.5 text-[15px] leading-[23px] text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Anneau de score. */
export function Ring({ value, size, stroke = 6, className }: { value: number; size: number; stroke?: number; className?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className={cx("relative grid shrink-0 place-items-center text-positive", className)} style={{ width: size, height: size }}>
      <svg aria-hidden="true" viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90" fill="none" strokeWidth={stroke}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="var(--color-line)" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="currentColor"
          strokeDasharray={`${((c * value) / 100).toFixed(2)} ${c.toFixed(2)}`}
        />
      </svg>
      <b className="relative font-semibold" style={{ fontSize: Math.round(size * 0.25) }}>
        {value}&nbsp;%
      </b>
    </span>
  );
}

/** Croix décorative dans un rond blanc. */
export function Cross() {
  return (
    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-atlantic lg:size-8">
      <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M1 1l10 10M11 1L1 11" />
      </svg>
    </span>
  );
}
