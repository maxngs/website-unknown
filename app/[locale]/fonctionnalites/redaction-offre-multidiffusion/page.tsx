// ============================================================
// Rédaction d'offre et multidiffusion
// (refonte/pages/redaction-offre-multidiffusion.md ; Figma 409:4, 409:356).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import {
  Bar,
  Bento,
  Capture,
  CTA_PRODUIT,
  DISCOVER,
  GradientBand,
  LightHero,
  Pill,
  PillGroups,
  SectionHead,
  type BentoCard,
  type PillGroup,
} from "@/app/components/site/produit/ui";
import { DiffuserPreview, ImporterPreview, RelirePreview } from "@/app/components/site/produit/previews";
import { crumbsFor, produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { pageMetadata } from "@/lib/site/seo";

const NAME = "Rédaction d'offre et multidiffusion";
const TITLE = "Rédaction d'offre et multidiffusion\u00a0: l'ATS Hiry | Hiry";
const DESCRIPTION =
  "Décrivez le poste, l'assistant de Hiry rédige l'offre. Diffusez-la en un clic sur une dizaine de jobboards, dont France Travail, Welcome to the Jungle et l'APEC.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.redaction });

const CARDS: BentoCard[] = [
  {
    eyebrow: "Étape 01",
    title: "Décrivez le poste, ou importez l'offre.",
    text: "Quelques informations suffisent. Vous avez déjà une offre\u00a0? Importez-la en PDF, en texte ou via son lien.",
    tone: "soft",
    preview: <ImporterPreview />,
  },
  {
    eyebrow: "Étape 02",
    title: "Relisez l'offre rédigée.",
    text: "L'assistant rédige une offre claire. Vous gardez la main\u00a0: chaque phrase se modifie avant publication.",
    tone: "sky",
    preview: <RelirePreview />,
  },
  {
    eyebrow: "Étape 03",
    title: "Diffusez en un clic.",
    text: "Cochez vos canaux, publiez. Les candidatures arrivent toutes dans Hiry.",
    tone: "soft",
    preview: <DiffuserPreview />,
  },
];

const CANAUX: PillGroup[] = [
  {
    title: "Inclus",
    note: "sans compte à créer",
    tone: "sky",
    // À CONFIRMER : France Travail, diffusion en place ou partenariat en cours.
    items: [
      "France Travail",
      "APEC",
      "Google for Jobs",
      "La bonne alternance",
      "OptionCarrière",
      "Alljobs",
      "Votre site carrières · bientôt",
    ],
  },
  {
    title: "Avec votre compte",
    note: "vos abonnements payants",
    tone: "violet",
    // Seul Welcome to the Jungle est en production. Les autres connexions sont
    // en cours : retirer la mention quand elles sont prêtes.
    items: ["Welcome to the Jungle", "HelloWork · en cours", "LinkedIn · en cours", "Indeed · en cours"],
  },
  {
    title: "Sur demande",
    note: "le jobboard de votre métier",
    tone: "warm",
    items: ["Tech et numérique", "Santé", "BTP et industrie", "Hôtellerie-restauration", "Commerce et vente", "Alternance"],
    foot: "Nous créons la connexion avec le jobboard spécialisé dont vous avez besoin.",
  },
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce que la multidiffusion d'offres d'emploi\u00a0?",
    answer:
      "C'est publier une même offre sur plusieurs sites d'emploi en une seule fois, depuis un seul outil. Les candidatures arrivent ensuite au même endroit.",
  },
  {
    question: "Sur quels jobboards Hiry diffuse-t-il mes offres\u00a0?",
    answer:
      "Sur une dizaine de jobboards, dont France Travail, l'APEC, Google for Jobs, La bonne alternance, OptionCarrière et Alljobs, et sur Welcome to the Jungle via votre compte. La liste s'enrichit régulièrement.",
  },
  {
    question: "Puis-je utiliser mes comptes payants\u00a0?",
    answer: "Oui. Vous connectez votre compte (Welcome to the Jungle, par exemple) et vous diffusez depuis Hiry.",
  },
  {
    question: "Puis-je importer une offre existante\u00a0?",
    answer:
      "Oui. Importez-la en PDF, collez son texte ou indiquez son lien (URL). Vous la relisez et la modifiez avant de la publier.",
  },
  {
    question: "Puis-je modifier l'offre rédigée par l'assistant\u00a0?",
    answer: "Oui. Vous relisez et modifiez chaque phrase avant de publier.",
  },
  {
    question: "La multidiffusion est-elle incluse dans chaque offre\u00a0?",
    answer: "Oui. Chaque offre donne accès à toute la plateforme, multidiffusion comprise.",
  },
];

const CHAMPS = [
  ["Intitulé", "Commercial grands comptes"],
  ["Contrat", "CDI"],
  ["Lieu", "Paris"],
  ["Télétravail", "2 jours par semaine"],
  ["En quelques mots", "Développer un portefeuille de comptes nationaux"],
];

const SECTIONS: [string, string[]][] = [
  ["Vos missions", ["83%", "77%", "58%"]],
  ["Le profil recherché", ["79%", "67%"]],
  ["Ce que nous offrons", ["75%", "50%"]],
];

