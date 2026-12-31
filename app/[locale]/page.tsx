// ============================================================
// Home (refonte/pages/home.md ; Figma 133:4720 desktop, 133:7345 mobile).
// 4 transitions au défilement (animations-transitions.md) : fenêtre du hero,
// mots du manifeste, colonne Hiry de l'avant / après, feuille Candidats.
// ============================================================
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import ComparisonTable, {
  type ComparisonRow,
} from "@/app/components/site/ComparisonTable";
import { CtaFinal, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, SmartLink } from "@/app/components/site/ui";
import HeroWindow from "@/app/components/site/home/HeroWindow";
import ManifesteAnim from "@/app/components/site/home/ManifesteAnim";
import FeatureTabs, {
  type FeatureTab,
} from "@/app/components/site/home/FeatureTabs";
import TarifsBento from "@/app/components/site/home/TarifsBento";
import { APP_LINKS, ROUTES } from "@/lib/site/navigation";
import {
  absoluteUrl,
  faqLd,
  graph,
  organizationLd,
  pageMetadata,
  softwareApplicationLd,
  websiteLd,
} from "@/lib/site/seo";

const TITLE = "L'ATS réinventé pour révéler les talents | Hiry";
const DESCRIPTION =
  "Hiry, l'ATS IA-native des PME et ETI : chaque candidat échange une fois avec Hiron pour créer son profil à 360°. Recevez d'abord les profils compatibles.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.home,
});

const SOUTIENS = [
  "L'Escalator",
  "Google for Startups",
  "Le Lab RH",
  "Station F",
  "Partenaire de l'APEC",
];

const AVANT_APRES: ComparisonRow[] = [
  {
    label: "Ce que vous recevez",
    other: "Des CV à trier",
    hiry: "Des profils à 360°, les compatibles d'abord",
  },
  {
    label: "Quand le candidat est évalué",
    other: "Après sa candidature, par vous",
    hiry: "Avant sa candidature, pendant 10 à 15 minutes avec Hiron",
  },
  {
    label: "Ce qui ressort",
    other: "Le parcours et les mots du CV",
    hiry: "Compétences démontrées, motivation, façon de travailler",
  },
  {
    label: "Comment le profil est analysé",
    other:
      "Une recherche de mots-clés dans le CV, avec une IA souvent de façade",
    hiry: "Une analyse sémantique du sens et du contexte (NLP), puis notre algorithme de matching",
  },
  {
    label: "Comment le classement s'explique",
    other: "Les filtres que vous réglez",
    hiry: "Un score de compatibilité expliqué sur 12 dimensions",
  },
];

const FACTS = [
  [
    "Score expliqué",
    "Chaque score est expliqué. Ce n'est jamais une probabilité de réussite.",
  ],
  [
    "Rien n'est caché",
    "Toutes les candidatures restent accessibles. Chaque étape est tracée.",
  ],
  [
    "Données dans l'UE",
    "Données hébergées dans l'Union européenne. RGPD. Conçu pour l'AI Act.",
  ],
  [
    "Décision humaine",
    "Aucune décision automatique. Vous gardez la main à chaque étape.",
  ],
] as const;

