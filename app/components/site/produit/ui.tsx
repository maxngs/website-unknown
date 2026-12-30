// ============================================================
// Briques communes des pages Produit (hub, fonctionnalités, comment ça
// marche). Mesures relevées dans les maquettes validées (Figma 401:4,
// 409:4, 416:4, 421:4). Composants serveur.
// ============================================================
import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem, type CardLink } from "../blocks";
import { Button, cx, Halo, SmartLink } from "../ui";
import { ROUTES } from "@/lib/site/navigation";

/** Les cartes « À découvrir aussi » du silo, textes des fiches. */
export const DISCOVER = {
  profil: { title: "Profil à 360° et Hiron", text: "L'échange qui construit le profil.", href: ROUTES.profil360 },
  redaction: { title: "Rédaction d'offre et multidiffusion", text: "Une offre claire, diffusée en un clic.", href: ROUTES.redaction },
  matching: { title: "Matching prédictif", text: "Les compatibles d'abord, avec un score expliqué.", href: ROUTES.matching },
  suivi: { title: "Suivi des candidatures", text: "Chaque recrutement, à chaque étape.", href: ROUTES.suivi },
  veille: { title: "Veille de profils", text: "Votre vivier travaille pour vous.", href: ROUTES.veille },
  conformite: { title: "Conformité", text: "RGPD, conçu pour l'AI Act, décision humaine.", href: ROUTES.conformite },
} satisfies Record<string, CardLink>;

/** CTA final commun aux pages Produit. */
export const CTA_PRODUIT = {
  title: "Voyez Hiry sur vos postes, en 30 minutes.",
  text: "Nous partons de vos besoins, puis nous vous montrons la plateforme.",
  checks: [
    "Vos postes à pourvoir",
    "La compréhension de vos besoins",
    "Un score expliqué, dimension par dimension",
    "Le démarrage en 1 à 2 semaines",
  ],
};

export type Person =
  | "camille-r" | "julien-m" | "sarah-k" | "tom-d" | "lina-m" | "anais-b"
  | "hugo-p" | "nora-s" | "lea-b" | "marc" | "hugo-t" | "lea-m"
  | "ines-b" | "thomas-l" | "kevin-d" | "lucie-m" | "ahmed-b" | "sofia-p" | "maxime-nogues";

/** Photo ronde d'une personne fictive. Décorative : le nom est écrit à côté. */
export function Avatar({ who, size, className }: { who: Person; size: number; className?: string }) {
  return (
    <Image
      src={`/images/personnes/${who}-256.webp`}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className={cx("shrink-0 rounded-full object-cover", className)}
    />
  );
}

/** Coche décorative. */
export function Tick({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cx("text-positive", className)}>
      ✓
    </span>
  );
}

const TONES = {
  sky: "bg-sky-pale text-atlantic",
  violet: "bg-lilac text-violet",
  warm: "bg-warm-bg text-warm",
  accent: "bg-accent text-atlantic",
  rose: "bg-rose-bg text-rose",
  soft: "bg-soft text-muted",
  plain: "bg-soft text-text",
  positive: "bg-positive-bg text-positive",
  white: "bg-white text-atlantic",
} as const;
export type Tone = keyof typeof TONES;

/** Pastille des aperçus et des listes de canaux. */
export function Pill({ tone = "sky", className, children }: { tone?: Tone; className?: string; children: ReactNode }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-pill px-2.5 py-[5px] text-[12px] leading-[15px] font-medium",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Score en pastille : vert à partir de 70 %. */
export function Score({ value, className }: { value: number; className?: string }) {
  return (
    <Pill tone={value >= 70 ? "positive" : "soft"} className={cx("shrink-0 !px-2 !py-1 whitespace-nowrap", className)}>
      <b className="font-semibold">{value}&nbsp;%</b>
    </Pill>
  );
}

/**
 * Halos d'un hero : coupés aux bords gauche et droit de la page seulement,
 * jamais en bas (la section suivante passe au-dessus).
 */
export function Halos({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 [overflow-x:clip]">
      {children}
    </div>
  );
}

// ── Hero léger : texte à gauche, capture à droite ────────────

export function LightHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  compact = false,
}: {
  crumbs: BreadcrumbItem[];
  /** Mot-clé de la page, dans le H1 (fiche, « SEO »). */
  eyebrow: string;
  title: ReactNode;
  lead: string;
  /** Capture produit. */
  children: ReactNode;
  /** Titre en 54 px et texte sur 480 px (Suivi, Veille). */
  compact?: boolean;
}) {
  return (
    <section className="relative pt-7 pb-12 xl:pt-[72px] xl:pb-24">
      <Halos>
        <Halo color="sky" size={520} className="top-[420px] left-[20%] xl:top-[10px] xl:left-[calc(50%+40px)]" />
        <Halo color="peach" size={420} className="top-[700px] left-[-180px] xl:top-[260px] xl:left-[calc(50%+260px)]" />
      </Halos>
      <div className="wrap relative z-[1] flex flex-col gap-7 xl:flex-row xl:items-center xl:gap-14">
        <div className={cx("w-full max-w-[640px] xl:shrink-0", compact ? "xl:w-[480px]" : "xl:w-[500px]")}>
          <Breadcrumb items={crumbs} />
          <h1
            className={cx(
              "mt-3 text-[38px] leading-[1.06] font-medium tracking-[-0.025em] text-text md:text-[48px] xl:mt-[22px] xl:leading-[1.04]",
              compact ? "xl:text-[54px]" : "xl:text-[58px]",
            )}
          >
            <PillEyebrow>{eyebrow}</PillEyebrow> {title}
          </h1>
          <p className="mt-4 text-[16px] leading-6 text-slate lg:text-[18px] lg:leading-[29px] xl:mt-[22px]">{lead}</p>
          <HeroButtons secondary={{ label: "Voir comment ça marche", href: ROUTES.commentCaMarche }} className="mt-5 xl:mt-[22px]" />
        </div>
        <div className="w-full min-w-0 max-xl:max-w-[720px] xl:flex-1">{children}</div>
      </div>
    </section>
  );
}

