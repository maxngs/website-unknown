"use client";

// Animation du manifeste (Figma 45:4359) : des 100 CV aux 10 profils
// compatibles. Démarre quand la moitié du cadre est visible, puis boucle.
// Décor aria-hidden : la légende sous le cadre dit la même chose en texte.
import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { cx } from "../ui";
import { useStepLoop } from "./useStepLoop";

const DELAYS = [2000, 1800, 2200, 1800, 1800, 3600] as const;
const TRANS = [900, 800, 1000, 1000, 900, 500] as const;
const COMPATIBLES = new Set([3, 9, 14, 27, 42, 55, 68, 76, 89, 97]);

const PILL = [
  {
    badge: "AVANT",
    text: "Aujourd'hui\u00a0: 100 CV reçus, et une poignée qui correspond vraiment.",
  },
  {
    badge: "1/4",
    text: "Avant de postuler, chaque candidat échange 10 à 15 min avec Hiron.",
  },
  {
    badge: "2/4",
    text: "Hiron révèle ce que les CV ne disent pas. Exemple\u00a0: Camille.",
  },
  {
    badge: "3/4",
    text: "Chaque profil est comparé à votre offre et à votre culture.",
  },
  {
    badge: "4/4",
    text: "Au lieu de 100 CV à lire, 10 profils à rencontrer d'abord.",
  },
  {
    badge: "✓",
    text: "Sur 100 candidatures, vous recevez d'abord les 10 profils compatibles.",
  },
];

const SHORTLIST = [
  {
    name: "Camille R.",
    sub: "Pépite repérée par Hiron",
    score: 87,
    img: "camille-r",
  },
  { name: "Sarah M.", sub: "Commerciale B2B", score: 84, img: "sarah-m" },
  { name: "Yanis B.", sub: "Commerciale B2B", score: 81, img: "yanis-b" },
  { name: "Inès D.", sub: "Commerciale B2B", score: 79, img: "ines-d" },
  { name: "Léa K.", sub: "Commerciale B2B", score: 76, img: "lea-k" },
];

const REVEALED = [
  ["Compétence démontrée", "Prospection sur un cycle long"],
  ["Motivation", "Le secteur de la mobilité"],
  ["Façon de travailler", "Méthodique et persévérante"],
] as const;

function Cv({ i, s }: { i: number; s: number }) {
  const hiron = s === 1 || s === 2;
  const ok = s >= 3 && COMPATIBLES.has(i);
  const camille = s === 0 && i === 14;
  return (
    <span
      className={cx(
        "man-move relative block aspect-[27/19] rounded-[3px] border",
        ok
          ? "border-[#9ed9bd] bg-white"
          : hiron
            ? "border-[#bfe9f3] bg-[#e6f8fc]"
            : "border-[#e9eef2] bg-[#f5f8fa]",
        camille && "border-[#f0a35e] bg-white",
        s >= 3 && !ok && "opacity-60",
      )}
    >
      <span className="absolute top-[30%] left-[14%] h-[12%] w-[42%] rounded-full bg-[#dce3e9]" />
      <span className="absolute top-[58%] left-[14%] h-[12%] w-[62%] rounded-full bg-[#e6ecf0]" />
      <span
        className="man-move absolute top-[22%] right-[12%] size-[14%] min-h-[3px] min-w-[3px] rounded-full bg-atlantic"
        style={{ opacity: hiron ? 1 : 0 }}
      />
    </span>
  );
}

function Grid({ s }: { s: number }) {
  return (
    <div className="grid grid-cols-10 gap-x-[5px] gap-y-[5px]">
      {Array.from({ length: 100 }, (_, i) => (
        <Cv key={i} i={i} s={s} />
      ))}
    </div>
  );
}

