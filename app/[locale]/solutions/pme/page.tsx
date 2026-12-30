// ============================================================
// Solution PME (refonte/pages/solution-pme.md ; Figma 434:3861 desktop,
// 434:4237 mobile). Prix : décision 10.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button } from "@/app/components/site/ui";
import { CTA_PRODUIT, DISCOVER, SectionHead } from "@/app/components/site/produit/ui";
import { AvantApres, Bandeau, crumbsSolution, Freins, HeroVisual, OfferCard, SolutionHero } from "@/app/components/site/solutions/ui";
import { ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, softwareApplicationLd, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Logiciel de recrutement pour PME\u00a0: l'ATS Hiry";
const DESCRIPTION =
  "Recrutez les bons profils, sans y passer vos journées. Hiry diffuse vos offres, préqualifie chaque candidat et vous présente d'abord les compatibles. Dès 199\u00a0€ HT par mois.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.pme });

const FAQ: FaqEntry[] = [
  {
    question: "Quel logiciel de recrutement choisir pour une PME\u00a0?",
    answer:
      "Un outil simple, au prix lisible, que vous prenez en main vite, avec la multidiffusion incluse. Hiry ajoute la préqualification de chaque candidat et un score expliqué.",
  },
  {
    question: "Hiry demande-t-il beaucoup de temps au quotidien\u00a0?",
    answer:
      "Non. Vous partez d'un modèle de recrutement adapté au poste, et vous recevez d'abord les profils compatibles\u00a0: vous ne triez plus 100 CV.",
  },
  {
    question: "Combien coûte Hiry pour une PME\u00a0?",
    answer: "À partir de 199\u00a0€ HT par mois (Starter, payé à l'année), toute la plateforme incluse, sans frais de mise en place.",
  },
  {
    question: "Combien de temps faut-il pour démarrer\u00a0?",
    answer: "1 à 2 semaines après la démo. Vos offres et candidatures existantes sont reprises.",
  },
  {
    question: "Je recrute rarement. Puis-je utiliser Hiry pour un seul poste\u00a0?",
    answer:
      "Oui, avec l'offre Flex\u00a0: 1 recrutement, sans engagement, 399\u00a0€ HT pour 30 jours. Son montant est déduit si vous passez à l'abonnement.",
  },
];

export default async function SolutionPmePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.pme}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.pme, name: TITLE, description: DESCRIPTION }),
          softwareApplicationLd(),
          faqLd(FAQ),
          // « Solutions » n'a pas de page : absent des données structurées.
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "PME" }], ROUTES.pme),
        )}
      />

      <SolutionHero
        crumbs={crumbsSolution("PME")}
        eyebrow="Solution PME"
        title={
          <>
            Recrutez les bons profils, <span className="text-gradient">sans y passer vos journées</span>.
          </>
        }
        lead="Dans une PME, vous recrutez souvent vous-même, entre deux priorités. Hiry diffuse vos offres, préqualifie chaque candidat avec Hiron, l'IA de Hiry, et vous présente d'abord 5 à 10 profils compatibles. Vous gardez la décision."
        secondary={{ label: "Voir les tarifs", href: ROUTES.tarifs }}
        note={"À partir de 199\u00a0€ HT par mois · Aucun frais de mise en place"}
      >
        <HeroVisual
          label={"Exemple fictif\u00a0: pour un poste de commercial grands comptes, 112 candidatures à trier sans Hiry, 7 profils compatibles reçus avec Hiry. Camille R. 87\u00a0%, Julien M. 84\u00a0%, Sarah K. 82\u00a0%. Les 105 autres candidatures restent consultables."}
          title="Votre recrutement · Commercial grands comptes"
          before={{ value: "112", text: "candidatures à trier, sans Hiry" }}
          after={{ value: "7", text: "profils compatibles reçus, avec Hiry" }}
          rows={[
            { who: "camille-r", title: "Camille R.", text: "Commerciale B2B · 4 ans", badge: "87\u00a0%" },
            { who: "julien-m", title: "Julien M.", text: "Account manager · 6 ans", badge: "84\u00a0%" },
            { who: "sarah-k", title: "Sarah K.", text: "Business developer · 3 ans", badge: "82\u00a0%" },
          ]}
          foot="Les 105 autres candidatures restent consultables"
          button="Voir les profils"
        />
      </SolutionHero>

      <div className="wrap">
        <EnBref question={"Quel logiciel de recrutement pour une PME\u00a0?"}>
          {
            "Une PME a besoin d'un outil simple, au prix lisible, qu'elle prend en main vite, sans y passer ses journées. Hiry est un ATS IA-native français pensé pour les PME\u00a0: il rédige et diffuse vos offres, réunit toutes les candidatures au même endroit et préqualifie chaque candidat grâce à un échange unique de 10 à 15 minutes avec Hiron, l'IA de Hiry. Vous recevez d'abord 5 à 10 profils compatibles, chacun avec un score expliqué. Toute la plateforme est incluse, à partir de 199\u00a0€ HT par mois, sans frais de mise en place. Le démarrage prend 1 à 2 semaines."
          }
        </EnBref>
      </div>

      <Freins
        eyebrow="Ce qui freine les PME"
        title="Recruter en PME, c'est souvent recruter en plus du reste."
        cards={[
          {
            eyebrow: "01 · Le temps",
            title: "Pas le temps de trier.",
            text: "Le recrutement repose sur la direction ou les managers, entre deux priorités, sans méthode ni outil dédié.",
            avec: "Un modèle de recrutement prêt à l'emploi, adapté au poste.",
          },
          {
            eyebrow: "02 · Le tri",
            title: "Trop de candidatures hors sujet.",
            text: "83,6\u00a0% des recruteurs qui anticipent des difficultés citent l'inadéquation des profils (BMO 2026, France Travail).",
            source: { label: "Source\u00a0: enquête BMO 2026, France Travail", href: "https://statistiques.francetravail.org/BMO" },
            avec: "Les profils compatibles à plus de 70\u00a0% arrivent en tête.",
          },
          {
            eyebrow: "03 · Le désordre",
            title: "Des candidatures éparpillées.",
            text: "Les CV arrivent par e-mail, sur les jobboards, dans un tableur partagé. Personne n'a la vue d'ensemble.",
            avec: "Toutes les candidatures au même endroit, et vos managers dans l'outil.",
          },
        ]}
      />

      <AvantApres
        note="ce que vivent beaucoup de PME"
        rows={[
          ["Vous lisez 100 CV pour en retenir 5.", "Vous recevez d'abord 5 à 10 profils compatibles, avec un score expliqué."],
          ["Vous publiez l'offre site par site.", "Vous la diffusez en un clic sur une dizaine de jobboards."],
          ["Les candidatures arrivent dans vos e-mails.", "Elles arrivent toutes dans Hiry, quelle que soit leur source."],
          ["Vous relancez vos managers par e-mail.", "Ils donnent leur avis dans Hiry, avec la même grille d'évaluation."],
          ["Vous décidez sur un CV.", "Vous décidez sur un profil à 360°, validé par le candidat."],
        ]}
      />

      <DiscoverMore
        title="Les modules utiles pour une PME"
        cards={[
          DISCOVER.redaction,
          { ...DISCOVER.profil, text: "Chaque candidat préqualifié, une seule fois." },
          DISCOVER.matching,
          DISCOVER.suivi,
        ]}
        className="lg:py-28"
      />

      {/* Logos des soutiens à fournir : noms en texte, comme la maquette. */}
      <Bandeau
        id="equipe-titre"
        eyebrow="Ils nous accompagnent"
        title="Une équipe française, bien entourée."
        text="Données hébergées dans l'Union européenne. RGPD, conçu pour l'AI Act."
        columns={5}
        tiles={[
          ["L'Escalator", "Incubateur"],
          ["Le Lab RH", "Accélérateur"],
          ["Google for Startups", "Soutien"],
          ["Station F", "Soutien"],
          ["APEC", "Partenaire"],
        ]}
      />

      <section className="wrap pt-16 lg:pt-20" aria-labelledby="tarif-titre">
        <SectionHead eyebrow="Tarif conseillé" title="Un prix lisible, toute la plateforme incluse." id="tarif-titre" />
        <div className="mt-7 grid gap-3 min-[360px]:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-6">
          <OfferCard
            main
            name="Starter"
            badge="Conseillé"
            forWho="Conseillé pour la plupart des PME"
            price={"199\u00a0€"}
            notes={["HT par mois, payé à l'année", "ou 249\u00a0€ HT en mensuel"]}
            items={["1 à 3 offres actives", "Jusqu'à 10 utilisateurs", "Toute la plateforme incluse"]}
            className="min-[360px]:max-lg:col-span-2"
          />
          <OfferCard
            small
            name="Growth"
            forWho="Pour recruter plus souvent"
            price={"399\u00a0€"}
            notes={["HT par mois, payé à l'année", "ou 499\u00a0€ HT en mensuel"]}
            items={["4 à 10 offres actives", "Jusqu'à 10 utilisateurs", "Toute la plateforme incluse"]}
          />
          <OfferCard
            small
            name="Flex"
            forWho="Pour un recrutement ponctuel"
            price={"399\u00a0€"}
            notes={["HT pour 30 jours", "sans engagement"]}
            items={["1 recrutement", "1 utilisateur", "Montant déduit si vous passez à l'abonnement"]}
          />
        </div>
        <div className="mt-5 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center lg:mt-6">
          <p className="text-[15px] leading-[22px] text-slate">Aucun frais de mise en place. Démarrage 1 à 2 semaines après la démo.</p>
          <Button href={ROUTES.tarifs} variant="link">
            Voir tous les tarifs
          </Button>
        </div>
      </section>

      <Faq items={FAQ} closedOnMobile />
      <CtaFinal {...CTA_PRODUIT} className="!pt-0" />
    </SiteChrome>
  );
}