/** Surtitre en pastille, à l'intérieur du H1. */
export function PillEyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "mb-4 block w-fit rounded-pill border border-sky bg-sky-pale px-3 py-[5px] font-mono text-[11.5px] leading-4 font-medium tracking-[0.07em] text-atlantic uppercase xl:mb-[22px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function HeroButtons({
  secondary,
  className,
}: {
  secondary: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={cx("flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3", className)}>
      <Button href={ROUTES.demo} className="text-[16px]">
        Réserver une démo
      </Button>
      <Button href={secondary.href} variant="quiet" className="text-[16px] text-text">
        {secondary.label}
      </Button>
    </div>
  );
}

// ── Capture produit ──────────────────────────────────────────

/** Fenêtre du hero : barre de titre grise, corps blanc. */
export function Capture({
  title,
  badge,
  label,
  children,
}: {
  title: ReactNode;
  badge: string;
  /** Nom lu par les lecteurs d'écran (« Exemple fictif : … »). */
  label: string;
  children: ReactNode;
}) {
  return (
    <figure aria-label={label} className="overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_24px_60px_rgb(15_46_77/0.1)]">
      <div className="flex items-center justify-between gap-3 bg-soft px-[18px] py-2.5">
        <p className="min-w-0 text-[13.5px] leading-5 font-semibold text-text">{title}</p>
        <Pill tone="white" className="shrink-0 !text-[11.5px] !text-muted">
          {badge}
        </Pill>
      </div>
      {children}
    </figure>
  );
}

// ── Titre de section ─────────────────────────────────────────

export function SectionHead({
  eyebrow,
  title,
  id,
  className,
}: {
  eyebrow: string;
  title: string;
  id: string;
  className?: string;
}) {
  return (
    <div className={cx("e", className)} data-t=".95,.7">
      <p className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.08em] text-atlantic uppercase">{eyebrow}</p>
      <h2
        id={id}
        className="mt-2.5 text-[31px] leading-[1.08] font-medium tracking-[-0.02em] text-text lg:mt-3 lg:text-[44px] lg:leading-[1.2]"
      >
        {title}
      </h2>
    </div>
  );
}

// ── Bento : 3 cartes par rangée, même structure ──────────────

export interface BentoCard {
  eyebrow: string;
  title: string;
  text: string;
  /** Fond de l'aperçu. */
  tone: "sky" | "soft" | "lilac";
  preview: ReactNode;
  /** Hub : lien « Découvrir → », ou « Bientôt disponible » sans lien. */
  href?: string;
  soon?: boolean;
}

const PREVIEW_BG = { sky: "bg-sky-pale", soft: "bg-soft", lilac: "bg-lilac" };

