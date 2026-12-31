// ============================================================
// Hub des fonctionnalités (refonte/pages/fonctionnalites.md ;
// Figma 401:4 desktop, 401:528 mobile).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Breadcrumb, CtaFinal, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Halo, SmartLink } from "@/app/components/site/ui";
import {
  Bento,
  CheckList,
  CTA_PRODUIT,
  GradientBand,
  Halos,
  HeroButtons,
  PillEyebrow,
  SectionHead,
  type BentoCard,
} from "@/app/components/site/produit/ui";
import {
  MatchingPreview,
  OffrePreview,
  ProfilPreview,
  SiteCarrieresPreview,
  SuiviPreview,
  VeillePreview,
} from "@/app/components/site/produit/previews";
import { produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { itemListLd, pageMetadata } from "@/lib/site/seo";

const TITLE = "Fonctionnalités de l'ATS Hiry\u00a0: de l'offre à l'embauche | Hiry";
const DESCRIPTION =
  "Rédaction d'offre, multidiffusion, préqualification avec Hiron, matching expliqué, suivi des candidatures et veille de profils\u00a0: toutes les fonctionnalités de l'ATS Hiry.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.fonctionnalites });

const TEMPS = [
  ["Attirer", "Rédaction d'offre, multidiffusion, site carrières (bientôt)"],
  ["Préqualifier", "Échange avec Hiron, profil à 360°"],
  ["Trier", "Matching prédictif, score expliqué"],
  ["Décider", "Suivi des candidatures, entretiens, avis des managers, veille de profils"],
] as const;

const CARDS: BentoCard[] = [
  {
    eyebrow: "01 · Attirer",
    title: "Rédaction d'offre et multidiffusion",
    text: "Hiry vous aide à rédiger une offre claire, puis la diffuse sur une dizaine de jobboards.",
    tone: "sky",
    preview: <OffrePreview />,
    href: ROUTES.redaction,
  },
  {
    // Décision 3 : pas disponible au lancement, sans lien.
    eyebrow: "01 · Attirer · Bientôt",
    title: "Site carrières",
    text: "Une page carrières à vos couleurs, qui réunit toutes vos offres.",
    tone: "soft",
    preview: <SiteCarrieresPreview />,
    soon: true,
  },
  {
    eyebrow: "02 · Préqualifier",
    title: "Profil à 360° et Hiron",
    text: "Chaque candidat échange une fois avec Hiron, 10 à 15 minutes à l'oral. Vous recevez un profil, pas un CV.",
    tone: "lilac",
    preview: <ProfilPreview />,
    href: ROUTES.profil360,
  },
  {
    eyebrow: "03 · Trier",
    title: "Matching prédictif",
    text: "Les candidats compatibles à plus de 70\u00a0% arrivent en tête. Chaque score est expliqué.",
    tone: "soft",
    preview: <MatchingPreview />,
    href: ROUTES.matching,
  },
  {
    eyebrow: "04 · Décider",
    title: "Suivi des candidatures",
    text: "Suivez chaque recrutement, étape par étape, planifiez les entretiens et recueillez l'avis de vos managers.",
    tone: "soft",
    preview: <SuiviPreview />,
    href: ROUTES.suivi,
  },
  {
    eyebrow: "04 · Décider",
    title: "Veille de profils",
    text: "Hiry vous alerte dès qu'un profil compatible arrive, même sans offre publiée.",
    tone: "sky",
    preview: <VeillePreview />,
    href: ROUTES.veille,
  },
];

const INCLUS = [
  "Toute la plateforme, de l'offre à l'embauche.",
  "Vos managers dans l'outil\u00a0: jusqu'à 10 utilisateurs avec Starter et Growth.",
  "Aucun frais de mise en place.",
  "Vos offres et candidatures existantes reprises au démarrage\u00a0; export de vos données à tout moment.",
  "Données hébergées dans l'Union européenne.",
  "Démarrage 1 à 2 semaines après la démo.",
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'un ATS IA-native\u00a0?",
    answer:
      "Un ATS est un logiciel de suivi des candidatures. Un ATS IA-native est conçu dès le départ autour de l'IA\u00a0: avec Hiry, l'IA préqualifie chaque candidat et classe les candidatures par compatibilité. La décision reste humaine.",
  },
  {
    question: "Hiry remplace-t-il mon ATS actuel\u00a0?",
    answer:
      "Oui. Hiry couvre tout le recrutement, de l'offre à l'embauche. Vos offres et candidatures existantes sont reprises au démarrage, et vous pouvez exporter vos données à tout moment.",
  },
  {
    question: "Sur quels sites mes offres sont-elles diffusées\u00a0?",
    answer:
      "Sur une dizaine de jobboards, dont France Travail, Welcome to the Jungle et l'APEC. La liste s'enrichit régulièrement. Un site carrières à vos couleurs arrive bientôt.",
  },
  {
    question: "Toutes les fonctionnalités sont-elles incluses dans chaque offre\u00a0?",
    answer:
      "Oui. Chaque offre donne accès à toute la plateforme. Les offres diffèrent par le nombre d'offres actives et d'utilisateurs.",
  },
  {
    question: "Combien de temps faut-il pour démarrer\u00a0?",
    answer: "1 à 2 semaines après la démo, sans frais de mise en place.",
  },
];

