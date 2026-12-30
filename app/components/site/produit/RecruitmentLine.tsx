"use client";

// ============================================================
// Hero de « Comment ça marche » : la ligne du recrutement, en boucle
// (environ 11 s). Mouvement : prototypes/comment-ca-marche-scroll.html.
// Apparence : Figma 266:4 et 266:392 (ligne verticale sous 1 280 px).
// L'animation écrit des variables CSS, sans rendu React. Sans JavaScript
// et en mouvement réduit : l'état final, les 4 stations allumées.
// ============================================================
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cx } from "../ui";
import { Avatar } from "./ui";
import { Wave } from "./previews";

const TRAVEL = 1.4;
const PAUSE = 1.3;
const START = 1;
const HOLD = 1.8;
const BACK = 0.9;
const CYCLE = START + 3 * (TRAVEL + PAUSE) + HOLD + BACK;
const ARC = 157;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Position sur la ligne, de 0 (station 01) à 1 (station 04). */
function heroAt(clock: number) {
  let t = clock % CYCLE;
  if (t < START) return 0;
  t -= START;
  for (let k = 0; k < 3; k++) {
    if (t < TRAVEL) return (k + ease(t / TRAVEL)) / 3;
    t -= TRAVEL;
    if (t < PAUSE) return (k + 1) / 3;
    t -= PAUSE;
  }
  if (t < HOLD) return 1;
  return 1 - ease(clamp((t - HOLD) / BACK));
}

const CANAUX = ["France Travail", "Welcome to the Jungle", "APEC"];
const BARRES = [
  ["Compétences", 92, "bg-positive"],
  ["Façon de travailler", 88, "bg-culture"],
  ["Culture d'entreprise", 80, "bg-violet"],
] as const;

const chip = "rounded-pill px-2.5 py-[3px] text-[12px] leading-4 font-medium";

