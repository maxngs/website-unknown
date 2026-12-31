"use client";

// ============================================================
// Hero de la page Matching : 4 couches empilées, en boucle.
// Mouvement : refonte/prototypes/hero-matching-4-couches.html.
// Apparence : Figma 185:2440 (760 × 600) et 185:2937 (mobile).
// Sans JavaScript et en mouvement réduit : la dernière couche, fixe.
// ============================================================
import { useEffect, useRef, type CSSProperties } from "react";
import { useStepLoop } from "../home/useStepLoop";
import { cx } from "../ui";

const DUR = [2600, 2200, 2600, 3800] as const;
const CX = 250;
const A = 200;
const B = 100;
const YS = [425, 345, 265, 185];
const TOP = 125;
const BOTTOM = 471;
const DS = 5;
const RX = 510;

const LAYERS = [
  { short: "Aujourd'hui", name: "Aujourd'hui", text: "100 candidatures à trier une par une, la plupart hors sujet" },
  { short: "Profil", name: "Profil candidat à 360°", text: "Échange unique du candidat avec Hiron, son CV, son LinkedIn" },
  { short: "Matching", name: "Matching · 12 dimensions", text: "Votre offre et votre culture, sens et contexte" },
  { short: "Compatibles", name: "Les compatibles d'abord", text: "Score expliqué, seuil de 70\u00a0% réglable" },
];

const ALT =
  "Aujourd'hui, 100 candidatures à trier une par une, la plupart hors sujet. Avec Hiry, chaque candidat échange une seule fois avec Hiron, qui crée son profil à 360°. Hiry compare ce profil à votre offre et à votre culture sur 12 dimensions, puis place les compatibles à plus de 70\u00a0% en tête, avec un score expliqué. Les autres candidatures restent consultables.";

const f = (n: number) => Number(n.toFixed(2));
const pt = (cy: number, u: number, v: number) => [CX + ((u - v) * A) / 2, cy + ((u + v) * B) / 2];
const rhombus = (cy: number) => `M${CX} ${cy - B}L${CX + A} ${cy}L${CX} ${cy + B}L${CX - A} ${cy}Z`;

/** Même suite pseudo-aléatoire que le prototype : identique serveur et navigateur. */
function lcg(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

interface Dot {
  d: string;
  cls: string;
  style: CSSProperties;
}

function dot(rnd: () => number, cy: number, u: number, v: number, size: number, cls: string, style: CSSProperties = {}): Dot {
  const [x, y] = pt(cy, u, v);
  return {
    d: `M${f(x)} ${f(y - size / 2)}L${f(x + size)} ${f(y)}L${f(x)} ${f(y + size / 2)}L${f(x - size)} ${f(y)}Z`,
    cls,
    style: { "--t": `${(2.4 + rnd() * 3).toFixed(2)}s`, "--dl": `${(-rnd() * 4).toFixed(2)}s`, ...style } as CSSProperties,
  };
}

const SCORES: [number, number, number][] = [
  [-0.25, 0.65, 87],
  [0.2, 0.2, 82],
  [0.65, -0.25, 76],
];

const DOTS: Dot[][] = (() => {
  const l0: Dot[] = [];
  let r = lcg(5);
  r();
  for (let i = -5; i <= 5; i++)
    for (let j = -5; j <= 5; j++)
      if (r() < 0.83) l0.push(dot(r, YS[0], i / 6.2, j / 6.2, DS * 0.9, r() < 0.08 ? "c0 good" : "c0"));
  const l1: Dot[] = [];
  r = lcg(23);
  r();
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++) {
      const k = r();
      if (k < 0.55) l1.push(dot(r, YS[1], i / 5, j / 5, DS, k < 0.33 ? "c1 hi" : "c1", { transitionDelay: `${(r() * 0.9).toFixed(2)}s` }));
    }
  const l2: Dot[] = [];
  r = lcg(41);
  r();
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++) if (r() < 0.22 && Math.hypot(i, j) > 3.2) l2.push(dot(r, YS[2], i / 5, j / 5, DS * 0.8, "bg"));
  for (let k = 0; k < 12; k++) {
    const t = -Math.PI * 0.75 + (k * 2 * Math.PI) / 12;
    l2.push(
      dot(r, YS[2], 0.5 * Math.cos(t), 0.5 * Math.sin(t), DS * 1.5, "ring", {
        "--fc": k < 3 ? "var(--color-atlantic)" : k < 6 ? "var(--color-culture)" : "#7fa9c2",
        transitionDelay: `${(0.15 + k * 0.07).toFixed(2)}s`,
      } as CSSProperties),
    );
  }
  const l3: Dot[] = [];
  r = lcg(59);
  r();
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++)
      if (r() < 0.36 && !(Math.abs(i - j) <= 1 && Math.abs(i + j) <= 4)) l3.push(dot(r, YS[3], i / 5, j / 5, DS * 0.9, "bg"));
  SCORES.forEach(([u, v], k) => l3.push(dot(r, YS[3], u, v, DS * 1.7, "cmp", { transitionDelay: `${0.2 + k * 0.2}s` })));
  return [l0, l1, l2, l3];
})();