function NouvelleOffre() {
  const label = "font-mono text-[11px] leading-4 font-medium tracking-[0.08em] uppercase";
  return (
    <Capture title="Nouvelle offre" badge="Brouillon" label="Exemple fictif&nbsp;: une nouvelle offre rédigée dans Hiry">
      <div className="flex border-b border-line">
        <div className="hidden w-[230px] shrink-0 border-r border-line px-[18px] py-[17px] sm:block">
          <p className={`${label} text-muted`}>Vous décrivez</p>
          <dl className="mt-1.5 flex flex-col gap-2">
            {CHAMPS.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[11px] leading-[18px] text-muted">{k}</dt>
                <dd className="rounded-[8px] bg-soft px-2.5 py-[7px] text-[12.5px] leading-4 text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 flex-1 px-[18px] py-[18px]">
          <div className="flex items-center justify-between gap-2">
            <p className={`${label} text-atlantic`}>L&apos;offre rédigée</p>
            <Pill>
              <span aria-hidden="true" className="mr-1">✎</span>Modifiable
            </Pill>
          </div>
          <p className="mt-2 text-[16.5px] leading-6 font-semibold text-text">Commercial grands comptes (H/F)</p>
          <p className="mt-1 text-[12px] leading-5 text-muted">CDI · Paris · 2 jours de télétravail</p>
          {SECTIONS.map(([t, bars]) => (
            <div key={t}>
              <p className="mt-2 text-[13px] leading-5 font-semibold text-text">{t}</p>
              {bars.map((w) => (
                <Bar key={w} w={w} className="mt-[5px] first-of-type:mt-2" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 px-[18px] py-3.5 sm:flex-row sm:items-center">
        <p className="shrink-0 text-[12px] leading-4 text-muted">Diffuser sur</p>
        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          {["France Travail", "Welcome to the Jungle", "APEC"].map((c) => (
            <Pill key={c}>
              <span aria-hidden="true" className="mr-1">✓</span>
              {c}
            </Pill>
          ))}
          <Pill>+ d&apos;autres</Pill>
          <Pill tone="soft">Site carrières · bientôt</Pill>
        </div>
        <span className="shrink-0 rounded-pill bg-atlantic px-4 py-2.5 text-center text-[13px] leading-4 font-medium text-white">
          Publier l&apos;offre
        </span>
      </div>
    </Capture>
  );
}

export default async function RedactionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.redaction}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.redaction,
          title: TITLE,
          description: DESCRIPTION,
          crumb: NAME,
          features: [NAME],
          faq: FAQ,
        })}
      />
      <LightHero
        crumbs={crumbsFor(NAME, "Rédaction d'offre")}
        eyebrow={NAME}
        title={
          <>
            Une offre claire, <span className="text-gradient">diffusée en un clic</span>.
          </>
        }
        lead="Vous décrivez le poste, l'assistant de Hiry rédige l'offre. Vous la relisez, puis vous la diffusez en un clic sur une dizaine de jobboards. Toutes les candidatures arrivent dans Hiry."
      >
        <NouvelleOffre />
      </LightHero>

      <div className="wrap">
        <EnBref question="Comment Hiry rédige et diffuse vos offres&nbsp;?">
          <p>
            Vous décrivez le poste en quelques lignes&nbsp;: intitulé, contrat, lieu, missions. Vous avez déjà une
            offre&nbsp;? Importez-la en PDF, en texte ou via son lien (URL). L&apos;assistant de Hiry rédige l&apos;offre,
            que vous relisez et modifiez avant de la publier. Vous la diffusez ensuite en un clic depuis Hiry, sur
            France Travail, Welcome to the Jungle, l&apos;APEC et d&apos;autres jobboards, et aussi via vos propres
            comptes payants. Toutes les candidatures arrivent dans Hiry&nbsp;: chaque candidat échange une seule fois avec
            Hiron, l&apos;IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°. La multidiffusion est
            incluse dans chaque offre.
          </p>
        </EnBref>
      </div>

      <section className="wrap py-16 lg:pt-[120px] lg:pb-28" aria-labelledby="etapes-titre">
        <SectionHead eyebrow="En 3 étapes" title="De la description du poste aux premières candidatures." id="etapes-titre" />
        <Bento cards={CARDS} />
      </section>

      <GradientBand
        id="canaux-titre"
        eyebrow="Multidiffusion"
        title="Vos offres, là où sont vos candidats."
        text={
          <>
            <p>Hiry diffuse vos offres sur les jobboards gratuits et via vos propres comptes payants.</p>
            <p className="font-medium text-atlantic">
              Besoin d&apos;un jobboard spécialisé pour votre métier&nbsp;? Nous créons la connexion.
            </p>
          </>
        }
      >
        <PillGroups groups={CANAUX} />
      </GradientBand>

      <DiscoverMore cards={[DISCOVER.profil, DISCOVER.suivi, DISCOVER.matching, DISCOVER.veille]} />
      <div className="bg-soft">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal {...CTA_PRODUIT} />
    </SiteChrome>
  );
}
