// ============================================================
// Comparatif « Meilleurs logiciels de recrutement pour PME en 2027 »
// (refonte/pages/comparatif-logiciel-recrutement-pme.md ; Figma 482:3891
// desktop, 482:4301 mobile).
//
// AVANT LA MISE EN LIGNE : refaire le relevé des prix et des faits sur le
// site de chaque éditeur, dont « le seul de la liste » (verdict et FAQ 1),
// puis mettre à jour RELEVE (comparatif/ui.tsx). Ensuite chaque trimestre.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx } from "@/app/components/site/ui";
import { CTA_PRODUIT } from "@/app/components/site/produit/ui";
import { CARTE_ATS, CenterHead, CompareHero, crumbsComparer, NumberedSection, RELEVE } from "@/app/components/site/comparatif/ui";
import { ROUTES } from "@/lib/site/navigation";
import { articleLd, breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Meilleurs logiciels de recrutement pour PME en 2027 | Hiry";
const DESCRIPTION =
  "11 logiciels de recrutement comparés pour les PME\u00a0: préqualification des candidats, prix publics, points forts. Tableau daté et sourcé.";
const PATH = ROUTES.comparatifPme;

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ogType: "article" });

interface Logiciel {
  name: string;
  origin: string;
  /** Ce que l'éditeur annonce lui-même. */
  ai: ReactNode;
  price: string;
  distinct: string;
  sources: string[];
}

const HIRY_IA: [verb: string, rest: string][] = [
  ["Préqualifie", "chaque candidat avant qu'il postule, une seule fois, en 10 à 15 min avec Hiron"],
  ["Crée", "son profil à 360°\u00a0: compétences démontrées, motivations, façon de travailler, CV et LinkedIn"],
  ["Analyse", "le sens de ses réponses, pas des mots-clés"],
  ["Compare", "chaque profil à votre offre et à votre culture, sur 12 dimensions"],
  ["Présente", "d'abord les profils compatibles, avec un score expliqué"],
  ["Rédige", "vos offres et ajoute les profils compatibles à vos veilles"],
];

