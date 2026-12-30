// ============================================================
// À propos et espace presse (refonte/pages/a-propos.md ; Figma 317:3747
// desktop, 317:4352 mobile). Le menu et le footer mènent à #presse.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import Logo from "@/app/components/site/Logo";
import Timeline from "@/app/components/site/Timeline";
import CopyButton from "@/app/components/site/CopyButton";
import { Breadcrumb, CtaFinal, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx, Eyebrow, Halo, SmartLink } from "@/app/components/site/ui";
import { Halos } from "@/app/components/site/produit/ui";
import { DotEyebrow, RichHead } from "@/app/components/site/produit/rich";
import { PAGE_DATES } from "@/lib/site/pages";
import { ROUTES } from "@/lib/site/navigation";
import {
  breadcrumbLd,
  faqLd,
  graph,
  organizationLd,
  pageMetadata,
  softwareApplicationLd,
  webPageLd,
  websiteLd,
} from "@/lib/site/seo";

const TITLE = "À propos de Hiry\u00a0: l'ATS IA-native français, en bref";
const META =
  "Hiry, l'ATS IA-native français pour PME et ETI\u00a0: pourquoi il existe, son histoire, ses soutiens et l'essentiel en bref. Dès 199 € HT par mois.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: META, path: ROUTES.aPropos });

/** Page régénérée chaque jour : la pastille « Aujourd'hui » reste juste. */
export const revalidate = 86400;

/** À changer à chaque mise à jour du contenu de la page. */
const UPDATED = PAGE_DATES[ROUTES.aPropos];

/** Définition officielle, mot pour mot (fiche, § 2). Copiée telle quelle. */
const DEFINITION =
  "Hiry est un ATS IA-native français pour les PME et ETI. Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°. Le recruteur reçoit d'abord les profils compatibles, avec un score expliqué sur 12 dimensions. Données hébergées dans l'Union européenne.";

const FAQ: FaqEntry[] = [
  {
    question: "Hiry est-il un ATS\u00a0?",
    answer:
      "Oui. Hiry est un ATS IA-native\u00a0: il couvre tout le recrutement, de la création de l'offre à l'embauche.",
  },
  {
    question: "Combien coûte Hiry\u00a0?",
    answer:
      "À partir de 199\u00a0€ HT par mois (Starter, payé à l'année). Growth\u00a0: 399\u00a0€ HT par mois payé à l'année. Flex, sans engagement\u00a0: 399\u00a0€ HT pour 30 jours. ETI et grands comptes sur devis. Aucun frais de mise en place.",
  },
  {
    question: "Qu'est-ce que Hiron\u00a0?",
    answer:
      "Hiron est l'IA de Hiry. Chaque candidat échange une seule fois avec Hiron, pendant 10 à 15 minutes, à l'oral, pour créer son profil à 360°.",
  },
  { question: "Où sont hébergées les données\u00a0?", answer: "Dans l'Union européenne." },
  {
    question: "Qui a fondé Hiry\u00a0?",
    answer:
      "Maxime Noguès, fondateur et CTO, et Stéphanie Noguès, co-fondatrice et COO. Hiry est incubée à L'Escalator, à Levallois-Perret.",
  },
  {
    question: "En combien de temps démarre-t-on\u00a0?",
    answer: "En 1 à 2 semaines après la démo. Vos offres et candidatures existantes sont reprises.",
  },
];

const MONO = "font-mono text-[10.5px] leading-[14px] font-medium tracking-[0.03em] uppercase";
const CARD = "rounded-[20px] border border-line bg-white";
const NIGHT = "bg-[linear-gradient(140deg,#0f4b70_0%,#0b2433_71%)] text-white";

// ── Hero : carte « Hiry en bref » ────────────────────────────

