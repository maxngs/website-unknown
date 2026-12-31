// ============================================================
// Conformité (refonte/pages/conformite.md ; Figma 283:4709 desktop,
// 283:5228 mobile). « Conçu pour l'AI Act », jamais « certifié ».
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import EuStars from "@/app/components/site/EuStars";
import { Breadcrumb, CtaFinal, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx, Halo } from "@/app/components/site/ui";
import { Avatar, Halos, Pill, Tick, type Tone } from "@/app/components/site/produit/ui";
import { DotEyebrow, RichHead } from "@/app/components/site/produit/rich";
import { ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "AI Act et recrutement\u00a0: la conformité de l'ATS Hiry";
const DESCRIPTION =
  "Hiry, l'ATS IA-native, est conçu pour l'AI Act\u00a0: décision humaine, score expliqué, étapes tracées, données hébergées dans l'UE, aucune émotion analysée.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.conformite });

/** Page régénérée chaque jour : la pastille « Aujourd'hui » reste juste. */
export const revalidate = 86400;

const FAQ: FaqEntry[] = [
  {
    question: "Hiry respecte-t-il l'AI Act\u00a0?",
    answer:
      "Le recrutement fait partie des usages à haut risque de l'AI Act. Les obligations de ces systèmes s'appliquent à partir du 2 décembre 2027. Hiry est conçu pour ce cadre dès le premier jour\u00a0: décision humaine, score expliqué, étapes tracées, aucune reconnaissance des émotions.",
  },
  {
    question: "Hiry analyse-t-il les émotions des candidats\u00a0?",
    answer:
      "Non. Hiry ne fait aucune reconnaissance des émotions et n'analyse jamais le ton de la voix. Cette pratique est interdite en recrutement depuis le 2 février 2025.",
  },
  {
    question: "Qui prend la décision\u00a0?",
    answer:
      "Toujours une personne de votre équipe. L'IA propose, le recruteur choisit. Toutes les candidatures restent consultables, et chaque étape est tracée.",
  },
  { question: "Où sont hébergées les données\u00a0?", answer: "Dans l'Union européenne." },
  {
    question: "Le recruteur voit-il l'enregistrement de l'échange avec Hiron\u00a0?",
    answer:
      "Non. Il voit le profil à 360° validé par le candidat et le matching, jamais l'enregistrement ni la transcription.",
  },
  {
    question: "Sur quoi porte l'analyse\u00a0?",
    answer:
      "Sur ce que le candidat dit pendant l'échange, son CV, son profil LinkedIn et ses centres d'intérêt. Jamais l'âge, le genre, l'origine ni la photo.",
  },
  {
    question: "Le candidat peut-il modifier son profil\u00a0?",
    answer:
      "Oui. Il valide son profil, peut corriger ou masquer chaque élément, et choisit si ses passions sont visibles.",
  },
  {
    question: "Puis-je exporter mes données\u00a0?",
    answer: "Oui, à tout moment. Vos offres et candidatures existantes sont aussi reprises au démarrage.",
  },
];

const MONO = "font-mono text-[10.5px] leading-[14px] font-medium tracking-[0.03em] uppercase";

// ── Hero : journal de la candidature ─────────────────────────

const JOURNAL = [
  { time: "09:12", dot: "border-positive", title: "Consentement donné par la candidate" },
  { time: "09:13", dot: "border-violet", title: "Échange avec Hiron, l'IA de Hiry", note: "14 min, à l'oral" },
  { time: "09:28", dot: "border-positive", title: "Profil à 360° validé par la candidate", note: "1 élément modifié" },
  { time: "09:28", dot: "border-culture", title: "Score de compatibilité\u00a0: 87\u00a0%", note: "expliqué sur 12 dimensions" },
];

const BADGE =
  "flex items-center gap-2 rounded-pill bg-white py-[7px] pr-[15px] pl-2.5 text-[13px] leading-[17px] font-medium whitespace-nowrap text-text shadow-[0_10px_28px_rgb(14_26_36/0.12)] xl:absolute xl:z-[2]";

function Journal() {
  return (
    <div className="relative w-full max-w-[500px] xl:mr-5 xl:shrink-0">
      <figure
        aria-label="Exemple fictif : le journal de la candidature de Camille R."
        className="rounded-[24px] border border-line bg-white px-[18px] pt-5 pb-5 shadow-[0_30px_70px_rgb(14_26_36/0.1)] sm:p-6"
      >
        <div className="flex items-center gap-3">
          <Avatar who="camille-r" size={40} />
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-5 font-semibold text-text">Camille R. · Commerciale B2B</p>
            <p className={cx(MONO, "text-faint")}>Journal de la candidature</p>
          </div>
          <span className="shrink-0 rounded-pill bg-soft px-2.5 py-[3px] text-[12px] leading-[15px] font-medium text-muted max-sm:hidden">
            Exemple fictif
          </span>
        </div>
        <ol className="mt-4">
          {JOURNAL.map((j) => (
            <li key={j.title} className="flex min-h-[50px] gap-3 sm:gap-[15px]">
              <span className="w-9 shrink-0 pt-0.5 font-mono text-[12px] leading-[15px] font-medium text-faint">{j.time}</span>
              <span aria-hidden="true" className="flex w-3 shrink-0 flex-col items-center">
                <span className={cx("mt-[3px] size-3 shrink-0 rounded-full border-[3px] bg-white", j.dot)} />
                <span className="w-0.5 flex-1 bg-line" />
              </span>
              <span className="pb-2">
                <span className="block text-[14.5px] leading-[19px] font-medium text-text">{j.title}</span>
                {j.note && <span className="block text-[12.5px] leading-[18px] text-muted">{j.note}</span>}
              </span>
            </li>
          ))}
          <li className="mt-1 flex items-start gap-3 rounded-[14px] bg-accent px-3 py-2.5 sm:items-center sm:gap-[15px] sm:px-3.5">
            <span className="w-9 shrink-0 font-mono text-[12px] leading-[15px] font-medium text-muted max-sm:pt-0.5">10:04</span>
            <span aria-hidden="true" className="size-3 shrink-0 rounded-full border-[3px] border-atlantic bg-white max-sm:mt-[3px]" />
            <span className="flex min-w-0 flex-1 flex-col items-start sm:flex-row sm:items-center sm:justify-between">
              <span>
                <span className="block text-[14.5px] leading-[19px] font-semibold text-text">Décision&nbsp;: Présélection</span>
                <span className="block text-[12.5px] leading-[18px] text-muted">par Julie, recruteuse</span>
              </span>
              <span className="rounded-pill bg-atlantic px-[9px] py-[3px] text-[12px] leading-[15px] font-medium text-white max-sm:mt-1">
                Décision humaine
              </span>
            </span>
          </li>
        </ol>
      </figure>
      <ul className="flex flex-wrap gap-2 max-xl:mt-3.5">
        <li className={cx(BADGE, "xl:-top-8 xl:-left-[60px]")}>
          <span aria-hidden="true" className="grid h-4 w-6 place-items-center rounded-[2px] bg-[#003399]">
            <EuStars radius={40} star={9} className="size-3.5" />
          </span>
          Données hébergées dans l&apos;UE
        </li>
        <li className={cx(BADGE, "xl:top-[128px] xl:-right-[23px]")}>
          <span aria-hidden="true" className="grid size-[22px] place-items-center rounded-full bg-positive-bg text-[12px] text-positive">
            ✓
          </span>
          RGPD
        </li>
        {/* Plus bas que dans la maquette, où il cachait l'heure « 10:04 ». */}
        <li className={cx(BADGE, "xl:-bottom-[26px] xl:-left-[64px]")}>
          <span aria-hidden="true" className="grid size-[22px] place-items-center rounded-full bg-accent text-[12px] font-semibold text-atlantic">
            §
          </span>
          AI Act · 2 déc. 2027
        </li>
        <li className={cx(BADGE, "xl:-right-[30px] xl:-bottom-[50px]")}>
          <span aria-hidden="true" className="grid size-[22px] place-items-center rounded-full bg-rose-bg text-[14px] text-rose">
            ×
          </span>
          Aucune émotion analysée
        </li>
      </ul>
    </div>
  );
}

// ── Contrôle humain : 4 cartes ───────────────────────────────

const FAMILLES: [string, Tone, string][] = [
  ["Compétences", "positive", "text-positive"],
  ["Façon de travailler", "accent", "text-atlantic"],
  ["Logistique", "warm", "text-warm"],
];

const CONTROLES: { eyebrow: string; title: string; text: ReactNode; preview: ReactNode }[] = [
  {
    eyebrow: "Décision humaine",
    title: "Vous décidez.",
    text: "Chaque décision est prise par une personne de votre équipe\u00a0: présélection, entretien, refus. Hiry ne refuse aucun candidat à votre place.",
    preview: (
      <>
        <p className="flex items-center gap-2.5 text-[13.5px] leading-[17px] font-medium text-text">
          <Avatar who="camille-r" size={30} />
          Camille R. · 87&nbsp;%
        </p>
        <p className="mt-2.5 flex gap-2 text-[12.5px] leading-[15px] font-medium">
          <span className="rounded-pill bg-atlantic px-3 py-[7px] text-white">Présélectionner</span>
          <span className="rounded-pill border border-line bg-white px-3 py-[7px] text-muted">Refuser</span>
        </p>
        <p className="mt-2.5 text-[12.5px] leading-4 font-medium text-positive">
          <Tick /> Décision prise par Julie
        </p>
      </>
    ),
  },
  {
    eyebrow: "Score expliqué",
    title: "Chaque score s'explique.",
    text: "Chaque score de compatibilité est expliqué, famille par famille. Un score n'est pas une probabilité de réussite du recrutement.",
    preview: (
      <>
        <p className="flex items-center gap-2.5 text-[13.5px] leading-[17px] font-medium text-text">
          <span className="relative grid size-11 shrink-0 place-items-center">
            <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90 text-positive" fill="none" strokeWidth="5">
              <circle cx="22" cy="22" r="19.5" stroke="var(--color-line)" />
              <circle cx="22" cy="22" r="19.5" stroke="currentColor" strokeDasharray="106.6 122.5" />
            </svg>
            <span className="relative text-[13px]">87</span>
          </span>
          Pourquoi 87&nbsp;%&nbsp;?
        </p>
        <ul className="mt-2 flex flex-col gap-2">
          {FAMILLES.map(([n, tone, color]) => (
            <li key={n} className="flex items-center gap-2 text-[14px] leading-5">
              <Pill tone={tone} className="!px-[9px] !py-[2.5px] !text-[12.5px]">
                {n}
              </Pill>
              <span className={color}>✓</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    eyebrow: "Étapes tracées",
    title: "Tout est tracé.",
    text: "Chaque étape du recrutement est tracée\u00a0: qui a fait quoi, et quand.",
    preview: (
      <ul className="flex flex-col gap-2 text-[13px] leading-4 font-medium text-text">
        {[["09:28", "Profil validé"], ["09:28", "Score calculé"], ["10:04", "Présélection · Julie"]].map(([h, t]) => (
          <li key={t} className="flex gap-2.5">
            <span className="font-mono text-[11.5px] text-muted">{h}</span>
            {t}
          </li>
        ))}
      </ul>
    ),
  },
  {
    eyebrow: "Rien n'est caché",
    title: "Tout reste consultable.",
    text: "Les candidats compatibles à plus de 70\u00a0% arrivent en tête. Vous réglez ce seuil, et toutes les candidatures restent consultables.",
    preview: (
      <>
        <p className="flex justify-between text-[13px] leading-4 text-muted">
          Seuil d&apos;affichage
          <span className="font-mono text-[12.5px] font-medium text-atlantic">70&nbsp;%</span>
        </p>
        <span className="relative mt-3 mb-3 block h-1.5 rounded-[3px] bg-line">
          <span className="block h-full w-[70%] rounded-[3px] bg-[linear-gradient(90deg,var(--color-sky),var(--color-atlantic))]" />
          <span className="absolute top-1/2 left-[70%] size-[18px] -translate-1/2 rounded-full border-4 border-atlantic bg-white" />
        </span>
        <p className="text-[12.5px] leading-4 font-medium text-positive xl:-mr-1.5 xl:text-[11.5px] xl:whitespace-nowrap">42 candidatures · toutes consultables</p>
      </>
    ),
  },
];

// ── AI Act, date par date ────────────────────────────────────

const DATES = [
  {
    iso: "2024-08-01",
    date: "1er août 2024",
    short: "1er août 2024",
    title: "Entrée en vigueur",
    law: "Entrée en vigueur du règlement (UE)\u00a02024/1689.",
    hiry: "Hiry est conçu pour ce cadre dès le premier jour.",
  },
  {
    iso: "2025-02-02",
    date: "2 février 2025",
    short: "2 févr. 2025",
    title: "Pratiques interdites",
    law: "Interdiction de certaines pratiques, dont la reconnaissance des émotions sur le lieu de travail (article\u00a05).",
    hiry: "Aucune reconnaissance des émotions. Jamais le ton de la voix.",
  },
  {
    iso: "2026-08-02",
    date: "2 août 2026",
    short: "2 août 2026",
    title: "Application générale",
    law: "Application générale du règlement.",
    hiry: "Le candidat sait qu'il échange avec Hiron, l'IA de Hiry, et donne son consentement avant l'échange.",
  },
  {
    iso: "2027-12-02",
    date: "2 décembre 2027",
    short: "2 déc. 2027",
    title: "Haut risque, dont le recrutement",
    law: "Obligations des systèmes à haut risque de l'annexe III, dont le recrutement (date fixée par le règlement (UE)\u00a02026/1744).",
    hiry: "Décision humaine, score expliqué, étapes tracées, données hébergées dans l'UE.",
  },
];

const T0 = Date.parse("2024-01-01");
const T1 = Date.parse("2028-07-01");
const pos = (iso: string) => Math.min(100, Math.max(0, ((Date.parse(iso) - T0) / (T1 - T0)) * 100));
/** Un trait par trimestre ; plus long au 1er janvier. */
const QUARTERS = Array.from({ length: 19 }, (_, i) => `${2024 + Math.floor(i / 4)}-${String((i % 4) * 3 + 1).padStart(2, "0")}-01`);

function TodayPill({ className, left }: { className?: string; left?: string }) {
  return (
    <span
      className={cx("flex w-fit items-center gap-1.5 rounded-pill bg-text px-2.5 py-1 text-[12.5px] leading-4 font-medium text-white", className)}
      style={{ left }}
    >
      <span className="size-[7px] rounded-full bg-[#ff5a5a]" />
      Aujourd&apos;hui
    </span>
  );
}

function RegleAiAct({ today }: { today: string }) {
  const now = pos(today);
  return (
    <div aria-hidden="true" className="relative mt-16 h-[106px] max-lg:hidden">
      <span className="absolute inset-x-0 top-[37px] h-1 rounded-[2px] bg-line" />
      <span className="absolute top-[37px] left-0 h-1 rounded-[2px] bg-[linear-gradient(90deg,var(--color-sky),var(--color-atlantic))]" style={{ width: `${now}%` }} />
      {QUARTERS.map((q) => {
        const year = q.endsWith("-01-01");
        return (
          <span key={q} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: `${pos(q)}%`, top: year ? 31 : 34 }}>
            <span className={cx("w-px bg-[#cbd5dc]", year ? "h-4" : "h-2.5")} />
            {year && <span className="mt-[9px] font-mono text-[12.5px] leading-4 text-faint">{q.slice(0, 4)}</span>}
          </span>
        );
      })}
      {DATES.map((d) => {
        const past = d.iso <= today;
        return (
          <span key={d.iso} className="absolute top-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${pos(d.iso)}%` }}>
            <span className={cx("text-[14px] leading-[18px] font-semibold whitespace-nowrap", past ? "text-text" : "text-atlantic")}>{d.short}</span>
            <span className={cx("mt-[13px] size-4 rounded-full", past ? "bg-atlantic" : "border-[3px] border-atlantic bg-white")} />
          </span>
        );
      })}
      <TodayPill className="absolute top-[80px] -translate-x-1/2" left={`${now}%`} />
    </div>
  );
}

function CartesAiAct({ today }: { today: string }) {
  // Position de « Aujourd'hui » dans la frise mobile : avant la prochaine date.
  const next = DATES.findIndex((d) => d.iso > today);
  return (
    <ol className="max-lg:mt-10 lg:mt-7 lg:grid lg:grid-cols-4 lg:gap-5">
      {DATES.map((d, i) => {
        const dark = i === DATES.length - 1;
        const past = d.iso <= today;
        return (
          <li key={d.iso} className="relative max-lg:pb-4 max-lg:pl-[30px] last:max-lg:pb-0 lg:flex">
            {i === next && <TodayPill className="mb-4 lg:hidden" />}
            <span aria-hidden="true" className="absolute inset-y-0 left-0 flex w-[18px] flex-col items-center lg:hidden">
              {i < DATES.length - 1 && (
                <span className={cx("absolute top-2 bottom-[-8px] w-[3px]", DATES[i + 1].iso <= today ? "bg-atlantic" : "bg-[linear-gradient(#0f4b70,#e2e8ed)]")} />
              )}
              {i === next && i > 0 && <span className="absolute top-0 h-11 w-[3px] bg-line" />}
              <span className={cx("relative size-4 rounded-full", i === next && "mt-10", past ? "bg-atlantic" : "border-[3px] border-atlantic bg-white")} />
            </span>
            <div
              className={cx(
                "e w-full min-w-0 rounded-[20px] p-[18px] pt-4 lg:p-[22px]",
                dark
                  ? "bg-[linear-gradient(140deg,#0f4b70_0%,#0b2433_71%)] text-white shadow-[0_20px_50px_rgb(15_75_112/0.2)]"
                  : "border border-line bg-white text-text",
              )}
              data-t=".95,.7"
            >
              <p className={cx("font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.04em] uppercase", dark ? "text-sky" : "text-atlantic")}>
                <time dateTime={d.iso}>{d.date}</time>
              </p>
              <h3 className="mt-2.5 text-[18px] leading-[23px] font-semibold lg:text-[19px]">{d.title}</h3>
              <p className={cx("mt-2.5 text-[14.5px] leading-5", dark ? "text-[#b9cfdc]" : "text-muted")}>{d.law}</p>
              <div className={cx("mt-3 rounded-[14px] px-3.5 py-3", dark ? "bg-white/10" : "bg-accent")}>
                <p className={cx("font-mono text-[10px] leading-[13px] font-medium tracking-[0.04em] uppercase", dark ? "text-sky" : "text-atlantic")}>Ce que fait Hiry</p>
                <p className="mt-1.5 text-[14.5px] leading-5 font-medium">{d.hiry}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// ── Vos données ──────────────────────────────────────────────

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const DONNEES: { title: string; text: string; tone: string; icon: ReactNode }[] = [
  {
    title: "Ce qui est analysé",
    text: "Ce que le candidat dit pendant l'échange, son CV, son profil LinkedIn et ses centres d'intérêt. Jamais ses émotions ni le ton de sa voix.",
    tone: "bg-accent text-atlantic",
    icon: (
      <>
        <circle cx="8" cy="8" r="6" />
        <circle cx="8" cy="8" r="2.6" />
      </>
    ),
  },
  {
    title: "Ce qui n'est jamais pris en compte",
    text: "L'âge, le genre, l'origine et la photo.",
    tone: "bg-rose-bg text-rose",
    icon: <path d="M3 3l10 10M13 3L3 13" />,
  },
  {
    title: "L'échange reste privé",
    text: "Le recruteur voit le profil à 360° validé par le candidat et le matching, jamais l'enregistrement ni la transcription.",
    tone: "bg-lilac text-violet",
    icon: <path d="M4 7h8v6H4zM5.5 7V5a2.5 2.5 0 015 0v2" />,
  },
  {
    title: "Vos données restent les vôtres",
    text: "Vous pouvez les exporter à tout moment. Hiry n'entraîne pas ses propres modèles d'IA.",
    tone: "bg-positive-bg text-positive",
    icon: <path d="M8 2v8M5 7l3 3 3-3M3 13.5h10" />,
  },
];

// ── Droits du candidat ───────────────────────────────────────

const DROITS = [
  "Il donne son consentement avant l'échange avec Hiron.",
  "Il valide son profil à 360° avant qu'il soit visible.",
  "Il peut corriger chaque élément\u00a0; la correction est signalée «\u00a0modifié manuellement par le candidat\u00a0».",
  "Il peut masquer chaque élément.",
  "Ses passions ne sont montrées aux recruteurs que s'il le choisit.",
  "Son employeur actuel ne voit jamais son profil.",
  "Certaines informations restent visibles par lui seul, comme ce qu'il ne veut plus\u00a0: elles servent à lui éviter les postes qui ne lui conviendraient pas.",
  "Sa rémunération sert à filtrer les offres, jamais à le classer.",
];

const RUBRIQUES: { name: string; on: boolean; edited?: boolean }[] = [
  { name: "Qui tu es", on: true },
  { name: "Ce que tu as accompli", on: true, edited: true },
  { name: "Tes compétences", on: true },
  { name: "Comment tu travailles", on: true },
  { name: "Tes passions", on: false },
];

/** Écran d'un profil junior : tutoiement, exception validée (fiche, § 6). */
function Telephone() {
  return (
    <figure
      aria-label="Exemple fictif : l'écran où le candidat choisit ce que les recruteurs voient de son profil"
      className="w-full max-w-[320px] rounded-[40px] border-8 border-text bg-white px-[18px] pt-[22px] pb-[22px] shadow-[0_30px_70px_rgb(14_26_36/0.18)]"
    >
      <span aria-hidden="true" className="block h-2 w-[90px] rounded-pill bg-line" />
      <div className="mt-3 flex items-center gap-2.5">
        <Avatar who="camille-r" size={36} />
        <div>
          <p className="text-[15px] leading-5 font-semibold text-text">Ton profil à 360°</p>
          <p className="text-[12px] leading-[14px] text-muted">Visible par les recruteurs</p>
        </div>
      </div>
      <ul className="mt-3 flex flex-col gap-3">
        {RUBRIQUES.map((r) => (
          <li key={r.name} className="flex min-h-10 items-center justify-between gap-3 rounded-[12px] bg-soft px-3 py-2">
            <span className={cx("text-[13.5px] leading-[18px] font-medium", r.on ? "text-text" : "text-muted")}>
              {r.name}
              {r.edited && (
                <span className="mt-0.5 block w-fit rounded-pill bg-gold-bg px-[9px] py-0.5 text-[12px] leading-4 text-gold">Modifié manuellement</span>
              )}
            </span>
            <span className={cx("flex h-5 w-[34px] shrink-0 items-center rounded-pill p-0.5", r.on ? "justify-end bg-positive" : "bg-[#d5dde3]")}>
              <span className="size-4 rounded-full bg-white" />
              <span className="sr-only">{r.on ? "visible" : "masqué"}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 rounded-[12px] bg-lilac px-3 py-2.5 text-[12.5px] leading-[15px] font-medium text-violet">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-violet" />
        Visible par toi seul&nbsp;: ce que tu ne veux plus
      </p>
      <p className="mt-3 rounded-pill bg-atlantic py-[11px] text-center text-[14px] leading-5 font-medium text-white">Valider mon profil</p>
    </figure>
  );
}

const SOURCE = "hit text-muted underline underline-offset-2 hover:text-atlantic";

export default async function ConformitePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <SiteChrome current={ROUTES.conformite}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.conformite, name: TITLE, description: DESCRIPTION }),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Conformité" }], ROUTES.conformite),
        )}
      />

      {/* 1. Hero */}
      <section className="relative pt-5 pb-14 lg:pt-6 xl:pb-[128px]">
        <Halos>
          <Halo color="sky" size={560} className="top-[60px] left-[-300px] xl:top-[-60px] xl:left-[calc(50%+130px)]" />
          <Halo color="peach" size={480} className="top-[560px] left-[70%] xl:top-[260px] xl:left-[calc(50%+280px)]" />
          <Halo color="sky" size={420} className="top-[230px] left-[calc(50%-860px)] opacity-60 max-xl:hidden" />
        </Halos>
        <div className="wrap relative z-[1]">
          <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Conformité" }]} />
          <div className="mt-6 flex flex-col gap-10 xl:mt-10 xl:flex-row xl:items-center xl:justify-between xl:pt-8">
            <div className="max-w-[640px] min-w-0 xl:w-[560px]">
              <h1 className="text-[40px] leading-[1.06] font-semibold tracking-[-0.03em] text-text max-[359px]:text-[35px] lg:text-[58px]">
                <DotEyebrow>Conformité de l&apos;ATS Hiry&nbsp;: RGPD et AI Act</DotEyebrow> Conçu pour l&apos;AI Act{" "}
                <span className="text-gradient">dès le premier jour.</span>
              </h1>
              <p className="mt-4 text-[16px] leading-[25px] text-muted lg:mt-6 lg:text-[18px] lg:leading-7">
                Avec Hiry, chaque décision reste humaine, chaque score est expliqué et chaque étape est tracée. Les données sont
                hébergées dans l&apos;Union européenne. Voici ce que nous faisons, et ce que nous ne faisons jamais.
              </p>
              <div className="mt-6 flex flex-col gap-x-3.5 gap-y-1 sm:flex-row sm:items-center lg:mt-11">
                <Button href={ROUTES.demo} className="text-[16px]">Réserver une démo</Button>
                <Button href={ROUTES.commentCaMarche} variant="link" className="text-[16px]">Voir comment ça marche</Button>
              </div>
            </div>
            <Journal />
          </div>
        </div>
      </section>

      {/* 2. En bref */}
      <div className="wrap">
        <EnBref tone="accent" question="Hiry respecte-t-il le RGPD et l'AI Act&nbsp;?">
          <p>
            Hiry respecte le RGPD et est conçu pour l&apos;AI Act dès le premier jour. Le recrutement fait partie des usages à haut
            risque de l&apos;AI Act (annexe III)&nbsp;; les obligations de ces systèmes s&apos;appliquent à partir du 2&nbsp;décembre
            2027 (règlement (UE)&nbsp;2026/1744). Avec Hiry, la décision reste humaine, chaque score est expliqué et chaque étape est
            tracée. Hiry ne fait aucune reconnaissance des émotions. Les données sont hébergées dans l&apos;Union européenne. Le candidat consent avant l&apos;échange avec Hiron, valide son profil à 360° et peut corriger ou masquer chaque
            élément.
          </p>
        </EnBref>
      </div>

      {/* 3. Contrôle humain */}
      <section className="bg-fade-soft py-[96px] lg:py-[132px]" aria-labelledby="controle-titre">
        <div className="wrap">
          <RichHead
            eyebrow="Contrôle humain"
            title="L'IA propose, le recruteur choisit."
            intro="Hiry vous aide à trouver les bons profils. Il ne décide jamais à votre place."
            id="controle-titre"
            large
          />
          <ul className="mt-9 grid gap-3.5 md:grid-cols-2 lg:mt-11 lg:gap-5 xl:grid-cols-4">
            {CONTROLES.map((c) => (
              <li key={c.title} className="e flex min-w-0 flex-col rounded-[20px] border border-line bg-white p-[22px]" data-t=".95,.7">
                <p className={cx(MONO, "text-faint")}>{c.eyebrow}</p>
                <h3 className="mt-3 text-[19px] leading-6 font-semibold text-text lg:text-[20px]">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-[21px] text-muted">{c.text}</p>
                {/* Aperçu fictif : il illustre le texte de la carte. */}
                <div aria-hidden="true" className="mt-auto pt-6">
                  <div className="rounded-[16px] bg-soft p-3.5 xl:min-h-[156px]">{c.preview}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. AI Act */}
      <section className="relative py-10 lg:py-[60px]" aria-labelledby="ai-act-titre">
        <Halos>
          <Halo color="sky" size={520} className="top-[-20px] left-[50%] max-lg:hidden" />
          <Halo color="peach" size={440} className="top-[320px] left-[calc(50%+360px)] max-lg:hidden" />
        </Halos>
        <div className="wrap relative z-[1]">
          <RichHead
            eyebrow="AI Act"
            title="Ce que dit l'AI Act, et ce que fait Hiry."
            intro="Le règlement européen sur l'intelligence artificielle classe le recrutement parmi les usages à haut risque. Ses obligations arrivent par étapes."
            id="ai-act-titre"
            large
          />
          <RegleAiAct today={today} />
          <CartesAiAct today={today} />
          <p className="mt-5 text-[13.5px] leading-[21px] text-faint">
            Sources&nbsp;:{" "}
            <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" target="_blank" rel="noopener" className={SOURCE}>
              Règlement (UE)&nbsp;2024/1689 (EUR-Lex)
            </a>{" "}
            ·{" "}
            <a href="https://eur-lex.europa.eu/eli/reg/2026/1744/oj" target="_blank" rel="noopener" className={SOURCE}>
              Règlement (UE)&nbsp;2026/1744 (EUR-Lex)
            </a>
            . Consultés le 9&nbsp;décembre 2026.
          </p>
        </div>
      </section>

      {/* 5. Vos données */}
      <section className="bg-fade-soft py-[96px] lg:py-[132px]" aria-labelledby="donnees-titre">
        <div className="wrap">
          <RichHead eyebrow="Vos données" title="Des données hébergées dans l'Union européenne." id="donnees-titre" large />
          <div className="mt-9 grid gap-3.5 lg:mt-11 lg:gap-5 xl:grid-cols-[390px_minmax(0,1fr)]">
            <div className="e flex flex-col items-center justify-center rounded-[24px] bg-[linear-gradient(150deg,#0f4b70_0%,#0b2433_71%)] px-7 py-9 text-center text-white shadow-[0_20px_50px_rgb(15_75_112/0.18)]" data-t=".95,.7">
              <div className="relative grid size-24 place-items-center lg:size-[132px]">
                <EuStars radius={43} star={6.6} className="absolute inset-0 size-full" />
                <span aria-hidden="true" className="text-[22px] leading-none font-semibold tracking-[0.02em] lg:text-[32px]">UE</span>
              </div>
              <p className="mt-6 max-w-[320px] text-[22px] leading-7 font-semibold lg:mt-8">Données hébergées dans l&apos;Union européenne.</p>
              <p className="mt-5 font-mono text-[13px] leading-4 text-sky">RGPD · conçu pour l&apos;AI Act</p>
            </div>
            <ul className="grid min-w-0 gap-3.5 md:grid-cols-2 lg:gap-5">
              {DONNEES.map((d) => (
                <li key={d.title} className="e rounded-[20px] border border-line bg-white p-[22px]" data-t=".95,.7">
                  <span aria-hidden="true" className={cx("grid size-[34px] place-items-center rounded-[10px]", d.tone)}>
                    <svg viewBox="0 0 16 16" className="size-4" {...STROKE}>
                      {d.icon}
                    </svg>
                  </span>
                  <h3 className="mt-2.5 text-[17.5px] leading-[22px] font-semibold text-text">{d.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-[21px] text-muted">{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Droits des candidats */}
      <section className="relative py-8 lg:py-[50px]" aria-labelledby="droits-titre">
        <Halos>
          <Halo color="lavender" size={480} className="top-[0px] left-[calc(50%+120px)] max-lg:hidden" />
          <Halo color="sky" size={420} className="top-[380px] left-[calc(50%+400px)] max-lg:hidden" />
        </Halos>
        <div className="wrap relative z-[1]">
          <RichHead eyebrow="Le candidat garde la main" title="Le candidat garde la main sur son profil." id="droits-titre" large />
          <div className="mt-9 grid items-center gap-10 lg:mt-11 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-[88px] xl:pr-[160px]">
            <ul className="flex flex-col gap-3.5">
              {DROITS.map((d) => (
                <li key={d} className="flex gap-3 text-[16px] leading-6 text-text">
                  <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-positive-bg text-[13px] text-positive">
                    ✓
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            <Telephone />
          </div>
        </div>
      </section>

      <Faq items={FAQ} closedOnMobile />
      <CtaFinal
        title="Voyez comment Hiry trace chaque décision, en 30 minutes."
        checks={[
          "Vos postes à pourvoir",
          "La compréhension de vos besoins",
          "Le parcours du candidat et ses droits",
          "Le démarrage en 1 à 2 semaines",
        ]}
        className="!pt-0"
      />
    </SiteChrome>
  );
}