export function Bento({ cards }: { cards: BentoCard[] }) {
  return (
    <ul className="mt-7 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
      {cards.map((c) => (
        <li
          key={c.title}
          className={cx(
            "e relative flex min-w-0 flex-col gap-3 rounded-[24px] border border-line bg-white p-[22px] shadow-[0_6px_16px_rgb(15_46_77/0.08)] lg:p-7",
            c.href && "transition-colors hover:border-atlantic",
          )}
          data-t=".95,.7"
        >
          <p className="font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.08em] text-atlantic uppercase">
            {c.eyebrow}
          </p>
          <h3 className="text-[19px] leading-[29px] font-semibold text-text lg:min-h-[54px] lg:text-[21px] lg:leading-[27px]">
            {c.title}
          </h3>
          <p className="text-[15px] leading-[23px] text-slate lg:min-h-[69px]">{c.text}</p>
          {/* Aperçu fictif : il illustre le texte de la carte. */}
          <div
            aria-hidden="true"
            className={cx(
              "mt-auto flex h-[224px] shrink-0 flex-col justify-center overflow-hidden rounded-[16px] p-3 min-[360px]:p-4",
              PREVIEW_BG[c.tone],
            )}
          >
            {c.preview}
          </div>
          {c.href && (
            <SmartLink
              href={c.href}
              className="w-fit text-[15px] leading-5 font-medium text-atlantic after:absolute after:inset-0 after:rounded-[24px] hover:underline"
            >
              Découvrir <span className="sr-only">{c.title}</span>
              <span aria-hidden="true">→</span>
            </SmartLink>
          )}
          {c.soon && <p className="text-[15px] leading-5 font-medium text-muted">Bientôt disponible</p>}
        </li>
      ))}
    </ul>
  );
}

/** Petite fenêtre blanche d'un aperçu. */
export function Mini({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("w-full rounded-[12px] bg-white shadow-[0_6px_16px_rgb(15_46_77/0.08)]", className)}>
      {children}
    </div>
  );
}

/** Ligne de texte factice. */
export function Bar({ w, className }: { w: string; className?: string }) {
  return <span className={cx("block h-1.5 rounded-[3px] bg-[#e3e5f0]", className)} style={{ width: w }} />;
}

// ── Bandeau dégradé (section 4 des pages légères, « Inclus ») ──

export function GradientBand({
  id,
  eyebrow,
  title,
  text,
  children,
  align = "center",
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: ReactNode;
  children: ReactNode;
  align?: "center" | "start";
}) {
  return (
    <section className="wrap" aria-labelledby={id}>
      <div
        className={cx(
          "e flex flex-col gap-7 rounded-[28px] bg-[linear-gradient(90deg,#f0fbff,#fff2e9)] p-[22px] lg:flex-row lg:gap-12 lg:p-12",
          align === "center" && "lg:items-center",
        )}
        data-t=".95,.7"
      >
        <div className="lg:w-[36%] lg:max-w-[400px] lg:shrink-0">
          <p className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.08em] text-atlantic uppercase">{eyebrow}</p>
          <h2 id={id} className="mt-3 text-[25px] leading-[29px] font-medium tracking-[-0.015em] text-text lg:mt-3.5 lg:text-[34px] lg:leading-10">
            {title}
          </h2>
          <div className="mt-3 flex flex-col gap-3 text-[16px] leading-6 text-slate lg:mt-4 lg:gap-3.5">{text}</div>
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </section>
  );
}

export interface PillGroup {
  title: string;
  note: string;
  tone: Tone;
  items: string[];
  foot?: string;
}

/** Cartes de pastilles du bandeau (canaux, modèles, types de postes). */
export function PillGroups({ groups }: { groups: PillGroup[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {groups.map((g) => (
        <li key={g.title} className="rounded-[18px] bg-white p-4 shadow-[0_6px_16px_rgb(15_46_77/0.08)] lg:px-[22px] lg:py-5">
          <h3 className="flex flex-col text-[16px] leading-[22px] font-semibold text-text sm:flex-row sm:items-baseline sm:gap-2.5">
            {g.title}
            <span className="text-[13px] leading-5 font-normal text-muted">{g.note}</span>
          </h3>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {g.items.map((i) => (
              <li key={i}>
                <Pill tone={/bientôt|en cours/.test(i) ? "soft" : g.tone} className="!text-[13px] !leading-4">
                  {i}
                </Pill>
              </li>
            ))}
          </ul>
          {g.foot && <p className="mt-3 text-[13px] leading-4 text-muted">{g.foot}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Liste cochée, filets entre les lignes. */
export function CheckList({ items, dense = false }: { items: string[]; dense?: boolean }) {
  return (
    <ul>
      {items.map((t, i) => (
        <li
          key={t}
          className={cx(
            "flex items-center gap-3.5 text-text",
            dense ? "gap-3 py-3 text-[15px] leading-[21px]" : "py-3.5 text-[16px] leading-[23px]",
            i > 0 && "border-t border-[#dfe5f0]",
          )}
        >
          <span
            aria-hidden="true"
            className={cx(
              "grid size-6 shrink-0 place-items-center rounded-full text-[13px] text-atlantic",
              dense ? "bg-sky-pale" : "bg-white",
            )}
          >
            ✓
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}
