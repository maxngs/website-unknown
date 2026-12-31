// ============================================================
// Briques des pages Solutions, PME et ETI (Figma 434:3861, 442:3870).
// Composants serveur.
// ============================================================
import type { ReactNode } from "react";
import { ROUTES } from "@/lib/site/navigation";
import { Breadcrumb, type BreadcrumbItem } from "../blocks";
import { cx, Halo } from "../ui";
import { Avatar, Halos, HeroButtons, PillEyebrow, SectionHead, Tick, type Person } from "../produit/ui";

export const MONO = "font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.06em] uppercase";
const CARD = "rounded-[24px] border border-line bg-white shadow-[0_6px_16px_rgb(15_46_77/0.08)]";

// ── Hero ─────────────────────────────────────────────────────

export function SolutionHero({
  crumbs,
  eyebrow,
  title,
  lead,
  secondary,
  note,
  children,
}: {
  crumbs: BreadcrumbItem[];
  eyebrow: string;
  title: ReactNode;
  lead: string;
  secondary: { label: string; href: string };
  /** Mention sous les boutons. */
  note: string;
  children: ReactNode;
}) {
  return (
    <section className="relative pt-7 pb-12 xl:pt-[70px] xl:pb-24">
      <Halos>
        <Halo color="sky" size={520} className="top-[420px] left-[20%] xl:top-[-20px] xl:left-[calc(50%+60px)]" />
        <Halo color="peach" size={440} className="top-[700px] left-[-200px] xl:top-[330px] xl:left-[calc(50%+320px)]" />
      </Halos>
      <div className="wrap relative z-[1] flex flex-col gap-8 xl:flex-row xl:items-center xl:gap-12">
        <div className="w-full max-w-[640px] xl:w-[480px] xl:shrink-0">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-3 text-[38px] leading-[1.08] font-medium tracking-[-0.03em] text-text max-[359px]:text-[33px] md:text-[48px] xl:mt-[18px] xl:text-[54px] xl:leading-[56px]">
            <PillEyebrow>{eyebrow}</PillEyebrow> {title}
          </h1>
          <p className="mt-4 text-[16px] leading-6 text-slate lg:text-[18px] lg:leading-[29px] xl:mt-[22px]">{lead}</p>
          <HeroButtons secondary={secondary} className="mt-5 xl:mt-[22px]" />
          <p className="mt-4 text-[13.5px] leading-5 text-muted xl:mt-5">{note}</p>
        </div>
        <div className="w-full min-w-0 max-xl:max-w-[720px] xl:flex-1">{children}</div>
      </div>
    </section>
  );
}

export interface HeroRow {
  who: Person;
  title: string;
  text: string;
  /** Pastille verte à droite. */
  badge: string;
  /** Nombre de CV, barré (ETI). */
  before?: string;
}

/** Visuel du hero (exemple fictif). Le sélecteur est dessiné : « Avec Hiry » actif. */
export function HeroVisual({
  label,
  title,
  before,
  after,
  rows,
  foot,
  button,
}: {
  /** Lu par les lecteurs d'écran. */
  label: string;
  title: string;
  before: { value: string; text: string };
  after: { value: string; text: string };
  rows: HeroRow[];
  foot: string;
  button: string;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_24px_60px_rgb(15_46_77/0.12)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 bg-soft px-[18px] py-3">
        <p className="text-[14px] leading-5 font-semibold text-text">{title}</p>
        <p className="flex rounded-pill bg-[#e9edf2] p-[3px] text-[12px] leading-[18px] font-medium">
          <span className="px-2.5 py-0.5 text-muted">Sans Hiry</span>
          <span className="rounded-pill bg-white px-2.5 py-0.5 text-atlantic shadow-1">Avec Hiry</span>
        </p>
      </div>
      <div className="flex flex-col gap-3 p-3.5 sm:gap-3.5 sm:p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-3.5">
          <p className="h-full rounded-[14px] bg-soft p-3.5 text-[12.5px] leading-4 text-muted">
            <s className="mb-1.5 block text-[28px] leading-9 font-semibold sm:text-[30px]">{before.value}</s>
            {before.text}
          </p>
          <span className="text-[18px] text-muted">→</span>
          <p className="h-full rounded-[14px] bg-positive-bg p-3.5 text-[12.5px] leading-4 text-positive">
            <b className="mb-1.5 block text-[28px] leading-9 font-semibold sm:text-[30px]">{after.value}</b>
            {after.text}
          </p>
        </div>
        {rows.map((r) => (
          <div key={r.title} className="flex items-center gap-2.5 rounded-[12px] border border-line px-2.5 py-2">
            <Avatar who={r.who} size={34} />
            <p className="min-w-0 flex-1 text-[12px] leading-4 text-muted">
              <b className="block text-[13.5px] leading-[18px] font-semibold text-text">{r.title}</b>
              {r.text}
            </p>
            {r.before && (
              <p className="flex items-center gap-2.5 text-[12px] text-muted max-sm:hidden">
                <s>{r.before}</s> <span>→</span>
              </p>
            )}
            <b className="shrink-0 rounded-pill bg-positive-bg px-2 py-1 text-[12px] leading-4 font-semibold whitespace-nowrap text-positive">
              {r.badge}
            </b>
          </div>
        ))}
        <div className="flex items-center justify-between gap-3">
          <p className="text-[12.5px] leading-4 text-muted">{foot}</p>
          <span className="shrink-0 rounded-pill bg-atlantic px-3.5 py-2 text-[12.5px] leading-4 font-medium text-white">{button}</span>
        </div>
      </div>
    </figure>
  );
}

