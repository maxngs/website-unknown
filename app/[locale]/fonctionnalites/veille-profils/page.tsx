// ============================================================
// Veille de profils (refonte/pages/veille-profils.md ;
// Figma 421:4 desktop, 421:316 mobile).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { SmartLink } from "@/app/components/site/ui";
import {
  Avatar,
  Bento,
  Capture,
  CheckList,
  CTA_PRODUIT,
  DISCOVER,
  GradientBand,
  LightHero,
  Pill,
  Score,
  SectionHead,
  type BentoCard,
} from "@/app/components/site/produit/ui";
import { AlertePreview, ReglerPreview, VivierPreview } from "@/app/components/site/produit/previews";
import { crumbsFor, produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { pageMetadata } from "@/lib/site/seo";

const NAME = "Veille de profils";
const TITLE = "Veille de profils et vivier de candidats | Hiry";
const DESCRIPTION =
  "Créez une veille sur une offre ou sur un service et recevez une alerte dès qu'un profil compatible arrive. Retrouvez aussi les bons candidats de votre vivier. Inclus dans chaque offre Hiry.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.veille });

const CARDS: BentoCard[] = [
  {
    eyebrow: "01 · Recevoir",
    title: "Une alerte dès qu'un bon profil arrive.",
    text: "Un profil compatible avec l'une de vos veilles arrive dans Hiry\u00a0? Vous recevez une alerte, avec son score expliqué.",
    tone: "sky",
    preview: <AlertePreview />,
  },
  {
    // À CONFIRMER : reproposition automatique du vivier pour une nouvelle offre.
    eyebrow: "02 · Retrouver",
    title: "Votre vivier travaille pour vous.",
    text: "Vous ouvrez un poste\u00a0? Les candidats compatibles que vous avez déjà rencontrés vous sont présentés d'abord.",
    tone: "lilac",
    preview: <VivierPreview />,
  },
  {
    // À CONFIRMER : canal et fréquence des alertes (« Dans Hiry », « Par e-mail »).
    eyebrow: "03 · Régler",
    title: "Vous choisissez ce que vous suivez.",
    text: "Une offre publiée, une offre fictive ou un service entier. Et le score à partir duquel une alerte part.",
    tone: "soft",
    preview: <ReglerPreview />,
  },
];

const RESPECT = [
  "Chaque candidat a donné son accord avant l'échange avec Hiron.",
  "Vous voyez son profil validé, jamais l'enregistrement ni la transcription.",
  "Il peut corriger ou masquer chaque élément de son profil.",
  "Son employeur actuel ne voit jamais son profil.",
  "Données hébergées dans l'Union européenne. RGPD, conçu pour l'AI Act.",
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'un vivier de candidats\u00a0?",
    answer:
      "C'est l'ensemble des candidats que vous avez déjà rencontrés et que vous pouvez recontacter pour un prochain poste. Avec Hiry, chacun a un profil à 360° validé.",
  },
  {
    question: "Comment recevoir les alertes\u00a0?",
    answer:
      "Vous créez une veille sur une offre, publiée ou fictive, ou sur un service. Dès qu'un profil compatible y est ajouté, vous recevez une alerte dans Hiry et par e-mail.",
  },
  {
    question: "Les anciens candidats sont-ils proposés pour mes nouvelles offres\u00a0?",
    answer:
      "Oui. Quand vous ouvrez un poste, les candidats compatibles de votre vivier vous sont présentés d'abord, avec leur score expliqué.",
  },
  {
    question: "La veille de profils respecte-t-elle le RGPD\u00a0?",
    answer:
      "Oui. Chaque candidat a donné son accord, valide son profil et peut le corriger ou le masquer. Les données sont hébergées dans l'Union européenne.",
  },
  {
    question: "La veille est-elle incluse dans chaque offre\u00a0?",
    answer: "Oui. Chaque offre donne accès à toute la plateforme.",
  },
];

const ALERTES = [
  { who: "sarah-k", title: "Nouveau profil compatible", tag: "Nouveau", text: "Commercial grands comptes · il y a 2 min", score: 91, button: true },
  { who: "anais-b", title: "Dans votre vivier", tag: "Vivier", text: "Chargée de recrutement · a postulé en mars · il y a 1 h", score: 88 },
  { who: "hugo-p", title: "Nouveau profil compatible", tag: "Nouveau", text: "Alternant marketing · hier", score: 84 },
] as const;

