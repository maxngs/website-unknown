// ============================================================
// Solution ETI et grands comptes (refonte/pages/solution-eti.md ; Figma
// 442:3870 desktop, 442:4251 mobile). Ancre #salons : menu et footer.
// Règle : jamais de matching promis en direct sur le stand, pas de prix.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx } from "@/app/components/site/ui";
import { Avatar, CTA_PRODUIT, DISCOVER, Score, SectionHead, type Person } from "@/app/components/site/produit/ui";
import {
  AvantApres,
  Bandeau,
  crumbsSolution,
  Freins,
  HeroVisual,
  MONO,
  OfferCard,
  SolutionHero,
} from "@/app/components/site/solutions/ui";
import { ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, softwareApplicationLd, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Logiciel de recrutement pour ETI et grands comptes | Hiry";
const DESCRIPTION =
  "Recrutez en volume, les bons profils d'abord. Hiry préqualifie chaque candidat, présente d'abord les compatibles et trace chaque action. Sur devis.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.eti });

const FAQ: FaqEntry[] = [
  {
    question: "Quel logiciel de recrutement choisir pour une ETI\u00a0?",
    answer:
      "Un ATS qui tient le volume, fait travailler ensemble équipes de recrutement et managers, et respecte le RGPD et l'AI Act. Hiry ajoute la préqualification de chaque candidat et un score expliqué.",
  },
  {
    question: "Hiry peut-il remplacer notre ATS actuel\u00a0?",
    answer:
      "Oui. Hiry couvre tout le recrutement, de l'offre à l'embauche. Vos offres et candidatures existantes sont reprises au démarrage, et vos données s'exportent à tout moment.",
  },
  {
    question: "Combien coûte Hiry pour une ETI\u00a0?",
    answer:
      "Au-delà de 10 offres actives, l'offre est sur devis, selon le nombre d'offres actives. Toute la plateforme est incluse, sans frais de mise en place.",
  },
  {
    question: "Hiry se connecte-t-il à notre SIRH\u00a0?",
    answer:
      "Les connexions à votre SIRH se cadrent au cas par cas, pendant l'audit de vos besoins. Vos données s'exportent à tout moment.",
  },
  {
    question: "Où sont hébergées les données\u00a0?",
    answer:
      "Dans l'Union européenne. Hiry respecte le RGPD et est conçu pour l'AI Act\u00a0: score expliqué, actions tracées, décision humaine.",
  },
];

// ── Salons et job datings ────────────────────────────────────

/** Dessin d'un QR code, sans adresse : il ne se scanne pas. */
const QR = ["1111111010111111", "1000001011100001", "1011101000101101", "1011101011101101", "1000001000100001", "1111111010111111", "0011010011010000", "0010110010110100", "1111111001001011", "1000001011010010", "1011101000110101", "1011101010011010", "1000001011101001", "1111111000110110"];

function QrCode() {
  return (
    <svg viewBox="-1 -1 18 16" width="104" height="92" className="rounded-[10px] border border-line bg-white p-1 text-night" fill="currentColor">
      {QR.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" /> : null)))}
    </svg>
  );
}

const INSCRITS: [Person, string, string][] = [
  ["kevin-d", "Kevin D.", "CV déposé"],
  ["lucie-m", "Lucie M.", "Profil LinkedIn"],
  ["ahmed-b", "Ahmed B.", "CV déposé"],
];

const SALONS: { eyebrow: string; title: string; text: string; preview: ReactNode }[] = [
  {
    eyebrow: "01 · Sur le stand",
    title: "Un QR code, et c'est parti.",
    text: "Les candidats scannent le QR code de votre stand et déposent leur CV ou leur profil LinkedIn.",
    preview: (
      <div className="flex flex-col items-center gap-2.5 text-[13.5px] leading-5 font-medium text-text">
        <QrCode />
        Scannez pour postuler
      </div>
    ),
  },
  {
    eyebrow: "02 · Pendant l'événement",
    title: "Toutes les candidatures, numérisées.",
    text: "Vous retrouvez chaque candidat dans Hiry, avec son nom, son e-mail et son CV. Plus de pile de papier.",
    preview: (
      <>
        <p className="text-[13px] leading-4 font-medium text-muted">Candidatures du salon</p>
        {INSCRITS.map(([who, name, how]) => (
          <p key={name} className="mt-2.5 flex items-center gap-2.5 rounded-[10px] bg-white px-2.5 py-2 text-[13.5px] font-medium text-text">
            <Avatar who={who} size={26} />
            {name}
            <span className="ml-auto text-[12px] font-normal text-muted">{how}</span>
          </p>
        ))}
      </>
    ),
  },
  {
    eyebrow: "03 · Après l'événement",
    title: "Les profils compatibles d'abord.",
    text: "Chaque candidat échange avec Hiron, l'IA de Hiry. Vous voyez d'abord les profils compatibles, avec un score expliqué.",
    preview: (
      <>
        <p className="text-[13px] leading-4 font-medium text-muted">Après le salon</p>
        <div className="mt-2.5 flex items-center gap-2.5 rounded-[12px] bg-white p-3">
          <Avatar who="sofia-p" size={34} />
          <p className="min-w-0 flex-1 text-[12px] leading-4 text-muted">
            <b className="block text-[14px] leading-[18px] font-semibold text-text">Sofia P.</b>
            Profil à 360° validé
          </p>
          <Score value={86} />
        </div>
        <p className="mt-2.5 rounded-[10px] bg-sky-pale px-3 py-2.5 text-[12.5px] leading-4 text-atlantic">Score expliqué sur 12 dimensions</p>
      </>
    ),
  },
];

const ETAPES: [string, string][] = [
  ["Démo et audit de vos besoins", "30 minutes, sur vos postes."],
  ["Cadrage", "Vos processus, vos modèles de recrutement par type de poste, vos équipes."],
  ["Reprise et démarrage", "Vos offres et candidatures existantes sont reprises. Vous démarrez en 1 à 2 semaines."],
];

export default async function SolutionEtiPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.eti}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.eti, name: TITLE, description: DESCRIPTION }),
          softwareApplicationLd(),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "ETI et grands comptes" }], ROUTES.eti),
        )}
      />

      <SolutionHero
        crumbs={crumbsSolution("ETI et grands comptes", "ETI")}
        eyebrow="ETI et grands comptes"
        title={
          <>
            Recrutez en volume, <span className="text-gradient">les bons profils d&apos;abord</span>.
          </>
        }
        lead="Quand vous recrutez sur des dizaines de postes à la fois, le tri prend la place des rencontres. Hiry préqualifie chaque candidat avec Hiron, l'IA de Hiry, et présente d'abord les profils compatibles à vos équipes de recrutement et à vos managers. La décision reste humaine."
        secondary={{ label: "Voir la conformité", href: ROUTES.conformite }}
        note="Offre sur devis au-delà de 10 offres actives · Aucun frais de mise en place"
      >
        <HeroVisual
          label={"Exemple fictif\u00a0: 24 offres actives, 1 248 candidatures à trier sans Hiry, 168 profils compatibles reçus avec Hiry, 5 à 10 par offre. Les autres candidatures restent consultables."}
          title="Vos recrutements · 24 offres actives"
          before={{ value: "1 248", text: "candidatures à trier, sans Hiry" }}
          after={{ value: "168", text: "profils compatibles reçus, 5 à 10 par offre" }}
          rows={[
            { who: "marc", title: "Commercial grands comptes", text: "Lyon · suivi par Marc", before: "214 CV", badge: "9 profils" },
            { who: "nora-s", title: "Technicien de maintenance", text: "Lille · suivi par Nora S.", before: "176 CV", badge: "7 profils" },
            { who: "thomas-l", title: "Chargée de recrutement", text: "Paris · suivi par Thomas L.", before: "96 CV", badge: "6 profils" },
            { who: "ines-b", title: "Développeur web", text: "Nantes · suivi par Inès B.", before: "131 CV", badge: "8 profils" },
          ]}
          foot="Les autres candidatures restent consultables"
          button="Voir les offres"
        />
      </SolutionHero>

      <div className="wrap">
        <EnBref question={"Quel logiciel de recrutement pour une ETI ou un grand compte\u00a0?"}>
          {
            "Une ETI a besoin d'un ATS qui tient le volume, fait travailler ensemble équipes de recrutement et managers, et respecte un cadre de conformité exigeant. Hiry est un ATS IA-native français\u00a0: il diffuse vos offres, réunit toutes les candidatures au même endroit et préqualifie chaque candidat grâce à un échange unique de 10 à 15 minutes avec Hiron, l'IA de Hiry. Vos équipes voient d'abord les profils compatibles, avec un score expliqué sur 12 dimensions. Hiry gère plusieurs sites, avec des rôles et des droits pour chaque utilisateur, et la connexion unique (SSO). Chaque action est tracée et la décision reste humaine. Les données sont hébergées dans l'Union européenne. Au-delà de 10 offres actives, l'offre est sur devis, sans frais de mise en place."
          }
        </EnBref>
      </div>

      <Freins
        eyebrow="Ce qui freine les ETI"
        title="En volume, le tri prend la place du recrutement."
        cards={[
          {
            eyebrow: "01 · Le volume",
            title: "Des centaines de candidatures par poste.",
            text: "Vos équipes passent leurs journées à lire des CV, souvent hors sujet. Les bons profils arrivent noyés dans la masse.",
            avec: "Les profils compatibles à plus de 70\u00a0% arrivent en tête, avec un score expliqué.",
          },
          {
            eyebrow: "02 · La coordination",
            title: "Des équipes et des managers dispersés.",
            text: "Chaque site, chaque manager évalue à sa façon. Les avis se perdent entre les e-mails et les tableurs.",
            avec: "Un processus par offre, et la même grille d'évaluation pour tous.",
          },
          {
            eyebrow: "03 · La conformité",
            title: "Un cadre de plus en plus exigeant.",
            text: "RGPD, AI Act\u00a0: chaque tri doit pouvoir s'expliquer, et la décision rester humaine.",
            avec: "Score expliqué, actions tracées, données hébergées dans l'Union européenne.",
          },
        ]}
      />

      <AvantApres
        note="ce que vivent beaucoup d'ETI"
        rows={[
          ["Vos équipes lisent chaque CV pour trouver les bons.", "Elles voient d'abord les profils compatibles, avec un score expliqué."],
          ["Chaque manager évalue à sa façon.", "Tous évaluent avec la même grille, dans Hiry."],
          ["Les e-mails aux candidats partent un par un.", "Ils partent automatiquement à chaque étape du processus."],
          ["Les bons candidats d'hier sont oubliés.", "Ils vous sont présentés dès qu'une offre compatible s'ouvre."],
          ["Personne ne sait dire pourquoi un candidat a été écarté.", "Chaque score s'explique et chaque action est tracée."],
        ]}
      />

      <section id="salons" className="wrap pt-16 lg:pt-[112px]" aria-labelledby="salons-titre">
        <SectionHead eyebrow="Salons et job datings" title="Sur un salon, des candidatures, pas une pile de CV." id="salons-titre" />
        <p className="mt-3 max-w-[760px] text-[16px] leading-6 text-slate lg:text-[17px] lg:leading-[26px]">
          Hiry vous accompagne aussi sur vos salons et vos job datings. Les profils à 360° et les scores arrivent après
          l&apos;événement, quand chaque candidat a échangé avec Hiron.
        </p>
        <ol className="mt-7 grid gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          {SALONS.map((c) => (
            <li
              key={c.title}
              className="e flex min-w-0 flex-col rounded-[24px] border border-line bg-white p-6 shadow-[0_6px_16px_rgb(15_46_77/0.08)] lg:p-7"
              data-t=".95,.7"
            >
              <p className={cx(MONO, "text-atlantic")}>{c.eyebrow}</p>
              <h3 className="mt-3 text-[20px] leading-[26px] font-semibold text-text lg:min-h-[52px]">{c.title}</h3>
              <p className="mt-2 mb-5 text-[15px] leading-[22px] text-slate">{c.text}</p>
              {/* Aperçu fictif : il illustre le texte de la carte. */}
              <div aria-hidden="true" className="mt-auto flex min-h-[212px] flex-col justify-center rounded-[18px] bg-soft p-4">
                {c.preview}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <DiscoverMore
        title="Les modules utiles pour une ETI"
        cards={[DISCOVER.matching, DISCOVER.suivi, DISCOVER.veille, DISCOVER.conformite]}
        className="lg:py-28"
      />

      <Bandeau
        id="cadre-titre"
        eyebrow="Sécurité et conformité"
        title="Un cadre clair, dès le premier jour."
        text="Données hébergées dans l'Union européenne. RGPD, conçu pour l'AI Act. Hiry est accompagnée par L'Escalator, Le Lab RH, Google for Startups et Station F, et partenaire de l'APEC."
        link={
          <Button href={ROUTES.conformite} variant="link" className="mt-1">
            Voir la conformité
          </Button>
        }
        columns={3}
        tiles={[
          ["Hébergé dans l'UE", "Vos données"],
          ["RGPD", "Accord du candidat"],
          ["Conçu pour l'AI Act", "Dès le premier jour"],
          ["Décision humaine", "L'IA propose, vous choisissez"],
          ["Connexion unique (SSO)", "Pour toutes vos équipes"],
          ["Actions tracées", "Qui, quoi, quand"],
        ]}
      />

      <section className="wrap pt-16 lg:pt-20" aria-labelledby="offre-titre">
        <SectionHead eyebrow="Offre ETI et grands comptes" title="Une offre sur devis, et un démarrage accompagné." id="offre-titre" />
        <div className="mt-7 grid gap-3 lg:mt-8 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-6">
          <OfferCard
            main
            name="ETI et grands comptes"
            forWho="Au-delà de 10 offres actives"
            price="Sur devis"
            notes={["selon le nombre d'offres actives", "sans frais de mise en place"]}
            items={[
              "Toute la plateforme incluse",
              "Préqualification de chaque candidat par Hiron",
              "Plusieurs sites, rôles et droits, SSO",
              "Nombre d'utilisateurs selon votre organisation",
            ]}
          />
          <div className="e rounded-[24px] bg-soft p-6 lg:p-8" data-t=".95,.7">
            <h3 className="text-[22px] leading-7 font-semibold text-text">Un démarrage accompagné</h3>
            <p className="mt-2.5 border-b border-line pb-3.5 text-[14.5px] leading-5 text-muted">
              De la démo au premier recrutement, en 1 à 2 semaines
            </p>
            <ol className="mt-6 flex flex-col gap-7">
              {ETAPES.map(([t, d], i) => (
                <li key={t} className="flex gap-3.5">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-[#dff3fa] text-[13px] font-semibold text-atlantic">
                    {i + 1}
                  </span>
                  <p className="text-[14.5px] leading-[22px] text-muted">
                    <b className="block text-[15px] font-semibold text-text">{t}</b>
                    {d}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-5 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center lg:mt-6">
          <p className="text-[15px] leading-[22px] text-slate">Tous les prix sont hors taxes. La démo de 30 minutes est sans engagement.</p>
          <Button href={ROUTES.tarifs} variant="link">
            Voir les tarifs
          </Button>
        </div>
      </section>

      <Faq items={FAQ} closedOnMobile />
      <CtaFinal {...CTA_PRODUIT} className="!pt-0" />
    </SiteChrome>
  );
}
