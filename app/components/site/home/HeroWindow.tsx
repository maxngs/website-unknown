"use client";

// Fenêtre animée du hero (Figma 75:3960 desktop, 85:4756 mobile).
// « Sans Hiry » fige la vue sur la pile de CV ; « Avec Hiry » relance la
// boucle. Tout le décor est aria-hidden : la phrase équivalente est dans la
// page (texte masqué), seuls les 2 boutons du sélecteur sont lisibles.
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import Logo from "../Logo";
import { cx } from "../ui";
import {
  AVEC,
  CAMILLE_WHY,
  CV_CARDS,
  HERO_DELAYS,
  HERO_TRANSITIONS,
  img,
  type Avec,
} from "./hero-data";
import { useStepLoop } from "./useStepLoop";

type Pos = { x: number; y: number; h?: number; r?: number };

// Colonnes du pipeline (x de la carte = x de la colonne + 8).
const C = [263, 525, 787, 1049];
const BASE: Record<string, Pos> = {
  camille: { x: C[0], y: 329, h: 88 },
  lea: { x: C[0], y: 425 },
  thomas: { x: C[0], y: 499 },
  hugo: { x: C[0], y: 573 },
  sarah: { x: C[1], y: 329 },
  yanis: { x: C[1], y: 403 },
  ines: { x: C[1], y: 477 },
  nadia: { x: C[2], y: 329 },
  karim: { x: C[2], y: 403 },
  julien: { x: C[3], y: 329 },
};
const AFTER_MOVE: Record<string, Pos> = {
  lea: { x: C[0], y: 329 },
  thomas: { x: C[0], y: 403 },
  hugo: { x: C[0], y: 477 },
};

function cardPos(id: string, s: number): Pos {
  const base = BASE[id];
  if (s <= 4) return base;
  if (AFTER_MOVE[id]) return AFTER_MOVE[id];
  if (s === 5) {
    if (id === "camille") return { x: 523, y: 336, h: 88, r: 3 };
    if (["sarah", "yanis", "ines"].includes(id))
      return { ...base, y: base.y + 96 };
    return base;
  }
  if (s === 6) {
    if (id === "camille") return { x: C[1], y: 329, h: 112 };
    if (["sarah", "yanis", "ines"].includes(id))
      return { ...base, y: base.y + 120 };
    return base;
  }
  // État 7 : Camille en « Entretien de découverte ».
  if (id === "camille") return { x: C[2], y: 329, h: 112 };
  if (["nadia", "karim"].includes(id)) return { ...base, y: base.y + 120 };
  return base;
}

const COUNTS = [
  [100, 0, 0, 0, 0],
  [4, 3, 2, 1, 0],
  [4, 3, 2, 1, 0],
  [4, 3, 2, 1, 0],
  [4, 3, 2, 1, 0],
  [3, 4, 2, 1, 0],
  [3, 4, 2, 1, 0],
  [3, 3, 3, 1, 0],
];
const COLUMNS = [
  "Nouveau",
  "Présélection",
  "Entretien de découverte",
  "Entretien final",
  "Proposition",
];
const JULIE: [number, number][] = [
  [745, 72],
  [790, 61],
  [396, 363],
  [422, 448],
  [396, 363],
  [657, 360],
  [701, 640],
  [1000, 483],
];