export default function MatchingLayers() {
  const ref = useRef<HTMLDivElement>(null);
  const { step, goTo, reduced } = useStepLoop(ref, DUR, { initial: 0, rest: 3, ssr: 3 });
  const resume = useRef(0);
  const prev = useRef(3);
  const parts = useRef<(SVGCircleElement | null)[]>([]);

  // Points qui montent d'une couche à l'autre.
  useEffect(() => {
    const from = prev.current;
    prev.current = step;
    if (reduced || step !== from + 1 || step < 2) return;
    parts.current.forEach((c, k) => {
      const [u, v] = SCORES[k];
      const y0 = pt(YS[from], u, v)[1];
      const y1 = pt(YS[step], u, v)[1];
      c?.animate(
        [
          { transform: `translateY(${y0}px)`, opacity: 0 },
          { opacity: 1, offset: 0.2 },
          { opacity: 1, offset: 0.85 },
          { transform: `translateY(${y1}px)`, opacity: 0 },
        ],
        { duration: 1100, delay: k * 120, easing: "ease-in-out" },
      );
    });
  }, [step, reduced]);
  useEffect(() => () => window.clearTimeout(resume.current), []);

  const hold = (i: number) => {
    window.clearTimeout(resume.current);
    goTo(i, true);
  };
  const release = (i: number, delay = 1200) => {
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => goTo(i, false), delay);
  };
  const handlers = (i: number) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && hold(i),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && release(i),
    onClick: () => {
      hold(i);
      release(i, 5000);
    },
  });

  return (
    <div ref={ref} className="ml4 relative mx-auto w-full max-w-[400px] lg:mx-0 lg:h-[600px] lg:w-[760px] lg:max-w-none lg:shrink-0" data-step={step}>
      <p className="sr-only">{ALT}</p>
      <svg
        aria-hidden="true"
        viewBox="50 20 400 556"
        className="mx-auto block w-full max-w-[300px] overflow-visible lg:absolute lg:top-5 lg:left-[50px] lg:h-[556px] lg:w-[400px] lg:max-w-none"
        fill="none"
      >
        <path d={rhombus(TOP)} stroke="#8db6d1" />
        <path
          d={`M${CX - A} ${TOP}V${BOTTOM}L${CX} ${BOTTOM + B}L${CX + A} ${BOTTOM}V${TOP}`}
          stroke="#8db6d1"
        />
        <path d={`M${CX} ${TOP + B}V${BOTTOM + B}`} stroke="#8db6d1" strokeDasharray="2 4" opacity={0.7} />
        {[1, 2, 3].map((l) => (
          <path key={l} d={rhombus(YS[l])} className="ml4-slot" style={{ opacity: l > step ? 0.6 : 0 }} />
        ))}
        {DOTS.map((dots, l) => {
          const cy = YS[l];
          return (
            <g
              key={l}
              className={cx(
                "ml4-layer",
                `ml4-l${l}`,
                l > step && "away",
                l === step && "on",
                l > 0 && l <= step && "lit",
                l === 0 && step > 0 && "dimmed",
              )}
            >
              <path d={rhombus(cy)} className="ml4-plane" />
              <path
                d={`M${CX - A} ${cy}v7L${CX} ${cy + B + 7}L${CX + A} ${cy + 7}v-7M${CX} ${cy + B}v7`}
                className="ml4-edge"
              />
              {dots.map((d, i) => (
                <path key={i} d={d.d} className={`ml4-d ${d.cls}`} style={d.style} />
              ))}
              {l === 2 && (
                <g className="ml4-tile">
                  <rect x={CX - 15} y={cy - 15} width={30} height={30} rx={7.5} fill="var(--color-text)" />
                  <text x={CX} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fff">
                    hiry
                  </text>
                </g>
              )}
              {l === 3 &&
                SCORES.map(([u, v, s], k) => {
                  const [x, y] = pt(cy, u, v);
                  return (
                    <text key={s} x={f(x)} y={f(y - 12)} textAnchor="middle" className="ml4-score" style={{ transitionDelay: `${0.6 + k * 0.2}s` }}>
                      {s}&nbsp;%
                    </text>
                  );
                })}
            </g>
          );
        })}
        {SCORES.map(([u, v], k) => {
          const x = f(pt(0, u, v)[0]);
          const y = (l: number) => f(pt(YS[l], u, v)[1]);
          return (
            <g key={k}>
              <line x1={x} x2={x} y1={y(1)} y2={y(2)} className="ml4-flow" style={{ opacity: step >= 2 ? 1 : 0 }} />
              <line x1={x} x2={x} y1={y(2)} y2={y(3)} className="ml4-flow" style={{ opacity: step >= 3 ? 1 : 0 }} />
              <circle
                ref={(el) => {
                  parts.current[k] = el;
                }}
                cx={x}
                cy={0}
                r={4}
                fill="var(--color-culture)"
                opacity={0}
              />
            </g>
          );
        })}
      </svg>

      {/* Desktop : règle graduée à droite, avec un repère qui suit la couche. */}
      <div className="hidden lg:block">
        <span
          aria-hidden="true"
          className="absolute top-[110px] h-[450px] w-1.5 border-l border-[#c9d4dc] bg-[repeating-linear-gradient(#c9d4dc_0_1px,transparent_1px_16px)]"
          style={{ left: RX }}
        />
        <span
          aria-hidden="true"
          className={cx("ml4-conn absolute top-0 h-px", step === 0 ? "bg-warm" : "bg-atlantic")}
          style={{ left: CX + A, width: RX - CX - A, transform: `translateY(${YS[step]}px)` }}
        >
          <span className="absolute top-[-9px] right-[-2px] h-[18px] w-1 bg-inherit" />
        </span>
        <p
          className={cx(
            "absolute top-[134px] left-[524px] w-[226px] border-b border-line pb-1.5 font-mono text-[11px] leading-4 font-medium tracking-[0.08em] uppercase transition-colors duration-500",
            step > 0 ? "text-atlantic" : "text-faint",
          )}
        >
          Avec Hiry
        </p>
        {LAYERS.map((l, i) => (
          <button
            key={l.name}
            type="button"
            {...handlers(i)}
            aria-pressed={step === i}
            className="absolute left-[524px] w-[236px] cursor-pointer text-left"
            style={{ top: YS[i] - 14 }}
          >
            <span
              className={cx(
                "inline-block rounded-[3px] px-1.5 py-[3px] font-mono text-[11px] leading-[14px] tracking-[0.08em] uppercase transition-colors duration-300",
                step === i
                  ? i === 0
                    ? "bg-warm text-white"
                    : "bg-atlantic text-white"
                  : i < step
                    ? i === 0
                      ? "text-warm"
                      : "text-atlantic"
                    : "text-faint",
              )}
            >
              0{i} · {l.name}
            </span>
            <span className={cx("mt-1 block text-[12.5px] leading-4 transition-colors duration-300", step === i ? "text-text" : "text-faint")}>
              {l.text}
            </span>
          </button>
        ))}
      </div>

      {/* Mobile et tablette : règle horizontale sous le bloc. */}
      <div className="mt-8 lg:hidden">
        <div aria-hidden="true" className="relative mx-4 h-2 border-t border-[#c9d4dc] bg-[repeating-linear-gradient(90deg,#c9d4dc_0_1px,transparent_1px_10px)]">
          <span
            className={cx("ml4-conn absolute -top-0.5 left-0 h-1 w-1/4", step === 0 ? "bg-warm" : "bg-atlantic")}
            style={{ transform: `translateX(${step * 100}%)` }}
          />
        </div>
        <div className="mt-2 grid grid-cols-4">
          {LAYERS.map((l, i) => (
            <button key={l.short} type="button" {...handlers(i)} aria-pressed={step === i} aria-label={l.name} className="grid min-h-11 place-items-center">
              <span
                className={cx(
                  "rounded-[3px] px-1 py-[3px] font-mono text-[10px] leading-[13px] tracking-[0.02em] uppercase transition-colors duration-300 min-[360px]:text-[10.5px]",
                  step === i ? (i === 0 ? "bg-warm text-white" : "bg-atlantic text-white") : "text-faint",
                )}
              >
                {l.short}
              </span>
            </button>
          ))}
        </div>
        {/* Les 4 légendes sont empilées : la hauteur ne bouge pas. */}
        <div className="mx-auto mt-1 grid max-w-[320px] text-center text-[13px] leading-4 text-text">
          {LAYERS.map((l, i) => (
            <p key={l.name} aria-hidden={step !== i} className={cx("[grid-area:1/1] transition-opacity duration-300", step !== i && "opacity-0")}>
              <b className={cx("font-semibold", i === 0 ? "text-warm" : "text-atlantic")}>
                0{i} · {l.name}
              </b>
              &nbsp;: {l.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