const LOGICIELS: Logiciel[] = [
  {
    name: "Hiry",
    origin: "France",
    ai: (
      <ul className="flex list-disc flex-col gap-2 pl-5">
        {HIRY_IA.map(([v, r]) => (
          <li key={v}>
            <b className="font-semibold">{v}</b> {r}
          </li>
        ))}
      </ul>
    ),
    price: "Dès 199\u00a0€ HT par mois (Starter, 1 à 3 offres actives, payé à l'année)\u00a0; Flex 399\u00a0€ HT pour 30 jours",
    distinct: "ATS complet\u00a0: multidiffusion, suivi par étape, automatisations, avis des managers\u00a0; données hébergées dans l'Union européenne",
    sources: [],
  },
  {
    name: "Taleez",
    origin: "France",
    ai: "Note les candidatures reçues selon vos critères\u00a0; suggère des profils de la CVthèque",
    price: "Sur devis, selon la taille de l'organisation\u00a0; utilisateurs illimités",
    distinct: "Multidiffusion sur plus de 90 sites emploi",
    sources: [
      "https://taleez.com/tarifs",
      "https://taleez.com/logiciel-de-recrutement",
      "https://taleez.com/logiciel-de-recrutement/multidiffusion-offres-emploi",
    ],
  },
  {
    name: "Flatchr",
    origin: "France",
    ai: "Trie les CV reçus en les comparant à l'offre\u00a0; rédige les annonces",
    price: "Sur devis (formules mensuelle et annuelle)\u00a0; essai de 14 jours",
    distinct: "Plus de 160 jobboards connectés",
    sources: ["https://www.flatchr.io/en/pricing", "https://www.flatchr.io/en/cv-matching-ai-flatchr-fit"],
  },
  {
    name: "We Recruit",
    origin: "France",
    ai: "Scoring des candidatures et parsing de CV (IA non précisée)",
    price: "Sur devis",
    distinct: "Logiciel modulaire\u00a0: site carrières, CVthèque, viviers",
    sources: [
      "https://werecruit.com/logiciel-de-recrutement",
      "https://werecruit.com/logiciel-de-recrutement/multidiffusion-offre-emploi",
      "https://www.septeo.com/fr/presse/septeo-croissance-enrichit-offre-hmrs-acquisition-we-recruit",
    ],
  },
  {
    name: "Beetween",
    origin: "France",
    ai: "Analyse les CV et les questionnaires\u00a0; entretiens téléphoniques par IA à l'étape de présélection",
    price: "Sur devis",
    distinct: "Plus de 180 jobboards partenaires",
    sources: [
      "https://beetween.com/faq/",
      "https://beetween.com/solutions/recruiting-with-ai/",
      "https://beetween.com/features/candidate-preselection-with-ai/",
      "https://beetween.com/features/ai-powered-searches/",
    ],
  },
  {
    name: "Welcome to the Jungle",
    origin: "France",
    ai: "Rédige l'annonce et les critères\u00a0; trie et note les CV reçus",
    price: "Sur devis, par packs d'offres",
    distinct: "Vitrine employeur, matching, sourcing et ATS dans une même suite",
    sources: [
      "https://solutions.welcometothejungle.com/en/pricing",
      "https://solutions.welcometothejungle.com/en/ats",
      "https://solutions.welcometothejungle.com/en/welcome-hiring-suite",
    ],
  },
  {
    name: "Teamtailor",
    origin: "Suède",
    ai: "Évalue les candidats sur leur CV, leur lettre et leurs réponses\u00a0; résume les CV",
    price: "Sur devis, selon la taille\u00a0; offres et utilisateurs illimités",
    distinct: "Site carrières sans code, marque employeur",
    sources: ["https://www.teamtailor.com/en-us/pricing/", "https://www.teamtailor.com/en/ai-recruiting-software/"],
  },
  {
    name: "Tellent Recruitee",
    origin: "Pays-Bas",
    ai: "Assistant de tri des candidatures reçues selon vos critères",
    price: "Sur devis, selon la taille\u00a0; engagement d'un an",
    distinct: "Utilisateurs illimités",
    sources: ["https://recruitee.com/pricing", "https://recruitee.com/ai-recruitment-automation"],
  },
  {
    name: "Factorial",
    origin: "Espagne",
    ai: "Lecture des CV par IA",
    price: "Sur devis (socle RH annoncé dès 8 $ par mois et par utilisateur)",
    distinct: "Recrutement intégré à la paie, aux congés et à l'onboarding",
    sources: ["https://factorial.com/pricing-plans"],
  },
  {
    name: "Ashby",
    origin: "États-Unis",
    ai: "Évalue les CV reçus selon vos critères\u00a0; entretien oral par IA dans le processus",
    price: "400 $ par mois jusqu'à 100 salariés (Foundations)",
    distinct: "ATS, planification et analyses avancées dans un seul outil",
    sources: ["https://www.ashbyhq.com/pricing", "https://www.ashbyhq.com/ai", "https://www.ashbyhq.com/product-updates/ai-interviewer"],
  },
  {
    name: "SmartRecruiters",
    origin: "États-Unis",
    ai: "Présélection par questions et matching des candidatures reçues",
    price: "Sur devis",
    distinct: "Plateforme de recrutement pour les grands comptes",
    sources: ["https://www.smartrecruiters.com/pricing/", "https://www.smartrecruiters.com/fr/recruiting-software/winston-screen/"],
  },
];

const COLONNES = ["Logiciel", "Origine", "Ce que fait l'IA", "Prix public", "Ce qui le distingue"];

const CHANGE = [
  {
    title: "Chaque candidat est préqualifié.",
    text: "Chaque candidat échange 10 à 15 minutes avec Hiron, l'IA de Hiry, avant de postuler. Une seule fois\u00a0: son profil sert ensuite pour toutes les offres de Hiry.",
    wide: true,
  },
  { title: "Un profil à 360°.", text: "Compétences, réalisations, façon de travailler, motivations\u00a0: vous voyez ce que le CV ne dit pas.", wide: false },
  {
    title: "Les compatibles d'abord.",
    text: "Vous recevez d'abord 5 à 10 profils compatibles, chacun avec un score expliqué sur 12 dimensions. Toutes les candidatures restent consultables.",
    wide: false,
  },
  {
    title: "Un score, jamais une décision.",
    text: "Le score compare le profil du candidat à votre offre et à votre culture, pas des mots-clés dans un CV. C'est vous qui choisissez.",
    wide: true,
  },
];

