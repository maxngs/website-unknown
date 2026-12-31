// ============================================================
// Tarifs (refonte/pages/tarifs.md ; Figma 240:4 desktop, 240:698 mobile).
// Prix : décision 10. Les 2 modes de paiement sont dans le HTML.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import EuStars from "@/app/components/site/EuStars";
import { Breadcrumb, CtaFinal, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx, Halo, SmartLink } from "@/app/components/site/ui";
import { Avatar, Halos, Tick } from "@/app/components/site/produit/ui";
import { DotEyebrow, RichHead, Ring } from "@/app/components/site/produit/rich";
import Calculateur from "@/app/components/site/tarifs/Calculateur";
import RegleOffres from "@/app/components/site/tarifs/RegleOffres";
import { ROUTES } from "@/lib/site/navigation";
import {
  absoluteUrl,
  breadcrumbLd,
  faqLd,
  graph,
  organizationLd,
  pageMetadata,
  softwareApplicationLd,
  webPageLd,
  websiteLd,
} from "@/lib/site/seo";

const TITLE = "Tarifs Hiry\u00a0: logiciel de recrutement dès 199 € HT/mois";
const DESCRIPTION =
  "Hiry, l'ATS IA-native des PME et ETI\u00a0: abonnement dès 199 € HT par mois, ou Flex sans engagement pour un recrutement. Sans frais de mise en place.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.tarifs });

const FAQ: FaqEntry[] = [
  {
    question: "Combien coûte Hiry\u00a0?",
    answer:
      "À partir de 199\u00a0€ HT par mois. Starter (1 à 3 offres actives)\u00a0: 199\u00a0€ HT par mois payé à l'année, ou 249\u00a0€ HT en mensuel. Growth (4 à 10 offres actives)\u00a0: 399\u00a0€ HT par mois payé à l'année, ou 499\u00a0€ HT en mensuel. Flex, sans engagement\u00a0: 399\u00a0€ HT pour 30 jours. Au-delà de 10 offres actives\u00a0: sur devis.",
  },
  {
    question: "Que comprend chaque offre\u00a0?",
    answer:
      "Toute la plateforme, de la création de l'offre à l'embauche\u00a0: rédaction d'offre, multidiffusion, suivi des candidatures, entretiens, partage avec vos managers, veille de profils. S'y ajoutent l'échange de chaque candidat avec Hiron, qui crée son profil à 360°, et le matching prédictif avec score expliqué.",
  },
  { question: "Les prix sont-ils HT\u00a0?", answer: "Oui. Tous les prix affichés sont hors taxes." },
  {
    question: "Y a-t-il un engagement\u00a0?",
    answer:
      "Les abonnements Starter et Growth sont d'un an, payés à l'année ou chaque mois. L'offre Flex est sans engagement.",
  },
  {
    question: "À quoi sert l'offre Flex\u00a0?",
    answer:
      "À un recrutement ponctuel, sans engagement, pour 1 utilisateur\u00a0: 399\u00a0€ HT pour 30 jours, puis 349\u00a0€ HT par période de 30 jours si le recrutement continue. Si vous passez à l'abonnement, le montant du Flex est déduit.",
  },
  {
    question: "Y a-t-il des frais de mise en place\u00a0?",
    answer:
      "Non. La mise en place est incluse\u00a0: vos offres et candidatures existantes sont reprises, sans paramétrage lourd, en 1 à 2 semaines.",
  },
  {
    question: "Combien d'utilisateurs sont inclus\u00a0?",
    answer: "Jusqu'à 10 utilisateurs, recruteurs et managers, avec Starter et Growth. 1 utilisateur avec Flex.",
  },
  {
    question: "Et si nous avons plus de 10 offres actives\u00a0?",
    answer: "L'offre ETI et grands comptes est sur devis, selon le nombre d'offres actives.",
  },
  {
    question: "Puis-je reprendre mes données ou les exporter\u00a0?",
    answer:
      "Oui. Vos offres et candidatures existantes sont reprises au démarrage. Vos données restent les vôtres et peuvent être exportées à tout moment.",
  },
  { question: "En combien de temps peut-on démarrer\u00a0?", answer: "En 1 à 2 semaines après la démo." },
];

const CTA = {
  title: "Voyez Hiry sur vos postes, en 30 minutes.",
  checks: [
    "Vos postes à pourvoir",
    "La compréhension de vos besoins",
    "L'offre qui vous correspond",
    "Le démarrage en 1 à 2 semaines",
  ],
};

// ── Grille ───────────────────────────────────────────────────

interface Plan {
  name: string;
  tag?: string;
  scope: string;
  annuel: number;
  mensuel?: number;
  users: string;
}