export default async function FonctionnalitesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.fonctionnalites}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.fonctionnalites,
          title: TITLE,
          description: DESCRIPTION,
          crumb: "Fonctionnalités",
          hub: true,
          features: CARDS.filter((c) => !c.soon).map((c) => c.title),
          faq: FAQ,
          extra: [
            itemListLd(
              "Fonctionnalités de l'ATS Hiry",
              CARDS.flatMap((c) => (c.href ? [{ name: c.title, path: c.href }] : [])),
            ),
          ],
        })}
      />

      <section className="relative pt-9 pb-14 lg:pt-[84px] lg:pb-24">
        <Halos>
          <Halo color="sky" size={520} className="top-[-20px] left-[-260px] lg:left-[calc(50%-540px)]" />
          <Halo color="peach" size={520} className="top-[240px] left-[45%] lg:top-[60px] lg:left-[calc(50%+40px)]" />
        </Halos>
        <div className="wrap relative z-[1]">
          <div className="flex flex-col items-center text-center">
            <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Fonctionnalités" }]} />
            <h1 className="mt-4 max-w-[1000px] text-[38px] leading-[1.1] font-medium tracking-[-0.025em] text-text md:text-[52px] lg:mt-[22px] lg:text-[64px] lg:leading-[1.06]">
              {/* Mot-clé dans le H1 (fiche) ; la pastille de la maquette en montre le premier mot. */}
              <PillEyebrow className="mx-auto">
                Fonctionnalités<span className="sr-only"> de l&apos;ATS Hiry</span>
              </PillEyebrow>{" "}
              Tout votre recrutement, <span className="text-gradient">de l&apos;offre à l&apos;embauche</span>.
            </h1>
            <p className="mt-5 max-w-[720px] text-[17px] leading-[26px] text-slate lg:mt-6 lg:text-[18.5px] lg:leading-[30px]">
              Hiry est un ATS IA-native pour les PME et les ETI. Vous rédigez et diffusez vos offres, chaque candidat
              échange une fois avec Hiron, l&apos;IA de Hiry, et vous voyez d&apos;abord les profils compatibles. Vous
              gardez la décision.
            </p>
            <HeroButtons secondary={{ label: "Voir les tarifs", href: ROUTES.tarifs }} className="mt-5 w-full sm:w-auto lg:mt-6" />
          </div>
          {/* Frise : une seule ligne en mobile (retour du 18 décembre), 4 colonnes dès 1 024 px. */}
          <ol className="mt-10 grid grid-cols-[1.08fr_1fr_1.08fr_1fr] lg:mt-16 lg:grid-cols-4">
            {TEMPS.map(([name, text], i) => (
              <li key={name} className="min-w-0">
                <span aria-hidden="true" className="ruler block h-[18px] lg:mr-8 lg:h-[22px]" />
                <p className="mt-2 flex flex-col text-[12px] leading-4 font-semibold text-text min-[360px]:text-[13px] lg:mt-2.5 lg:flex-row lg:items-baseline lg:gap-2 lg:text-[18px] lg:leading-6">
                  <span className="font-mono text-[11px] font-medium text-atlantic lg:text-[12px]">0{i + 1}</span>
                  {name}
                </p>
                <p className="mt-2 hidden max-w-[270px] text-[14px] leading-[21px] text-muted lg:block">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="wrap">
        <EnBref question="Que fait l'ATS Hiry&nbsp;?">
          <p>
            Hiry couvre tout le recrutement, de la création de l&apos;offre à l&apos;embauche. Il vous aide à rédiger
            l&apos;offre, puis la diffuse sur France Travail, Welcome to the Jungle, l&apos;APEC et d&apos;autres
            jobboards, une dizaine au total. Chaque candidat échange une seule fois avec Hiron, l&apos;IA de Hiry, 10 à
            15 minutes à l&apos;oral&nbsp;: cet échange crée son profil à 360°. Le matching prédictif compare ce profil à
            votre offre et à votre culture d&apos;entreprise sur 12 dimensions. Les candidats compatibles à plus de
            70&nbsp;% arrivent en tête, avec un score expliqué. Vous suivez ensuite chaque recrutement, étape par étape,
            avec vos managers. Toutes les fonctionnalités sont incluses dans chaque offre.
          </p>
        </EnBref>
      </div>

      <section className="wrap py-16 lg:pt-[120px] lg:pb-28" aria-labelledby="bento-titre">
        <SectionHead eyebrow="Les fonctionnalités" title="6 fonctionnalités, un seul outil." id="bento-titre" />
        <Bento cards={CARDS} />
      </section>

      <GradientBand
        id="inclus-titre"
        eyebrow="Inclus"
        title="Tout est inclus, dans chaque offre."
        align="start"
        text={
          <>
            <p>À partir de 199&nbsp;€ HT par mois, payé à l&apos;année.</p>
            <SmartLink href={ROUTES.tarifs} className="hit w-fit font-medium text-atlantic hover:underline">
              Voir les tarifs <span aria-hidden="true">→</span>
            </SmartLink>
          </>
        }
      >
        <CheckList items={INCLUS} />
      </GradientBand>

      <div className="mt-16 bg-soft lg:mt-28">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal {...CTA_PRODUIT} />
    </SiteChrome>
  );
}