function Alertes() {
  return (
    <Capture title="Veille de profils" badge="3 veilles actives" label="Exemple fictif&nbsp;: les alertes d'une veille de profils">
      <ul className="flex flex-col gap-[11px] p-3 sm:p-4">
        {ALERTES.map((a) => (
          <li
            key={a.score}
            className="flex items-center gap-3 rounded-[14px] border border-line p-2.5 shadow-[0_3px_8px_rgb(15_46_77/0.08)] sm:px-3 sm:py-[11px]"
          >
            <Avatar who={a.who} size={34} />
            <div className="min-w-0 flex-1">
              <p className="flex flex-col items-start gap-x-2 gap-y-1 text-[13.5px] leading-5 font-semibold text-text sm:flex-row sm:items-center">
                {a.title}
                <Pill tone={a.tag === "Vivier" ? "violet" : "sky"} className="!px-2 !py-[3px] !text-[11px] !leading-[13px]">
                  {a.tag}
                </Pill>
              </p>
              <p className="mt-0.5 text-[12px] leading-[15px] text-muted">{a.text}</p>
            </div>
            <Score value={a.score} className="!text-[12px]" />
            {"button" in a && (
              <span className="hidden rounded-pill bg-atlantic px-3 py-1.5 text-[12px] leading-4 font-medium text-white sm:block">
                Voir le profil
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="flex flex-col justify-between border-t border-line px-[18px] py-3 text-[12.5px] leading-[15px] text-muted sm:flex-row">
        Alerte à partir de 80&nbsp;% de compatibilité
        <span className="font-medium text-atlantic">
          Régler la veille <span aria-hidden="true">→</span>
        </span>
      </div>
    </Capture>
  );
}

export default async function VeillePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.veille}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.veille,
          title: TITLE,
          description: DESCRIPTION,
          crumb: NAME,
          features: [NAME],
          faq: FAQ,
        })}
      />
      <LightHero
        compact
        crumbs={crumbsFor(NAME, "Veille")}
        eyebrow={NAME}
        title={
          <>
            Ne laissez plus passer <span className="text-gradient">un bon profil</span>.
          </>
        }
        lead="Créez une veille sur une offre, même fictive, ou sur un service entier&nbsp;: marketing, commercial, tech. Chaque profil compatible qui arrive dans Hiry s'y ajoute, et vous recevez une alerte. Les bons candidats d'hier restent aussi dans votre vivier."
      >
        <Alertes />
      </LightHero>

      <div className="wrap">
        <EnBref question="Qu'est-ce que la veille de profils de Hiry&nbsp;?">
          <p>
            La veille de profils vous alerte dès qu&apos;un profil compatible arrive dans Hiry. Vous la créez sur une
            offre publiée, sur une offre fictive ou sur un service entier (marketing, commercial, tech…)&nbsp;: les profils
            qui y correspondent s&apos;y ajoutent. Chaque profil est un profil à 360°, créé lors d&apos;un échange
            unique de 10 à 15 minutes avec Hiron, l&apos;IA de Hiry, et validé par le candidat. Votre vivier travaille
            aussi pour vous&nbsp;: quand vous ouvrez un nouveau poste, les candidats compatibles que vous avez déjà
            rencontrés vous sont présentés d&apos;abord, avec leur score expliqué. Vous choisissez le score à partir
            duquel recevoir une alerte. La veille est incluse dans chaque offre.
          </p>
        </EnBref>
      </div>

      <section className="wrap py-16 lg:pt-[120px] lg:pb-28" aria-labelledby="temps-titre">
        <SectionHead eyebrow="La veille, en 3 temps" title="Les bons profils viennent à vous." id="temps-titre" />
        <Bento cards={CARDS} />
      </section>

      <GradientBand
        id="respect-titre"
        eyebrow="Respect des candidats"
        title="Une veille qui respecte les candidats."
        text={
          <>
            <p>Chaque profil de votre veille a été créé et validé par le candidat lui-même.</p>
            <SmartLink href={ROUTES.conformite} className="hit w-fit font-medium text-atlantic hover:underline">
              Conformité <span aria-hidden="true">→</span>
            </SmartLink>
          </>
        }
      >
        <div className="rounded-[18px] bg-white px-4 py-3 shadow-[0_6px_16px_rgb(15_46_77/0.08)] lg:px-6 lg:py-[22px]">
          <CheckList items={RESPECT} dense />
        </div>
      </GradientBand>

      <DiscoverMore cards={[DISCOVER.profil, DISCOVER.redaction, DISCOVER.matching, DISCOVER.suivi]} />
      <div className="bg-soft">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal {...CTA_PRODUIT} />
    </SiteChrome>
  );
}
