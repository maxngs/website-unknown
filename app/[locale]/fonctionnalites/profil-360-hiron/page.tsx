// ============================================================
// Profil à 360° et Hiron (refonte/pages/profil-360-hiron.md ;
// Figma 225:2980 desktop, 225:3790 mobile).
// ============================================================
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Breadcrumb, CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx, Halo, SmartLink } from "@/app/components/site/ui";
import { Avatar, DISCOVER, Halos, Pill, Tick } from "@/app/components/site/produit/ui";
import { Wave } from "@/app/components/site/produit/previews";
import { RichHead } from "@/app/components/site/produit/rich";
import ProfileAssembly from "@/app/components/site/produit/ProfileAssembly";
import { crumbsFor, produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { pageMetadata } from "@/lib/site/seo";

const NAME = "Profil à 360° et Hiron";
const TITLE = "Présélection des candidats par IA\u00a0: le profil à 360° | Hiry";
const DESCRIPTION =
  "Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes. Son profil à 360° révèle ce que le CV ne dit pas. Pour chaque offre.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.profil360 });

// ── Hero : les cartes du profil ──────────────────────────────

const mono = "font-mono text-[10.5px] leading-[14px] tracking-[0.04em] uppercase";
const heroChip = "inline-flex rounded-pill px-2.5 py-1 text-[12.5px] leading-4 font-medium whitespace-nowrap";

/** Une carte dans sa case. `cell` place la case dans la grille du profil. */
function Tile({ k, cell, className, children }: { k: string; cell: string; className?: string; children: ReactNode }) {
  return (
    <div className={cx("p360-slot", cell)}>
      <div data-tile={k} className={cx("p360-tile", className ?? "border border-line bg-white p-3.5 lg:px-[18px] lg:py-4")}>
        {children}
      </div>
    </div>
  );
}

function TileTitle({ icon, tone, children }: { icon?: string; tone?: string; children: ReactNode }) {
  return (
    <p className="mb-2 flex items-center gap-2 text-[13.5px] leading-[18px] font-semibold text-text lg:text-[14.5px]">
      {icon && (
        <span aria-hidden="true" className={cx("grid size-[26px] shrink-0 place-items-center rounded-[8px] text-[13px]", tone)}>
          {icon}
        </span>
      )}
      {children}
    </p>
  );
}

const FACONS = [
  { k: "decide", icon: "↗", title: "Je décide", text: "Je m'appuie sur les faits et les chiffres avant de trancher.", bg: "bg-accent", ink: "text-atlantic" },
  { k: "organise", icon: "▦", title: "Je m'organise", text: "Un point chaque semaine avec chaque client, rien ne se perd.", bg: "bg-positive-bg", ink: "text-positive" },
  { k: "collabore", icon: "✦", title: "Je collabore", text: "Je partage ce que j'entends du terrain avec le marketing.", bg: "bg-rose-bg", ink: "text-rose" },
  { k: "apprends", icon: "✎", title: "J'apprends", text: "Je commence par comprendre le métier de mes clients.", bg: "bg-gold-bg", ink: "text-gold" },
];

const HERO_SKILLS = [
  ["Prospecter des clients B2B", "Ouverture d'un secteur entier, sur un cycle de vente long."],
  ["Fidéliser un portefeuille", "Suivi hebdomadaire de chaque client après la signature."],
  ["Négocier avec des directions", "Des accords construits sur la confiance, pas sur la pression."],
];

function ProfileFrame() {
  const [decide, organise, collabore, apprends] = FACONS.map((f) => (
    <Tile
      key={f.k}
      k={f.k}
      cell={cx("lg:min-h-[120px]", (f.k === "collabore" || f.k === "apprends") && "max-lg:hidden")}
      className={cx("p-3.5 lg:px-[18px] lg:py-4", f.bg)}
    >
      <p className="mb-1.5 flex items-center gap-2 text-[13.5px] leading-[18px] font-semibold text-text lg:text-[14.5px]">
        <span aria-hidden="true" className={cx("hidden size-[26px] shrink-0 place-items-center rounded-[8px] bg-white text-[13px] lg:grid", f.ink)}>
          {f.icon}
        </span>
        {f.title}
      </p>
      <p className="text-[12px] leading-[18px] text-muted lg:text-[13.5px] lg:leading-5">{f.text}</p>
    </Tile>
  ));

  return (
    <figure
      data-frame
      aria-label="Exemple fictif&nbsp;: le profil à 360° de Camille R."
      className="relative mx-auto max-w-[560px] rounded-[28px] max-sm:-mx-2 border border-line bg-white p-3.5 text-left shadow-[0_30px_80px_rgb(14_26_36/0.08)] lg:max-w-[1040px] lg:p-7"
    >
      <div className="mb-4 flex items-center gap-3 lg:mb-7 lg:gap-4">
        <div className="size-11 shrink-0 lg:size-14">
          <div data-tile="photo" className="p360-tile p360-photo">
            <Image src="/images/personnes/camille-r-256.webp" alt="" fill sizes="150px" className="object-cover" />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[17px] leading-6 font-semibold text-text lg:text-[20px]">Camille R.</p>
          <p className="text-[12.5px] leading-4 text-muted lg:text-[14px] lg:leading-5">Commerciale B2B, spécialiste des PME</p>
          <p className="mt-1.5 hidden gap-1.5 lg:flex">
            {["Paris", "CDI", "4 ans d'expérience"].map((c) => (
              <span key={c} className={cx(heroChip, "bg-soft text-muted")}>{c}</span>
            ))}
            {["Prospection", "Relation client"].map((c) => (
              <span key={c} className={cx(heroChip, "bg-accent text-atlantic")}>{c}</span>
            ))}
          </p>
        </div>
        <div data-badge className="flex shrink-0 flex-col items-end gap-1.5 max-[359px]:hidden">
          <span className="rounded-pill bg-positive-bg px-2.5 py-1.5 text-[11.5px] leading-4 font-medium text-positive max-sm:max-w-[106px] max-sm:rounded-[14px] lg:px-3 lg:text-[13px]">
            ✓ Profil validé par Camille
          </span>
          <span className="hidden items-center gap-1.5 text-[12.5px] leading-4 text-faint lg:flex">
            <span aria-hidden="true">
              <Wave n={5} h={14} bar={2.5} gap={2} className="bg-atlantic" />
            </span>
            Créé après 1 échange avec Hiron · 12 min
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <Tile k="apropos" cell="col-span-2 lg:min-h-[170px]">
          <TileTitle icon="●" tone="bg-accent text-atlantic">À propos de moi</TileTitle>
          <p className="text-[12.5px] leading-[19px] text-muted lg:text-[13.5px] lg:leading-5">
            Depuis 4 ans, je développe des portefeuilles de clients PME. J&apos;aime partir de zéro, comprendre le
            métier de chaque client et construire une relation qui dure.{" "}
            <span className="max-lg:hidden">
              Je cherche une équipe commerciale où l&apos;on prend le temps de bien faire.
            </span>
          </p>
          <p className="mt-2 hidden text-[12px] leading-4 text-positive lg:block">✓ Rédigé par Hiron, relu par Camille</p>
        </Tile>
        <Tile k="accompli" cell="col-span-2 min-h-[112px]" className="flex border border-line bg-white">
          <p className="flex w-24 shrink-0 flex-col justify-center bg-accent p-3 text-[11.5px] leading-[15px] text-atlantic lg:w-32 lg:p-4 lg:text-[12.5px]">
            <b className="mb-1 text-[32px] leading-none font-semibold tracking-[-0.02em] lg:text-[40px]">45</b>
            clients PME signés et suivis
          </p>
          <div className="flex min-w-0 flex-col gap-1.5 px-4 py-3.5 lg:py-4">
            <p className="text-[13.5px] leading-[18px] font-semibold text-text lg:text-[14.5px]">
              <span aria-hidden="true">🏆 </span>Ce que j&apos;ai accompli
            </p>
            <p className="text-[14px] leading-[19px] font-semibold text-text lg:text-[15.5px] lg:leading-5">
              Un portefeuille construit en partant de zéro
            </p>
            <p className="hidden text-[13.5px] leading-5 text-muted lg:block">
              Seule sur un nouveau secteur, de la prospection au suivi.
            </p>
            <p className="mt-auto hidden gap-1.5 lg:flex">
              {["Prospection B2B", "Fidélisation"].map((c) => (
                <span key={c} className={cx(heroChip, "bg-accent text-atlantic")}>{c}</span>
              ))}
            </p>
          </div>
        </Tile>
        {decide}
        {organise}
        <Tile k="competences" cell="col-span-2 lg:row-span-2 lg:min-h-[256px]">
          <TileTitle icon="✓" tone="bg-positive-bg text-positive">Mes compétences</TileTitle>
          <p className="mb-2.5 font-mono text-[9.5px] leading-3 tracking-[0.02em] text-faint uppercase lg:text-[11px] lg:tracking-[0.06em]">
            Démontrées pendant l&apos;échange avec Hiron
          </p>
          {HERO_SKILLS.map(([t, d]) => (
            <div key={t} className="border-t border-line py-2 lg:py-[9px]">
              <p className="text-[13px] leading-[18px] font-semibold text-text lg:text-[14px]">{t}</p>
              <p className="text-[13px] leading-[18px] text-muted max-lg:hidden">{d}</p>
            </div>
          ))}
        </Tile>
        {collabore}
        {apprends}
        <Tile k="moteurs" cell="col-span-2 min-h-[104px] max-lg:hidden">
          <TileTitle icon="➜" tone="bg-warm-bg text-warm">Ce qui me fait avancer</TileTitle>
          <p className="flex flex-wrap gap-1.5">
            {["Construire dans la durée", "Autonomie", "Impact concret"].map((c) => (
              <span key={c} className={cx(heroChip, "bg-accent text-atlantic")}>{c}</span>
            ))}
          </p>
        </Tile>
        <Tile k="langues" cell="min-h-[100px]">
          <TileTitle>Langues</TileTitle>
          <p className="text-[12.5px] leading-[18px] text-text lg:text-[13.5px]">
            Français <span className="text-[11px] text-faint lg:text-[12.5px]">· langue maternelle</span>
          </p>
          <p className="mt-1 text-[12.5px] leading-[18px] text-text lg:text-[13.5px]">
            Anglais <span className="text-[11px] text-faint lg:text-[12.5px]">· C1</span>
          </p>
        </Tile>
        <Tile k="passions" cell="min-h-[100px]">
          <TileTitle>Passions</TileTitle>
          <p className="flex flex-wrap gap-1.5">
            {["Course à pied", "Cuisine", "Bénévolat"].map((c) => (
              <span key={c} className={cx(heroChip, "bg-rose-bg text-rose", c === "Bénévolat" && "max-lg:hidden")}>{c}</span>
            ))}
          </p>
        </Tile>
      </div>
    </figure>
  );
}

// ── Contenus ─────────────────────────────────────────────────

const PROBLEMES = [
  "Un junior a peu de lignes à mettre sur son CV, mais beaucoup à montrer.",
  "Un profil expérimenté résume 10 ans en une page\u00a0: l'essentiel disparaît.",
  "Beaucoup de CV sont écrits pour passer les filtres par mots-clés, pas pour décrire la personne.",
];
const MONTRE = [
  ["Compétences démontrées", "Prospection B2B, cycle long"],
  ["Motivation", "Construire dans la durée"],
  ["Façon de travailler", "Méthodique, suivi régulier"],
];

const ETAPES = [
  {
    title: "Il crée son compte et donne son accord",
    text: "Il dépose son CV et, s'il le souhaite, son profil LinkedIn. Une case à cocher recueille son accord\u00a0: il sait qu'il échange avec une IA et ce qui sera analysé.",
  },
  {
    title: "Il échange avec Hiron, en direct",
    text: "10 à 15 minutes, à l'oral. Les questions ne sont pas enregistrées à l'avance\u00a0: Hiron s'adapte au contexte et à ses réponses. Il tutoie les juniors et vouvoie les profils expérimentés.",
  },
  {
    title: "Il voit son profil, puis il le valide",
    text: "Après quelques secondes d'analyse, son profil à 360° est créé. Il vérifie chaque information. Une correction écrite reste signalée «\u00a0modifiée manuellement par le candidat\u00a0».",
  },
  {
    title: "Son profil est aussitôt matché",
    text: "L'échange a lieu une seule fois. Dès qu'il est validé, son profil est comparé à toutes les offres de Hiry, à commencer par celles de votre entreprise.",
  },
];

const TUILES = [
  ["Je décide", "Sur les faits et les chiffres.", "bg-[#eaf3fc]", "text-[#1f5e9e]"],
  ["Je m'organise", "Un point chaque semaine avec chaque client.", "bg-positive-bg", "text-positive"],
  ["J'encadre", "En partageant ma méthode avec les nouveaux.", "bg-gold-bg", "text-gold"],
  ["Je collabore", "Avec le marketing, à partir du terrain.", "bg-rose-bg", "text-rose"],
  ["J'apprends", "Par le métier de mes clients.", "bg-[#e4f6f1]", "text-[#0b6e5a]"],
  ["Face à un désaccord", "Je reviens aux faits, calmement.", "bg-accent", "text-atlantic"],
  ["Le management qui me réussit", "De la confiance et des objectifs clairs.", "bg-lilac", "text-violet"],
];

const PARCOURS = [
  ["2023 → aujourd'hui", "Commerciale B2B", "Éditeur de logiciels"],
  ["2021 → 2023", "Chargée de clientèle", "PME industrielle"],
  ["2020", "Stage commercial", "Distribution"],
];
const CRITERES = [
  ["Contrat", "CDI"],
  ["Lieux", "Paris et Île-de-France"],
  ["Télétravail", "Hybride"],
  ["Préavis", "1 mois"],
];
const FORMATIONS = [
  ["Master commerce", "École de commerce", "2018 → 2020"],
  ["Négociation commerciale", "Certification", "2024"],
];
const LANGUES = [
  ["FR", "Français", "Maternelle"],
  ["EN", "Anglais", "C1"],
  ["ES", "Espagnol", "B2"],
];

const DIALOGUE = [
  ["Hiron", "02:48", "Racontez-moi une réussite dont vous êtes fière."],
  ["Camille", "02:52", "J'ai ouvert mon propre portefeuille de clients PME, en partant de zéro."],
  ["Hiron", "03:05", "Comment vous organisiez-vous pour suivre tous ces clients\u00a0?"],
  ["Camille", "03:09", "Je faisais un point chaque semaine avec chacun."],
];
/** Frise : [début, largeur] en % ; Hiron et Camille en alternance. */
const FRISE = [[0, 4], [4.5, 7.5], [12.5, 2.5], [15.5, 6.5], [22.5, 1], [24, 2.6]];
const RETENU = [
  ["Compétence démontrée", "Prospection B2B sur un cycle de vente long"],
  ["Façon de travailler", "Méthodique, suivi régulier des clients"],
  ["Motivation", "Construire une relation dans la durée"],
];

const POURQUOI = [
  ["Les questions s'adaptent à chaque candidat.", "Hiron rebondit sur ce qu'il vient de dire, comme dans un vrai entretien."],
  ["Les réponses ne se préparent pas à l'avance.", "Il n'y a pas de liste de questions à trouver, ni de réponse toute faite à demander à une IA."],
  ["À l'oral, on entend comment la personne raisonne.", "Pas une liste de mots-clés."],
  ["Tout le monde a sa chance.", "Un bon profil mal formulé sur son CV peut montrer ce qu'il sait faire."],
];

const GARANTIES: { title: string; text: string; source?: boolean }[] = [
  { title: "Il sait qu'il échange avec une IA", text: "Il donne son accord, par une case à cocher, avant de commencer." },
  { title: "Il valide son profil", text: "Avant qu'un recruteur le voie. Toute correction de sa part reste visible comme telle." },
  { title: "Le recruteur voit le profil validé et le matching", text: "Jamais l'enregistrement ni la transcription de l'échange." },
  {
    title: "Jamais les émotions ni le ton de la voix",
    text: "Seuls comptent ce que le candidat dit, son CV, son LinkedIn et ses centres d'intérêt. La reconnaissance des émotions en recrutement est interdite par l'AI Act depuis le 2 février 2025.",
    source: true,
  },
  { title: "Jamais l'âge, le genre, l'origine ni la photo", text: "Ces critères n'entrent jamais dans le profil ni dans le matching." },
  {
    title: "Hébergé dans l'Union européenne",
    text: "Le candidat peut accéder à ses données, les corriger ou les faire supprimer, comme le prévoit le RGPD.",
  },
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce que Hiron\u00a0?",
    answer:
      "Hiron est l'IA de Hiry. Il échange une seule fois avec chaque candidat, à l'oral et en direct, pendant 10 à 15 minutes, pour créer son profil à 360°.",
  },
  { question: "Combien de temps dure l'échange\u00a0?", answer: "10 à 15 minutes, à l'oral." },
  {
    question: "Le candidat refait-il l'échange pour chaque offre\u00a0?",
    answer:
      "Non. L'échange a lieu une seule fois. Dès qu'il est validé, le profil à 360° est comparé à toutes les offres de Hiry, à commencer par celles de l'entreprise à laquelle il postule.",
  },
  {
    question: "Les questions sont-elles les mêmes pour tous\u00a0?",
    answer:
      "Non. L'échange se fait en direct\u00a0: Hiron s'adapte au contexte et aux réponses de chaque candidat. Il tutoie les candidats en début de carrière et vouvoie les profils expérimentés.",
  },
  {
    question: "Qu'est-ce que Hiron analyse\u00a0?",
    answer:
      "Ce que le candidat dit pendant l'échange, son CV, son profil LinkedIn et ses centres d'intérêt. Jamais ses émotions ni le ton de sa voix, jamais son âge, son genre, son origine ni sa photo.",
  },
  {
    question: "Le candidat peut-il corriger son profil\u00a0?",
    answer:
      "Oui. Il valide son profil à la fin de l'échange et peut corriger une information par écrit. La correction est signalée «\u00a0modifiée manuellement par le candidat\u00a0».",
  },
  {
    question: "Que voit le recruteur\u00a0?",
    answer:
      "Le profil à 360° validé par le candidat et son score de compatibilité avec votre offre, expliqué dimension par dimension. Jamais l'enregistrement ni la transcription de l'échange.",
  },
  {
    question: "Combien de temps les données de l'échange sont-elles conservées\u00a0?",
    answer: "Jusqu'à la suppression du compte du candidat, ou 24 mois après sa dernière action sur Hiry.",
  },
  {
    question: "Les candidats venus d'un jobboard passent-ils aussi par Hiron\u00a0?",
    answer:
      "Oui. Qu'il arrive par un jobboard ou directement par Hiry, chaque candidat suit le même processus et crée son profil à 360°.",
  },
];