const CARDS: { label: string; dark?: boolean; body: ReactNode }[] = [
  {
    label: "Vous publiez",
    body: (
      <>
        <p className="text-[15px] leading-5 font-semibold text-text">Commercial B2B H/F</p>
        <p className="mt-2.5 mb-1.5 hidden gap-1.5 xl:flex">
          {["CDI", "Paris", "Hybride"].map((c) => (
            <span key={c} className={cx(chip, "bg-soft text-muted")}>{c}</span>
          ))}
        </p>
        <ul className="flex flex-wrap gap-1.5 text-[12px] leading-4 font-medium text-text max-xl:mt-2 xl:flex-col xl:gap-0 xl:text-[12.5px]">
          {CANAUX.map((c, j) => (
            <li
              key={c}
              className="flex justify-between gap-2 max-xl:rounded-pill max-xl:bg-positive-bg max-xl:px-2 max-xl:py-0.5 max-xl:text-positive xl:py-[3.5px]"
            >
              {c}
              <span data-ok={j} className="text-positive max-xl:order-first">
                ✓<span className="max-xl:sr-only"> Diffusée</span>
              </span>
            </li>
          ))}
          {/* Décision 3 : le site carrières n'est jamais coché. */}
          <li className="text-muted max-xl:rounded-pill max-xl:bg-soft max-xl:px-2 max-xl:py-0.5 xl:py-[3.5px]">
            Votre site carrières · bientôt
          </li>
        </ul>
      </>
    ),
  },
  {
    label: "Le candidat échange",
    dark: true,
    body: (
      <>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-sky font-semibold text-atlantic">
            H
          </span>
          <p className="text-[14px] leading-[17px] font-semibold text-white">
            Hiron<span className="xl:sr-only">, </span>
            <span className="text-[12px] font-normal text-[#b9cfdc] xl:block">l&apos;IA de Hiry</span>
          </p>
          <span className="ml-auto flex items-center gap-1.5 rounded-pill bg-[#2a5a78] px-2 py-1 font-mono text-[11px] leading-3 text-white">
            <span aria-hidden="true" className="size-[7px] rounded-full bg-[#ff6b6b]" />
            <span data-time>12:48</span>
          </span>
        </div>
        <div aria-hidden="true" className="ccm-wave my-3 overflow-hidden xl:my-4">
          <Wave n={26} h={48} bar={5} gap={4} className="bg-[linear-gradient(#c4f8ff,#2b9ac9)]" />
        </div>
        <p className="text-[12px] leading-[17px] text-[#b9cfdc]">Échange unique · 10 à 15 min · à l&apos;oral, en direct</p>
      </>
    ),
  },
  {
    label: "Le matching compare",
    body: (
      <>
        <div className="flex items-center gap-3">
          <Avatar who="camille-r" size={40} />
          <div>
            <p className="text-[14px] leading-5 font-semibold text-text">Camille R.</p>
            <p className="text-[12px] leading-4 text-muted">Commerciale B2B</p>
          </div>
          <span className="relative ml-auto grid size-[58px] shrink-0 place-items-center text-[13px] font-semibold text-text">
            <svg aria-hidden="true" viewBox="0 0 58 58" className="absolute inset-0 -rotate-90" fill="none" strokeWidth="6">
              <circle cx="29" cy="29" r="25" stroke="var(--color-accent)" />
              <circle data-arc cx="29" cy="29" r="25" stroke="var(--color-positive)" strokeDasharray={ARC} strokeDashoffset={ARC * 0.13} />
            </svg>
            <span data-pct className="relative">87&nbsp;%</span>
          </span>
        </div>
        <p className="mt-2 text-[12.5px] leading-4 text-muted xl:hidden">Score expliqué sur 12 dimensions</p>
        <dl className="mt-1 hidden xl:block">
          {BARRES.map(([n, v, color]) => (
            <div key={n} className="mt-2.5">
              <div className="flex justify-between text-[12px] leading-4 text-muted">
                <dt>{n}</dt>
                <dd className="font-mono text-[11.5px]">{v}&nbsp;%</dd>
              </div>
              <span aria-hidden="true" className="mt-1 block h-[5px] overflow-hidden rounded-full bg-soft">
                <span className={cx("block h-full origin-left rounded-full", color)} style={{ width: `${v}%`, transform: "scaleX(var(--g, 1))" }} />
              </span>
            </div>
          ))}
        </dl>
      </>
    ),
  },
  {
    label: "Vous décidez",
    body: (
      <>
        <div className="flex flex-wrap items-center gap-2 text-[12.5px] leading-5 xl:block xl:rounded-[14px] xl:bg-soft xl:p-3">
          <p className="flex items-center gap-2 font-semibold text-text">
            <Avatar who="marc" size={24} />
            Marc · Manager
          </p>
          <p className="flex items-center gap-2 text-muted xl:mt-2">
            <span className="max-xl:sr-only">Camille R.</span>
            <span className={cx(chip, "bg-positive-bg text-positive")}>À rencontrer</span>
          </p>
        </div>
        <div data-ev className="mt-2.5 flex items-center gap-2.5 rounded-[12px] border border-line px-3 py-2">
          <span aria-hidden="true" className="grid size-[38px] shrink-0 place-items-center content-center rounded-[8px] bg-atlantic text-[14px] leading-[15px] font-semibold text-white">
            <span className="font-mono text-[9px] leading-[10px] font-medium text-sky">JEU</span>10
          </span>
          <p className="text-[12px] leading-4 text-muted">
            <span className="block text-[12.5px] font-semibold text-text">Entretien planifié</span>
            Jeudi, 10:00 · en visio
          </p>
        </div>
        <p className="mt-3 hidden items-center gap-3 text-[12px] leading-4 text-muted xl:flex">
          <span className="flex">
            {(["marc", "tom-d", "nora-s"] as const).map((w, i) => (
              <Avatar key={w} who={w} size={24} className={cx("border-2 border-white", i > 0 && "-ml-1.5")} />
            ))}
          </span>
          Votre équipe décide
        </p>
      </>
    ),
  },
];