function Pill({ s }: { s: number }) {
  return (
    <div className="flex flex-col items-center">
      {/* Les 6 textes superposés : fondu enchaîné d'un état à l'autre. */}
      <div className="grid max-w-full justify-items-center">
        {PILL.map((p, i) => (
          <div
            key={i}
            className="man-move col-start-1 row-start-1 flex max-w-full items-center gap-2.5 self-center rounded-pill bg-white py-1.5 pr-4 pl-1.5 shadow-[0_2px_8px_rgba(8,31,46,.08)]"
            style={{
              opacity: i === s ? 1 : 0,
              transform: i === s ? "none" : `translateY(${i < s ? -6 : 6}px)`,
            }}
          >
            <span
              className={cx(
                "shrink-0 rounded-pill px-2 py-0.5 font-mono text-[10.5px] leading-[14px] font-medium",
                i === 0
                  ? "bg-[#fff4e5] text-[#b54708]"
                  : i === 5
                    ? "bg-positive text-white"
                    : "bg-atlantic text-white",
              )}
            >
              {p.badge}
            </span>
            <span className="text-[13px] leading-[18px] font-semibold text-text lg:text-[16px] lg:leading-[22px]">
              {p.text}
            </span>
          </div>
        ))}
      </div>
      <span className="mt-3 block h-[3px] w-[160px] overflow-hidden rounded-full bg-[#e3e9ee] lg:w-[240px]">
        <span
          className="man-move block h-full origin-left bg-atlantic"
          style={{
            transform: `scaleX(${s === 0 ? 0.08 : Math.min(1, s / 4)})`,
          }}
        />
      </span>
    </div>
  );
}

/** Élément du cadre desktop : toujours monté, il apparaît et s'efface en fondu. */
function Show({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      className={cx("man-move", className)}
      style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(6px)" }}
    >
      {children}
    </div>
  );
}

function Shortlist({ s, className }: { s: number; className?: string }) {
  const rows = s === 4 ? 1 : s === 5 ? 5 : 0;
  return (
    <div
      className={cx(
        "rounded-[20px] border border-[#e3e9ee] bg-white p-4 shadow-[0_10px_30px_rgba(8,31,46,.06)]",
        className,
      )}
    >
      <p className="text-[15px] leading-5 font-semibold text-text">
        Les bons profils, d&apos;abord
      </p>
      <p className="mt-0.5 text-[12px] leading-4 text-muted">
        Commerciale B2B (H/F) · 100 candidatures
      </p>
      {rows === 0 ? (
        <p className="man-fade grid h-[300px] place-items-center px-10 text-center text-[12.5px] text-faint max-lg:h-auto max-lg:min-h-[120px] max-lg:flex-1">
          Les profils compatibles arriveront ici.
        </p>
      ) : (
        <ul className="mt-4 flex flex-col gap-2">
          {SHORTLIST.slice(0, rows).map((r, i) => (
            <li
              key={r.name}
              className={cx(
                "man-fade flex h-[60px] items-center gap-3 rounded-[12px] border px-3",
                i === 0
                  ? "border-[#9fe9f7] bg-[#f1fdff]"
                  : "border-transparent",
              )}
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <Image
                src={`/images/home/av-${r.img}.webp`}
                alt=""
                width={38}
                height={38}
                className="size-[38px] rounded-full object-cover ring-2 ring-positive"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] leading-4 font-semibold text-text">
                  {r.name}
                </span>
                <span className="block truncate text-[11.5px] leading-4 text-muted">
                  {r.sub}
                </span>
              </span>
              <span className="rounded-[6px] bg-positive-bg px-1.5 py-0.5 font-mono text-[12px] leading-4 font-medium text-positive">
                {r.score}&nbsp;%
              </span>
            </li>
          ))}
        </ul>
      )}
      {s === 5 && (
        <p className="man-fade mt-3 text-[11.5px] text-muted">
          + 5 autres compatibles · 90 autres consultables
        </p>
      )}
    </div>
  );
}