// Décision 1 : la maquette ajoutait « écoles et CFA en second plan » sous
// « PME et ETI ». Retiré.
const FAITS: { label: string; value: string; note?: string; bar: string }[] = [
  { label: "Catégorie", value: "ATS IA-native", note: "logiciel de recrutement", bar: "bg-atlantic" },
  { label: "Pour", value: "PME et ETI", bar: "bg-culture" },
  { label: "Prix", value: "dès 199\u00a0€ HT", note: "par mois, Starter payé à l'année", bar: "bg-positive" },
  { label: "Données", value: "Hébergées dans l'UE", bar: "bg-[#003399]" },
  { label: "Démarrage", value: "1 à 2 semaines", note: "après la démo", bar: "bg-warm" },
];

function CarteEnBref() {
  const [y, m, d] = UPDATED.split("-");
  return (
    <section
      aria-label="Hiry en bref"
      className="mx-auto mt-10 w-full max-w-[1100px] overflow-hidden rounded-[24px] border border-line bg-white text-left shadow-[0_30px_70px_rgb(14_26_36/0.1)] lg:mt-16 lg:rounded-[28px]"
    >
      <div className="relative h-[38px] border-b border-line bg-soft lg:h-11">
        <p className="flex justify-between px-4 pt-3 font-mono text-[10.5px] leading-[14px] font-medium tracking-[0.05em] uppercase lg:px-6 lg:pt-3.5 lg:text-[11.5px]">
          <span className="text-atlantic">Hiry · en bref</span>
          <span className="text-muted">
            <span className="max-sm:sr-only">Mis à jour le </span>
            <time dateTime={UPDATED}>{`${d}.${m}.${y}`}</time>
          </span>
        </p>
        {/* Règle graduée : un trait tous les 10 px, plus long tous les 100 px. */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[5px] bg-[repeating-linear-gradient(90deg,#cbd5dc_0_1px,transparent_1px_10px)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2.5 bg-[repeating-linear-gradient(90deg,var(--color-text)_0_1px,transparent_1px_100px)] lg:h-3.5"
        />
      </div>
      <div className="flex flex-col gap-4 p-4 sm:p-6 lg:gap-7 lg:p-7 xl:flex-row xl:items-center">
        <div className="flex items-center justify-between gap-4 xl:w-[218px] xl:shrink-0 xl:flex-col xl:items-start xl:justify-center xl:gap-2.5 xl:self-stretch xl:border-r xl:border-line">
          <Logo title="" className="h-[34px] w-auto text-text xl:h-[50px]" />
          <div className="max-xl:text-right">
            <p className="text-[15px] leading-5 font-semibold text-text xl:text-[17px] xl:leading-[22px]">ATS IA-native français</p>
            <p className="mt-0.5 font-mono text-[12.5px] leading-4 font-medium text-atlantic xl:mt-2 xl:text-[13.5px]">hiry.fr</p>
          </div>
        </div>
        <dl className="grid min-w-0 flex-1 grid-cols-2 gap-2.5 md:grid-cols-5 lg:gap-3">
          {FAITS.map((f) => (
            <div key={f.label} className="min-w-0 rounded-[14px] bg-soft p-3 last:max-md:col-span-2 lg:rounded-[16px] lg:p-4">
              <dt className={cx(MONO, "text-muted")}>
                <span aria-hidden="true" className={cx("mb-2 block h-[3px] w-4 rounded-[2px] lg:w-[18px]", f.bar)} />
                {f.label}
              </dt>
              <dd className="mt-1.5 text-[15.5px] leading-5 font-semibold text-text lg:text-[16.5px] lg:leading-[21px]">
                {f.value}
                {f.note && <span className="mt-1.5 block text-[13px] leading-[17px] font-normal text-muted">{f.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="flex justify-between gap-4 border-t border-line px-4 py-3 font-mono text-[10.5px] leading-[14px] font-medium text-faint lg:px-7 lg:py-3.5 lg:text-[11.5px]">
        <span>Société créée le 11&nbsp;mai 2026 · Levallois-Perret</span>
        <span className="max-sm:hidden">hiry.fr/fr/a-propos</span>
      </p>
    </section>
  );
}

// ── Pourquoi ─────────────────────────────────────────────────

const IDEES = [
  {
    title: "L'ATS classique suit des CV. Hiry révèle des profils.",
    text: "Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°.",
    tone: "bg-accent text-atlantic",
  },
  {
    title: "Des profils, pas des CV.",
    text: "Vous recevez d'abord 5 à 10 profils compatibles au lieu de lire 100 candidatures.",
    tone: "bg-lilac text-violet",
  },
  {
    title: "L'IA propose, le recruteur choisit.",
    text: "Chaque score est expliqué. La décision reste toujours humaine.",
    tone: "bg-positive-bg text-positive",
  },
];

// ── Histoire ─────────────────────────────────────────────────

// Dates 03, 04 et 05 à confirmer (fiche, « À fournir par Hiry »). Le jour sert
// seulement à placer le repère : seul le mois est affiché.
const ETAPES = [
  { iso: "2025-05-15", date: "Mai 2025", title: "Incubation à L'Escalator", text: "Hiry entre à L'Escalator, l'incubateur de Levallois-Perret.", tone: "bg-accent text-atlantic" },
  { iso: "2026-05-11", date: "11 mai 2026", title: "Création de la société", text: "Hiry devient une société, installée à L'Escalator.", tone: "bg-positive-bg text-positive" },
  { iso: "2026-06-15", date: "Juin 2026", title: "VivaTech", text: "Interview de Samuel Etienne sur le salon.", tone: "bg-rose-bg text-rose" },
  { iso: "2026-10-14", date: "Octobre 2026", title: "Les profils expérimentés", text: "Hiry s'ouvre aux profils de 3 à 15 ans d'expérience.", tone: "bg-lilac text-violet" },
  { iso: "2026-12-04", date: "Décembre 2026", title: "Accélérateur du Lab RH", text: "Hiry rejoint l'accélérateur du Lab RH.", tone: "bg-white/15 text-sky" },
];

// ── Limites ──────────────────────────────────────────────────

const LIMITES = [
  ["Aucune décision automatique.", "Hiry ne refuse aucun candidat à votre place."],
  ["Aucune reconnaissance des émotions.", "Jamais le ton de la voix."],
  ["Aucun accès à l'enregistrement.", "Le recruteur ne voit ni l'enregistrement ni la transcription de l'échange."],
  ["Aucune base de CV achetée.", "Les candidats viennent de vos offres et de Hiry."],
  ["Aucun modèle entraîné par Hiry.", "Hiry n'entraîne pas ses propres modèles d'IA."],
  ["Ni paie ni contrats de travail.", "Hiry s'arrête à l'embauche."],
];

// ── Médias ───────────────────────────────────────────────────

/** Lien de l'épisode « Ça commence comme ça » : à fournir. Sans lien, pas de bouton. */
const EPISODE_URL: string | null = null;

interface Media {
  type: string;
  title: string;
  action: string;
  /** Lien déjà en ligne sur le site actuel, ou `null` s'il reste à fournir. */
  href: string | null;
  head: string;
  tone: string;
  /** Couleur du type sur ordinateur. */
  label: string;
  icon: ReactNode;
}

const MEDIAS: Media[] = [
  {
    type: "Interview",
    title: "Samuel Etienne, à VivaTech",
    action: "Regarder",
    href: "https://www.youtube.com/watch?v=OkLo5rx3a5U&t=1990s",
    head: "lg:bg-[linear-gradient(100deg,#f9d9e3,#ffeadd)]",
    tone: "text-rose max-lg:bg-rose-bg",
    label: "lg:text-rose",
    icon: <path d="M5 3.2v9.6l8-4.8z" fill="currentColor" />,
  },
  {
    type: "Podcast",
    title: "40 Nuances de Next",
    action: "Écouter",
    href: "https://www.youtube.com/watch?v=zKQgt3woKDg",
    head: "lg:bg-[linear-gradient(100deg,#e3dcfa,#d9f1fc)]",
    tone: "text-violet max-lg:bg-lilac",
    label: "lg:text-violet",
    icon: <path d="M8 1.8a2.2 2.2 0 012.2 2.2v3.6a2.2 2.2 0 11-4.4 0V4A2.2 2.2 0 018 1.8zM3.6 7.6a4.4 4.4 0 008.8 0M8 12v2.4" />,
  },
  {
    type: "Article",
    title: "RF Entrepreneurs",
    action: "Lire l'article",
    href: null,
    head: "lg:bg-[linear-gradient(100deg,#d9eefa,#eff9fd)]",
    tone: "text-atlantic max-lg:bg-accent",
    label: "lg:text-atlantic",
    icon: <path d="M3.5 2h9v12h-9zM6 5.2h4M6 8h4M6 10.8h2.4" />,
  },
];

const SOUTIENS = ["L'Escalator", "Google for Startups", "Le Lab RH", "Station F", "Partenaire de l'APEC"];

/** Onde sonore : illustration de Hiry, pas la pochette du podcast. */
const ONDE = [31, 79, 38, 45, 54, 78, 68, 48, 38, 45, 87, 42, 68, 34, 62, 50, 82, 56, 40, 48, 60, 86, 45, 52, 32, 75, 44, 80, 48, 38, 58, 70, 78, 46, 36, 42, 84, 38, 70, 36, 56, 60, 76, 66];

// ── Kit média ────────────────────────────────────────────────

/** Fichier ZIP du kit : à fournir. Sans fichier, « bientôt » et pas de lien. */
const KIT_URL: string | null = null;
const KIT = [
  ["Logos Hiry", "SVG et PNG"],
  ["Photos des fondateurs", "JPG"],
  ["Captures de la plateforme", "PNG"],
  ["Description officielle", "TXT"],
];

export default async function AProposPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.aPropos}>
      <JsonLd
        data={graph(
          organizationLd({
            legalName: "Hiry",
            foundingDate: "2026-05-11",
            description: DEFINITION,
            disambiguatingDescription: "Hiry (hiry.fr) est une société française indépendante, sans lien avec hiry.com.",
            subjectOf: [
              { "@type": "VideoObject", name: "Samuel Etienne, à VivaTech", url: MEDIAS[0].href },
              { "@type": "PodcastEpisode", name: "40 Nuances de Next", url: MEDIAS[1].href },
            ],
          }),
          websiteLd(),
          webPageLd({ path: ROUTES.aPropos, name: TITLE, description: META, type: "AboutPage", dateModified: UPDATED }),
          softwareApplicationLd(),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "À propos" }], ROUTES.aPropos),
        )}
      />

      {/* 1. Hero */}
      <section className="relative pt-5 pb-14 lg:pt-6 lg:pb-[104px]">
        <Halos>
          <Halo color="sky" size={520} className="top-[80px] left-[-280px] xl:top-[60px] xl:left-[calc(50%-900px)]" />
          <Halo color="peach" size={480} className="top-[420px] left-[60%] xl:top-[20px] xl:left-[calc(50%+320px)]" />
          <Halo color="sky" size={420} className="top-[460px] left-[calc(50%-210px)] opacity-60 max-lg:hidden" />
        </Halos>
        <div className="wrap relative z-[1]">
          <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "À propos" }]} className="max-lg:flex max-lg:justify-center" />
          <div className="mt-6 flex flex-col items-center text-center lg:mt-7">
            <h1 className="max-w-[1040px] text-[36px] leading-[1.06] font-semibold tracking-[-0.03em] text-text max-[359px]:text-[32px] lg:text-[60px]">
              <DotEyebrow dot="bg-positive" className="mx-auto">
                À propos de Hiry
              </DotEyebrow>{" "}
              Nous avons réinventé l&apos;ATS. <span className="text-gradient">Pour qu&apos;il trouve enfin les bons profils.</span>
            </h1>
            <p className="mt-5 max-w-[720px] text-[16px] leading-[25px] text-muted lg:mt-6 lg:text-[19px] lg:leading-[29px]">
              Hiry est un ATS IA-native français, créé pour que les PME et ETI reçoivent enfin les bons profils. Pourquoi il existe,
              son histoire, et ce qu&apos;il faut savoir.
            </p>
            <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-x-5 gap-y-1 sm:flex-row sm:items-center lg:mt-8">
              <Button href={ROUTES.demo} className="text-[16px]">Réserver une démo</Button>
              <Button href={ROUTES.commentCaMarche} variant="link" className="text-[16px]">Voir comment ça marche</Button>
            </div>
          </div>
          <CarteEnBref />
        </div>
      </section>

      {/* 2. Qu'est-ce que Hiry ? */}
      <div className="wrap">
        <section aria-labelledby="definition-titre" className="relative z-[1] grid items-center gap-6 rounded-[24px] bg-accent p-6 lg:grid-cols-[minmax(0,1fr)_356px] lg:gap-11 lg:rounded-[28px] lg:p-10">
          <div>
            <p className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.05em] text-atlantic uppercase">En bref</p>
            <h2 id="definition-titre" className="mt-3 text-[25px] leading-[1.24] font-semibold tracking-[-0.01em] text-text lg:text-[29px]">
              Qu&apos;est-ce que Hiry&nbsp;?
            </h2>
            <p className="mt-3.5 text-[16px] leading-[25px] text-text lg:mt-4 lg:text-[18px] lg:leading-7">{DEFINITION}</p>
          </div>
          <div className="rounded-[20px] bg-white p-[18px] lg:p-7">
            <p className={cx(MONO, "text-faint")}>Le principe</p>
            <p className="mt-2 text-[19px] leading-[23px] font-semibold text-text lg:mt-3 lg:text-[23px] lg:leading-7">
              L&apos;IA propose, le recruteur choisit.
            </p>
            <Button href={ROUTES.commentCaMarche} variant="link" className="mt-1 lg:mt-2">
              Voir comment ça marche
            </Button>
          </div>
        </section>
      </div>

      {/* 3. Pourquoi */}
      <section className="bg-fade-soft py-[96px] lg:mt-4 lg:py-[140px]" aria-labelledby="pourquoi-titre">
        <div className="wrap grid gap-3.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:items-center lg:gap-14">
          <div className="e" data-t=".95,.7">
            <Eyebrow className="max-lg:text-[12px]">Pourquoi Hiry existe</Eyebrow>
            <h2 id="pourquoi-titre" className="mt-3 text-[38px] leading-[1.08] font-semibold tracking-[-0.03em] text-text lg:mt-4 lg:text-[56px]">
              Le CV ne dit pas tout.
            </h2>
            <p className="mt-4 text-[16px] leading-[26px] text-muted lg:mt-6 lg:text-[18px] lg:leading-[29px]">
              Un CV liste des postes et des mots-clés. Il ne dit ni ce que la personne a vraiment accompli, ni comment elle travaille,
              ni ce qui la fait avancer. Résultat&nbsp;: les entreprises trient des candidatures une par une, et passent à côté des bons
              profils. Nous avons créé Hiry pour changer ça.
            </p>
            <div className={cx(CARD, "mt-7 flex flex-col gap-x-5 gap-y-2 p-5 sm:flex-row sm:items-center lg:mt-5 lg:px-6")}>
              <p className="shrink-0 text-[38px] leading-[1.2] font-semibold tracking-[-0.03em] whitespace-nowrap text-atlantic lg:text-[42px]">83,6&nbsp;%</p>
              <p className="text-[16px] leading-[23px] text-text">
                des recruteurs qui anticipent des difficultés citent l&apos;inadéquation des profils.
                <a
                  href="https://statistiques.francetravail.org/BMO"
                  target="_blank"
                  rel="noopener"
                  className="hit mt-1 block w-fit text-[14px] leading-5 font-medium text-atlantic underline-offset-2 hover:underline"
                >
                  France Travail, enquête BMO 2026 <span aria-hidden="true">→</span>
                </a>
              </p>
            </div>
          </div>
          <ol className="flex flex-col gap-3.5 lg:gap-4">
            {IDEES.map((d, i) => (
              <li key={d.title} className={cx("e flex gap-3.5 p-[18px] lg:gap-[18px] lg:px-6 lg:py-[22px]", CARD)} data-t=".95,.7">
                <span aria-hidden="true" className={cx("grid size-[34px] shrink-0 place-items-center rounded-[10px] font-mono text-[12.5px] font-medium lg:size-10 lg:rounded-[12px] lg:text-[13.5px]", d.tone)}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-[17px] leading-[22px] font-semibold text-text lg:text-[18.5px] lg:leading-6">{d.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[22px] text-muted">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Histoire */}
      <section className="relative py-10 lg:py-[60px]" aria-labelledby="histoire-titre">
        <Halos>
          <Halo color="sky" size={440} className="top-[220px] left-[calc(50%-900px)] max-lg:hidden" />
          <Halo color="peach" size={440} className="top-[260px] left-[calc(50%+340px)] max-lg:hidden" />
        </Halos>
        <div className="wrap relative z-[1]">
          <RichHead
            eyebrow="Notre histoire"
            title="De l'idée à l'ATS."
            intro="Les grandes étapes de Hiry, de l'incubation à aujourd'hui."
            id="histoire-titre"
            large
          />
          <div aria-hidden="true" className="mt-14 max-lg:hidden">
            <Timeline
              start="2025-04-01"
              end="2027-03-01"
              startLabel="2025"
              marks={ETAPES.map((e, i) => ({ date: e.iso, label: `0${i + 1}`, title: e.title }))}
            />
          </div>
          <ol className="max-lg:mt-9 lg:mt-9 lg:grid lg:grid-cols-5 lg:gap-4">
            {ETAPES.map((e, i) => {
              const dark = i === ETAPES.length - 1;
              return (
                <li key={e.title} className="relative flex min-w-0 max-lg:pb-6 max-lg:pl-7 last:max-lg:pb-0">
                  <span aria-hidden="true" className="absolute inset-y-0 left-0 flex w-3.5 flex-col items-center lg:hidden">
                    <span className={cx("mt-[21px] size-2 shrink-0 rounded-full", dark ? "bg-culture" : "bg-atlantic")} />
                    {!dark && <span className="mt-1 w-0.5 flex-1 bg-line" />}
                  </span>
                  <div className={cx("e w-full min-w-0 rounded-[20px] p-4 lg:p-5", dark ? NIGHT : "border border-line bg-white text-text")} data-t=".95,.7">
                    <p className={cx("w-fit rounded-pill px-[9px] py-1 font-mono text-[10.5px] leading-[13px] font-medium tracking-[0.02em] uppercase", e.tone)}>
                      0{i + 1} · {e.date}
                    </p>
                    <h3 className="mt-2.5 text-[17px] leading-[22px] font-semibold lg:text-[18px]">{e.title}</h3>
                    <p className={cx("mt-2 text-[14.5px] leading-[21px]", dark ? "text-[#b9cfdc]" : "text-muted")}>{e.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 5. Limites */}
      <section className="bg-fade-soft py-[96px] lg:mt-6 lg:py-[132px]" aria-labelledby="limites-titre">
        <div className="wrap">
          <RichHead
            eyebrow="Limites"
            title="Ce que Hiry ne fait pas."
            intro="Savoir ce qu'un outil ne fait pas aide autant que savoir ce qu'il fait."
            id="limites-titre"
            large
          />
          <ul className="mt-9 grid gap-3 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-5">
            {LIMITES.map(([title, text]) => (
              <li key={title} className={cx("e flex gap-3.5 p-[18px] lg:gap-4 lg:p-[22px]", CARD)} data-t=".95,.7">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-rose-bg text-rose lg:size-9 lg:rounded-[10px]">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-[17px] leading-[22px] font-semibold text-text">{title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[21.5px] text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Médias et soutiens */}
      <section className="wrap py-10 lg:py-[60px]" aria-labelledby="medias-titre">
        <RichHead eyebrow="Ils parlent de Hiry" title="Hiry dans les médias." id="medias-titre" large />
        <article className="e mt-8 overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_24px_60px_rgb(14_26_36/0.08)] md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:mt-11 lg:min-h-[300px] lg:rounded-[28px]" data-t=".95,.7">
          <div aria-hidden="true" className="flex flex-col justify-between gap-6 bg-[linear-gradient(155deg,#5b45b8_0%,#2b9ac9_72%)] p-[22px] text-white lg:p-8">
            <span className={cx(MONO, "w-fit rounded-pill bg-white/20 px-[11px] py-[5px] max-md:hidden")}>Podcast</span>
            <svg viewBox="0 0 350 90" className="h-[54px] w-full max-w-[350px] lg:h-[90px]" preserveAspectRatio="xMinYMid meet" stroke="#fff" strokeWidth="4" strokeLinecap="round">
              {ONDE.map((h, i) => (
                <line key={i} x1={2 + i * 8} x2={2 + i * 8} y1={45 - (h - 4) / 2} y2={45 + (h - 4) / 2} />
              ))}
            </svg>
            <span className="text-[23px] leading-[1.2] font-semibold tracking-[-0.01em] max-md:hidden lg:text-[31px]">Ça commence comme ça</span>
          </div>
          <div className="flex flex-col items-start justify-center p-5 lg:p-10">
            <p className={cx(MONO, "flex gap-2")}>
              <span className="rounded-pill bg-text px-[11px] py-[4.5px] text-white">Nouveau</span>
              <span className="rounded-pill bg-lilac px-[11px] py-[4.5px] text-violet">Podcast</span>
            </p>
            <h3 className="mt-3.5 text-[24px] leading-[1.24] font-semibold tracking-[-0.01em] text-text lg:mt-4 lg:text-[31px]">Ça commence comme ça</h3>
            <p className="mt-2.5 text-[16px] leading-6 text-muted lg:mt-3.5 lg:text-[17px]">Maxime Noguès, fondateur et CTO de Hiry, invité du podcast.</p>
            {EPISODE_URL && (
              <Button href={EPISODE_URL} target="_blank" rel="noopener" className="mt-4">
                Écouter l&apos;épisode
              </Button>
            )}
          </div>
        </article>
        <ul className="mt-3.5 grid gap-3 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {MEDIAS.map((m) => (
            <li
              key={m.title}
              className={cx("e relative flex min-w-0 items-center gap-3.5 overflow-hidden rounded-[20px] border border-line bg-white p-4 lg:flex-col lg:items-stretch lg:gap-0 lg:p-0", m.href && "transition-colors hover:border-atlantic")}
              data-t=".95,.7"
            >
              <div className={cx("flex shrink-0 items-center justify-between lg:h-[84px] lg:px-5", m.head)}>
                <span aria-hidden="true" className={cx("grid size-10 place-items-center rounded-[12px] lg:bg-white", m.tone)}>
                  <svg viewBox="0 0 16 16" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    {m.icon}
                  </svg>
                </span>
              </div>
              <div className="min-w-0 lg:px-[22px] lg:pt-5 lg:pb-[22px]">
                <p className={cx(MONO, "text-faint lg:absolute lg:top-[35px] lg:right-5", m.label)}>{m.type}</p>
                <h3 className="text-[17px] leading-[22px] font-semibold text-text lg:text-[20px] lg:leading-[25px]">{m.title}</h3>
                {m.href && (
                  <SmartLink
                    href={m.href}
                    target="_blank"
                    rel="noopener"
                    className="mt-1 block w-fit text-[15px] leading-5 font-medium text-atlantic after:absolute after:inset-0 after:rounded-[20px] lg:mt-2"
                  >
                    {m.action} <span className="sr-only">: {m.title}</span>
                    <span aria-hidden="true">→</span>
                  </SmartLink>
                )}
              </div>
            </li>
          ))}
        </ul>
        <h3 className="mt-14 font-mono text-[12px] leading-4 font-medium tracking-[0.05em] text-faint uppercase lg:mt-24">Ils nous accompagnent</h3>
        {/* Logos des soutiens à fournir : noms en texte, comme la maquette. */}
        <ul className="mt-3 grid grid-cols-2 gap-2.5 lg:mt-10 lg:grid-cols-5 lg:gap-0">
          {SOUTIENS.map((s) => (
            <li
              key={s}
              className="grid min-h-16 place-items-center rounded-[16px] border border-line bg-white px-2 text-center text-[15px] leading-5 font-medium text-muted last:max-lg:col-span-2 lg:min-h-[88px] lg:rounded-none lg:text-[18px] lg:leading-6 lg:not-first:border-l-0"
            >
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* 7. Pour parler de Hiry */}
      <section id="presse" className="relative bg-fade-soft py-[96px] lg:py-[132px]" aria-labelledby="presse-titre">
        <Halos>
          <Halo color="sky" size={420} className="top-[240px] left-[calc(50%-900px)] max-lg:hidden" />
          <Halo color="peach" size={420} className="top-[200px] left-[calc(50%+360px)] max-lg:hidden" />
        </Halos>
        <div className="wrap relative z-[1]">
          <RichHead
            eyebrow="Pour la presse et les IA"
            title="Pour parler de Hiry."
            intro="La description officielle et tout ce qu'il faut pour écrire sur Hiry."
            id="presse-titre"
            large
          />
          <div className="mt-9 grid gap-3.5 lg:mt-12 lg:grid-cols-[minmax(0,760fr)_minmax(0,420fr)] lg:gap-5">
            <div className={cx("e on-night rounded-[24px] p-6 lg:rounded-[28px] lg:p-10", NIGHT)} data-t=".95,.7">
              <h3 className="font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.05em] text-sky uppercase">Description officielle</h3>
              <blockquote className="mt-5 text-[18px] leading-[26px] lg:mt-6 lg:text-[22px] lg:leading-8">«&nbsp;{DEFINITION}&nbsp;»</blockquote>
              <div className="mt-5 lg:mt-6">
                <CopyButton
                  text={DEFINITION}
                  label="Copier la description"
                  className="btn min-h-11 cursor-pointer bg-white !px-[18px] !py-[11px] text-atlantic hover:bg-sky"
                />
              </div>
            </div>
            <div className="e rounded-[24px] border border-line bg-white p-[22px] shadow-[0_16px_40px_rgb(14_26_36/0.06)] lg:rounded-[28px] lg:p-8" data-t=".95,.7">
              <h3 className="font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.05em] text-atlantic uppercase">
                Kit média{!KIT_URL && " · bientôt"}
              </h3>
              <ul className="mt-3 lg:mt-4">
                {KIT.map(([name, format], i) => (
                  <li key={name} className={cx("flex items-center gap-3 py-3", i > 0 && "border-t border-line")}>
                    <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-accent text-atlantic">
                      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3.5 2h6l3 3v9h-9zM9.5 2v3h3" />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-[16px] leading-5 font-medium text-text">{name}</span>
                      <span className="block font-mono text-[11.5px] leading-[15px] text-faint">{format}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {KIT_URL && (
                <Button href={KIT_URL} download className="mt-3 w-full">
                  Télécharger le kit média
                </Button>
              )}
              <Button href="mailto:contact@hiry.fr" variant="link" className="mt-2">
                Contact presse&nbsp;: écrire à l&apos;équipe
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Faq items={FAQ} closedOnMobile />
      <CtaFinal className="!pt-0" />
    </SiteChrome>
  );
}