// ── Ce qui freine : 3 cartes alignées ────────────────────────

export interface Frein {
  eyebrow: string;
  title: string;
  text: string;
  source?: { label: string; href: string };
  avec: string;
}

export function Freins({ eyebrow, title, cards }: { eyebrow: string; title: string; cards: Frein[] }) {
  return (
    <section className="wrap pt-16 lg:pt-[120px]" aria-labelledby="freins-titre">
      <SectionHead eyebrow={eyebrow} title={title} id="freins-titre" />
      <ul className="mt-7 grid gap-3 lg:mt-9 lg:grid-cols-3 lg:gap-6">
        {cards.map((c) => (
          <li key={c.title} className={cx("e flex min-w-0 flex-col p-7", CARD)} data-t=".95,.7">
            <p className={cx(MONO, "text-atlantic")}>{c.eyebrow}</p>
            <h3 className="mt-3 text-[21px] leading-[27px] font-semibold text-text lg:min-h-[54px]">{c.title}</h3>
            <p className="mt-2.5 mb-2.5 text-[15px] leading-[23px] text-slate">{c.text}</p>
            {c.source && (
              <a
                href={c.source.href}
                target="_blank"
                rel="noopener"
                className="hit mb-4 w-fit text-[12.5px] leading-4 text-atlantic hover:underline"
              >
                {c.source.label} <span aria-hidden="true">→</span>
              </a>
            )}
            <div className="mt-auto rounded-[16px] bg-positive-bg px-3.5 py-3.5 lg:min-h-[82px]">
              <p className="font-mono text-[10.5px] leading-3 font-medium tracking-[0.05em] text-positive uppercase">Avec Hiry</p>
              <p className="mt-1.5 text-[14px] leading-[19px] font-medium text-text">{c.avec}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ── Avant / après : 2 cartes ─────────────────────────────────

export function AvantApres({ note, rows }: { note: string; rows: [sans: string, avec: string][] }) {
  const cards = [
    { title: "Sans Hiry", note, items: rows.map((r) => r[0]), avec: false },
    { title: "Avec Hiry", note: "dès la première offre", items: rows.map((r) => r[1]), avec: true },
  ];
  return (
    <section className="wrap pt-16 lg:pt-[112px]" aria-labelledby="avant-apres-titre">
      <SectionHead eyebrow="Avant / après" title="Ce qui change avec Hiry." id="avant-apres-titre" />
      <div className="mt-7 grid gap-3 lg:mt-8 lg:grid-cols-2 lg:gap-6">
        {cards.map((c) => (
          <div
            key={c.title}
            className={cx("e rounded-[24px] border px-5 py-6 lg:p-8", c.avec ? "border-sky bg-sky-pale" : "border-soft bg-soft")}
            data-t=".95,.7"
          >
            <h3 className="flex flex-col text-[20px] leading-6 font-semibold text-text lg:flex-row lg:items-baseline lg:gap-2.5">
              {c.title} <span className="text-[13.5px] leading-5 font-normal text-muted">{c.note}</span>
            </h3>
            <ul className="mt-4">
              {c.items.map((t) => (
                <li
                  key={t}
                  className={cx(
                    "flex items-center gap-3 border-t py-3.5 text-[15.5px] leading-[22px]",
                    c.avec ? "border-[#cfe9f3] font-medium text-text" : "border-line text-muted",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cx("grid size-6 shrink-0 place-items-center rounded-full bg-white text-[13px]", c.avec && "text-atlantic")}
                  >
                    {c.avec ? "✓" : "–"}
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Bandeau gris : texte à gauche, tuiles à droite ───────────

export function Bandeau({
  id,
  eyebrow,
  title,
  text,
  link,
  tiles,
  columns,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  link?: ReactNode;
  tiles: [title: string, note: string][];
  /** 5 tuiles sur une rangée (PME) ou 6 sur 2 rangées (ETI). */
  columns: 3 | 5;
}) {
  return (
    <section className="wrap" aria-labelledby={id}>
      <div className="e flex flex-col gap-7 rounded-[28px] bg-soft p-6 lg:p-10 xl:flex-row xl:items-center xl:gap-11" data-t=".95,.7">
        <div className="xl:w-[376px] xl:shrink-0">
          <p className={cx(MONO, "text-atlantic")}>{eyebrow}</p>
          <h2 id={id} className="mt-3 text-[25px] leading-9 font-medium tracking-[-0.01em] text-text lg:text-[30px]">
            {title}
          </h2>
          <p className="mt-2 text-[15px] leading-[22px] text-slate">{text}</p>
          {link}
        </div>
        <ul
          className={cx(
            "grid min-w-0 flex-1 grid-cols-2 gap-2 lg:gap-2.5",
            columns === 5 ? "sm:grid-cols-3 lg:grid-cols-5" : "sm:grid-cols-3",
          )}
        >
          {tiles.map(([t, n]) => (
            <li key={t} className="rounded-[14px] bg-white px-3.5 py-3.5 text-[12.5px] leading-4 text-muted shadow-1">
              <b className="mb-0.5 block text-[14.5px] leading-[18px] font-semibold text-text">{t}</b>
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── Offres ───────────────────────────────────────────────────

export function OfferCard({
  name,
  badge,
  forWho,
  price,
  notes,
  items,
  main = false,
  small = false,
  className,
}: {
  name: string;
  badge?: string;
  forWho: string;
  price: string;
  notes: [string, string];
  items: string[];
  /** Carte à filet bleu. */
  main?: boolean;
  /** Mobile : 2 cartes côte à côte, plus serrées. */
  small?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "e min-w-0 rounded-[24px] border-2 p-[22px] lg:p-8",
        main ? "border-atlantic bg-white shadow-2" : "border-soft bg-soft",
        small && "max-sm:p-4",
        className,
      )}
      data-t=".95,.7"
    >
      <h3 className="flex items-center gap-2.5 text-[22px] leading-7 font-semibold text-text">
        {name}
        {badge && <span className="rounded-pill bg-atlantic px-2.5 py-1 text-[12px] leading-[14px] font-medium text-white">{badge}</span>}
      </h3>
      <p className="mt-2.5 text-[14.5px] leading-5 text-muted">{forWho}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-b border-line pb-4">
        <span className={cx("text-[40px] leading-[52px] font-medium tracking-[-0.02em] whitespace-nowrap text-text lg:text-[44px]", small && "max-sm:text-[34px] max-sm:leading-[42px]")}>{price}</span>{" "}
        <span className="text-[13px] leading-4 text-slate">
          {notes[0]} <span className="block text-muted">{notes[1]}</span>
        </span>
      </p>
      <ul className="mt-3.5 flex flex-col gap-3.5">
        {items.map((t) => (
          <li key={t} className={cx("flex gap-2.5 text-[15px] leading-5 text-text", small && "max-sm:gap-1.5 max-sm:text-[14px]")}>
            <Tick className="!text-atlantic" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Fil d'Ariane des 2 pages. « Solutions » n'a pas de page : texte sans lien. */
export const crumbsSolution = (name: string, short?: string): BreadcrumbItem[] => [
  { name: "Accueil", href: ROUTES.home },
  { name: "Solutions", plain: true },
  { name, short },
];