const TABS: FeatureTab[] = [
  {
    title: "Besoins et offre",
    text: "Décrivez votre besoin. Hiry rédige l'offre avec vous et définit les critères qui comptent, pour le poste et pour votre équipe.",
    link: "Découvrir la rédaction d'offre",
    href: ROUTES.redaction,
  },
  {
    title: "Diffusion",
    text: "Publiez votre offre en un clic sur une dizaine de jobboards. Toutes les candidatures arrivent au même endroit.",
    link: "Découvrir la multidiffusion",
    href: ROUTES.redaction,
  },
  {
    title: "Matching",
    text: "Chaque candidat échange une seule fois avec Hiron, à l'oral, pendant 10 à 15 minutes, pour créer son profil à 360°. Ce profil est comparé à votre offre et à votre culture sur 12 dimensions. Les compatibles à plus de 70\u00a0% arrivent en tête, avec un score expliqué.",
    link: "Découvrir le matching",
    href: ROUTES.matching,
  },
  {
    title: "Suivi",
    text: "Un suivi partagé avec vos recruteurs et vos managers. Les avis, les entretiens et chaque étape au même endroit.",
    link: "Découvrir le suivi des candidats",
    href: ROUTES.suivi,
  },
  {
    title: "Décision",
    text: "L'IA propose, vous choisissez. Toutes les candidatures restent accessibles et chaque étape est tracée.",
    link: "Découvrir la décision en équipe",
    href: ROUTES.suivi,
  },
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce que Hiry\u00a0?",
    answer:
      "Hiry est un ATS IA-native français pour les PME et ETI. Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°. Le recruteur reçoit d'abord les profils compatibles, avec un score expliqué sur 12 dimensions. Données hébergées dans l'Union européenne.",
  },
  {
    question: "Comment se passe l'échange avec Hiron\u00a0?",
    answer:
      "Le candidat échange une seule fois avec Hiron, à l'oral, pendant 10 à 15 minutes. Cet échange crée son profil à 360°\u00a0: ce qu'il sait faire, ce qui le motive, sa façon de travailler. Il ne refait pas d'entretien à chaque offre\u00a0: dès qu'il est validé, son profil est comparé à toutes les offres de Hiry, à commencer par les vôtres.",
  },
  {
    question: "Les candidats acceptent-ils l'échange avec Hiron\u00a0?",
    answer:
      "L'échange n'a lieu qu'une fois, pour créer son profil à 360°, et dure 10 à 15 minutes à l'oral. Le candidat y montre ce que son CV ne dit pas, puis postule à vos offres avec ce profil.",
  },
  {
    question: "L'IA choisit-elle les candidats à ma place\u00a0?",
    answer:
      "Non. L'IA propose, vous choisissez. Hiry présente d'abord les candidats compatibles à plus de 70\u00a0%, avec un score expliqué. Vous pouvez baisser ce seuil quand vous le souhaitez\u00a0: toutes les candidatures restent accessibles et chaque décision reste humaine.",
  },
  {
    question: "Où sont hébergées les données\u00a0?",
    answer:
      "Dans l'Union européenne. Hiry respecte le RGPD et est conçu pour l'AI Act dès le premier jour.",
  },
  {
    question: "Où sont diffusées mes offres\u00a0?",
    answer:
      "Hiry diffuse vos offres sur une dizaine de jobboards, dont France Travail, Welcome to the Jungle et l'APEC, depuis la plateforme. Toutes les candidatures arrivent au même endroit.",
  },
  {
    question: "Combien coûte Hiry\u00a0?",
    answer:
      "À partir de 199\u00a0€ HT par mois, payé à l'année (249\u00a0€ HT en paiement mensuel), pour 1 à 3 offres actives et jusqu'à 10 utilisateurs. Chaque offre comprend toute la plateforme, la préqualification par Hiron et le matching prédictif sur 12 dimensions avec score expliqué, sans frais de mise en place. Au-delà de 10 offres actives, une offre sur devis. Le détail est sur la page Tarifs.",
    rich: (
      <>
        À partir de 199&nbsp;€ HT par mois, payé à l&apos;année (249&nbsp;€ HT
        en paiement mensuel), pour 1 à 3 offres actives et jusqu&apos;à 10
        utilisateurs. Chaque offre comprend toute la plateforme, la
        préqualification par Hiron et le matching prédictif sur 12 dimensions
        avec score expliqué, sans frais de mise en place. Au-delà de 10 offres
        actives, une offre sur devis. Le détail est sur la page{" "}
        <SmartLink
          href={ROUTES.tarifs}
          className="font-medium text-atlantic underline underline-offset-2"
        >
          Tarifs
        </SmartLink>
        .
      </>
    ),
  },
  {
    question: "Puis-je reprendre mes offres et candidatures existantes\u00a0?",
    answer:
      "Oui. Hiry est plug and play\u00a0: vos offres et candidatures existantes sont reprises au démarrage, sans paramétrage lourd. Vos données restent les vôtres et peuvent être exportées à tout moment.",
  },
  {
    question: "En combien de temps peut-on démarrer\u00a0?",
    answer: "En 1 à 2 semaines après la démo.",
  },
];

