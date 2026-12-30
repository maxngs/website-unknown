// ============================================================
// Briques des comparatifs (Figma 462:11, 482:3891). Composants serveur.
// ============================================================
import type { ReactNode } from "react";
import { Breadcrumb, type BreadcrumbItem, type CardLink } from "../blocks";
import { Button, cx, Eyebrow, Halo } from "../ui";
import { Avatar, Halos, HeroButtons, PillEyebrow } from "../produit/ui";
import { ROUTES } from "@/lib/site/navigation";

/** Date du relevé des faits, écrite dans les 2 pages. */
export const RELEVE = { iso: "2026-12-22", text: "22 décembre 2026" };

export const crumbsComparer = (name: string, short?: string): BreadcrumbItem[] => [
  { name: "Accueil", href: ROUTES.home },
  { name: "Comparer", plain: true },
  { name, short },
];

export const CARTE_ATS: CardLink = {
  title: "Qu'est-ce qu'un ATS\u00a0?",
  text: "La définition, dans notre glossaire.",
  href: `${ROUTES.glossaire}/ats-applicant-tracking-system`,
  cta: "Lire la définition",
};

export function CompareHero({
  crumbs,
  eyebrow,
  title,
  lead,
  secondary,
  minutes,
}: {
  crumbs: BreadcrumbItem[];
  eyebrow: string;
  title: ReactNode;
  lead: string;
  secondary: { label: string; href: string };
  /** Temps de lecture. */
  minutes: number;
}) {
  return (
    <section className="relative pt-7 pb-10 lg:pt-[86px] lg:pb-24">
      <Halos>
        <Halo color="sky" size={560} className="top-[300px] left-[30%] lg:top-[40px] lg:left-[calc(50%-560px)]" />
        <Halo color="peach" size={540} className="top-[420px] left-[-260px] lg:top-[90px] lg:left-[calc(50%+40px)]" />
      </Halos>
      <div className="wrap relative z-[1] flex flex-col lg:items-center lg:text-center">
        <Breadcrumb items={crumbs} />
        <h1 className="mt-3 max-w-[1080px] text-[38px] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-text max-[359px]:text-[33px] md:text-[48px] lg:mt-5 lg:text-[64px] lg:leading-[1.05]">
          <PillEyebrow className="lg:mx-auto">{eyebrow}</PillEyebrow> {title}
        </h1>
        <p className="mt-4 max-w-[760px] text-[16px] leading-6 text-slate lg:mt-6 lg:text-[19px] lg:leading-[30px]">{lead}</p>
        <HeroButtons secondary={secondary} className="mt-5 lg:mt-6 lg:justify-center" />
        <div className="mt-4 flex items-center gap-2.5 lg:mt-6">
          <Avatar who="maxime-nogues" size={32} />
          <p className="text-[14px] leading-[19px] text-muted lg:text-[15px]">
            <span className="font-medium text-text max-lg:block">Par Maxime Noguès, fondateur et CTO de Hiry</span>{" "}
            <span aria-hidden="true" className="px-1.5 max-lg:hidden">·</span>
            <time dateTime={RELEVE.iso}>Mis à jour le {RELEVE.text}</time>{" "}
            <span aria-hidden="true" className="lg:px-1.5">·</span> {minutes} min de lecture
          </p>
        </div>
      </div>
    </section>
  );
}

/** Surtitre, H2 et phrase : à gauche en mobile, centrés en desktop. */
export function CenterHead({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: ReactNode }) {
  return (
    <div className="e flex flex-col lg:items-center lg:text-center" data-t=".95,.7">
      <Eyebrow className="max-lg:text-[12px]">{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-2.5 text-[28px] leading-[1.18] font-medium tracking-[-0.015em] text-text lg:mt-4 lg:text-[40px]">
        {title}
      </h2>
      {intro && <p className="mt-2.5 text-[15px] leading-6 text-muted lg:mt-3 lg:text-[17px]">{intro}</p>}
    </div>
  );
}

/** Titre à gauche, liste numérotée à droite (Méthode, 5 questions). */
export function NumberedSection({
  id,
  eyebrow,
  title,
  text,
  aside,
  items,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text?: string;
  /** Encadré sous le titre (sous la liste en mobile). */
  aside?: ReactNode;
  items: { title?: string; text: string }[];
  className?: string;
}) {
  return (
    <section className={cx("wrap", className)} aria-labelledby={id}>
      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-[400px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-y-4">
        <div className="e" data-t=".95,.7">
          <Eyebrow className="max-lg:text-[12px]">{eyebrow}</Eyebrow>
          <h2 id={id} className="mt-2.5 text-[28px] leading-[1.18] font-medium tracking-[-0.015em] text-text lg:mt-3.5 lg:text-[40px] lg:leading-[46px]">
            {title}
          </h2>
          {text && <p className="mt-3 text-[16px] leading-[26px] text-muted">{text}</p>}
        </div>
        <ol className="e rounded-[20px] bg-soft px-5 lg:row-span-2 lg:px-8" data-t=".95,.7">
          {items.map((it, i) => (
            <li key={it.text} className={cx("flex gap-4 py-6", i > 0 && "border-t border-line")}>
              <span aria-hidden="true" className="mt-0.5 font-mono text-[12.5px] leading-5 font-medium text-atlantic">
                0{i + 1}
              </span>
              <div className="min-w-0">
                {it.title && <h3 className="mb-1 text-[17px] leading-6 font-medium text-text">{it.title}</h3>}
                <p className={cx("text-[15.5px]", it.title ? "leading-6 text-muted" : "leading-[25px] text-text")}>{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {aside}
      </div>
    </section>
  );
}

export function LinkRow({ links }: { links: { label: string; href: string }[] }) {
  return (
    <p className="mt-5 flex flex-col items-start gap-x-8 sm:flex-row lg:justify-center">
      {links.map((l) => (
        <Button key={l.href} href={l.href} variant="link" className="text-[16px]">
          {l.label}
        </Button>
      ))}
    </p>
  );
}