export default function RecruitmentLine() {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const st = [...root.querySelectorAll<HTMLElement>("[data-st]")];
    const oks = [...root.querySelectorAll<HTMLElement>("[data-ok]")];
    const ev = root.querySelector<HTMLElement>("[data-ev]")!;
    const arc = root.querySelector<SVGCircleElement>("[data-arc]")!;
    const pct = root.querySelector<HTMLElement>("[data-pct]")!;
    const time = root.querySelector<HTMLElement>("[data-time]")!;

    const draw = (p: number) => {
      const seg = p * 3;
      const cur = Math.min(2, Math.floor(seg));
      st.forEach((el, k) => {
        const e = ease(k === 0 ? 1 : clamp((seg - (k - 1)) * 1.25 - 0.25));
        el.classList.toggle("on", seg >= k - 0.02);
        el.classList.toggle("cur", k === cur);
        el.style.setProperty("--e", e.toFixed(3));
        el.style.setProperty("--f", clamp(seg - k).toFixed(4));
      });
      oks.forEach((o, j) => (o.style.opacity = clamp(seg * 4 - j * 0.6).toFixed(2)));
      const g = ease(clamp((seg - 1.6) / 1.2));
      arc.style.strokeDashoffset = (ARC - ARC * 0.87 * g).toFixed(1);
      pct.textContent = `${Math.round(87 * g)}\u00a0%`;
      root.style.setProperty("--g", g.toFixed(3));
      const v = ease(clamp((seg - 2.6) / 0.4));
      ev.style.opacity = v.toFixed(2);
      ev.style.transform = `translateY(${((1 - v) * 8).toFixed(1)}px)`;
      root.classList.toggle("live", seg > 0.9);
    };

    let raf = 0;
    let last = 0;
    let clock = 0;
    let visible = false;
    const frame = (now: number) => {
      if (last) clock += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw(heroAt(clock));
      time.textContent = `12:${String((48 + Math.floor(clock)) % 60).padStart(2, "0")}`;
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (mq.matches) {
        draw(1);
        time.textContent = "12:48";
      } else if (visible && !document.hidden) raf = requestAnimationFrame(frame);
      else root.classList.remove("live");
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(root);
    mq.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <ol
      ref={ref}
      aria-label="Les 4 étapes : vous publiez, le candidat échange avec Hiron, le matching compare, vous décidez"
      className="ccm-line mx-auto mt-10 grid max-w-[560px] grid-cols-[minmax(0,1fr)] gap-0 text-left xl:mt-[70px] xl:max-w-none xl:grid-cols-4 xl:gap-6"
    >
      {CARDS.map((c, k) => (
        <li key={c.label} data-st={k} className="ccm-st on relative pb-5 pl-[52px] xl:pb-0 xl:pl-0" style={{ "--k": k } as CSSProperties}>
          <p className="ccm-label pt-1.5 text-[15.5px] leading-6 font-semibold xl:pt-0 xl:text-center xl:text-[16px]">{c.label}</p>
          <span
            aria-hidden="true"
            className="ccm-num absolute top-0 left-0 z-[2] grid size-9 place-items-center rounded-full border-[1.5px] border-atlantic font-mono text-[12.5px] font-medium xl:relative xl:mx-auto xl:mt-[22px]"
          >
            0{k + 1}
          </span>
          {k < 3 && (
            <span aria-hidden="true" className="ccm-seg">
              <span className="ccm-fill" />
              <span className="ccm-dot" />
            </span>
          )}
          <div
            className={cx(
              "ccm-card mt-2 rounded-[18px] p-3.5 xl:mt-7 xl:min-h-[222px] xl:p-[18px]",
              c.dark
                ? "bg-[linear-gradient(150deg,#0f4b70,#0b2433)] shadow-[0_20px_50px_rgb(15_75_112/0.25)]"
                : "border border-line bg-white shadow-[0_16px_40px_rgb(14_26_36/0.07)]",
            )}
          >
            {c.body}
          </div>
        </li>
      ))}
    </ol>
  );
}