const SOFTWARE_DESCRIPTION =
  "Hiry est un ATS IA-native français pour les PME et ETI. Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°. Le recruteur reçoit d'abord les profils compatibles, avec un score expliqué sur 12 dimensions. Données hébergées dans l'Union européenne.";

const MANIFESTE_WORDS = ["Le", "CV", "ne", "dit", "pas", "tout."];

function Hero() {
  return (
    <section
      className="relative overflow-clip pt-12 lg:pt-[80px]"
      aria-labelledby="hero-titre"
    >
      <div className="wrap lg:grid lg:grid-cols-[536px_minmax(0,500px)] lg:justify-between lg:gap-10">
        <h1
          id="hero-titre"
          className="text-[44px] leading-[1.06] font-semibold tracking-[-0.03em] text-text lg:text-[76px] lg:leading-[1.03]"
        >
          <span className="t-eyebrow mb-4 block text-atlantic lg:mb-5">
            L&apos;ATS, réinventé.
          </span>{" "}
          Les bons profils, enfin.
        </h1>
        <div className="mt-6 lg:mt-[37px]">
          <p className="t-lead text-muted">
            Hiry est le logiciel de recrutement IA-native des PME et ETI. Chaque
            candidat échange une seule fois avec Hiron, l&apos;IA de Hiry,
            pendant 10 à 15 minutes, pour créer son profil à 360°. Vous recevez
            d&apos;abord les profils compatibles, avec un score expliqué.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href={ROUTES.demo} className="justify-center">
              Réserver une démo
            </Button>
            <Button
              href={ROUTES.tarifs}
              variant="quiet"
              className="justify-center"
            >
              Voir les tarifs
            </Button>
          </div>
          <p className="mt-4 text-[13px] leading-[18px] text-muted">
            Données hébergées dans l&apos;Union européenne · RGPD · Conçu pour
            l&apos;AI Act
          </p>
        </div>
      </div>
      <p className="sr-only">
        Sans Hiry&nbsp;: 100 candidatures à trier une par une. Avec Hiry&nbsp;:
        10 candidatures compatibles d&apos;abord, les 90 autres restent
        consultables.
      </p>
      {/* Pleine largeur : la fenêtre (1 400 px) dépasse la colonne de contenu
          (1 200 px) et se coupe au bord de l'écran, comme dans la maquette.
          Sur grand écran, elle tient en entier : entre 1 580 et 1 680 px elle
          glisse de 100 px vers la gauche et finit centrée (100 px de chaque
          côté de la colonne), pendant que le fondu de droite disparaît. */}
      <div className="relative mt-12 lg:mt-[60px]">
        <div className="wrap pb-[72px] lg:pb-[120px]">
          <div className="hero-stage lg:-ml-[clamp(0px,calc(100vw_-_1580px),100px)] lg:w-[1400px]">
            <div className="hero-win" data-in="">
              <HeroWindow />
            </div>
          </div>
        </div>
        {/* Fondus de la maquette, calés sur le bord de l'écran : à droite
            (260 px, jusqu'à 0 quand la fenêtre est centrée) et en bas (240 px). */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 bottom-0 z-[1] hidden w-[clamp(0px,calc((1680px_-_100vw)*2.6),260px)] bg-[linear-gradient(90deg,rgba(255,255,255,0),#fff_85%)] lg:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-[1] hidden h-[240px] bg-[linear-gradient(rgba(255,255,255,0),#fff_80%)] lg:block"
        />
      </div>
    </section>
  );
}

function Soutiens() {
  return (
    <section
      className="wrap pb-[72px] lg:pb-[100px]"
      aria-labelledby="soutiens-titre"
    >
      <h2
        id="soutiens-titre"
        className="e text-center text-[15px] leading-5 text-muted"
        data-t=".95,.7"
      >
        Hiry est accompagné par
      </h2>
      {/* Logos des soutiens : pas encore reçus. Noms en texte, comme dans la maquette. */}
      <ul
        className="e mt-6 grid grid-cols-2 gap-2 md:grid-cols-5 md:gap-0"
        data-t=".95,.7"
      >
        {SOUTIENS.map((s, i) => (
          <li
            key={s}
            className={`grid h-[60px] place-items-center border border-line px-3 text-center text-[14px] leading-5 font-medium text-[#3d4b57] md:h-[88px] md:border-l-0 md:first:border-l ${
              i === SOUTIENS.length - 1 ? "max-md:col-span-2" : ""
            }`}
          >
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Manifeste() {
  return (
    <section
      className="bg-white pt-[72px] pb-[72px] lg:pt-[160px] lg:pb-[140px]"
      aria-labelledby="manifeste-titre"
    >
      <div className="wrap flex flex-col items-center text-center">
        <h2
          id="manifeste-titre"
          aria-label="Le CV ne dit pas tout."
          data-t=".9,.42"
          style={{ "--n": MANIFESTE_WORDS.length } as CSSProperties}
          className="text-[44px] leading-[1.05] font-semibold tracking-[-0.02em] text-text lg:text-[96px] lg:leading-[100px]"
        >
          {MANIFESTE_WORDS.map((w, i) => (
            <span key={w} aria-hidden="true">
              <span className="w" style={{ "--i": i } as CSSProperties}>
                {w}
              </span>
              {i < MANIFESTE_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>
        <p className="t-lead mt-6 max-w-[680px] text-muted">
          Il ne dit pas ce qu&apos;une personne sait vraiment faire, ce qui la
          motive, ni comment elle travaille. C&apos;est pourtant ce qui fait un
          bon recrutement.
        </p>
        <div className="relative mt-10 w-full rounded-[28px] border border-line bg-white bg-[linear-gradient(#f0f5f8_1px,transparent_1px),linear-gradient(90deg,#f0f5f8_1px,transparent_1px)] bg-[size:40px_40px] p-4 text-left sm:p-6 lg:mt-14 lg:w-[1200px] lg:max-w-full lg:p-0">
          <ManifesteAnim />
        </div>
        <p className="mt-8 max-w-[760px] text-[17px] leading-[1.5] text-text lg:text-[18px]">
          Sur 100 candidatures, vous recevez d&apos;abord les 10 profils
          compatibles. Les 90 autres restent consultables, à tout moment.
        </p>
        <p className="mt-4 max-w-[640px] text-[13px] leading-[18px] text-muted">
          83,6&nbsp;% des recruteurs qui anticipent des difficultés citent
          l&apos;inadéquation des profils. Source&nbsp;:{" "}
          <a
            href="https://statistiques.francetravail.org/BMO"
            className="text-atlantic underline underline-offset-2"
            target="_blank"
            rel="noopener"
          >
            France Travail, enquête BMO 2026
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function AvantApres() {
  return (
    <section
      className="bg-white py-[72px] lg:py-[120px]"
      aria-labelledby="avant-apres-titre"
    >
      <div className="wrap flex flex-col items-center">
        <div className="w-full max-w-[1040px]">
          <p className="e t-eyebrow text-atlantic" data-t=".95,.7">
            Avant / après
          </p>
          <h2 id="avant-apres-titre" className="e t-h2 mt-5" data-t=".95,.7">
            L&apos;ATS classique suit des CV.
            <br />
            Hiry révèle des profils.
          </h2>
          <div className="mt-9">
            <ComparisonTable
              rows={AVANT_APRES}
              caption="Ce qui change entre un ATS classique et Hiry"
              animated
            />
          </div>
          <h3
            className="e mt-14 text-[22px] leading-8 font-semibold text-text lg:mt-[60px] lg:text-[24px]"
            data-t=".95,.7"
          >
            L&apos;IA propose, vous choisissez.
          </h3>
          <ul
            className="e mt-6 grid gap-6 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4 lg:gap-8"
            data-t=".95,.7"
          >
            {FACTS.map(([t, d]) => (
              <li key={t} className="min-w-0 border-t-2 border-atlantic pt-5">
                <p className="text-[15px] leading-5 font-medium text-text">
                  {t}
                </p>
                <p className="mt-2.5 text-[14px] leading-[1.5] text-muted">
                  {d}
                </p>
              </li>
            ))}
          </ul>
          <Button href={ROUTES.conformite} variant="link" className="mt-9">
            Notre approche de la conformité
          </Button>
        </div>
      </div>
    </section>
  );
}

const POUR_QUI = [
  {
    eyebrow: "Pour les PME",
    title:
      "Recevez les bons profils, même sur les postes difficiles à pourvoir.",
    text: "Démarrage en 1 à 2 semaines après la démo.",
    people: "Directions et équipes de recrutement",
    avatars: [0, 1, 2],
    link: "Hiry pour les PME",
    href: ROUTES.pme,
  },
  {
    eyebrow: "Pour les ETI",
    title:
      "Partagez les profils avec vos managers et gardez la trace de chaque étape.",
    text: "Avis, entretiens et décisions au même endroit.",
    people: "Recruteurs et managers",
    avatars: [0, 1, 2, 3, 4],
    link: "Hiry pour les ETI",
    href: ROUTES.eti,
  },
];

function Fonctionnalites() {
  return (
    <section
      className="bg-white py-[72px] lg:py-[120px]"
      aria-labelledby="fonctionnalites-titre"
    >
      <div className="wrap">
        <p className="e t-eyebrow text-atlantic" data-t=".95,.7">
          Fonctionnalités
        </p>
        <h2 id="fonctionnalites-titre" className="e t-h2 mt-5" data-t=".95,.7">
          Tout le recrutement, de l&apos;offre à l&apos;embauche.
        </h2>
        <div className="mt-6 lg:mt-4">
          <FeatureTabs tabs={TABS} />
        </div>
        <div
          className="e mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:gap-6"
          data-t=".95,.7"
        >
          {POUR_QUI.map((c) => (
            <div
              key={c.eyebrow}
              className="flex min-w-0 flex-col rounded-[20px] border border-[#dce3e9] bg-[linear-gradient(140deg,#f0fbff,#fff_70%)] p-6 lg:p-8"
            >
              <p className="t-eyebrow text-[11.5px] text-atlantic">
                {c.eyebrow}
              </p>
              <h3 className="mt-3 text-[18px] leading-[1.35] font-semibold text-text lg:text-[20px]">
                {c.title}
              </h3>
              <p className="mt-2 text-[14px] leading-5 text-muted">{c.text}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:mt-auto lg:pt-6">
                <div className="flex items-center gap-3 max-md:hidden">
                  <span className="flex">
                    {c.avatars.map((a) => (
                      <Image
                        key={a}
                        src={`/images/home/equipe-${a}.webp`}
                        alt=""
                        width={32}
                        height={32}
                        className="-mr-2 size-8 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </span>
                  <span className="ml-2 text-[13px] text-muted">
                    {c.people}
                  </span>
                </div>
                <SmartLink
                  href={c.href}
                  className="hit inline-flex items-center gap-2 rounded-pill bg-atlantic px-4 py-2 text-[14px] font-medium text-white hover:bg-atlantic-hover md:bg-transparent md:px-0 md:text-atlantic md:hover:bg-transparent md:hover:underline"
                >
                  {c.link} <span aria-hidden="true">→</span>
                </SmartLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Visuel candidat (Figma 133:5332), dessiné dans un repère de 600 × 540 qui suit la largeur. */
function CandidatVisual() {
  return (
    <div
      aria-hidden="true"
      className="@container w-full max-w-[600px] shrink-0"
    >
      <div className="relative aspect-[600/540] [--u:calc(100cqw/600)]">
        <div className="absolute top-[calc(var(--u)*70)] left-[calc(var(--u)*20)] h-[calc(var(--u)*440)] w-[calc(var(--u)*560)] overflow-hidden rounded-[calc(var(--u)*36)] bg-[linear-gradient(#e4fbff,#c4f8ff)]">
          <Image
            src="/images/home/nuage1.svg"
            alt=""
            width={322}
            height={132}
            unoptimized
            className="absolute top-[calc(var(--u)*284)] left-[calc(var(--u)*-46)] h-[calc(var(--u)*132)] w-[calc(var(--u)*322)]"
          />
          <Image
            src="/images/home/nuage2.svg"
            alt=""
            width={264}
            height={112}
            unoptimized
            className="absolute top-[calc(var(--u)*-36)] left-[calc(var(--u)*364)] h-[calc(var(--u)*112)] w-[calc(var(--u)*264)]"
          />
        </div>
        <Image
          src="/images/home/noah.webp"
          alt=""
          width={540}
          height={720}
          sizes="(min-width: 1024px) 270px, 45vw"
          className="absolute top-[calc(var(--u)*110)] left-[calc(var(--u)*44)] h-[calc(var(--u)*360)] w-[calc(var(--u)*270)] rounded-[calc(var(--u)*28)] object-cover shadow-[0_24px_48px_-8px_rgba(8,31,46,.18)]"
        />
        <div className="phone-rise absolute top-[calc(var(--u)*10)] left-[calc(var(--u)*316)] h-[calc(var(--u)*510)] w-[calc(var(--u)*250)] rounded-[calc(var(--u)*42)] bg-night shadow-[0_30px_60px_-6px_rgba(8,31,46,.28)]">
          <div className="absolute top-[calc(var(--u)*8)] left-[calc(var(--u)*8)] flex h-[calc(var(--u)*494)] w-[calc(var(--u)*234)] flex-col gap-[calc(var(--u)*12)] overflow-hidden rounded-[calc(var(--u)*34)] bg-white px-[calc(var(--u)*16)] pt-[calc(var(--u)*36)] pb-[calc(var(--u)*18)]">
            <div className="flex items-center gap-[calc(var(--u)*10)] rounded-[calc(var(--u)*14)] bg-soft px-[calc(var(--u)*10)] py-[calc(var(--u)*9)]">
              <span className="grid size-[calc(var(--u)*30)] shrink-0 place-items-center rounded-[calc(var(--u)*8)] bg-sky text-[length:calc(var(--u)*13)] font-semibold text-atlantic">
                N
              </span>
              <span className="leading-[1.4]">
                <span className="block text-[length:calc(var(--u)*12)] font-semibold text-text">
                  Assistant marketing
                </span>
                <span className="block text-[length:calc(var(--u)*10.5)] text-muted">
                  Alternance · Novafleet
                </span>
              </span>
            </div>
            <p className="font-mono text-[length:calc(var(--u)*9)] leading-[1.4] font-medium tracking-[calc(var(--u)*0.06)] text-positive">
              • HIRON A ANALYSÉ TON MATCH
            </p>
            <div className="flex items-center gap-[calc(var(--u)*12)]">
              <span className="relative grid size-[calc(var(--u)*64)] shrink-0 place-items-center">
                <svg
                  viewBox="0 0 64 64"
                  className="absolute inset-0 size-full -rotate-90"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="28.8"
                    fill="none"
                    stroke="#e3e9ee"
                    strokeWidth="6.4"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28.8"
                    fill="none"
                    stroke="#0a7a50"
                    strokeWidth="6.4"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="78 100"
                  />
                </svg>
                <span className="text-[length:calc(var(--u)*20)] leading-none font-semibold text-text">
                  78
                </span>
              </span>
              <span className="leading-[1.4]">
                <span className="block text-[length:calc(var(--u)*12.5)] font-semibold text-text">
                  Bonne compatibilité
                </span>
                <span className="block text-[length:calc(var(--u)*10.5)] text-muted">
                  Basé sur ton profil Hiron
                </span>
              </span>
            </div>
            <p className="text-[length:calc(var(--u)*11)] leading-[1.4] font-semibold text-text">
              Tes points forts
            </p>
            {[
              ["✓", "Tu sais animer une communauté"],
              ["✓", "Tu es à l'aise avec les outils de création"],
              ["!", "Montre ta curiosité pour le secteur en entretien"],
            ].map(([m, t]) => (
              <p
                key={t}
                className="flex gap-[calc(var(--u)*6)] text-[length:calc(var(--u)*11.5)] leading-[1.4] text-text"
              >
                <span
                  className={
                    m === "!"
                      ? "font-semibold text-[#b54708]"
                      : "font-semibold text-positive"
                  }
                >
                  {m}
                </span>
                <span>{t}</span>
              </p>
            ))}
            <span className="mt-auto block rounded-[calc(var(--u)*14)] bg-text py-[calc(var(--u)*12)] text-center text-[length:calc(var(--u)*12.5)] font-semibold text-white">
              Postuler à cette offre →
            </span>
          </div>
          <span className="absolute top-[calc(var(--u)*16)] left-[calc(var(--u)*90)] h-[calc(var(--u)*18)] w-[calc(var(--u)*70)] rounded-[calc(var(--u)*9)] bg-night" />
        </div>
        <span className="absolute top-[calc(var(--u)*420)] left-0 flex items-center gap-[calc(var(--u)*8)] rounded-pill bg-white py-[calc(var(--u)*9)] pr-[calc(var(--u)*14)] pl-[calc(var(--u)*12)] text-[length:calc(var(--u)*12.5)] leading-[1.4] font-medium whitespace-nowrap text-text shadow-[0_12px_28px_-4px_rgba(8,31,46,.14)]">
          <span className="size-[calc(var(--u)*8)] rounded-full bg-positive" />
          Échange avec Hiron terminé · 12 min
        </span>
        <span className="absolute top-[calc(var(--u)*70)] left-[calc(var(--u)*24)] flex items-center gap-[calc(var(--u)*8)] rounded-pill bg-white py-[calc(var(--u)*9)] pr-[calc(var(--u)*14)] pl-[calc(var(--u)*12)] text-[length:calc(var(--u)*12.5)] leading-[1.4] font-medium whitespace-nowrap text-text shadow-[0_12px_28px_-4px_rgba(8,31,46,.14)]">
          <span className="size-[calc(var(--u)*8)] rounded-full bg-atlantic" />
          Ton profil à 360° est prêt
        </span>
      </div>
    </div>
  );
}

function Candidats() {
  return (
    <section
      id="candidats"
      className="sheet py-[72px] lg:py-[120px]"
      data-t="1,.4"
      data-q=".9,.1"
      aria-labelledby="candidats-titre"
    >
      <div className="wrap flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="min-w-0 flex-1">
          <p className="t-eyebrow text-atlantic">Candidats</p>
          <h2 id="candidats-titre" className="t-h2 mt-5">
            Vous cherchez un poste&nbsp;?
          </h2>
          <p className="t-lead mt-5 text-muted">
            Stage, alternance, premier emploi ou 3 à 15 ans
            d&apos;expérience&nbsp;: échangez une seule fois avec Hiron, 10 à 15
            minutes, et montrez ce que votre CV ne dit pas.
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button
              href={APP_LINKS.signupCandidate}
              variant="secondary"
              className="justify-center"
            >
              Créer mon profil
            </Button>
            <Button href={APP_LINKS.signin} variant="link">
              Se connecter
            </Button>
          </div>
        </div>
        <CandidatVisual />
      </div>
    </section>
  );
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Pas de pages en anglais (décision 14) : /en est redirigé (lib/redirects-refonte.ts).
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.home}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          softwareApplicationLd({
            description: SOFTWARE_DESCRIPTION,
            offers: {
              "@type": "AggregateOffer",
              lowPrice: "199",
              highPrice: "499",
              priceCurrency: "EUR",
              offerCount: "3",
              url: absoluteUrl(ROUTES.tarifs),
            },
          }),
        )}
      />
      <JsonLd data={{ "@context": "https://schema.org", ...faqLd(FAQ) }} />
      <Hero />
      <Soutiens />
      <Manifeste />
      <AvantApres />
      <Fonctionnalites />
      <div className="stack">
        <section
          className="sticky-prev"
          data-cover="candidats"
          aria-labelledby="tarifs-titre"
        >
          <div className="rec bg-white">
            <TarifsBento />
          </div>
        </section>
        <Candidats />
      </div>
      <div className="bg-soft">
        <Faq items={FAQ} />
      </div>
      <CtaFinal
        title="Voyez Hiry sur vos postes, en 30 minutes."
        checks={[
          "Vos postes à pourvoir",
          "La compréhension de vos besoins",
          "Un score expliqué, dimension par dimension",
          "Le démarrage en 1 à 2 semaines",
        ]}
      />
    </SiteChrome>
  );
}