const FAQ: FaqEntry[] = [
  {
    question: "Quel est le meilleur logiciel de recrutement pour une PME\u00a0?",
    answer:
      "Cela dépend de votre problème principal. Si vous manquez de temps et recevez trop de candidatures hors sujet, choisissez un logiciel qui préqualifie les candidats avant leur candidature. Dans cette liste, Hiry est le seul à le faire\u00a0: vous recevez d'abord 5 à 10 profils compatibles.",
  },
  {
    question: "Combien coûte un logiciel de recrutement pour une PME\u00a0?",
    answer:
      "La plupart des éditeurs travaillent sur devis, selon la taille de l'entreprise. Parmi les prix publiés\u00a0: Hiry dès 199\u00a0€ HT par mois, Ashby 400 $ par mois jusqu'à 100 salariés. Demandez toujours le prix sur 1 an, mise en place et diffusion payante comprises.",
  },
  {
    question: "Qu'est-ce qu'un ATS\u00a0?",
    answer:
      "Un ATS (Applicant Tracking System) est un logiciel de suivi des candidatures\u00a0: il centralise les candidatures, diffuse les offres et suit chaque candidat jusqu'à l'embauche.",
  },
  {
    question: "Un logiciel de recrutement avec de l'IA, à quoi sert-il\u00a0?",
    answer:
      "Selon l'outil, l'IA rédige des offres, lit des CV, cherche dans une CVthèque ou trie des candidatures. Avec Hiry, l'IA échange avec chaque candidat avant sa candidature et crée son profil à 360°.",
  },
  {
    question: "Faut-il un logiciel français\u00a0?",
    answer: "Ce n'est pas obligatoire. Vérifiez surtout où sont hébergées les données, le respect du RGPD et la langue du support.",
  },
  {
    question: "Peut-on changer de logiciel de recrutement facilement\u00a0?",
    answer:
      "Oui, si vos données sont exportables. Avec Hiry, vos offres et candidatures existantes sont reprises au démarrage, en 1 à 2 semaines.",
  },
];

const MONO = "font-mono text-[12px] leading-4 font-medium tracking-[0.05em] uppercase";