// ── Petites briques de la page ───────────────────────────────

function Case({ kicker, title, className, children }: { kicker: string; title: string; className?: string; children: ReactNode }) {
  return (
    <article className={cx("e min-w-0 rounded-[20px] border border-line bg-white p-[18px] lg:px-[22px] lg:pt-5 lg:pb-[18px]", className)} data-t=".95,.7">
      <p className={cx(mono, "text-faint")}>{kicker}</p>
      <h3 className="mt-1 mb-3 text-[17px] leading-[22px] font-semibold text-text">{title}</h3>
      {children}
    </article>
  );
}

function Label({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cx(mono, "text-faint", className)}>{children}</p>;
}

function Source({ tag, text, chips }: { tag: string; text: string; chips: string[] }) {
  return (
    <div className="rounded-[18px] border border-line bg-white p-5 xl:min-h-[182px] xl:px-[22px]">
      <h3 className="font-mono text-[11.5px] leading-4 tracking-[0.04em] text-muted uppercase">{tag}</h3>
      <p className="mt-2.5 text-[15px] leading-[21px] text-text">{text}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <li key={c} className="rounded-[8px] bg-soft px-2.5 py-1 text-[13px] leading-[18px] font-medium text-muted">{c}</li>
        ))}
      </ul>
    </div>
  );
}