function Avatar({
  name,
  size,
  className,
}: {
  name: string;
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={img(name)}
      alt=""
      width={size}
      height={size}
      className={cx("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}

function Score({ v, className }: { v: number; className?: string }) {
  return (
    <span
      className={cx(
        "rounded-[6px] bg-positive-bg px-1.5 py-0.5 font-mono text-[11px] leading-[14px] font-medium text-positive",
        className,
      )}
    >
      {v}&nbsp;%
    </span>
  );
}

function Toggle({
  avec,
  onSans,
  onAvec,
  className,
}: {
  avec: boolean;
  onSans: () => void;
  onAvec: () => void;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "relative flex rounded-pill bg-[#f1f5f8] p-[3px]",
        className,
      )}
      role="group"
      aria-label="Comparer sans et avec Hiry"
    >
      <span
        aria-hidden="true"
        className="absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-pill bg-white shadow-[0_1px_3px_rgba(8,31,46,.12)] transition-transform duration-500 ease-in-out"
        style={{ transform: avec ? "translateX(100%)" : "none" }}
      />
      {(
        [
          ["Sans Hiry", !avec, onSans],
          ["Avec Hiry", avec, onAvec],
        ] as const
      ).map(([label, on, fn]) => (
        <button
          key={label}
          type="button"
          aria-pressed={on}
          onClick={fn}
          className={cx(
            "relative z-[1] flex-1 cursor-pointer rounded-pill px-3 text-[12.5px] leading-[30px] font-medium whitespace-nowrap transition-colors",
            on ? "text-text" : "text-muted hover:text-text",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Cursor({
  who,
  x,
  y,
  visible = true,
}: {
  who: "julie" | "marc";
  x: number;
  y: number;
  visible?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      data-off={visible ? undefined : ""}
      className="hero-move pointer-events-none absolute top-0 left-0 z-30 flex items-start"
      style={{
        transform: `translate(${x}px, ${y}px)`,
        opacity: visible ? 1 : 0,
      }}
    >
      <Image
        src={`/images/home/fleche-${who}.svg`}
        alt=""
        width={20}
        height={23}
        unoptimized
        className="block"
      />
      <span
        className={cx(
          "mt-4 -ml-1 rounded-[6px] px-2 py-0.5 text-[11px] leading-4 font-medium whitespace-nowrap text-white",
          who === "julie" ? "bg-atlantic" : "bg-positive",
        )}
      >
        {who === "julie" ? "Julie · Recrutement" : "Marc · Manager"}
      </span>
    </span>
  );
}

function AvecCard({
  c,
  pos,
  s,
  visible,
}: {
  c: Avec;
  pos: Pos;
  s: number;
  visible: boolean;
}) {
  const isCamille = c.id === "camille";
  const lifted = isCamille && s === 5;
  const selected = isCamille && (s === 4 || s === 5 || s === 6);
  const done = isCamille && s === 7;
  return (
    <div
      data-off={visible ? undefined : ""}
      className={cx(
        "hero-move absolute top-0 left-0 w-[234px] rounded-[10px] border bg-white px-2.5 py-2 shadow-[0_1px_3px_rgba(8,31,46,.05)]",
        selected
          ? "border-atlantic"
          : done
            ? "border-positive"
            : "border-[#e4e9ee]",
        lifted && "z-20 shadow-[0_18px_30px_-8px_rgba(8,31,46,.28)]",
      )}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px) rotate(${pos.r ?? 0}deg)`,
        height: pos.h ?? 66,
        opacity: visible ? 1 : 0,
      }}
    >
      <div className="flex items-start gap-2">
        <Avatar name={c.img} size={34} />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] leading-4 font-semibold text-text">
            {c.name}
          </p>
          <p className="mt-0.5 truncate text-[11px] leading-[14px] text-muted">
            {c.traits}
          </p>
        </div>
        <Score v={c.score} />
      </div>
      {isCamille && (
        <div className="mt-1.5 flex flex-wrap gap-1 pl-[42px]">
          <span className="rounded-[5px] bg-[#e8f4f9] px-1.5 text-[9.5px] leading-4 font-medium text-atlantic">
            ✦ Pépite repérée par Hiron
          </span>
          {s >= 6 && (
            <span className="rounded-[5px] bg-positive-bg px-1.5 text-[9.5px] leading-4 font-medium text-positive">
              ✓ Avis favorable de Marc
            </span>
          )}
          {s === 7 && (
            <span className="rounded-[5px] bg-soft px-1.5 text-[9.5px] leading-4 font-medium text-text">
              Jeu. 10:00
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function Gauge({ value, size }: { value: number; size: number }) {
  const r = (size - 6) / 2;
  const len = 2 * Math.PI * r;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="shrink-0 -rotate-90"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#e3e9ee"
        strokeWidth={6}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#0a7a50"
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={`${(len * value) / 100} ${len}`}
      />
    </svg>
  );
}

function CamillePanel({ mobile }: { mobile?: boolean }) {
  return (
    <>
      <div className={cx("flex items-start gap-3", mobile ? "" : "-mt-10")}>
        <Image
          src="/images/home/camille-160.webp"
          alt=""
          width={mobile ? 48 : 80}
          height={mobile ? 48 : 80}
          className={cx(
            "shrink-0 rounded-full border-[3px] border-white object-cover",
            mobile ? "size-12" : "size-20",
          )}
        />
        <div className={cx("min-w-0 flex-1", mobile ? "" : "pt-11")}>
          <p
            className={cx(
              "font-semibold text-text",
              mobile ? "text-[16px] leading-5" : "text-[22px] leading-7",
            )}
          >
            Camille R.
          </p>
          <p
            className={cx(
              "text-muted",
              mobile
                ? "text-[11px] leading-[15px]"
                : "text-[13px] leading-[18px]",
            )}
          >
            Commerciale B2B · Lyon{mobile ? <br /> : " · "}4 ans
            d&apos;expérience
          </p>
        </div>
        <div
          className={cx(
            "flex items-center gap-2",
            mobile ? "flex-col items-end gap-0" : "pt-11",
          )}
        >
          {!mobile && (
            <span className="relative grid size-[66px] place-items-center">
              <Gauge value={87} size={66} />
              <span className="absolute text-[15px] font-semibold text-text">
                87&nbsp;%
              </span>
            </span>
          )}
          {mobile && (
            <span className="text-[20px] leading-6 font-semibold text-positive">
              87&nbsp;%
            </span>
          )}
          <span className="text-[12px] leading-4 font-medium text-positive">
            Bonne compatibilité
          </span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-[6px] bg-[#e8f4f9] px-2 py-0.5 text-[11px] leading-4 font-medium text-atlantic">
          ✦ Pépite repérée par Hiron
        </span>
        <span className="rounded-[6px] bg-soft px-2 py-0.5 text-[11px] leading-4 text-muted">
          {mobile ? "12 min avec Hiron" : "Profil à 360° · 12 min avec Hiron"}
        </span>
      </div>
      <p className="mt-4 font-mono text-[10px] leading-3 font-medium tracking-[0.06em] text-atlantic">
        POURQUOI 87&nbsp;%
      </p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {CAMILLE_WHY.map((w) => (
          <li
            key={w.text}
            className={cx(
              "flex gap-2 text-text",
              mobile
                ? "text-[11.5px] leading-[15px]"
                : "text-[13px] leading-[18px]",
            )}
          >
            <span
              className={cx(
                "font-semibold",
                w.ok ? "text-positive" : "text-[#b54708]",
              )}
            >
              {w.ok ? "✓" : "!"}
            </span>
            {w.text}
          </li>
        ))}
      </ul>
    </>
  );
}

const TILES = [
  ["Je décide", "Les chiffres et le terrain avant de trancher.", "#eef1ff"],
  ["Je m'organise", "Mes semaines, par priorité client.", "#ecfbf4"],
  ["Face à un désaccord", "Je reviens aux faits.", "#eef7ff"],
  ["J'apprends", "D'abord le métier de mes clients.", "#fff8e6"],
] as const;

/** Fenêtre desktop, 1400 × 760 (repère de la maquette). */
function DesktopWindow({
  s,
  avec,
  onSans,
  onAvec,
}: {
  s: number;
  avec: boolean;
  onSans: () => void;
  onAvec: () => void;
}) {
  const counts = COUNTS[s];
  const [jx, jy] = JULIE[s];
  // Retour à « Sans Hiry » : les cartes s'effacent avec leur dernier contenu,
  // sans repasser par les états précédents.
  const [kept, setKept] = useState(1);
  if (avec && kept !== s) setKept(s);
  return (
    <div className="relative h-[760px] w-[1400px] overflow-hidden rounded-[16px] border border-[#e4e9ee] bg-white text-left shadow-[0_30px_80px_-10px_rgba(0,13,26,.12)]">
      {/* Barre de titre */}
      <div
        aria-hidden="true"
        className="flex h-9 items-center gap-[7px] border-b border-[#eef2f5] pl-4"
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[9px] rounded-full bg-[#dfe5ea]" />
        ))}
      </div>
      {/* Barre latérale */}
      <div
        aria-hidden="true"
        className="absolute top-9 bottom-0 left-0 w-[232px] border-r border-[#eef2f5] px-[13px]"
      >
        <Logo className="mt-[18px] ml-2 h-[22px] w-auto text-atlantic" />
        {(
          [
            ["Pilotage", ["Vue d'ensemble"]],
            [
              "Recrutement",
              [
                "Mes offres",
                "Smart Matching",
                "Espace Diffusion",
                "Pipeline",
                "Entretiens",
                "Messages",
              ],
            ],
            ["Stratégie", ["Vivier Talents", "Identité ADN"]],
          ] as const
        ).map(([group, items]) => (
          <div key={group} className="mt-5">
            <p className="px-3 font-mono text-[9.5px] leading-4 font-medium tracking-[0.08em] text-faint uppercase">
              {group}
            </p>
            {items.map((it) => (
              <p
                key={it}
                className={cx(
                  "mt-0.5 flex h-9 items-center gap-2.5 rounded-[10px] px-3 text-[13px]",
                  it === "Pipeline"
                    ? "bg-atlantic font-medium text-white"
                    : "text-[#3d4b57]",
                )}
              >
                <span
                  className={cx(
                    "size-[13px] rounded-[4px] border-[1.5px]",
                    it === "Pipeline" ? "border-white/80" : "border-[#9aa8b4]",
                  )}
                />
                {it}
                {it === "Smart Matching" && (
                  <span className="rounded-[4px] bg-[#e8f4f9] px-1 font-mono text-[9px] leading-[14px] text-atlantic">
                    IA
                  </span>
                )}
              </p>
            ))}
          </div>
        ))}
      </div>
      {/* Barre du haut */}
      <div className="absolute top-9 right-0 left-[232px] h-[53px] border-b border-[#eef2f5]">
        <div
          aria-hidden="true"
          className="absolute top-[9px] left-[23px] flex h-[34px] w-[360px] items-center gap-2 rounded-[9px] bg-[#f7f9fb] px-3 text-[12px] text-faint"
        >
          <span className="size-[11px] rounded-full border-[1.5px] border-[#9aa8b4]" />
          Rechercher candidats, offres…
        </div>
        <Toggle
          avec={avec}
          onSans={onSans}
          onAvec={onAvec}
          className="absolute top-[8px] left-[427px] w-[268px]"
        />
        <div
          aria-hidden="true"
          className="absolute top-[10px] left-[767px] flex items-center gap-3"
        >
          <Avatar name="user" size={16} />
          <span className="grid size-8 place-items-center rounded-[8px] bg-sky text-[13px] font-semibold text-atlantic">
            N
          </span>
          <span>
            <span className="block text-[12.5px] leading-4 font-semibold text-text">
              Novafleet
            </span>
            <span className="block font-mono text-[9px] leading-3 tracking-[0.06em] text-faint">
              ENTREPRISE
            </span>
          </span>
        </div>
      </div>
      {/* Contenu */}
      <div
        aria-hidden="true"
        className="absolute top-[89px] right-0 bottom-0 left-[232px] bg-[#f7f9fb]"
      />
      <div aria-hidden="true" className="absolute inset-0">
        <p className="absolute top-[110px] left-[255px] font-mono text-[10px] leading-3 font-medium tracking-[0.08em] text-faint">
          PIPELINE RECRUTEMENT
        </p>
        <p className="absolute top-[127px] left-[255px] text-[26px] leading-8 font-semibold text-text">
          Suivi Candidatures
        </p>
        <p
          className={cx(
            "absolute top-[163px] left-[255px] text-[13px] leading-[18px] font-medium",
            avec ? "text-positive" : "text-[#b54708]",
          )}
        >
          {avec
            ? "10 candidatures compatibles · 90 autres, toujours consultables"
            : "100 candidatures à trier une par une"}
        </p>
        <p className="absolute top-[186px] left-[255px] text-[12px] leading-4 text-muted">
          Processus&nbsp;:{" "}
          <b className="font-semibold text-text">Processus standard</b>{" "}
          <span className="ml-1 text-atlantic">Changer</span>
        </p>
        <span className="absolute top-[127px] left-[999px] rounded-[9px] border border-[#dce3e9] bg-white px-3 text-[12px] leading-8 font-medium text-text">
          Processus
        </span>
        <span className="absolute top-[124px] left-[1111px] flex gap-1 rounded-[9px] bg-[#eef2f5] p-1">
          <span className="h-[30px] w-9 rounded-[7px] bg-white" />
          <span className="h-[30px] w-9 rounded-[7px]" />
        </span>
        <span className="absolute top-[213px] left-[255px] flex h-[38px] w-[320px] items-center rounded-[9px] border border-[#dce3e9] bg-white px-3 text-[12.5px] text-faint">
          Rechercher un candidat…
        </span>
        <span className="absolute top-[213px] left-[591px] flex h-[38px] items-center gap-6 rounded-[9px] border border-[#dce3e9] bg-white px-3 text-[12.5px] text-text">
          Commerciale B2B (H/F) <span className="text-muted">⌄</span>
        </span>
        <span className="absolute top-[267px] right-0 left-[255px] h-px bg-[#e4e9ee]" />
        {COLUMNS.map((col, i) => (
          <div
            key={col}
            className={cx(
              "absolute top-[285px] h-[520px] w-[250px] rounded-[12px]",
              i === 0
                ? "bg-[#f1f6fa]"
                : i === 1
                  ? "bg-[#eff8f6]"
                  : "bg-[#f1f4f7]",
            )}
            style={{ left: 255 + i * 262 }}
          >
            <div className="flex items-center gap-1.5 px-3 pt-3">
              <span
                className={cx(
                  "truncate text-[10px] leading-4 font-semibold tracking-[0.06em] uppercase",
                  i === 1 ? "text-positive" : "text-[#3d4b57]",
                )}
              >
                {col}
              </span>
              <span className="rounded-pill bg-white px-1.5 font-mono text-[10px] leading-4 text-muted">
                {counts[i]}
              </span>
              <span className="ml-auto text-[12px] leading-4 text-faint">
                ···
              </span>
            </div>
          </div>
        ))}
        {/* Sans Hiry : la pile de CV */}
        {CV_CARDS.map((cv, n) => (
          <div
            key={cv.name}
            className="hero-move absolute left-[263px] flex h-[84px] w-[234px] items-start gap-2 rounded-[10px] border border-[#e4e9ee] bg-white px-2.5 py-2.5"
            style={{
              top: 329 + 92 * n,
              opacity: avec ? 0 : 1,
              // Retour à « Sans Hiry » : les CV arrivent une fois les cartes effacées.
              transitionDelay: avec ? "0ms" : "calc(var(--d) * 0.6)",
            }}
          >
            <Avatar name={cv.img} size={34} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] leading-4 font-semibold text-text">
                {cv.name}
              </p>
              <p className="mt-0.5 truncate text-[11px] leading-[14px] text-muted">
                {cv.role}
              </p>
              <p className="mt-2 font-mono text-[10px] leading-3 text-faint">
                CV.pdf
              </p>
            </div>
            <span
              className={cx(
                "rounded-[6px] px-1.5 py-0.5 text-[10.5px] leading-[14px] font-medium",
                cv.tag === "À trier"
                  ? "bg-[#f1f4f7] text-muted"
                  : "bg-[#fff4e5] text-[#b54708]",
              )}
            >
              {cv.tag}
            </span>
          </div>
        ))}
        {/* Avec Hiry : les profils compatibles */}
        {Object.values(AVEC).map((c) => (
          <AvecCard
            key={c.id}
            c={c}
            pos={cardPos(c.id, avec ? s : 1)}
            s={avec ? s : kept}
            visible={avec}
          />
        ))}
        {/* Avis de Marc */}
        <div
          className="hero-move absolute top-[356px] left-[780px] z-20 w-[260px] rounded-[12px] border-t-[3px] border-positive bg-white p-3 shadow-[0_16px_32px_-8px_rgba(8,31,46,.22)]"
          style={{
            opacity: s === 6 ? 1 : 0,
            transform: s === 6 ? "none" : "translateY(8px)",
          }}
        >
          <div className="flex items-center gap-2">
            <Avatar name="marc" size={26} />
            <p className="text-[12px] leading-4 font-semibold text-text">
              Marc D. · Manager
            </p>
            <span className="ml-auto text-[10.5px] text-faint">
              à l&apos;instant
            </span>
          </div>
          <p className="mt-2 text-[12.5px] leading-[18px] text-text">
            Très bonne méthode de prospection. Je la rencontre jeudi.
          </p>
          <span className="mt-2 inline-block rounded-[6px] bg-positive-bg px-2 py-0.5 text-[11px] font-medium text-positive">
            Avis favorable
          </span>
        </div>
        {/* Notification */}
        <div
          className="hero-move absolute top-[108px] left-[640px] z-20 rounded-[10px] bg-positive-bg px-3 py-2 text-[12.5px] leading-4 font-medium text-positive shadow-[0_8px_20px_-6px_rgba(8,31,46,.18)]"
          style={{
            opacity: s === 7 ? 1 : 0,
            transform: s === 7 ? "none" : "translateY(9px)",
          }}
        >
          ✓ Entretien planifié · jeudi 17 décembre, 10:00
        </div>
        {/* Profil de Camille */}
        <div
          className="hero-move absolute top-[89px] left-0 z-20 h-[671px] w-[560px] overflow-hidden border-l border-[#e4e9ee] bg-white shadow-[-20px_0_40px_-10px_rgba(8,31,46,.14)]"
          style={{ transform: `translateX(${s === 3 ? 500 : 1440}px)` }}
        >
          <div className="h-[92px] bg-[linear-gradient(90deg,#e4fbff,#f4f9fc)]">
            <span className="float-right mt-3 mr-4 text-[14px] text-muted">
              ✕
            </span>
          </div>
          <div className="px-6">
            <CamillePanel />
            <div className="mt-4 rounded-[12px] bg-soft p-3">
              <div className="flex gap-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-atlantic text-[11px] font-semibold text-white">
                  H
                </span>
                <div>
                  <p className="text-[13px] leading-[18px] text-text">
                    «&nbsp;Un contrat signé après 3 mois de relances, avec un
                    client que l&apos;équipe pensait perdu.&nbsp;»
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    Extrait de son échange avec Hiron
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-4 font-mono text-[10px] leading-3 font-medium tracking-[0.06em] text-atlantic">
              COMMENT JE TRAVAILLE
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {TILES.map(([t, d, bg]) => (
                <div
                  key={t}
                  className="h-[62px] rounded-[10px] px-3 py-2"
                  style={{ background: bg }}
                >
                  <p className="text-[12px] leading-4 font-semibold text-text">
                    {t}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-[15px] text-muted">
                    {d}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <span className="flex-1 rounded-[10px] border border-[#dce3e9] py-2.5 text-center text-[13px] font-medium text-text">
                Partager à un manager
              </span>
              <span className="flex-1 rounded-[10px] bg-atlantic py-2.5 text-center text-[13px] font-medium text-white">
                Contacter Camille
              </span>
            </div>
          </div>
        </div>
        {/* Curseurs et clic */}
        {(s === 1 || s === 3) && avec && (
          <span
            key={s}
            className="hero-ripple pointer-events-none absolute z-30 size-[60px] rounded-full bg-atlantic/20"
            style={{
              left: (s === 1 ? 790 : 396) - 30,
              top: (s === 1 ? 61 : 363) - 30,
            }}
          />
        )}
        <Cursor who="julie" x={jx} y={jy} visible={avec} />
        <Cursor
          who="marc"
          x={s === 6 ? 1000 : 1180}
          y={s === 6 ? 472 : 640}
          visible={avec && s === 6}
        />
      </div>
    </div>
  );
}

// ── Mobile (350 × 620) ───────────────────────────────────────

const MOBILE_LISTS: string[][] = [
  [],
  ["camille", "lea", "thomas", "hugo"],
  ["camille", "lea", "thomas", "hugo"],
  ["camille", "lea", "thomas", "hugo"],
  ["camille", "lea", "thomas", "hugo"],
  ["camille", "sarah", "yanis", "ines"],
  ["camille", "sarah", "yanis", "ines"],
  ["camille", "nadia", "karim"],
];
const MOBILE_TAB = [0, 0, 0, 0, 0, 1, 1, 2];

function MobileWindow({
  s,
  avec,
  onSans,
  onAvec,
}: {
  s: number;
  avec: boolean;
  onSans: () => void;
  onAvec: () => void;
}) {
  const st = avec ? s : 0;
  const counts = COUNTS[st];
  const tabs = [
    ["Nouveau", counts[0]],
    ["Présélection", counts[1]],
    ["Entretien", counts[2]],
  ] as const;
  const sheet = avec && (st === 3 || st === 4);
  return (
    <div className="relative mx-auto h-[620px] w-full max-w-[350px] overflow-hidden rounded-[20px] border border-[#e4e9ee] bg-white text-left shadow-[0_24px_60px_-12px_rgba(0,13,26,.16)]">
      <div
        aria-hidden="true"
        className="flex h-[52px] items-center justify-between border-b border-[#eef2f5] px-4"
      >
        <Logo className="h-[18px] w-auto text-atlantic" />
        <Avatar name="user" size={24} />
      </div>
      <Toggle
        avec={avec}
        onSans={onSans}
        onAvec={onAvec}
        className="mx-auto mt-3 w-[200px]"
      />
      <div aria-hidden="true" className="px-4">
        <p className="mt-4 font-mono text-[9.5px] leading-3 font-medium tracking-[0.06em] text-atlantic">
          PIPELINE · COMMERCIALE B2B (H/F)
        </p>
        <p className="mt-1 text-[19px] leading-6 font-semibold text-text">
          Suivi Candidatures
        </p>
        <p
          className={cx(
            "mt-1 text-[12px] leading-4 font-medium",
            avec ? "text-positive" : "text-[#b54708]",
          )}
        >
          {avec
            ? "10 compatibles · 90 autres, toujours consultables"
            : "100 candidatures à trier une par une"}
        </p>
        <div className="mt-3 flex gap-1.5">
          {tabs.map(([t, n], i) => (
            <span
              key={t}
              className={cx(
                "rounded-pill px-2.5 py-1 text-[11px] leading-[14px] whitespace-nowrap",
                MOBILE_TAB[st] === i
                  ? "bg-atlantic font-medium text-white"
                  : "bg-soft text-muted",
              )}
            >
              {t} {n}
            </span>
          ))}
        </div>
        <div
          key={
            avec ? `l${MOBILE_LISTS[st].join()}${st === 7 ? 7 : ""}` : "sans"
          }
          className="hero-list mt-3 flex flex-col gap-2"
        >
          {avec
            ? MOBILE_LISTS[st].map((id) => {
                const c = AVEC[id];
                const cam = id === "camille";
                return (
                  <div
                    key={id}
                    className={cx(
                      "rounded-[10px] border bg-white px-3 py-2.5",
                      cam && (st === 5 || st === 6)
                        ? "border-atlantic"
                        : cam && st === 7
                          ? "border-positive"
                          : "border-[#e4e9ee]",
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      <Avatar name={c.img} size={30} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] leading-4 font-semibold text-text">
                          {c.name}
                        </p>
                        <p className="text-[11px] leading-[14px] text-muted">
                          {c.traits}
                        </p>
                      </div>
                      <Score v={c.score} />
                    </div>
                    {cam && (
                      <div className="mt-1.5 flex flex-wrap gap-1 pl-10">
                        <span className="rounded-[5px] bg-[#e8f4f9] px-1.5 text-[9.5px] leading-4 font-medium text-atlantic">
                          ✦ Pépite repérée par Hiron
                        </span>
                        {st >= 6 && (
                          <span className="rounded-[5px] bg-positive-bg px-1.5 text-[9.5px] leading-4 font-medium text-positive">
                            ✓ Avis favorable de Marc
                          </span>
                        )}
                        {st === 7 && (
                          <span className="rounded-[5px] bg-soft px-1.5 text-[9.5px] leading-4 font-medium text-text">
                            Jeu. 10:00
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            : CV_CARDS.slice(0, 5).map((cv) => (
                <div
                  key={cv.name}
                  className="flex items-start gap-2.5 rounded-[10px] border border-[#e4e9ee] bg-white px-3 py-2.5"
                >
                  <Avatar name={cv.img} size={30} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12.5px] leading-4 font-semibold text-text">
                      {cv.name}
                    </p>
                    <p className="truncate text-[11px] leading-[14px] text-muted">
                      {cv.role}
                    </p>
                  </div>
                  <span
                    className={cx(
                      "rounded-[6px] px-1.5 py-0.5 text-[10px] leading-[14px] font-medium",
                      cv.tag === "À trier"
                        ? "bg-[#f1f4f7] text-muted"
                        : "bg-[#fff4e5] text-[#b54708]",
                    )}
                  >
                    {cv.tag}
                  </span>
                </div>
              ))}
        </div>
      </div>
      {/* Avis de Marc */}
      <div
        aria-hidden="true"
        className="hero-move absolute top-[300px] right-6 left-6 z-10 rounded-[12px] border-t-[3px] border-positive bg-white p-3 shadow-[0_16px_32px_-8px_rgba(8,31,46,.24)]"
        style={{
          opacity: avec && st === 6 ? 1 : 0,
          transform: avec && st === 6 ? "none" : "translateY(8px)",
        }}
      >
        <div className="flex items-center gap-2">
          <Avatar name="marc" size={22} />
          <p className="text-[12px] leading-4 font-semibold text-text">
            Marc D. · Manager
          </p>
        </div>
        <p className="mt-0.5 pl-[30px] text-[10.5px] text-faint">
          à l&apos;instant
        </p>
        <p className="mt-1.5 text-[12px] leading-[17px] text-text">
          Très bonne méthode de prospection. Je la rencontre jeudi.
        </p>
        <span className="mt-2 inline-block rounded-[6px] bg-positive-bg px-2 py-0.5 text-[10.5px] font-medium text-positive">
          Avis favorable
        </span>
      </div>
      {/* Notification */}
      <div
        aria-hidden="true"
        className="hero-move absolute top-[60px] left-1/2 z-10 -translate-x-1/2 rounded-pill bg-night px-3.5 py-2 text-[11.5px] leading-4 font-medium whitespace-nowrap text-white"
        style={{ opacity: avec && st === 7 ? 1 : 0 }}
      >
        ✓ Entretien planifié · jeu. 17 déc., 10:00
      </div>
      {/* Fiche de Camille */}
      <div
        aria-hidden="true"
        className="hero-move absolute inset-0 z-10 bg-night/30"
        style={{ opacity: sheet ? 1 : 0 }}
      />
      <div
        aria-hidden="true"
        className="hero-move absolute right-0 bottom-0 left-0 z-20 rounded-t-[18px] bg-white px-4 pt-2 pb-4 shadow-[0_-12px_30px_rgba(8,31,46,.12)]"
        style={{ transform: sheet ? "none" : "translateY(105%)" }}
      >
        <span className="mx-auto mb-3 block h-1 w-9 rounded-full bg-[#dce3e9]" />
        <CamillePanel mobile />
        <span className="mt-4 block rounded-pill bg-atlantic py-2.5 text-center text-[12.5px] font-medium text-white">
          Passer en Présélection
        </span>
        <span className="mt-2 block rounded-pill border border-[#dce3e9] py-2.5 text-center text-[12.5px] font-medium text-text">
          Partager à un manager
        </span>
      </div>
      {/* Doigt de Julie */}
      <span
        aria-hidden="true"
        className="hero-move pointer-events-none absolute top-0 left-0 z-30"
        style={{
          transform: `translate(${[230, 250, 150, 150, 170, 170, 170, 170][st]}px, ${[100, 95, 210, 210, 545, 545, 545, 545][st]}px)`,
          opacity: avec && st >= 1 && st <= 4 ? 1 : 0,
        }}
      >
        <Avatar
          name="user"
          size={32}
          className="border-2 border-white shadow-[0_4px_10px_rgba(8,31,46,.25)]"
        />
      </span>
    </div>
  );
}

export default function HeroWindow() {
  const ref = useRef<HTMLDivElement>(null);
  // État 1 au repos (mouvement réduit) : la vue « Avec Hiry ».
  const { step, goTo, reduced } = useStepLoop(ref, HERO_DELAYS, {
    initial: 0,
    rest: 1,
    ssr: 0,
    threshold: 0.2,
  });
  const [sans, setSans] = useState(false);

  const avec = !sans && step !== 0;
  const dur = HERO_TRANSITIONS[(step + 7) % 8];
  const onSans = () => {
    setSans(true);
    goTo(0, true);
  };
  const onAvec = () => {
    setSans(false);
    goTo(1, false);
  };
  const style = { "--d": `${reduced ? 0 : dur}ms` } as CSSProperties;

  return (
    // Nouveau tour : rien n'est remonté. Les cartes « Avec Hiry » s'effacent
    // sur place (data-off), puis reprennent leur place, invisibles.
    <div ref={ref} style={style}>
      <div className="hidden lg:block">
        <DesktopWindow s={step} avec={avec} onSans={onSans} onAvec={onAvec} />
      </div>
      <div className="lg:hidden">
        <MobileWindow s={step} avec={avec} onSans={onSans} onAvec={onAvec} />
      </div>
    </div>
  );
}
