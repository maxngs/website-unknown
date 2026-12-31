// ============================================================
// Suivi des candidatures (refonte/pages/suivi-candidatures.md ;
// Figma 416:4 desktop, 416:372 mobile).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { cx } from "@/app/components/site/ui";
import {
  Avatar,
  Bento,
  Capture,
  CTA_PRODUIT,
  DISCOVER,
  GradientBand,
  LightHero,
  Pill,
  PillGroups,
  Score,
  SectionHead,
  type BentoCard,
  type Person,
  type PillGroup,
} from "@/app/components/site/produit/ui";
import { AutomatiserPreview, DeciderPreview, EtapesPreview } from "@/app/components/site/produit/previews";
import { crumbsFor, produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { pageMetadata } from "@/lib/site/seo";

const NAME = "Suivi des candidatures";
const TITLE = "Logiciel de suivi des candidatures et des recrutements | Hiry";
const DESCRIPTION =
  "Suivez chaque recrutement, à chaque étape\u00a0: un processus par offre, des automatisations, l'avis de vos managers et des actions tracées. Inclus dans chaque offre Hiry.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.suivi });

const CARDS: BentoCard[] = [
  {
    // À CONFIRMER : réglage des étapes par offre ou pour toute l'entreprise.
    eyebrow: "01 · Structurer",
    title: "Un processus pour chaque offre.",
    text: "Vous partez d'un modèle adapté au poste, puis vous ajoutez, renommez ou réordonnez les étapes.",
    tone: "soft",
    preview: <EtapesPreview />,
  },
  {
    eyebrow: "02 · Automatiser",
    title: "Les tâches répétitives, en automatique.",
    text: "Quand un candidat change d'étape, Hiry peut envoyer l'e-mail prévu et prévenir la bonne personne.",
    tone: "sky",
    preview: <AutomatiserPreview />,
  },
  {
    eyebrow: "03 · Décider",
    title: "Évaluez et décidez en équipe.",
    text: "Vos managers donnent leur avis avec la même grille d'évaluation. Chaque action est tracée\u00a0: qui, quoi, quand.",
    tone: "soft",
    preview: <DeciderPreview />,
  },
];

const MODELES: PillGroup[] = [
  {
    title: "Dans chaque modèle",
    note: "prêt à l'emploi",
    tone: "sky",
    items: [
      "Étapes du recrutement",
      "Grilles d'évaluation",
      "E-mails aux candidats",
      "Questions de préqualification",
      "Automatisations",
      "Motifs de refus",
    ],
  },
  {
    title: "6 types de postes",
    note: "au choix",
    tone: "violet",
    items: [
      "Alternance et stage",
      "CDI junior (0 à 2 ans)",
      "Cadre expérimenté",
      "Volume et saisonnier",
      "Commercial",
      "Tech et numérique",
    ],
  },
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'un logiciel de suivi des candidatures\u00a0?",
    answer:
      "C'est un logiciel qui réunit toutes les candidatures au même endroit et qui permet de suivre chaque candidat, étape par étape, jusqu'à l'embauche. On l'appelle aussi ATS.",
  },
  {
    question: "Puis-je adapter le processus à chaque offre\u00a0?",
    answer:
      "Oui. Vous partez d'un modèle adapté au type de poste, puis vous ajoutez, renommez ou réordonnez les étapes.",
  },
  {
    question: "Les candidats sont-ils informés à chaque étape\u00a0?",
    answer:
      "Oui. Chaque modèle prévoit les e-mails aux candidats, envoyés automatiquement ou par vous, y compris en cas de refus.",
  },
  {
    question: "Mes managers peuvent-ils évaluer les candidats\u00a0?",
    answer:
      "Oui. Vous partagez les profils avec eux, et ils donnent leur avis avec la même grille d'évaluation. Jusqu'à 10 utilisateurs avec Starter et Growth.",
  },
  {
    question: "Hiry décide-t-il à ma place\u00a0?",
    answer:
      "Non. Hiry ne refuse aucun candidat à votre place. Chaque décision est prise par une personne de votre équipe, et chaque action est tracée.",
  },
  {
    question: "Le suivi des candidatures est-il inclus dans chaque offre\u00a0?",
    answer: "Oui. Chaque offre donne accès à toute la plateforme.",
  },
];

const ETAPES: { name: string; n: number; people: [Person, string, number][] }[] = [
  { name: "Nouveaux", n: 12, people: [["sarah-k", "Sarah K.", 82], ["tom-d", "Tom D.", 64], ["lina-m", "Lina M.", 79]] },
  { name: "Présélection", n: 4, people: [["julien-m", "Julien M.", 84], ["anais-b", "Anaïs B.", 78], ["hugo-p", "Hugo P.", 76]] },
  { name: "Entretien", n: 2, people: [["camille-r", "Camille R.", 87], ["nora-s", "Nora S.", 81]] },
  { name: "Offre", n: 1, people: [["lea-b", "Léa B.", 91]] },
];