const flow = { fill: "none", stroke: "var(--color-atlantic)", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Voice({ name, state, active = false, children }: { name: string; state: string; active?: boolean; children: ReactNode }) {
  return (
    <div className={cx("flex items-center gap-3 rounded-[16px] p-2.5 lg:gap-3.5 lg:p-3", active ? "bg-accent" : "bg-soft")}>
      {children}
      <p className="w-[62px] shrink-0 text-[14px] leading-[18px] font-semibold text-text lg:w-[70px] lg:text-[15px]">
        {name}
        <span className={cx("block text-[13px] font-normal", active ? "text-atlantic" : "text-muted")}>{state}</span>
      </p>
      <div aria-hidden="true" className="flex h-9 min-w-0 flex-1 items-center overflow-hidden">
        {active ? (
          <Wave n={75} h={36} bar={3} gap={3} className="bg-atlantic" />
        ) : (
          <span className="h-[3px] w-full bg-[radial-gradient(circle_at_1.5px_1.5px,#c3cdd6_1.5px,transparent_1.6px)] bg-[length:6px_3px]" />
        )}
      </div>
    </div>
  );
}

const grey = "rounded-[20px] bg-soft p-5 lg:p-6";

export default async function Profil360Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.profil360}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.profil360,
          title: TITLE,
          description: DESCRIPTION,
          crumb: NAME,
          features: [NAME],
          faq: FAQ,
        })}
      />

      {/* 1. Hero : le profil se compose au défilement */}
      <ProfileAssembly>
        <Halos>
          <Halo color="sky" size={520} className="top-[120px] left-[-220px] lg:top-[60px] lg:left-[calc(50%-420px)]" />
          <Halo color="peach" size={460} className="top-[380px] left-[45%] lg:top-[210px] lg:left-[calc(50%-20px)]" />
        </Halos>
        <div
          data-screen
          className="wrap relative flex flex-col items-center justify-center pt-[158px] pb-[190px] text-center motion-reduce:pt-8 motion-reduce:pb-6 lg:min-h-[max(660px,calc(100svh-127px))] lg:py-20"
        >
          <div className="absolute top-4 left-0 z-[6] px-[inherit] text-left max-lg:hidden lg:top-6">
            <Breadcrumb items={crumbsFor(NAME)} />
          </div>
          <h1 className="relative z-[6] text-[clamp(28px,8.7vw,34px)] leading-[1.06] font-semibold tracking-[-0.025em] text-text sm:text-[44px] lg:text-[clamp(47px,4.6vw,66px)]">
            <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-pill border border-line bg-white py-1.5 pr-3.5 pl-[11px] text-[12.5px] leading-[18px] font-medium tracking-normal text-atlantic lg:mb-5 lg:text-[13.5px]">
              <span aria-hidden="true" className="size-2 rounded-full bg-culture" />
              <span>
                Profil à 360° et Hiron<span className="max-lg:sr-only">, l&apos;IA de l&apos;ATS Hiry</span>
              </span>
            </span>{" "}
            Le CV ne dit pas tout. <br />
            Hiron <span className="text-gradient">révèle le reste.</span>
          </h1>
          <p className="relative z-[6] mt-4 max-w-[350px] text-[15.5px] leading-6 text-muted sm:max-w-[520px] lg:mt-5 lg:max-w-[clamp(470px,46vw,660px)] lg:text-[clamp(16px,1.25vw,18px)] lg:leading-7">
            Chaque candidat échange une seule fois avec Hiron, l&apos;IA de Hiry, pendant 10 à 15 minutes, à
            l&apos;oral. Cet échange crée son profil à 360°&nbsp;: ce qu&apos;il a vraiment fait, ce qui le motive, sa façon de
            travailler. C&apos;est ce profil qui dit s&apos;il correspond à votre offre et à votre entreprise.
          </p>
          <div className="relative z-[6] mt-6 flex flex-col items-center gap-x-4 gap-y-2 lg:mt-9 lg:flex-row">
            <Button href={ROUTES.demo}>Réserver une démo</Button>
            <Button href="#exemple-profil" variant="link">
              Voir un exemple de profil
            </Button>
          </div>
          <p data-hint aria-hidden="true" className="p360-float absolute inset-x-0 bottom-5 justify-center gap-2 text-[12.5px] leading-4 text-faint">
            Faites défiler <span>↓</span>
          </p>
        </div>
        <div className="wrap relative pt-24 pb-14 motion-reduce:pt-6 lg:pt-20 lg:pb-20">
          <ProfileFrame />
          <p className="mt-5 text-center text-[13px] leading-[18px] text-muted">Profil fictif, à titre d&apos;illustration.</p>
        </div>
        <div
          data-bubble
          aria-hidden="true"
          className="p360-float absolute top-0 left-0 z-[5] w-[250px] origin-top-left flex-col gap-1.5 rounded-[16px] bg-white px-3.5 pt-3 pb-3.5 text-left shadow-[0_16px_40px_rgb(14_26_36/0.12)]"
        >
          <span className="flex items-center gap-[7px] font-mono text-[11px] leading-4 text-faint">
            <HironMark className="size-[22px] rounded-[6px]" />
            Hiron, en direct
          </span>
          <span className="text-[14.5px] leading-5 text-text">Racontez-moi une réussite dont vous êtes fière.</span>
        </div>
      </ProfileAssembly>

      {/* 2. En bref */}
      <div className="wrap">
        <EnBref tone="accent" question="Qu'est-ce que le profil à 360° de Hiry&nbsp;?">
          <p>
            C&apos;est le profil que crée Hiron, l&apos;IA de l&apos;ATS Hiry, après un échange unique de 10 à 15
            minutes, à l&apos;oral et en direct, avec le candidat. Il réunit ce que le candidat dit pendant
            l&apos;échange, son CV, son profil LinkedIn et ses centres d&apos;intérêt. Il montre ce qu&apos;il a
            accompli, les compétences qu&apos;il a démontrées, sa façon de travailler, ce qui le fait avancer et le
            cadre de sa recherche. Le candidat le valide, puis son profil est aussitôt comparé à toutes les offres de
            Hiry, à commencer par les vôtres.
          </p>
        </EnBref>
      </div>

      {/* 3. Le problème */}
      <section className="wrap grid items-center gap-x-20 gap-y-9 py-[72px] lg:py-[104px] xl:grid-cols-[520px_1fr]" aria-labelledby="probleme-titre">
        <div>
          <RichHead eyebrow="Le problème" title="Le CV ne dit pas tout." id="probleme-titre" />
          <p className="mt-4 text-[16px] leading-[25px] text-muted lg:text-[17px] lg:leading-[26px]">
            Un CV liste des postes, des diplômes et des mots-clés. Il ne dit pas ce qu&apos;une personne sait vraiment
            faire, ce qui la motive, ni comment elle travaille. C&apos;est pourtant ce qui fait un bon recrutement.
          </p>
          <ul className="mt-4 flex flex-col gap-3.5 text-[15.5px] leading-[23px] text-text lg:gap-[18px] lg:text-[16px] lg:leading-6">
            {PROBLEMES.map((t) => (
              <li key={t} className="relative pl-[18px] before:absolute before:left-0 before:text-atlantic before:content-['•']">{t}</li>
            ))}
          </ul>
        </div>
        <div className="e grid gap-3.5 sm:grid-cols-2 lg:gap-4" data-t=".95,.7">
          <div className="rounded-[18px] bg-soft p-5 lg:p-[22px]">
            <h3 className="font-mono text-[11.5px] leading-4 tracking-[0.04em] text-muted uppercase">Ce que dit le CV</h3>
            <p className="mt-2.5 text-[16px] leading-6 font-semibold text-text">Camille R.</p>
            <ul className="mt-2 flex flex-col gap-2.5 text-[14px] leading-5 text-muted">
              {["Commerciale · 2021-2025", "Prospection, CRM, B2B", "Master commerce"].map((t) => (
                <li key={t} className="relative pl-3 before:absolute before:top-2 before:left-0 before:size-1 before:rounded-full before:bg-[#b9c4cd]">{t}</li>
              ))}
            </ul>
            <p className="mt-3 text-[13.5px] leading-[18px] text-muted">Des postes et des mots-clés.</p>
          </div>
          <div className="rounded-[18px] border-[1.5px] border-atlantic bg-white p-5 lg:p-[22px]">
            <h3 className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">Ce que montre le profil à 360°</h3>
            <p className="mt-2.5 text-[16px] leading-6 font-semibold text-text">Camille R.</p>
            <ul className="mt-2 flex flex-col gap-2.5">
              {MONTRE.map(([k, v]) => (
                <li key={k} className="text-[13.5px] leading-[18px] text-muted">
                  <span className="block text-[14.5px] leading-[19px] font-semibold text-text"><Tick /> {k}</span>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. D'où vient le candidat */}
      <section className="bg-soft py-[72px] lg:py-[104px]" aria-labelledby="entrees-titre">
        <div className="wrap">
          <RichHead
            eyebrow="D'où vient le candidat"
            title="2 entrées, un seul processus."
            intro="Qu'il arrive par un jobboard ou directement par Hiry, chaque candidat suit le même processus et en ressort avec un profil à 360°. C'est ce profil qui permet de dire s'il correspond à votre offre et à votre entreprise."
            id="entrees-titre"
          />
          <div className="e mx-auto mt-9 flex max-w-[560px] flex-col lg:mt-[52px] xl:max-w-none xl:flex-row xl:items-center" data-t=".95,.7">
            <div className="flex flex-col gap-3 xl:w-[340px] xl:shrink-0 xl:gap-4">
              <Source tag="Par un jobboard" text="Votre offre est diffusée, le candidat clique pour postuler." chips={["France Travail", "Welcome to the Jungle", "APEC", "…"]} />
              {/* Décision 3 : site carrières « bientôt », sans lien. */}
              <Source tag="Directement par Hiry" text="Le candidat découvre votre offre directement sur Hiry." chips={["Hiry", "Votre site carrières · bientôt"]} />
            </div>
            <svg aria-hidden="true" viewBox="0 0 120 200" className="hidden h-[200px] w-[120px] shrink-0 xl:block" {...flow}>
              <path d="M5 1C62 1 55 100 110 100M5 199C62 199 55 100 110 100M103 93l7 7-7 7" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 176 56" className="mx-auto h-14 w-44 xl:hidden" {...flow}>
              <path d="M1 0c0 36 87 14 87 50M175 0c0 36-87 14-87 50M82 44l6 6 6-6" />
            </svg>
            <div className="rounded-[18px] bg-atlantic p-5 text-white xl:w-[360px] xl:shrink-0 xl:py-6">
              <h3 className="font-mono text-[11.5px] leading-4 tracking-[0.04em] text-sky uppercase">Le processus Hiry</h3>
              <ol className="mt-2.5 flex flex-col gap-3 text-[14.5px] leading-6 font-medium">
                {["Compte, CV et accord (case à cocher)", "Échange unique avec Hiron, 10 à 15 min", "Profil vérifié et validé par le candidat"].map((t, i) => (
                  <li key={t} className="flex gap-2.5">
                    <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[#1d5f86] font-mono text-[12px]">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
            <svg aria-hidden="true" viewBox="0 0 120 20" className="hidden h-5 min-w-0 flex-1 xl:block" {...flow}>
              <path d="M20 10h78M91 3l7 7-7 7" />
            </svg>
            <svg aria-hidden="true" viewBox="0 0 20 40" className="mx-auto h-10 w-5 xl:hidden" {...flow}>
              <path d="M10 0v37M4 31l6 6 6-6" />
            </svg>
            <div className="rounded-[18px] border-[1.5px] border-atlantic bg-white p-5 xl:w-[260px] xl:shrink-0 xl:p-[22px]">
              <p className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">Résultat</p>
              <h3 className="mt-2 text-[18px] leading-6 font-semibold text-text">Un profil à 360°</h3>
              <p className="mt-1.5 text-[14.5px] leading-5 text-muted">Comparé aussitôt à toutes les offres de Hiry, à commencer par les vôtres.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Les 4 étapes de l'échange */}
      <section className="wrap py-[72px] lg:py-[104px]" aria-labelledby="etapes-titre">
        <RichHead eyebrow="Comment se passe l'échange" title="4 étapes, une seule fois." id="etapes-titre" />
        <ol className="mt-8 grid gap-3.5 md:grid-cols-2 lg:mt-12 lg:gap-5 xl:grid-cols-4">
          {ETAPES.map((s, i) => (
            <li key={s.title} className={cx("e", grey)} data-t=".95,.7">
              <span className="font-mono text-[13px] leading-5 font-medium text-atlantic">0{i + 1}</span>
              <span aria-hidden="true" className="mt-2 block h-0.5 w-8 bg-atlantic" />
              <h3 className="mt-3 text-[18px] leading-[23px] font-semibold text-text lg:text-[19px]">{s.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[22px] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Le contenu du profil */}
      <section id="exemple-profil" className="bg-soft py-[72px] lg:py-[104px]" aria-labelledby="contenu-titre">
        <div className="wrap">
          <RichHead
            eyebrow="Ce que l'échange révèle"
            title="Tout ce que contient un profil à 360°."
            intro="Bien plus qu'un CV. Voici le profil de Camille, tel que vous le découvrez une fois qu'elle l'a validé. Elle peut corriger ou masquer chaque élément."
            id="contenu-titre"
          />
          <div className="mt-8 grid grid-cols-2 gap-3 lg:mt-12 lg:gap-5 xl:grid-cols-4">
            <Case kicker="Réalisations" title="Ce qu'elle a accompli" className="col-span-2">
              <div className="lg:flex lg:gap-4">
                <div className="flex items-center gap-3 lg:contents">
                  <p className="shrink-0 rounded-[14px] bg-accent px-3 py-2.5 text-[12.5px] leading-[17px] text-atlantic lg:flex lg:w-[132px] lg:flex-col lg:justify-center lg:px-4 lg:text-[13px]">
                    <b className="mb-1 block text-[32px] leading-10 font-semibold lg:mb-2 lg:text-[44px] lg:leading-[48px]">45</b>
                    clients PME<span className="max-lg:hidden"> signés et suivis</span>
                  </p>
                  <h4 className="text-[16px] leading-5 font-semibold text-text lg:hidden">Un portefeuille construit en partant de zéro</h4>
                </div>
                <div className="min-w-0 flex-1">
                  <p aria-hidden="true" className="mb-2.5 text-[16px] leading-5 font-semibold text-text max-lg:hidden">Un portefeuille construit en partant de zéro</p>
                  <dl className="mt-3 grid gap-2.5 lg:mt-0 lg:grid-cols-3">
                    {[
                      ["Le contexte", "Nouveau secteur, aucun client existant."],
                      ["Ce qu'elle a fait", "Prospection ciblée, puis un point chaque semaine avec chacun."],
                      ["Le résultat", "45 clients PME signés et suivis en 2 ans."],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className={cx(mono, "text-faint")}>{k}</dt>
                        <dd className="mt-1 text-[13.5px] leading-[18px] text-muted">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 flex items-center gap-2.5 rounded-[10px] bg-gold-bg px-3 py-2 text-[13.5px] leading-4 font-medium text-gold">
                    <span aria-hidden="true">◆</span>
                    Sait ouvrir un marché seule, puis le faire durer.
                  </p>
                </div>
              </div>
            </Case>

            <Case kicker="Compétences" title="Ses compétences" className="col-span-2 md:col-span-1">
              <Label className="!text-positive">Démontrées avec Hiron</Label>
              <ul className="mt-2 flex flex-col gap-1.5 text-[14px] leading-[18px] font-medium text-text">
                {["Prospecter des clients B2B", "Fidéliser un portefeuille", "Négocier avec des directions"].map((t) => (
                  <li key={t} className="flex gap-2"><Tick />{t}</li>
                ))}
              </ul>
              <Label className="mt-3 border-t border-line pt-3">
                Repérées dans son parcours ·{" "}
                <a href="https://esco.ec.europa.eu/fr" className="hit underline underline-offset-2">ESCO</a>
              </Label>
              <p className="mt-2 flex flex-wrap gap-1.5">
                <Pill tone="plain" className="!py-1">Gérer un CRM</Pill>
                <Pill tone="plain" className="!py-1">Analyser un marché</Pill>
                <Pill tone="accent" className="!py-1">+ 18</Pill>
              </p>
            </Case>

            <Case kicker="Façon de travailler" title="Comment elle travaille" className="col-span-2 md:col-span-1 xl:row-span-2">
              <ul className="grid grid-cols-2 gap-2 md:grid-cols-1 lg:gap-3">
                {TUILES.map(([t, d, bg, ink], i) => (
                  <li key={t} className={cx("rounded-[12px] px-2.5 py-2 lg:px-3", bg, i === 6 && "max-md:col-span-2")}>
                    <h4 className={cx("text-[13px] leading-[18px] font-semibold", ink)}>{t}</h4>
                    <p className="text-[12.5px] leading-[17px] text-muted">{d}</p>
                  </li>
                ))}
              </ul>
            </Case>

            <Case kicker="À propos" title="Qui elle est" className="col-span-2 flex flex-col md:col-span-1">
              <p className="flex items-center gap-2.5 text-[14px] leading-[17px] font-semibold text-text">
                <Avatar who="camille-r" size={36} />
                <span>
                  Camille R.
                  <span className="block text-[13px] font-normal text-muted">Commerciale B2B</span>
                </span>
              </p>
              <p className="my-3.5 text-[14px] leading-5 text-text">
                «&nbsp;Depuis 4 ans, je développe des portefeuilles de clients PME. J&apos;aime partir de zéro et construire une relation qui dure.&nbsp;»
              </p>
              <div className="mt-auto rounded-[12px] bg-soft px-3 py-2">
                <Label>Ce qui la distingue</Label>
                <p className="mt-0.5 text-[13.5px] leading-[18px] font-semibold text-text">Ouvrir un marché seule</p>
              </div>
            </Case>

            <Case kicker="Motivations" title="Ce qu'elle cherche" className="col-span-2 md:col-span-1">
              <Label>Poste visé</Label>
              <p className="mt-0.5 mb-3 text-[14.5px] leading-[19px] font-semibold text-text">Commerciale grands comptes</p>
              <Label>Ses moteurs</Label>
              <p className="mt-2 mb-3 flex flex-wrap gap-1.5">
                {["Construire dans la durée", "Autonomie", "Impact concret"].map((c) => (
                  <Pill key={c} tone="warm" className="!py-1">{c}</Pill>
                ))}
              </p>
              <Label>Là où elle est le plus efficace</Label>
              <p className="mt-2 flex flex-wrap gap-1.5">
                {["PME", "Phase de croissance", "Décisions rapides"].map((c) => (
                  <Pill key={c} tone="accent" className="!py-1">{c}</Pill>
                ))}
              </p>
            </Case>

            <Case kicker="Expériences" title="Son parcours" className="col-span-2 md:col-span-1">
              <ol className="flex flex-col gap-3">
                {PARCOURS.map(([d, t, e], i) => (
                  <li key={d} className="relative pl-5">
                    <span aria-hidden="true" className={cx("absolute top-[3px] left-0 size-2.5 rounded-full", i ? "bg-[#c8d1d9]" : "bg-atlantic")} />
                    <p className="font-mono text-[11px] leading-4 text-atlantic">{d}</p>
                    <h4 className="text-[14px] leading-[18px] font-semibold text-text">{t}</h4>
                    <p className="text-[13px] leading-[17px] text-muted">{e}</p>
                  </li>
                ))}
              </ol>
            </Case>

            <Case kicker="Critères" title="Le cadre de sa recherche" className="col-span-2 md:col-span-1">
              <dl className="flex flex-col gap-1.5 text-[13.5px] leading-4 max-lg:gap-2.5">
                {CRITERES.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2">
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-medium text-text">{v}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted">Rémunération</dt>
                  <dd>
                    <span className="sr-only">Montant flouté dans l&apos;exemple</span>
                    <span aria-hidden="true" className="block h-2.5 w-[90px] rounded-[4px] bg-[#c3cdd6] blur-[1px]" />
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-[13px] leading-[17px] text-positive">La rémunération sert à filtrer les offres, jamais à classer.</p>
            </Case>

            <Case kicker="Formation" title="Formation et certifications" className="col-span-2 md:col-span-1">
              <ul className="flex flex-col gap-2.5">
                {FORMATIONS.map(([t, e, d]) => (
                  <li key={t} className="rounded-[12px] bg-lilac px-3 py-2.5">
                    <h4 className="text-[14px] leading-[18px] font-semibold text-text">{t}</h4>
                    <p className="text-[13px] leading-[17px] text-violet">{e}</p>
                    <p className="font-mono text-[11px] leading-4 text-muted">{d}</p>
                  </li>
                ))}
              </ul>
            </Case>

            <Case kicker="Langues" title="Langues" className="max-[359px]:col-span-2">
              <ul className="flex flex-col gap-2.5">
                {LANGUES.map(([c, l, n]) => (
                  <li key={c} className="flex items-center gap-2 text-[13.5px] leading-4 font-medium text-text lg:gap-2.5 lg:text-[14px]">
                    <span aria-hidden="true" className="grid size-[26px] shrink-0 place-items-center rounded-full bg-accent font-mono text-[10px] text-atlantic lg:size-[30px]">{c}</span>
                    {l}
                    <span className="ml-auto text-[12px] font-normal text-muted lg:text-[13px]">
                      {n === "Maternelle" ? <><abbr title="Maternelle" className="no-underline sm:hidden">Mat.</abbr><span className="max-sm:hidden">{n}</span></> : n}
                    </span>
                  </li>
                ))}
              </ul>
            </Case>

            <Case kicker="En dehors du travail" title="Passions et engagements" className="max-[359px]:col-span-2">
              <p className="flex flex-wrap gap-1.5">
                <Pill tone="rose" className="!py-1">Course à pied</Pill>
                <Pill tone="rose" className="!py-1">Cuisine</Pill>
              </p>
              <div className="mt-2.5 rounded-[12px] bg-rose-bg px-3 py-2">
                <h4 className="text-[14px] leading-[18px] font-semibold text-text">Trésorière</h4>
                <p className="text-[13px] leading-[17px] text-rose">Club de course à pied</p>
              </div>
              <p className="mt-2.5 text-[12.5px] leading-4 text-muted">Montrés seulement si elle le choisit.</p>
            </Case>

            <div className="col-span-2 flex flex-col gap-3 rounded-[20px] border border-dashed border-[#c3cdd6] p-[18px] lg:min-h-24 lg:flex-row lg:items-center lg:gap-[18px] lg:px-6 xl:col-span-4">
              <span aria-hidden="true" className="hidden size-10 shrink-0 place-items-center rounded-[12px] bg-white text-muted lg:grid">○</span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] leading-[22px] font-semibold text-text">Ce qui reste au candidat</h3>
                <p className="mt-0.5 text-[14px] leading-5 text-muted">
                  Visible par lui seul. Ces informations lui évitent les offres qui ne lui conviendraient pas.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {["Pourquoi maintenant", "Ce que je ne veux plus"].map((t) => (
                  <li key={t} className="rounded-pill border border-line bg-white px-3 py-1.5 text-[13px] leading-[18px] font-medium text-muted">
                    <span aria-hidden="true">○ </span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-9 text-[15px] leading-[22px] text-muted lg:mt-11">
            Profil fictif, à titre d&apos;illustration. Ce profil est ensuite comparé à votre offre et à votre culture
            sur 12 dimensions.{" "}
            <SmartLink href={ROUTES.matching} className="hit font-medium text-atlantic hover:underline">
              Voir le matching prédictif <span aria-hidden="true">→</span>
            </SmartLink>
          </p>
        </div>
      </section>

      {/* 7. Exemple d'échange */}
      <section className="wrap py-[72px] lg:py-[104px]" aria-labelledby="echange-titre">
        <RichHead
          eyebrow="Exemple"
          title="Un échange à l'oral, en direct."
          intro="Camille, commerciale B2B, 4 ans d'expérience. Hiron la vouvoie. Il pose une question, écoute, puis rebondit sur ce qu'elle vient de dire."
          id="echange-titre"
        />
        <div className="mt-8 grid gap-3.5 lg:mt-12 xl:grid-cols-[676px_minmax(0,1fr)] xl:gap-6">
          <figure
            aria-label="Exemple fictif&nbsp;: échange vocal entre Hiron et Camille"
            className="e min-w-0 rounded-[24px] border border-line bg-white p-4 lg:px-7 lg:py-6"
            data-t=".95,.7"
          >
            <p className="flex items-center gap-2 text-[14.5px] leading-5 font-medium text-text">
              <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-[#d64545]" />
              <span className="font-mono text-[11.5px] tracking-[0.04em] text-[#c23a3a] uppercase">En direct</span>
              Échange vocal<span className="-ml-1 max-sm:hidden">avec Hiron</span>
              <span className="ml-auto font-mono text-[13px] text-muted">03:12</span>
            </p>
            <div className="mt-4 flex flex-col gap-3.5 lg:mt-[18px] lg:gap-5">
              <Voice name="Hiron" state="écoute"><HironMark className="size-[38px] rounded-[10px] lg:size-11" /></Voice>
              <Voice name="Camille" state="parle…" active><Avatar who="camille-r" size={42} /></Voice>
            </div>
            <div className="mt-3.5 rounded-[16px] bg-soft p-3.5 lg:mt-5 lg:px-5 lg:py-4">
              <Label>Sous-titres ajoutés pour l&apos;exemple</Label>
              <dl className="mt-2.5 flex flex-col gap-2.5">
                {DIALOGUE.map(([who, at, line], i) => (
                  <div key={at}>
                    <dt className={cx("font-mono text-[11.5px] leading-4 font-medium", who === "Hiron" ? "text-text" : "text-atlantic")}>{who} · {at}</dt>
                    <dd className={cx("mt-0.5", i === 3 ? "text-[17px] leading-6 font-medium text-text lg:text-[20px] lg:leading-7" : "text-[14.5px] leading-[21px] text-muted lg:text-[15.5px]")}>
                      «&nbsp;{line}&nbsp;»
                      {i === 2 && (
                        <span className="mt-1.5 block w-fit rounded-[6px] border border-culture bg-white px-2 py-0.5 font-mono text-[10.5px] leading-4 text-[#1b6f96]">
                          Hiron rebondit sur la réponse
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div aria-hidden="true" className="mt-6">
              <div className="relative h-1.5 rounded-full bg-line">
                {FRISE.map(([l, w], i) => (
                  <span key={l} className={cx("absolute inset-y-0 rounded-full", i % 2 ? "bg-atlantic" : "bg-text")} style={{ left: `${l}%`, width: `${w}%` }} />
                ))}
                <span className="absolute top-1/2 left-[26.7%] size-3 -translate-1/2 rounded-full border-[2.5px] border-atlantic bg-white" />
              </div>
              <p className="mt-1.5 flex justify-between font-mono text-[11px] leading-4 text-muted"><span>0:00</span><span>{"\u007e"}12:00</span></p>
              <p className="mt-3 hidden gap-4 text-[13px] leading-4 text-muted lg:flex">
                <span className="flex items-center gap-1.5"><span className="h-1.5 w-3.5 rounded-full bg-text" />Hiron</span>
                <span className="flex items-center gap-1.5"><span className="h-1.5 w-3.5 rounded-full bg-atlantic" />Camille</span>
              </p>
            </div>
          </figure>
          <div className="e flex min-w-0 flex-col rounded-[24px] border-[1.5px] border-atlantic bg-white p-4 lg:p-7" data-t=".95,.7">
            <h3 className="font-mono text-[12px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">Ce que Hiron en retient</h3>
            <p className="mt-3.5 flex items-center gap-3 text-[17px] leading-6 font-semibold text-text">
              <Avatar who="camille-r" size={44} />
              <span>
                Camille R.
                <span className="block text-[14px] leading-5 font-normal text-muted">Commerciale B2B · 4 ans d&apos;expérience</span>
              </span>
            </p>
            <ul className="mt-4 mb-5 flex flex-col gap-3 lg:gap-4">
              {RETENU.map(([k, v]) => (
                <li key={k} className="flex gap-3 rounded-[14px] bg-positive-bg px-3.5 py-3">
                  <Tick className="text-[17px] leading-[22px]" />
                  <p className="text-[15px] leading-[22px] text-muted">
                    <b className="block font-semibold text-text">{k}</b>
                    {v}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-auto flex flex-wrap items-center gap-2 text-[14px] leading-5 text-muted">
              <span className="rounded-pill bg-atlantic px-2.5 py-1 text-[13px] leading-[18px] font-medium text-white">Profil validé par Camille</span>
              Aussitôt comparé à toutes les offres.
            </p>
          </div>
        </div>
        <p className="mt-4 text-[14px] leading-5 text-muted">
          Échange et profil fictifs. Les sous-titres sont ajoutés pour l&apos;exemple&nbsp;: le recruteur n&apos;a jamais accès à
          l&apos;enregistrement ni à la transcription de l&apos;échange.
        </p>
      </section>

      {/* 8. Pourquoi en direct */}
      <section className="bg-soft py-[72px] lg:py-[104px]" aria-labelledby="direct-titre">
        <div className="wrap">
          <RichHead eyebrow="Pourquoi en direct" title="Pourquoi un échange en direct." id="direct-titre" />
          <ol className="mt-8 grid gap-3.5 md:grid-cols-2 lg:mt-12 lg:gap-5 xl:grid-cols-4">
            {POURQUOI.map(([t, d], i) => (
              <li key={t} className="e rounded-[20px] bg-white p-5 lg:p-6 xl:min-h-[210px]" data-t=".95,.7">
                <span className="font-mono text-[13px] leading-5 font-medium text-atlantic">0{i + 1}</span>
                <h3 className="mt-2 text-[18px] leading-[23px] font-semibold text-text lg:text-[19px]">{t}</h3>
                <p className="mt-2.5 text-[15px] leading-[22px] text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Le candidat garde la main */}
      <section className="wrap pt-[72px] lg:pt-[104px]" aria-labelledby="transparence-titre">
        <RichHead
          eyebrow="Transparence et conformité"
          title="Le candidat garde la main."
          intro="Hiron sert à mieux connaître chaque candidat. Il ne décide jamais à la place de vos recruteurs."
          id="transparence-titre"
        />
        <ul className="mt-8 grid gap-3.5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {GARANTIES.map((g) => (
            <li key={g.title} className={cx("e", grey)} data-t=".95,.7">
              <div className="flex gap-2.5 lg:block">
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-positive-bg text-positive lg:size-[30px] lg:text-[17px]">✓</span>
                <h3 className="text-[18px] leading-[23px] font-semibold text-text lg:mt-2.5 lg:text-[19px]">{g.title}</h3>
              </div>
              <p className="mt-2 text-[15px] leading-[22px] text-muted">{g.text}</p>
              {g.source && (
                <p className="mt-2.5 text-[13.5px] leading-[19px] font-medium">
                  <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" className="hit text-atlantic hover:underline">
                    Source&nbsp;: règlement (UE) 2024/1689, article 5, paragraphe 1, point f <span aria-hidden="true">→</span>
                  </a>
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* 10. Côté candidat */}
      <section className="wrap pt-[72px] lg:pt-[104px]" aria-labelledby="candidat-titre">
        <div
          className="e flex flex-col items-start gap-6 rounded-[24px] bg-atlantic px-[22px] py-7 text-white lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-10"
          data-t=".95,.7"
        >
          <div className="max-w-[750px]">
            <p className="font-mono text-[12px] leading-4 font-medium tracking-[0.06em] text-sky uppercase">Côté candidat</p>
            <h2 id="candidat-titre" className="mt-3 text-[24px] leading-8 font-semibold lg:text-[30px] lg:leading-10">Vous cherchez un poste&nbsp;?</h2>
            <p className="mt-2.5 text-[16px] leading-[23px] text-[#d5e4ec] lg:text-[17px] lg:leading-[26px]">
              Un seul échange avec Hiron, 10 à 15 minutes, et votre profil à 360° est aussitôt comparé à toutes les offres
              de Hiry. Vous le vérifiez et vous le validez avant qu&apos;un recruteur le voie.
            </p>
          </div>
          <SmartLink href={ROUTES.candidats} className="shrink-0 rounded-pill bg-white px-5 py-3 text-[16px] leading-[22px] font-medium text-atlantic hover:bg-sky">
            Découvrir Hiry côté candidat <span aria-hidden="true">→</span>
          </SmartLink>
        </div>
      </section>

      <DiscoverMore
        eyebrow="À découvrir aussi"
        title="Les autres fonctionnalités de Hiry."
        cards={[DISCOVER.matching, DISCOVER.suivi, DISCOVER.redaction, DISCOVER.conformite]}
      />
      <div className="bg-soft">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal
        title="Voyez un profil à 360° sur vos postes, en 30 minutes."
        checks={[
          "Vos postes à pourvoir",
          "La compréhension de vos besoins",
          "Un profil à 360° et son score expliqué",
          "Le démarrage en 1 à 2 semaines",
        ]}
      />
    </SiteChrome>
  );
}

/** Pastille sombre au logo de Hiry : Hiron parle. */
function HironMark({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cx("grid shrink-0 place-items-center bg-text", className)}>
      <Image src="/brand/hiry-wordmark-blanc.svg" alt="" width={30} height={15} style={{ width: "66%", height: "auto" }} />
    </span>
  );
}