/** Un vrai <table> en desktop ; sous 1 024 px, une carte par logiciel. */
function Comparatif() {
  const label = "mb-0.5 block font-mono text-[11px] leading-4 font-medium tracking-[0.05em] uppercase lg:hidden";
  return (
    <table className="mt-6 w-full border-collapse text-left text-[14.5px] leading-[22px] max-lg:block lg:mt-10 lg:table-fixed">
      <caption className="sr-only">11 logiciels de recrutement pour PME comparés</caption>
      <thead className="max-lg:sr-only">
        <tr className={cx(MONO, "text-[11.5px] text-muted")}>
          {COLONNES.map((c, i) => (
            <th key={c} scope="col" className={cx("px-4 pb-3 font-medium", ["w-[14.2%]", "w-[9.2%]", "w-[27.5%]", "w-[22.5%]", ""][i])}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-lg:grid max-lg:gap-3 md:max-lg:grid-cols-2">
        {LOGICIELS.map((l, i) => {
          const hiry = i === 0;
          const td = cx("align-top max-lg:mt-2 max-lg:block lg:px-4 lg:py-[18px]", hiry ? "text-text" : "text-muted");
          const lab = cx(label, hiry ? "text-atlantic" : "text-muted");
          return (
            <tr
              key={l.name}
              className={cx(
                "max-lg:relative max-lg:block max-lg:rounded-[16px] max-lg:border max-lg:p-4",
                hiry
                  ? "bg-sky max-lg:border-sky md:max-lg:col-span-2 lg:[&>*:first-child]:rounded-l-[16px] lg:[&>*:last-child]:rounded-r-[16px]"
                  : "max-lg:border-line lg:border-b lg:border-line lg:last:border-0",
              )}
            >
              <th scope="row" className="align-top text-[16px] leading-6 font-semibold text-text max-lg:block max-lg:pr-24 lg:px-4 lg:py-[18px]">
                {l.name}
              </th>
              <td
                className={cx(
                  "align-top max-lg:absolute max-lg:top-[18px] max-lg:right-4 max-lg:font-mono max-lg:text-[11px] max-lg:tracking-[0.05em] max-lg:uppercase lg:px-4 lg:py-[18px]",
                  hiry ? "text-text max-lg:text-atlantic" : "text-muted",
                )}
              >
                {l.origin}
              </td>
              <td className={td}>
                <span className={lab}>{COLONNES[2]}</span>
                {l.ai}
              </td>
              <td className={cx(td, "max-lg:text-text")}>
                <span className={lab}>{COLONNES[3]}</span>
                {l.price}
              </td>
              <td className={td}>
                <span className={lab}>{COLONNES[4]}</span>
                {l.distinct}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Verdict() {
  return (
    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-[1.275fr_1fr] lg:grid-rows-3 lg:gap-3">
      <div className="col-span-2 rounded-[16px] bg-sky p-4 lg:col-span-1 lg:row-span-3 lg:p-[22px]">
        <p className={cx(MONO, "text-atlantic")}>En plus avec Hiry</p>
        <p className="mt-2 text-[16.5px] leading-6 font-medium text-text lg:text-[18px]">
          {"Hiron, l'IA de Hiry, préqualifie chaque candidat avant qu'il postule."}
        </p>
        <p className="mt-2 text-[14.5px] leading-5 text-slate">
          {"10 à 15 minutes à l'oral, une seule fois\u00a0: son profil sert ensuite pour toutes les offres."}
        </p>
        <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-[23px] text-text">
          <li>{"Vous voyez ce que le CV ne dit pas\u00a0: compétences démontrées, motivations, façon de travailler."}</li>
          <li>{"Chaque profil est comparé à votre offre et à votre culture, sur 12 dimensions, avec un score expliqué."}</li>
          <li>{"Les candidatures hors sujet ne passent plus devant. Elles restent consultables, sans encombrer votre tri."}</li>
        </ul>
      </div>
      {[
        ["Comme tous les ATS", "Offres, multidiffusion, suivi, équipe"],
        ["Vous recevez", "5 à 10 profils compatibles d'abord"],
        ["Prix", "Dès 199\u00a0€ HT par mois"],
      ].map(([t, d], i) => (
        <div key={t} className={cx("flex flex-col justify-center rounded-[16px] bg-white px-3.5 py-4 lg:px-[18px]", i === 2 && "max-lg:col-span-2")}>
          <p className={cx(MONO, "text-muted")}>{t}</p>
          <p className="mt-1.5 text-[15.5px] leading-6 font-medium text-text">{d}</p>
        </div>
      ))}
    </div>
  );
}

export default async function ComparatifPmePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={PATH}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: RELEVE.iso }),
          articleLd({ path: PATH, headline: "Les meilleurs logiciels de recrutement pour PME", description: DESCRIPTION, dateModified: RELEVE.iso }),
          {
            "@type": "ItemList",
            name: "11 logiciels de recrutement pour PME comparés",
            numberOfItems: LOGICIELS.length,
            itemListElement: LOGICIELS.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: l.name })),
          },
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Logiciels de recrutement PME 2027" }], PATH),
        )}
      />

      <CompareHero
        crumbs={crumbsComparer("Logiciels de recrutement PME 2027", "Logiciels PME 2027")}
        eyebrow="Comparatif 2027"
        title={
          <>
            Les meilleurs logiciels de recrutement{" "}
            <span className="lg:block">
              <span className="text-gradient">pour PME</span>.
            </span>
          </>
        }
        lead={"11 logiciels comparés sur ce qui compte pour une PME\u00a0: le temps de tri, la pertinence des candidatures et le prix. Chaque fait vient du site de l'éditeur, avec sa date."}
        secondary={{ label: "Voir le tableau", href: "#comparatif" }}
        minutes={9}
      />

      <div className="wrap">
        <EnBref eyebrow="Notre verdict" question={"Quel logiciel de recrutement choisir pour une PME\u00a0?"} after={<Verdict />}>
          {
            "Tous ces logiciels centralisent vos candidatures, diffusent vos offres et suivent chaque candidat jusqu'à l'embauche. Hiry le fait aussi. Sa différence se joue avant\u00a0: c'est le seul de la liste qui préqualifie chaque candidat par un échange unique avec son IA, avant sa candidature. Vous ne triez plus une pile de CV\u00a0: vous recevez d'abord 5 à 10 profils compatibles, chacun avec un score expliqué."
          }
        </EnBref>
      </div>

      <section id="comparatif" className="wrap py-16 lg:pt-[120px] lg:pb-28" aria-labelledby="comparatif-titre">
        <CenterHead
          id="comparatif-titre"
          eyebrow="Le comparatif"
          title="11 logiciels, côte à côte."
          intro={`Prix et fonctionnalités relevés sur le site de chaque éditeur le ${RELEVE.text}.`}
        />
        <Comparatif />
        <p className="mt-4 text-[14px] leading-[22px] text-muted lg:mt-5">
          {`Faits relevés sur le site officiel de chaque éditeur le ${RELEVE.text} (sources en bas de page). «\u00a0Ce que fait l'IA\u00a0»\u00a0: ce que chaque éditeur annonce lui-même. «\u00a0Sur devis\u00a0»\u00a0: l'éditeur ne publie pas de prix. Les prix peuvent changer\u00a0: vérifiez-les auprès de l'éditeur. Ce comparatif est rédigé par Hiry.`}
        </p>
      </section>

      <section className="bg-soft py-16 lg:py-28" aria-labelledby="change-titre">
        <div className="wrap">
          <CenterHead id="change-titre" eyebrow="Ce qui change avec Hiry" title="Un ATS complet. Et un tri qui commence avant le CV." />
          <ol className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:mt-11 lg:grid-cols-12 lg:gap-5">
            {CHANGE.map((c, i) => (
              <li
                key={c.title}
                className={cx(
                  "e rounded-[20px] border p-5 lg:p-7",
                  c.wide ? "border-sky bg-sky sm:max-lg:col-span-2 lg:col-span-7" : "border-line bg-white lg:col-span-5",
                )}
                data-t=".95,.7"
              >
                <p aria-hidden="true" className="font-mono text-[12.5px] leading-4 font-medium text-atlantic">0{i + 1}</p>
                <h3 className="mt-2.5 text-[19px] leading-7 font-medium text-text lg:text-[21px]">{c.title}</h3>
                <p className={cx("mt-2 text-[15.5px] leading-[25px]", c.wide ? "text-text" : "text-muted")}>{c.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 lg:text-center">
            <Button href={ROUTES.commentCaMarche} variant="link" className="text-[16px]">
              Voir comment ça marche
            </Button>
          </p>
        </div>
      </section>

      <NumberedSection
        id="questions-titre"
        eyebrow="Comment choisir"
        title="5 questions avant de choisir."
        className="pt-16 lg:pt-28"
        aside={
          <div className="e self-start rounded-[20px] bg-sky p-5 lg:p-6" data-t=".95,.7">
            <p className={cx(MONO, "text-[11.5px] text-atlantic")}>Ce que fait Hiry</p>
            <p className="mt-2 text-[15.5px] leading-6 text-text">
              {"Hiry est un ATS complet\u00a0: offres, multidiffusion, suivi des candidatures, travail en équipe. Sa différence se joue avant le tri, avec l'échange de chaque candidat avec Hiron."}
            </p>
            <Button href={ROUTES.comparatifAts} variant="link" className="!whitespace-normal">
              {"Hiry ou ATS classique\u00a0: la différence"}
            </Button>
          </div>
        }
        items={[
          { title: "Combien de temps passez-vous à trier\u00a0?", text: "Si le tri vous prend vos journées, cherchez un outil qui préqualifie, pas seulement un outil qui classe des CV." },
          { title: "Vos candidatures sont-elles pertinentes\u00a0?", text: "Si la plupart sont hors sujet, plus de diffusion n'y changera rien." },
          { title: "Qui doit utiliser l'outil\u00a0?", text: "Vérifiez le nombre d'utilisateurs inclus\u00a0: vos managers doivent pouvoir donner leur avis." },
          { title: "Quel est le vrai prix\u00a0?", text: "Demandez le prix sur 1 an, avec la mise en place, la diffusion payante et l'engagement." },
          { title: "Où sont vos données\u00a0?", text: "Demandez où elles sont hébergées, et comment l'outil se prépare à l'AI Act." },
        ]}
      />

      <NumberedSection
        id="methode-titre"
        eyebrow="Méthode"
        title="Comment nous avons comparé."
        text="Une page écrite par Hiry, avec les règles qui vont avec."
        className="pt-16 lg:pt-28"
        items={[
          { text: "Ce comparatif est rédigé par Hiry. Nous le disons, pour que vous puissiez le lire en connaissance de cause." },
          { text: `Chaque fait vient du site officiel de l'éditeur, consulté le ${RELEVE.text}. Quand un prix n'est pas publié, nous écrivons «\u00a0Sur devis\u00a0».` },
          { text: "Pour l'IA, nous reprenons ce que chaque éditeur annonce lui-même. Nous ne jugeons pas la conformité des autres outils." },
          { text: "Nous mettons cette page à jour au moins une fois par trimestre. Un éditeur peut nous signaler une erreur\u00a0: nous la corrigeons." },
        ]}
      />

      <DiscoverMore
        title="À lire aussi"
        cards={[
          { title: "Hiry ou ATS classique\u00a0: quelle différence\u00a0?", text: "Le comparatif critère par critère.", href: ROUTES.comparatifAts, cta: "Lire" },
          { title: "Hiry pour les PME", text: "Recrutez les bons profils, sans y passer vos journées.", href: ROUTES.pme },
          { title: "Tarifs", text: "Dès 199\u00a0€ HT par mois, sans frais de mise en place.", href: ROUTES.tarifs, cta: "Voir les tarifs" },
          CARTE_ATS,
        ]}
        className="lg:pt-28"
      />

      <Faq items={FAQ} closedOnMobile className="!pt-0 !pb-10 lg:!pb-14" />

      {/* Sources repliées, dans le HTML ; aucun poids SEO transmis. */}
      <div className="wrap pb-16 lg:pb-[120px]">
        <details className="border-y border-line">
          <summary className="flex min-h-11 items-center justify-between gap-6 py-4 text-[14px] leading-5 text-muted">
            {`Sources\u00a0: sites officiels des 11 éditeurs, consultés le ${RELEVE.text}`}
            <span aria-hidden="true" className="acc-plus text-[18px]">+</span>
            <span aria-hidden="true" className="acc-minus text-[18px]">−</span>
          </summary>
          <ul className="grid gap-x-10 gap-y-4 pb-6 text-[14px] leading-6 text-muted lg:grid-cols-2">
            {LOGICIELS.map((l) => (
              <li key={l.name} className="min-w-0">
                <b className="font-semibold text-text">{l.name}</b>
                {l.sources.length === 0 ? (
                  <Button href={ROUTES.tarifs} variant="link" className="!flex w-fit !text-[14px]">
                    Tarifs de Hiry
                  </Button>
                ) : (
                  l.sources.map((s) => (
                    <a
                      key={s}
                      href={s}
                      target="_blank"
                      rel="nofollow noopener"
                      className="block py-2.5 break-words text-atlantic underline underline-offset-2"
                    >
                      {s.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                  ))
                )}
              </li>
            ))}
          </ul>
        </details>
      </div>

      <CtaFinal {...CTA_PRODUIT} className="!pt-0" />
    </SiteChrome>
  );
}