function Processus() {
  return (
    <>
      <Capture
        title={
          <>
            <span className="max-sm:sr-only">Processus · </span>Commercial grands comptes
          </>
        }
        badge="19 candidatures"
        label="Exemple fictif&nbsp;: le processus d'une offre dans Hiry, étape par étape"
      >
        <div
          tabIndex={0}
          role="group"
          aria-label="Les 4 étapes du processus"
          className="flex gap-2.5 overflow-x-auto p-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-atlantic"
        >
          {ETAPES.map((e) => (
            <div key={e.name} className="w-[150px] shrink-0 rounded-[12px] bg-[#edf0f4] p-2 sm:w-auto sm:min-w-[140px] sm:flex-1">
              <p className="flex justify-between px-0.5 text-[12.5px] leading-[14px] font-semibold text-text">
                {e.name}
                <span className="text-[11.5px] font-normal text-muted">{e.n}</span>
              </p>
              <ul className="mt-2 flex flex-col gap-[7px]">
                {e.people.map(([who, name, score]) => {
                  const star = who === "camille-r";
                  return (
                    <li
                      key={name}
                      className={cx(
                        "rounded-[8px] bg-white p-[9px] shadow-[0_3px_8px_rgb(15_46_77/0.08)]",
                        star && "shadow-[inset_0_0_0_1.5px_var(--color-atlantic)]",
                      )}
                    >
                      <p className="flex items-center gap-[7px] text-[12px] leading-4 font-medium text-text">
                        <Avatar who={who} size={22} />
                        {name}
                      </p>
                      <Score value={score} className="mt-[5px] !py-0.5 !text-[11px]" />
                      {star && (
                        <>
                          <div className="mt-1.5 rounded-[6px] bg-soft px-[7px] py-1.5 text-[11px] leading-[14px] font-semibold text-text">
                            Marc · Manager
                            <Pill tone="positive" className="mt-1 !px-2 !py-0.5 !text-[10.5px]">
                              <span aria-hidden="true" className="mr-1">✓</span>À rencontrer
                            </Pill>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-[14px] text-muted">Jeudi 10:00 · en visio</p>
                        </>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Capture>
      {/* La maquette écrit « le tableau » : mot retiré (décisions, vocabulaire). */}
      <p aria-hidden="true" className="mt-4 text-[13px] leading-5 text-muted sm:hidden">
        Faites défiler →
      </p>
    </>
  );
}

export default async function SuiviPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.suivi}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.suivi,
          title: TITLE,
          description: DESCRIPTION,
          crumb: NAME,
          features: [NAME],
          faq: FAQ,
        })}
      />
      <LightHero
        compact
        crumbs={crumbsFor(NAME, "Suivi")}
        eyebrow={NAME}
        title={
          <>
            Suivez chaque recrutement, <span className="text-gradient">à chaque étape</span>.
          </>
        }
        lead="Toutes vos candidatures arrivent au même endroit, quelle que soit leur source. Pour chaque offre, vous suivez votre processus étape par étape&nbsp;: où en est chaque candidat, qui l'a évalué, quand a lieu son entretien. Chaque action est tracée."
      >
        <Processus />
      </LightHero>

      <div className="wrap">
        <EnBref question="Comment suivre ses candidatures avec Hiry&nbsp;?">
          <p>
            Toutes les candidatures arrivent dans Hiry, quelle que soit leur source&nbsp;: jobboards ou candidature directe.
            Pour chaque offre, vous suivez un processus de recrutement étape par étape, que vous adaptez au poste. Vous
            voyez où en est chaque candidat, vous planifiez les entretiens, et vos managers donnent leur avis avec des
            grilles d&apos;évaluation communes. Les e-mails aux candidats et les actions répétitives peuvent partir
            automatiquement à chaque étape. Chaque action est tracée, et la décision reste humaine. Le suivi est inclus
            dans chaque offre.
          </p>
        </EnBref>
      </div>

      <section className="wrap py-16 lg:pt-[120px] lg:pb-28" aria-labelledby="etapes-titre">
        <SectionHead
          eyebrow="Le suivi, étape par étape"
          title="Un processus clair, du premier contact à l'embauche."
          id="etapes-titre"
        />
        <Bento cards={CARDS} />
      </section>

      <GradientBand
        id="modeles-titre"
        eyebrow="Modèles de recrutement"
        title="Un recrutement prêt à l'emploi, dès le premier jour."
        text={
          <>
            <p>
              Au démarrage, Hiry applique un modèle adapté à votre type de poste. Vous l&apos;ajustez à votre façon de
              recruter.
            </p>
            <p className="font-medium text-atlantic">Et vous gardez la main sur chaque étape.</p>
          </>
        }
      >
        <PillGroups groups={MODELES} />
      </GradientBand>

      <DiscoverMore cards={[DISCOVER.profil, DISCOVER.redaction, DISCOVER.matching, VEILLE]} />
      <div className="bg-soft">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal {...CTA_PRODUIT} />
    </SiteChrome>
  );
}

/** Texte propre à cette maquette (416:372). */
const VEILLE = { ...DISCOVER.veille, text: "Une alerte dès qu'un profil compatible arrive." };