function Result({ className, still }: { className?: string; still?: boolean }) {
  return (
    <div
      className={cx(
        !still && "man-fade",
        "rounded-[14px] border border-[#e3e9ee] bg-white px-5 py-3 shadow-[0_6px_18px_rgba(8,31,46,.06)]",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span>
          <span className="block text-[11px] text-muted">À lire</span>
          <span className="block text-[18px] leading-6 font-semibold text-faint line-through">
            100 CV
          </span>
        </span>
        <span className="text-muted">→</span>
        <span>
          <span className="block text-[11px] text-positive">
            À rencontrer d&apos;abord
          </span>
          <span className="block text-[18px] leading-6 font-semibold text-positive">
            10 profils
          </span>
        </span>
      </div>
      <p className="mt-1.5 text-[11.5px] text-muted">
        Résultat visé&nbsp;: diviser par 2 le temps passé à recruter.
      </p>
    </div>
  );
}

function Legend({ still }: { still?: boolean }) {
  return (
    <div className={cx(!still && "man-fade", "flex flex-col gap-1.5 text-[12px] leading-4 text-text")}>
      <span className="flex items-center gap-2">
        <span className="size-2.5 rounded-[2px] bg-positive" />
        10 profils compatibles, à rencontrer d&apos;abord
      </span>
      <span className="flex items-center gap-2">
        <span className="size-2.5 rounded-[2px] bg-[#c9d3db]" />
        90 autres candidatures, toutes consultables
      </span>
    </div>
  );
}

function Zoom({ s, className, still }: { s: number; className?: string; still?: boolean }) {
  return (
    <div
      className={cx(
        !still && "man-fade",
        "rounded-[16px] border border-[#e3e9ee] bg-white p-4 shadow-[0_14px_36px_rgba(8,31,46,.12)] lg:flex lg:gap-5",
        className,
      )}
    >
      <div className="lg:w-[310px] lg:shrink-0">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/home/av-camille-r.webp"
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-full object-cover"
          />
          <span>
            <span className="block text-[13.5px] leading-4 font-semibold text-text">
              Camille R.
            </span>
            <span className="block text-[11px] leading-4 text-muted">
              Son CV&nbsp;: 4 ans de vente B2B · tri par CV&nbsp;: 14e
            </span>
          </span>
        </div>
        <p className="mt-3 flex items-center gap-2 text-[12px] font-semibold text-text">
          Échange avec Hiron · 12 min
          <span className="flex items-center gap-[3px]">
            {[6, 12, 8, 14, 5, 11, 9, 13].map((h, i) => (
              <span
                key={i}
                className="man-wave w-[3px] rounded-full bg-atlantic"
                style={{ height: h, animationDelay: `${i * 90}ms` }}
              />
            ))}
          </span>
        </p>
        <p className="mt-2 inline-block rounded-[10px] bg-soft px-3 py-1.5 text-[11.5px] text-text">
          Parlez-moi d&apos;une vente dont vous êtes fière.
        </p>
        <p className="mt-1.5 ml-4 inline-block rounded-[10px] bg-atlantic px-3 py-1.5 text-[11.5px] text-white">
          Un contrat signé après 3 mois de relances.
        </p>
      </div>
      <div className="mt-3 border-[#e3e9ee] lg:mt-0 lg:flex-1 lg:border-l lg:pl-5">
        <p className="font-mono text-[9.5px] leading-3 tracking-[0.08em] text-faint">
          CE QUE SON CV NE DIT PAS
        </p>
        <div className="mt-2 flex flex-col gap-1.5">
          {REVEALED.map(([k, v], i) => (
            <div
              key={k}
              className="man-move rounded-[8px] border border-[#9fe9f7] bg-sky px-2.5 py-1"
              style={{
                opacity: s === 2 ? 1 : 0,
                transform: s === 2 ? "none" : "translateY(6px)",
                transitionDelay: `${i * 150}ms`,
              }}
            >
              <span className="block font-mono text-[9px] leading-3 text-atlantic uppercase">
                {k}
              </span>
              <span className="block text-[12px] leading-4 font-semibold text-text">
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Radar (cadre 380 × 300, centre 190,150) : 4 familles, 11 axes, 3 anneaux.
const R = 110;
const pt = (deg: number, r = R) => [
  190 + r * Math.cos((deg * Math.PI) / 180),
  150 + r * Math.sin((deg * Math.PI) / 180),
];
const sector = (a: number, b: number) => {
  const [x1, y1] = pt(a);
  const [x2, y2] = pt(b);
  return `M190 150 L${x1.toFixed(2)} ${y1.toFixed(2)} A${R} ${R} 0 ${b - a > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
};
const SECTORS = [
  [-106.4, -8.2, "#e3f6fb"],
  [-8.2, 90, "#e7f6ef"],
  [90, 188.2, "#eef1fb"],
  [188.2, 253.6, "#fdf3e6"],
] as const;

function Radar({ s }: { s: number }) {
  const on = s >= 3;
  return (
    <div className="relative h-[300px] w-[380px]">
      <span className="absolute top-[26.5px] left-[66.5px] size-[247px] rounded-full bg-white shadow-[0_12px_32px_rgba(8,31,46,.10)]" />
      <svg
        width="380"
        height="300"
        viewBox="0 0 380 300"
        className="man-move absolute inset-0"
        style={{ opacity: on ? 1 : 0.45 }}
      >
        {SECTORS.map(([a, b, c]) => (
          <path key={a} d={sector(a, b)} fill={c} />
        ))}
        {[110, 73.3, 36.7].map((r) => (
          <circle
            key={r}
            cx="190"
            cy="150"
            r={r}
            fill="none"
            stroke="#d5e5ec"
          />
        ))}
        {Array.from({ length: 11 }, (_, k) => {
          const [x, y] = pt(-90 + k * (360 / 11));
          return (
            <line
              key={k}
              x1="190"
              y1="150"
              x2={x.toFixed(2)}
              y2={y.toFixed(2)}
              stroke="#d5e5ec"
            />
          );
        })}
      </svg>
      <Image
        src="/images/home/profil.svg"
        alt=""
        width={181}
        height={190}
        unoptimized
        className="man-move absolute top-[55.4px] left-[99.6px] origin-center"
        style={{ opacity: on ? 1 : 0, transform: on ? "none" : "scale(.4)" }}
      />
      <span
        className="man-move absolute top-[112px] left-[152px] grid size-[76px] place-items-center content-center rounded-full bg-white shadow-[0_4px_12px_rgba(8,31,46,.12)]"
        style={{ opacity: on ? 1 : 0 }}
      >
        <span className="text-[17px] leading-5 font-semibold text-text">
          87&nbsp;%
        </span>
        <span className="text-[10.5px] leading-3 text-muted">Camille</span>
      </span>
      {(
        [
          ["Compétences", 261, 22],
          ["Motivation", 290, 236],
          ["Façon de travailler", -27, 236],
          ["Culture", 42, 47],
        ] as const
      ).map(([l, x, y]) => (
        <span
          key={l}
          className="absolute text-[12.5px] leading-4 font-semibold whitespace-nowrap text-atlantic"
          style={{ left: x, top: y }}
        >
          {l}
        </span>
      ))}
    </div>
  );
}

export default function ManifesteAnim() {
  const ref = useRef<HTMLDivElement>(null);
  const {
    step: s,
    reduced,
    running,
    cycle,
  } = useStepLoop(ref, DELAYS, { initial: 0, rest: 5 });
  const style = {
    "--d": `${reduced ? 0 : TRANS[(s + 5) % 6]}ms`,
    "--hold": `${DELAYS[5]}ms`,
  } as CSSProperties;
  // Dernier état : il s'efface juste avant le nouveau tour, qui apparaît en fondu.
  const leaving = running && s === 5;
  const title =
    s <= 2 ? "100 candidatures reçues" : "100 candidatures analysées";

  return (
    <div ref={ref} style={style} aria-hidden="true">
      <div key={cycle} className={leaving ? "loop-out" : cycle > 0 ? "loop-in" : undefined}>
        {/* Desktop : cadre 1200 × 600 de la maquette */}
        <div className="relative hidden h-[600px] lg:block">
          <div className="absolute top-[21px] right-0 left-0">
            <Pill s={s} />
          </div>
          <p className="absolute top-[105px] left-[33px] text-[13px] leading-4 font-semibold text-text">
            {title}
          </p>
          <div className="absolute top-[131px] left-[33px] w-[315px]">
            <Grid s={s} />
          </div>
          <Show on={s === 0}>
            <>
              <span className="absolute top-[176px] left-[115px] flex items-center gap-1.5 rounded-pill bg-[#fff4e5] py-0.5 pr-2.5 pl-0.5 text-[11px] font-medium text-[#b54708] shadow-[0_2px_6px_rgba(8,31,46,.08)]">
                <Image
                  src="/images/home/av-camille-r.webp"
                  alt=""
                  width={18}
                  height={18}
                  className="size-[18px] rounded-full"
                />
                Camille · 14e au tri par CV
              </span>
              <p className="absolute top-[392px] left-[33px] text-[14px] text-muted">
                Combien correspondent vraiment&nbsp;?
              </p>
            </>
          </Show>
          <Show on={s >= 3} className="absolute top-[392px] left-[33px]">
            <Legend still />
          </Show>
          <div className="absolute top-[139px] left-[409px]">
            <Radar s={s} />
          </div>
          <span className="absolute top-[447px] left-[407.5px] w-[383px] rounded-pill bg-atlantic py-1.5 text-center text-[12px] leading-4 font-medium text-white">
            Votre offre · Commerciale B2B + votre culture d&apos;entreprise
          </span>
          <Image
            src="/images/home/lien.svg"
            alt=""
            width={131}
            height={85}
            unoptimized
            className="man-move absolute top-[205px] left-[725px]"
            style={{ opacity: s >= 4 ? 1 : 0 }}
          />
          <Show on={s >= 4} className="absolute top-[485px] left-[429.5px] w-[340px]">
            <Result still />
          </Show>
          <Shortlist
            s={s}
            className="absolute top-[99px] left-[855px] h-[470px] w-[316px]"
          />
          <Show on={s === 1 || s === 2} className="absolute top-[411px] left-[33px] w-[778px]">
            <Zoom s={s === 1 ? 1 : 2} still />
          </Show>
        </div>

        {/* Mobile : même histoire, empilée */}
        <div className="flex flex-col gap-5 lg:hidden">
          <Pill s={s} />
          <div>
            <p className="mb-2.5 font-mono text-[10.5px] leading-3 font-medium tracking-[0.06em] text-text uppercase">
              {title}
            </p>
            <Grid s={s} />
            <Show on={s >= 3} className="mt-3">
              <Legend still />
            </Show>
          </div>
          {/* Hauteur réservée par le dernier état (calque invisible) : la page
              ne saute plus d'une étape à l'autre. */}
          <div className="grid">
            <div
              className="invisible col-start-1 row-start-1 flex flex-col gap-5"
              aria-hidden="true"
            >
              <Shortlist s={5} />
              <Result still className="self-center" />
            </div>
            <div className="col-start-1 row-start-1 flex flex-col gap-5">
              <Shortlist s={s} className="flex flex-1 flex-col" />
              <Show on={s >= 4} className="self-center">
                <Result still />
              </Show>
            </div>
            <Show
              on={s === 1 || s === 2}
              className="z-[1] col-start-1 row-start-1 self-start"
            >
              <Zoom s={s === 1 ? 1 : 2} still />
            </Show>
          </div>
        </div>
      </div>
    </div>
  );
}