const PLANS: Plan[] = [
  { name: "Starter", scope: "1 à 3 offres actives", annuel: 199, mensuel: 249, users: "Jusqu'à 10 utilisateurs" },
  {
    name: "Growth",
    tag: "Pour recruter en continu",
    scope: "4 à 10 offres actives",
    annuel: 399,
    mensuel: 499,
    users: "Jusqu'à 10 utilisateurs",
  },
  { name: "Flex", tag: "Sans engagement", scope: "1 recrutement ponctuel", annuel: 399, users: "1 utilisateur" },
];

const MONO = "font-mono text-[10.5px] leading-[14px] font-medium tracking-[0.03em] uppercase";

function PlanCard({ plan }: { plan: Plan }) {
  const dark = plan.name === "Growth";
  const flex = plan.name === "Flex";
  const filled = dark ? 10 : 3;
  const soft = dark ? "text-[#b9cfdc]" : "text-muted";
  const inclus = [
    "Toute la plateforme ATS, de la création de l'offre à l'embauche",
    "Un échange vocal unique avec Hiron pour chaque candidat, qui crée son profil à 360°",
    "Le matching prédictif sur 12 dimensions, avec un score expliqué",
    plan.users,
    "Aucun frais de mise en place",
  ];
  return (
    <li
      className={cx(
        "flex min-w-0 flex-col rounded-[24px] px-6 pt-6 pb-7 lg:px-7 lg:pt-7 lg:pb-[30px]",
        dark
          ? "on-night bg-[linear-gradient(126deg,#0f4b70_0%,#0b2433_71%)] text-white shadow-[0_30px_70px_rgb(15_75_112/0.28)] lg:-my-3 lg:py-10"
          : "bg-white shadow-[0_16px_40px_rgb(14_26_36/0.06)]",
        !dark && (flex ? "border-[1.5px] border-culture" : "border border-line"),
      )}
    >
      <div className="flex min-h-[22px] flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h2 className={cx("font-mono text-[12.5px] leading-4 font-medium tracking-[0.04em] uppercase", dark ? "text-sky" : "text-atlantic")}>
          {plan.name}
        </h2>
        {plan.tag && (
          <span className={cx("rounded-pill px-2.5 py-1 text-[11.5px] leading-[14px] font-semibold text-atlantic", dark ? "bg-sky" : "bg-accent")}>
            {plan.tag}
          </span>
        )}
      </div>
      <p className="mt-4 text-[20px] leading-6 font-semibold">{plan.scope}</p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="text-[50px] leading-[1.3] font-semibold tracking-[-0.03em] whitespace-nowrap lg:text-[56px]">
          <span className={plan.mensuel ? "prix-a" : undefined}>{plan.annuel}&nbsp;€</span>
          {plan.mensuel && <span className="prix-m">{plan.mensuel}&nbsp;€</span>}
        </span>{" "}
        <span className={cx("text-[15px] leading-5", soft)}>HT / {flex ? <>30&nbsp;jours</> : "mois"}</span>
      </p>
      <p className={cx("mt-3 text-[13.5px] leading-[19.6px] lg:min-h-10", soft)}>
        {flex ? (
          <>Puis 349&nbsp;€ HT par période de 30&nbsp;jours. Déduit si vous passez à l&apos;abonnement.</>
        ) : (
          <>
            <span className="prix-a">Payé à l&apos;année, ou {plan.mensuel}&nbsp;€ HT en mensuel.</span>
            {/* Phrase miroir : absente de la fiche, qui ne donne que l'état annuel. */}
            <span className="prix-m">Payé chaque mois, ou {plan.annuel}&nbsp;€ HT payé à l&apos;année.</span>{" "}
            Engagement 1&nbsp;an.
          </>
        )}
      </p>
      <div aria-hidden="true" className="mt-[18px]">
        <p className={cx("flex justify-between", MONO, dark ? "text-sky" : "text-faint")}>
          {flex ? "1 recrutement · 30 jours" : "Offres actives"}
          <span className="text-[12px]">{flex ? "J+30" : `${filled} / 10`}</span>
        </p>
        {flex ? (
          <span className="mt-2 block h-[22px] overflow-hidden rounded-[6px] border border-line bg-soft">
            <span className="block h-full w-[62%] rounded-[6px] bg-[linear-gradient(90deg,#c4f8ff,#2b9ac9)]" />
          </span>
        ) : (
          <span className="mt-2 flex gap-1.5">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className={cx(
                  "aspect-square w-full max-w-[22px] rounded-[6px]",
                  i < filled ? (dark ? "bg-sky" : "bg-atlantic") : "border-[1.2px] border-dashed border-[#d5dde3]",
                )}
              />
            ))}
          </span>
        )}
      </div>
      <Button
        href={ROUTES.demo}
        variant={dark ? "night" : "primary"}
        className={cx("mt-[18px] w-fit", dark && "bg-white text-atlantic hover:bg-sky")}
      >
        Réserver une démo
      </Button>
      <div className={cx("mt-[18px] border-t pt-[18px]", dark ? "border-[#2a5a78]" : "border-line")}>
        <h3 className={cx("font-mono text-[11px] leading-[14px] font-medium tracking-[0.04em] uppercase", dark ? "text-sky" : "text-faint")}>
          Inclus
        </h3>
        <ul className="mt-[18px] flex flex-col gap-2.5 text-[14.5px] leading-[20.3px]">
          {inclus.map((t) => (
            <li key={t} className="flex gap-2.5">
              <Tick className={dark ? "!text-sky" : undefined} />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function Paiement() {
  const opt =
    "relative flex cursor-pointer items-center gap-2 rounded-pill px-3 py-[9px] text-[14px] leading-5 font-medium text-muted transition-colors has-[:checked]:bg-text has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-atlantic sm:px-4";
  return (
    <fieldset className="mx-auto flex w-fit gap-1 rounded-pill border border-line bg-soft p-[5px]">
      <legend className="sr-only">Mode de paiement</legend>
      <label className={opt}>
        <input id="paiement-annuel" type="radio" name="paiement" value="annuel" defaultChecked className="absolute inset-0 cursor-pointer opacity-0" />
        <span>
          <span className="max-sm:sr-only">Paiement </span>
          <span className="max-sm:capitalize">annuel</span>
        </span>
        <span className="rounded-pill bg-sky px-2 py-[3px] text-[12px] leading-[14px] font-semibold whitespace-nowrap text-atlantic">−20&nbsp;%</span>
      </label>
      <label className={opt}>
        <input id="paiement-mensuel" type="radio" name="paiement" value="mensuel" className="absolute inset-0 cursor-pointer opacity-0" />
        <span>
          <span className="max-sm:sr-only">Paiement </span>
          <span className="max-sm:capitalize">mensuel</span>
        </span>
      </label>
    </fieldset>
  );
}

// ── Bento « Un ATS complet dans chaque offre » ───────────────

function Tuile({
  eyebrow,
  title,
  href,
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <li
      className={cx(
        "e relative flex min-w-0 flex-col rounded-[20px] border border-line bg-white px-5 pt-5 pb-[22px] transition-colors hover:border-atlantic lg:px-[22px]",
        className,
      )}
      data-t=".95,.7"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={cx(MONO, "text-faint")}>{eyebrow}</p>
          <h3 className="mt-[3px] text-[17px] leading-[21px] font-semibold text-text">
            <SmartLink href={href} className="after:absolute after:inset-0 after:rounded-[20px]">
              {title}
            </SmartLink>
          </h3>
        </div>
        <span aria-hidden="true" className="mt-1.5 text-[18px] leading-5 font-medium text-atlantic">
          →
        </span>
      </div>
      <div className="mt-3.5 flex flex-1 flex-col">{children}</div>
    </li>
  );
}

const CANAUX = ["France Travail", "Welcome to the Jungle", "APEC"];

function Attirer() {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center">
      <div className="rounded-[14px] bg-soft p-4 md:w-[250px] md:shrink-0">
        <p className="text-[15px] leading-[18px] font-semibold text-text">Commercial B2B H/F</p>
        <ul className="mt-2 flex gap-1.5">
          {["CDI", "Paris", "Hybride"].map((t) => (
            <li key={t} className="rounded-pill bg-white px-[9px] py-1 text-[12px] leading-[15px] font-medium text-muted">
              {t}
            </li>
          ))}
        </ul>
        {["97%", "83%", "90%"].map((w) => (
          <span key={w} aria-hidden="true" className="mt-2 block h-[7px] rounded-[4px] bg-[#d5dde3]" style={{ width: w }} />
        ))}
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-pill bg-lilac px-[9px] py-1 text-[11.5px] leading-[14px] font-medium text-violet">
          <span aria-hidden="true">✦</span>Rédigée avec l&apos;assistant
        </p>
      </div>
      <svg aria-hidden="true" viewBox="0 0 60 150" className="h-[150px] w-[60px] shrink-0 text-culture max-md:hidden" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3">
        {[17, 56, 94, 133].map((y) => (
          <path key={y} d={`M4 75 C28 75 32 ${y} 58 ${y}`} />
        ))}
        <circle cx="4" cy="75" r="2.5" fill="currentColor" stroke="none" />
      </svg>
      <div className="min-w-0 flex-1">
        <p className={cx(MONO, "mb-3 text-atlantic md:sr-only")}>Diffusée sur</p>
        <ul className="flex flex-wrap gap-2 md:flex-col md:gap-2.5">
          {CANAUX.map((c) => (
            <li key={c} className="flex items-center gap-2 rounded-[10px] border border-line bg-white px-2.5 py-2 text-[12.5px] leading-4 font-medium text-text">
              <Tick className="text-[12px]" />
              {c}
            </li>
          ))}
          {/* Décision 3 : « bientôt », sans lien ni coche. */}
          <li className="rounded-[10px] border border-dashed border-line bg-soft px-2.5 py-2 text-[12.5px] leading-4 font-medium text-muted">
            Votre site carrières · bientôt
          </li>
        </ul>
      </div>
    </div>
  );
}

const DIMENSIONS: [string, number, string][] = [
  ["Compétences", 92, "bg-positive"],
  ["Façon de travailler", 88, "bg-culture"],
  ["Motivations", 85, "bg-atlantic"],
  ["Culture d'entreprise", 80, "bg-violet"],
];

function Reveler() {
  return (
    <>
      <div className="flex items-center justify-between lg:flex-col lg:items-stretch">
        <div className="flex items-center gap-2.5 max-lg:flex-col max-lg:items-start">
          <Avatar who="camille-r" size={40} />
          <div>
            <p className="text-[14px] leading-[17px] font-semibold text-text">Camille R.</p>
            <p className="text-[12.5px] leading-[15px] text-muted">Commerciale B2B</p>
          </div>
        </div>
        <div className="relative lg:mx-auto lg:mt-5 lg:mb-1">
          <Ring value={87} size={116} stroke={11} className="[&_b]:pb-4 [&_b]:!text-[24px] [&_b]:tracking-[-0.02em] [&_b]:text-text" />
          <span className="absolute inset-x-0 top-[68px] text-center text-[11px] leading-[14px] text-muted">compatible</span>
        </div>
      </div>
      <dl className="mt-3 flex flex-col gap-3">
        {DIMENSIONS.map(([name, v, bar]) => (
          <div key={name}>
            <div className="flex justify-between text-[12.5px] leading-4 text-muted">
              <dt>{name}</dt>
              <dd className="font-mono text-[12px] font-medium text-text">{v}&nbsp;%</dd>
            </div>
            <span aria-hidden="true" className="mt-1 block h-1.5 overflow-hidden rounded-[3px] bg-soft">
              <span className={cx("block h-full rounded-[3px]", bar)} style={{ width: `${v}%` }} />
            </span>
          </div>
        ))}
      </dl>
      <p className="mt-3 flex items-center gap-2 rounded-[12px] bg-accent px-3 py-[9px] text-[12px] leading-[15px] font-medium text-atlantic">
        <span aria-hidden="true" className="grid size-[22px] shrink-0 place-items-center rounded-[6px] bg-text text-[11px] font-semibold text-white">
          H
        </span>
        Profil à 360° créé par Hiron, en 1&nbsp;échange
      </p>
      <p className="mt-3 text-[11.5px] leading-[14px] text-faint">Exemple fictif</p>
    </>
  );
}

const ETAPES: { name: string; people: [string, number][]; mobile?: boolean }[] = [
  { name: "Nouveaux", people: [["Léa M.", 82], ["Yanis B.", 76]] },
  { name: "Présélection", people: [["Camille R.", 87]], mobile: true },
  { name: "Entretien", people: [["Hugo T.", 84]], mobile: true },
  { name: "Offre", people: [] },
];

function Decider() {
  return (
    <>
      <ul className="grid grid-cols-2 items-start gap-2.5 md:grid-cols-4">
        {ETAPES.map((c) => (
          <li key={c.name} className={cx("min-w-0 rounded-[12px] bg-soft px-2 py-2.5", !c.mobile && "max-md:hidden")}>
            <p className="font-mono text-[10px] leading-[13px] font-medium tracking-[0.02em] text-muted uppercase">{c.name}</p>
            {c.people.map(([n, s]) => (
              <p key={n} className="mt-[7px] flex items-center justify-between gap-1 rounded-[9px] border border-line bg-white px-2 py-[7px] text-[11.5px] leading-[14px] font-medium whitespace-nowrap text-text">
                {n}
                <span className="font-mono text-[10.5px] text-positive">{s}&nbsp;%</span>
              </p>
            ))}
            {c.people.length === 0 && <span aria-hidden="true" className="mt-[7px] block h-9 rounded-[9px] border border-dashed border-[#d5dde3]" />}
          </li>
        ))}
      </ul>
      <p className="mt-3.5 inline-flex w-fit items-center gap-2 rounded-pill bg-positive-bg px-3 py-2 text-[12px] leading-[15px] font-medium text-positive">
        <span aria-hidden="true">✓</span>Avis du manager&nbsp;: à rencontrer
      </p>
    </>
  );
}

// ── Quelle offre choisir ? ───────────────────────────────────

const PLAGES = [
  { name: "Starter", scope: "1 à 3 offres actives", short: "1 à 3 offres actives", price: "199\u00a0€ HT / mois", from: 1, to: 3 },
  { name: "Growth", scope: "4 à 10 offres actives", short: "4 à 10 offres actives", price: "399\u00a0€ HT / mois", from: 4, to: 10 },
  { name: "ETI", scope: "Plus de 10 offres actives", short: "Plus de\u00a010", price: "Sur devis", from: 11, to: 11 },
];

const SEG = [
  { box: "bg-accent", name: "text-atlantic", scope: "text-atlantic", price: "text-muted" },
  { box: "bg-[#0b2e45]", name: "text-sky", scope: "text-white", price: "text-[#b9cfdc]" },
  // Fond foncé par rapport à la maquette (#2b9ac9) : contraste AA.
  { box: "bg-[#1a6e9c]", name: "text-sky", scope: "text-white", price: "text-[#dcebf3]" },
];

const DEMARRER = [
  ["Jour 1", "Une démo de 30 minutes", "Nous partons de vos postes et de vos besoins, puis nous vous montrons la plateforme."],
  ["Semaines 1 à 2", "Une mise en place, sans frais", "Vos offres et candidatures existantes sont reprises, sans paramétrage lourd."],
  ["Ensuite", "Vos premières offres en ligne", "Diffusées sur une dizaine de jobboards. Vous recevez d'abord les profils compatibles."],
];

const offerLd = (name: string, price: string, unit: string, description: string) => ({
  "@type": "Offer",
  name,
  description,
  url: absoluteUrl(ROUTES.tarifs),
  price,
  priceCurrency: "EUR",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "EUR",
    unitText: unit,
    valueAddedTaxIncluded: false,
  },
});

export default async function TarifsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.tarifs}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.tarifs, name: TITLE, description: DESCRIPTION }),
          softwareApplicationLd({
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "EUR",
              lowPrice: "199",
              highPrice: "499",
              offerCount: 3,
              offers: [
                offerLd("Starter", "199", "mois", "1 à 3 offres actives. 199 € HT par mois payé à l'année, ou 249 € HT en mensuel."),
                offerLd("Growth", "399", "mois", "4 à 10 offres actives. 399 € HT par mois payé à l'année, ou 499 € HT en mensuel."),
                offerLd("Flex", "399", "30 jours", "1 recrutement ponctuel, sans engagement. 399 € HT pour 30 jours, puis 349 € HT par période de 30 jours."),
              ],
            },
          }),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Tarifs" }], ROUTES.tarifs),
        )}
      />

      {/* 1. Hero et grille */}
      <section className="relative pt-5 pb-14 lg:pt-6 lg:pb-[90px]">
        <Halos>
          <Halo color="sky" size={520} className="top-[20px] left-[-240px] lg:left-[calc(50%-460px)]" />
          <Halo color="peach" size={460} className="top-[180px] left-[55%] lg:top-[100px] lg:left-[calc(50%+20px)]" />
        </Halos>
        <div className="wrap relative z-[1]">
          <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Tarifs" }]} />
          <div className="mt-6 flex flex-col items-center text-center">
            <h1 className="text-[42px] leading-[1.06] font-semibold tracking-[-0.025em] text-text lg:text-[64px]">
              <DotEyebrow className="mx-auto">Tarifs de l&apos;ATS Hiry</DotEyebrow> Un prix clair,
              <br />
              <span className="text-gradient">sans surprise.</span>
            </h1>
            <p className="mt-4 max-w-[700px] text-[16px] leading-[25px] text-muted lg:mt-5 lg:text-[18px] lg:leading-7">
              Toute la plateforme est incluse dans chaque offre&nbsp;: de la création de l&apos;offre à l&apos;embauche, la
              préqualification de chaque candidat par Hiron et le matching prédictif. Vous choisissez selon le nombre
              d&apos;offres que vous recrutez en même temps.
            </p>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-2.5 gap-y-2">
              {["Aucun frais de mise en place", "Toute la plateforme incluse", "Démarrage en 1 à 2 semaines"].map((t) => (
                <li key={t} className="flex items-center gap-[7px] rounded-pill border border-line bg-white py-[6px] pr-[13px] pl-[11px] text-[13.5px] leading-[17px] font-medium text-text">
                  <Tick className="text-[13px]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="grille mt-8 lg:mt-11">
            <Paiement />
            <ul className="mt-5 grid gap-4 md:max-lg:mx-auto md:max-lg:max-w-[560px] lg:mt-7 lg:grid-cols-3 lg:gap-4 xl:gap-6">
              {PLANS.map((p) => (
                <PlanCard key={p.name} plan={p} />
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-col gap-4 rounded-[24px] border border-[#cfe6f1] bg-[linear-gradient(90deg,#e8f4f9,#dff6fb)] p-[22px] lg:mt-12 lg:flex-row lg:items-center lg:gap-7 lg:px-8 lg:py-[26px]">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[12px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">ETI et grands comptes</p>
              <h2 className="mt-2 text-[20px] leading-[25px] font-semibold tracking-[-0.005em] text-text lg:text-[22px] lg:leading-7">
                Au-delà de 10 offres actives, une offre sur devis.
              </h2>
              <p className="mt-2 max-w-[560px] text-[15px] leading-[22.5px] text-muted">
                Le prix dépend du nombre d&apos;offres actives. Nous construisons avec vous l&apos;offre qui correspond à votre
                organisation.
              </p>
            </div>
            <span aria-hidden="true" className="flex shrink-0 items-center gap-[5px]">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="size-[13px] rounded-[4px] bg-atlantic lg:size-3.5" style={{ opacity: 0.35 + i * 0.065 }} />
              ))}
              <span className="rounded-pill bg-atlantic px-2 py-[3px] font-mono text-[12px] leading-[15px] font-medium text-white">10+</span>
            </span>
            <Button href={ROUTES.demo} className="w-fit bg-text hover:bg-atlantic">
              Réserver une démo <span aria-hidden="true">→</span>
            </Button>
          </div>
          <p className="mt-6 text-center text-[13.5px] leading-5 text-faint">
            Tous les prix sont hors taxes. La démo de 30&nbsp;minutes est sans engagement.
          </p>
        </div>
      </section>

      {/* 2. En bref */}
      <div className="wrap">
        <EnBref tone="accent" question="Combien coûte Hiry&nbsp;?">
          <p>
            L&apos;ATS Hiry coûte à partir de 199&nbsp;€ HT par mois. L&apos;offre Starter (1 à 3 offres actives) coûte 199&nbsp;€
            HT par mois payé à l&apos;année, ou 249&nbsp;€ HT en paiement mensuel. L&apos;offre Growth (4 à 10 offres actives)
            coûte 399&nbsp;€ HT par mois payé à l&apos;année, ou 499&nbsp;€ HT en paiement mensuel. Ces abonnements sont d&apos;un an
            et comprennent jusqu&apos;à 10 utilisateurs. Pour un recrutement ponctuel, l&apos;offre Flex, sans engagement, coûte
            399&nbsp;€ HT pour 30 jours, pour 1 utilisateur. Au-delà de 10 offres actives, l&apos;offre ETI et grands comptes est
            sur devis. Chaque offre comprend toute la plateforme, l&apos;échange de chaque candidat avec Hiron et le matching
            prédictif sur 12 dimensions, sans frais de mise en place.
          </p>
        </EnBref>
      </div>

      {/* 3. Tout est inclus */}
      <section className="mt-6 bg-soft py-[72px] lg:py-[104px]" aria-labelledby="inclus-titre">
        <div className="wrap">
          <RichHead
            eyebrow="Tout est inclus"
            title="Un ATS complet dans chaque offre."
            intro="Les offres changent par le nombre d'offres actives et d'utilisateurs. La plateforme, elle, est la même pour tous."
            id="inclus-titre"
          />
          <ul className="mt-9 grid gap-3.5 md:grid-cols-2 lg:mt-12 lg:gap-5 xl:grid-cols-[590fr_285fr_285fr]">
            <Tuile eyebrow="Attirer" title="Rédiger et diffuser vos offres" href={ROUTES.redaction} className="md:col-span-2 xl:col-span-1">
              <Attirer />
            </Tuile>
            <Tuile eyebrow="Révéler" title="Révéler les bons profils" href={ROUTES.profil360} className="md:row-span-2">
              <Reveler />
            </Tuile>
            <Tuile eyebrow="Conformité" title="En confiance" href={ROUTES.conformite} className="max-md:order-4">
              <div className="flex items-center gap-4 xl:flex-col xl:items-start xl:gap-3">
                <span aria-hidden="true" className="size-14 shrink-0 rounded-full bg-atlantic xl:size-16">
                  <EuStars radius={35} star={6.5} color="#ffd84d" className="size-full" />
                </span>
                <ul className="flex flex-col gap-2 text-[13px] leading-[18px] text-text xl:gap-3">
                  {["Données hébergées dans l'Union européenne", "RGPD, conçu pour l'AI Act", "Export de vos données à tout moment"].map((t) => (
                    <li key={t} className="flex gap-2">
                      <Tick />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Tuile>
            <Tuile eyebrow="Décider" title="Suivre et décider, avec vos managers" href={ROUTES.suivi} className="max-md:order-3 md:max-xl:order-5 md:max-xl:col-span-2">
              <Decider />
            </Tuile>
            <Tuile eyebrow="Anticiper" title="Veille de profils" href={ROUTES.veille} className="max-md:order-5 md:max-xl:order-4">
              <p className="text-[13px] leading-[19.5px] text-muted">
                Recevez une alerte dès qu&apos;un profil compatible arrive, même sans offre ouverte.
              </p>
              <div className="mt-3 rounded-[14px] border border-line bg-white px-3.5 py-3 shadow-[0_12px_32px_rgb(14_26_36/0.08)]">
                <p className="flex items-center gap-1.5 font-mono text-[10px] leading-[13px] font-medium tracking-[0.02em] text-atlantic uppercase">
                  <span aria-hidden="true" className="size-2 rounded-full bg-culture" />
                  Nouveau profil
                </p>
                <p className="mt-1 text-[13.5px] leading-[17px] font-semibold text-text">Commercial(e) B2B · Paris</p>
                <p className="mt-1 text-[12.5px] leading-[15px] font-medium text-positive">Compatible à 91&nbsp;%</p>
              </div>
            </Tuile>
          </ul>
        </div>
      </section>

      {/* 4. Quelle offre choisir ? */}
      <section className="wrap py-[72px] lg:py-[104px]" aria-labelledby="choisir-titre">
        <RichHead eyebrow="Quelle offre choisir&nbsp;?" title="Combien de postes ouvrez-vous en même temps&nbsp;?" id="choisir-titre" />
        <div className="e mt-9 lg:mt-14" data-t=".95,.7">
          <ul className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[3fr_7fr_1fr] lg:gap-2 lg:px-1">
            {PLAGES.map((p, i) => (
              <li
                key={p.name}
                className={cx(
                  "min-w-0 rounded-[20px] px-5 py-[18px] lg:rounded-[16px] lg:border-0 lg:px-4 lg:py-3.5",
                  i === 1 ? "bg-[#0b2e45]" : "border border-line max-lg:bg-white",
                  i !== 1 && (i === 0 ? "lg:bg-accent" : "lg:bg-[#1a6e9c] lg:!px-3"),
                )}
              >
                <div className="flex items-center justify-between gap-3 lg:block">
                  <div>
                    <h3 className={cx("font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.04em] uppercase", i === 1 ? "text-sky" : cx("text-atlantic", i === 2 && "lg:text-sky"))}>
                      {p.name}
                    </h3>
                    <p className={cx("mt-[3px] text-[16px] leading-[19px] font-semibold lg:text-[15px] lg:leading-[18px]", i === 1 ? "text-white" : i === 0 ? "text-text lg:text-atlantic" : "text-text lg:text-white")}>
                      <span className={p.short !== p.scope ? "lg:hidden" : undefined}>{p.scope}</span>
                      {p.short !== p.scope && (
                        <span aria-hidden="true" className="whitespace-nowrap max-lg:hidden">
                          {p.short}
                        </span>
                      )}
                    </p>
                  </div>
                  <p className={cx("shrink-0 text-[13.5px] leading-4 whitespace-nowrap lg:mt-[3px] lg:text-[13px]", SEG[i].price, i === 2 && "max-lg:!text-muted")}>{p.price}</p>
                </div>
                <div aria-hidden="true" className="mt-4 grid grid-cols-11 lg:hidden">
                  {Array.from({ length: 11 }, (_, k) => {
                    const on = k + 1 >= p.from && k + 1 <= p.to;
                    return (
                      <span key={k} className="flex flex-col items-center gap-1.5">
                        <span className={cx("grid h-2 w-full items-center")}>
                          <span
                            className={cx(
                              "block",
                              on ? "h-2" : "h-1",
                              on ? ["bg-atlantic", "bg-sky", "bg-culture"][i] : i === 1 ? "bg-[#2a5a78]" : "bg-line",
                              k + 1 === p.from && "rounded-l-full",
                              k + 1 === p.to && "rounded-r-full",
                            )}
                          />
                        </span>
                        <span className={cx("font-mono text-[10px] leading-[13px] font-medium", on ? (i === 1 ? "text-white" : "text-text") : i === 1 ? "text-[#8fb0c4]" : "text-faint")}>
                          {k === 10 ? "10+" : k + 1}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
          <div className="max-lg:hidden">
            <RegleOffres />
          </div>
        </div>
        <div className="e mt-3.5 flex items-start gap-3.5 rounded-[20px] border-[1.5px] border-culture bg-white px-[18px] py-[18px] lg:mt-9 lg:items-center lg:gap-[18px] lg:px-6 lg:py-5" data-t=".95,.7">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-accent text-[18px] font-semibold text-atlantic lg:size-12 lg:rounded-[14px] lg:text-[20px]">
            1
          </span>
          <div className="min-w-0">
            <h3 className="text-[16px] leading-5 font-semibold text-text lg:text-[18px] lg:leading-[23px]">Un seul recrutement, maintenant&nbsp;?</h3>
            <p className="mt-[3px] max-w-[900px] text-[14.5px] leading-[21px] text-muted lg:text-[15px] lg:leading-[22.5px]">
              Flex, sans engagement&nbsp;: 399&nbsp;€ HT pour 30 jours, 1 utilisateur. Si vous passez ensuite à
              l&apos;abonnement, le montant du Flex est déduit.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Calculateur */}
      <section className="relative pt-2 pb-[72px] lg:pt-0 lg:pb-[104px]" aria-labelledby="calcul-titre">
        <Halos>
          <Halo color="sky" size={520} className="top-[-60px] left-[-260px] lg:left-[calc(50%-840px)]" />
          <Halo color="peach" size={460} className="top-[700px] right-[-280px] xl:top-[200px] xl:right-[calc(50%-800px)]" />
        </Halos>
        <div className="wrap relative z-[1]">
          <div className="e flex flex-col lg:items-center lg:text-center" data-t=".95,.7">
            <p className="t-eyebrow text-atlantic max-lg:text-[12px]">Calculez votre retour</p>
            <h2 id="calcul-titre" className="mt-3 max-w-[780px] text-[31px] leading-[1.1] font-semibold tracking-[-0.025em] text-text lg:mt-3.5 lg:text-[44px]">
              Combien de temps et d&apos;argent <span className="text-gradient">économisez-vous avec Hiry&nbsp;?</span>
            </h2>
            <p className="mt-3 max-w-[720px] text-[16px] leading-6 text-muted lg:mt-4 lg:text-[18px] lg:leading-7">
              Renseignez vos chiffres. Le résultat se met à jour en direct, avec le prix de l&apos;offre qui vous correspond.
            </p>
          </div>
          <div className="mt-7 lg:mt-12">
            {/* Hypothèses par défaut, à remplacer par des données réelles de Hiry. */}
            <Calculateur />
          </div>
          <p className="mx-auto mt-5 max-w-[900px] text-[13px] leading-5 text-faint lg:mt-7 lg:text-center">
            Estimation indicative, calculée avec vos chiffres et les hypothèses indiquées. Elle ne constitue pas un engagement
            de résultat. Prix hors taxes. Calcul&nbsp;: temps de rédaction, de lecture et d&apos;appels, plus les annonces
            payantes et les logiciels, sans Hiry puis avec Hiry, moins le prix de l&apos;offre. Les entretiens et
            l&apos;intégration ne sont pas comptés&nbsp;: leur coût est le même dans les deux cas.
          </p>
        </div>
      </section>

      {/* 6. Comment démarrer */}
      <section className="bg-soft py-[72px] lg:py-[104px]" aria-labelledby="demarrer-titre">
        <div className="wrap">
          <RichHead eyebrow="Comment démarrer" title="Vos premiers profils en 1 à 2 semaines." id="demarrer-titre" />
          <ol className="mt-9 grid gap-3.5 lg:mt-[50px] lg:grid-cols-3 lg:gap-5">
            {DEMARRER.map(([when, title, text], i) => {
              const dark = i === 2;
              return (
                <li
                  key={when}
                  className={cx("e rounded-[20px] p-[22px] lg:min-h-[200px] lg:p-[26px]", dark ? "bg-[#0b2e45] text-white" : "border border-line bg-white text-text")}
                  data-t=".95,.7"
                >
                  <p className={cx("flex items-center gap-2.5 font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.04em] uppercase", dark ? "text-sky" : "text-atlantic")}>
                    <span aria-hidden="true" className={cx("grid size-[30px] place-items-center rounded-full text-[13px] text-atlantic", dark ? "bg-sky" : "bg-accent")}>
                      {i + 1}
                    </span>
                    {when}
                  </p>
                  <h3 className="mt-3 text-[18px] leading-6 font-semibold lg:text-[19px]">{title}</h3>
                  <p className={cx("mt-2.5 text-[15px] leading-[23px]", dark ? "text-[#b9cfdc]" : "text-muted")}>{text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Faq items={FAQ} closedOnMobile />
      <CtaFinal {...CTA} className="!pt-0" />
    </SiteChrome>
  );
}
