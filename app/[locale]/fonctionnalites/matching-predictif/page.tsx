// ============================================================
// Matching prédictif (refonte/pages/matching-predictif.md ;
// Figma 185:2413 desktop, 185:2937 mobile).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Breadcrumb, CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx } from "@/app/components/site/ui";
import { Avatar, CTA_PRODUIT, DISCOVER } from "@/app/components/site/produit/ui";
import { Cross, RichHead, Ring, StepCards } from "@/app/components/site/produit/rich";
import MatchingLayers from "@/app/components/site/produit/MatchingLayers";
import { crumbsFor, produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { pageMetadata } from "@/lib/site/seo";

const NAME = "Matching prédictif";
const TITLE = "Matching candidat IA\u00a0: les compatibles d'abord | Hiry";
const DESCRIPTION =
  "Le matching prédictif de Hiry compare chaque profil à 360° à votre offre et à votre culture sur 12 dimensions. Les compatibles d'abord, avec un score expliqué.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.matching });

const ATS = [
  "Le candidat envoie un CV.",
  "L'ATS cherche les mots-clés de l'offre.",
  "Il classe sur ce qui est écrit. Un bon profil mal formulé disparaît.",
];
const HIRY = [
  "Le candidat échange une seule fois avec Hiron, pendant 10 à 15 minutes.",
  "Hiron crée son profil à 360°\u00a0: compétences démontrées, motivation, façon de travailler.",
  "Hiry analyse le sens et le contexte (NLP), puis compare le profil à votre offre et à votre culture, sur 12 dimensions.",
  "Vous recevez d'abord les compatibles, avec un score expliqué.",
];

const ETAPES = [
  {
    title: "Un profil à 360°, pas un CV",
    text: "Le candidat échange une seule fois avec Hiron, à l'oral, pendant 10 à 15 minutes. Son profil réunit cet échange, son CV, son profil LinkedIn et ses centres d'intérêt.",
  },
  {
    title: "Les critères pratiques d'abord",
    text: "Le lieu, le télétravail, le type de contrat, les langues et la formation écartent d'abord les profils hors cible.",
  },
  {
    title: "Le sens, pas les mots",
    text: "Hiry analyse le sens et le contexte de chaque réponse (NLP). Notre algorithme compare le profil à votre offre et à votre culture, sur 12 dimensions. Une analyse plus fine affine le score des meilleurs profils.",
  },
  {
    title: "Un score expliqué, un seuil réglable",
    text: "Les candidats compatibles à plus de 70\u00a0% arrivent en tête, avec le détail dimension par dimension. Baissez le seuil quand vous voulez voir plus de profils.",
  },
];

/** [dimension, ce qu'elle compare, valeur de l'exemple fictif]. */
const FAMILLES: { name: string; main: boolean; dims: [string, string, number][] }[] = [
  {
    name: "Compétences",
    main: true,
    dims: [
      ["Compétences obligatoires", "Les compétences techniques exigées par l'offre.", 92],
      ["Compétences souhaitées", "Les compétences en bonus.", 64],
      ["Savoir-être", "Les compétences comportementales attendues.", 88],
    ],
  },
  {
    name: "Façon de travailler et culture",
    main: true,
    dims: [
      ["Façon de travailler", "Sa façon de travailler, face aux traits recherchés.", 90],
      ["Motivations", "Ce qui le motive, face aux objectifs du poste.", 94],
      ["Culture d'entreprise", "La compatibilité avec votre culture d'entreprise.", 86],
    ],
  },
  {
    name: "Formation",
    main: false,
    dims: [
      ["Domaine d'études", "Le domaine d'études attendu.", 80],
      ["Niveau d'études", "Bac+3, Bac+5…", 100],
    ],
  },
  {
    name: "Logistique",
    main: false,
    dims: [
      ["Localisation", "Ville, bassin d'emploi, région.", 100],
      ["Télétravail", "Le rythme de télétravail proposé.", 100],
      ["Type de contrat", "Stage, alternance, CDD, CDI…", 100],
    ],
  },
  { name: "Langues", main: false, dims: [["Langues demandées", "Les langues exigées par l'offre.", 75]] },
];
/** Numéro (01 à 12) de la première dimension de chaque famille. */
const START = FAMILLES.map((_, i) => FAMILLES.slice(0, i).reduce((n, f) => n + f.dims.length, 1));
const num = (n: number) => String(n).padStart(2, "0");

const NOTES = [
  [
    "Le score se joue sur le fond",
    "Compétences, façon de travailler, motivation et culture font l'essentiel du score. Les critères pratiques servent d'abord de filtre.",
  ],
  ["Les dimensions s'adaptent", "Pour un profil expérimenté, par exemple, les études n'entrent pas en compte."],
  [
    "Pas de compteur d'années",
    "Le nombre d'années d'expérience n'est pas une dimension. Ce qui compte, c'est ce que le candidat a démontré.",
  ],
];

const RAISONS = [
  ["Compétences obligatoires", "prospection démontrée sur un cycle de vente long"],
  ["Motivations", "attirée par le secteur de l'offre"],
  ["Façon de travailler", "méthodique, un point chaque semaine avec ses clients"],
  ["À regarder", "gestion de grands comptes (compétence souhaitée) peu démontrée, à voir en entretien"],
];

const NE_FAIT_PAS: [string, ReactNode][] = [
  ["Il ne décide pas à votre place.", "Chaque décision reste humaine, et chaque étape est tracée."],
  [
    "Il ne supprime aucune candidature.",
    "Vous réglez vous-même le seuil d'affichage, et vous pouvez le baisser à tout moment.",
  ],
  [
    "Son score n'est pas une probabilité de réussite.",
    "Il mesure la compatibilité avec votre offre et votre culture, rien de plus.",
  ],
  ["Il ignore l'âge, le genre, l'origine et la photo.", "Ces critères ne sont jamais pris en compte dans le score."],
  [
    "Il n'analyse jamais les émotions.",
    <>
      Ni les émotions, ni le ton de la voix. Seuls comptent ce que le candidat dit, son CV, son profil LinkedIn et ses
      centres d&apos;intérêt. La reconnaissance des émotions en recrutement est interdite par l&apos;
      <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" className="hit font-medium text-atlantic underline underline-offset-2">
        AI Act
      </a>{" "}
      depuis le 2 février 2025.
    </>,
  ],
  [
    "Il ne s'entraîne pas sur vos données.",
    "Hiry n'entraîne pas de modèle. Vos données sont hébergées dans l'Union européenne.",
  ],
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce que le matching prédictif\u00a0?",
    answer:
      "La fonctionnalité de Hiry qui compare le profil à 360° de chaque candidat à votre offre et à votre culture sur 12 dimensions, puis présente d'abord les candidats compatibles, avec un score expliqué.",
  },
  {
    question: "Quelles sont les 12 dimensions du matching de Hiry\u00a0?",
    answer:
      "Elles forment 5 familles. Compétences\u00a0: compétences obligatoires, compétences souhaitées, savoir-être. Façon de travailler et culture\u00a0: façon de travailler, motivations, culture d'entreprise. Formation\u00a0: domaine et niveau d'études. Logistique\u00a0: localisation, télétravail, type de contrat. Langues\u00a0: langues demandées.",
  },
  {
    question: "Que deviennent les candidats sous 70\u00a0%\u00a0?",
    answer:
      "Ils ne sont pas supprimés. Vous réglez le seuil d'affichage selon vos besoins et pouvez le baisser à tout moment.",
  },
  {
    question: "Le score est-il une probabilité de réussite\u00a0?",
    answer: "Non. C'est un score de compatibilité, expliqué, qui aide à prioriser. La décision reste la vôtre.",
  },
  {
    question: "L'IA choisit-elle les candidats à ma place\u00a0?",
    answer: "Non. L'IA propose, vous choisissez. Chaque étape est tracée.",
  },
  {
    question: "Hiry analyse-t-il les émotions des candidats\u00a0?",
    answer:
      "Non. Hiry n'analyse jamais les émotions ni le ton de la voix, et ne tient jamais compte de l'âge, du genre, de l'origine ni de la photo. Seuls comptent ce que le candidat dit pendant l'échange, son CV, son profil LinkedIn et ses centres d'intérêt.",
  },
  {
    question: "Le matching fonctionne-t-il pour les profils expérimentés\u00a0?",
    answer:
      "Oui. Hiry couvre les stages, l'alternance, les premiers emplois et les profils de 3 à 15 ans d'expérience. Les dimensions s'adaptent\u00a0: pour un profil expérimenté, les études n'entrent pas en compte.",
  },
];

function Lecture({ hiry = false }: { hiry?: boolean }) {
  return (
    <div
      className={cx(
        "flex min-w-0 flex-col rounded-[18px] p-[18px] lg:min-h-[418px] lg:p-7",
        hiry ? "bg-atlantic text-white" : "border border-line bg-white",
      )}
    >
      <p className={cx("font-mono text-[12.5px] leading-4 font-medium tracking-[0.04em] uppercase", hiry ? "text-sky" : "text-muted")}>
        {hiry ? "Hiry" : "Un ATS classique"}
      </p>
      <h2 className="mt-3 text-[18px] leading-6 font-semibold lg:mt-[18px] lg:text-[20px]">
        {hiry ? "Il révèle le profil, puis analyse le sens." : "Il lit des CV et cherche des mots."}
      </h2>
      <ol className="mt-3.5 mb-5 flex flex-col gap-3.5 lg:mt-[18px]">
        {(hiry ? HIRY : ATS).map((t, i) => (
          <li key={t} className={cx("flex gap-3 text-[15px] leading-5 lg:text-[16px] lg:leading-[22px]", hiry ? "font-medium" : "text-muted")}>
            <span
              aria-hidden="true"
              className={cx("grid size-[26px] shrink-0 place-items-center rounded-full font-mono text-[12px]", hiry ? "bg-[#1d5f86]" : "bg-soft")}
            >
              {i + 1}
            </span>
            <span className="pt-0.5">{t}</span>
          </li>
        ))}
      </ol>
      <p className={cx("mt-auto text-[14.5px] leading-[21px] lg:text-[15px]", hiry ? "font-semibold text-sky" : "text-muted")}>
        {hiry
          ? "Pas d'IA cosmétique posée sur un tri de CV\u00a0: Hiry change ce qui est analysé."
          : "Même avec de l'IA, le tri reste fondé sur le CV et les mots-clés."}
      </p>
    </div>
  );
}

function Verdict({ ok, title, skip, end, children }: { ok?: boolean; title: string; skip?: string; end?: string; children: ReactNode }) {
  return (
    <div className={cx("rounded-[14px] bg-white px-4 py-4 lg:px-5", ok ? "border-[1.5px] border-atlantic" : "border border-line")}>
      <p className={cx("text-[15px] leading-5 font-semibold", ok ? "text-atlantic" : "text-text")}>
        {title}
        {skip && <span className="max-lg:hidden">{skip}</span>}
        {end}
      </p>
      <p
        className={cx(
          "mt-2 inline-flex items-baseline gap-2 rounded-[16px] px-3 py-1 text-[14px] leading-5 font-medium",
          ok ? "bg-positive-bg text-positive" : "bg-warm-bg text-warm",
        )}
      >
        <span aria-hidden="true">{ok ? "✓" : "✗"}</span>
        <span>{children}</span>
      </p>
    </div>
  );
}

function Barres({ families }: { families: typeof FAMILLES }) {
  return (
    <div className="flex flex-col gap-4">
      {families.map((fam) => (
        <div key={fam.name}>
          <h3 className="text-[13.5px] leading-5 font-medium text-muted">{fam.name}</h3>
          <dl>
            {fam.dims.map(([name, , v]) => (
              <div key={name} className="mt-1.5">
                <div className="flex justify-between text-[14px] leading-5 text-text">
                  <dt>{name}</dt>
                  <dd className={cx("font-mono text-[13px]", v < 70 && "text-warm")}>{v}</dd>
                </div>
                <span aria-hidden="true" className="mt-1 block h-1.5 rounded-full bg-line">
                  <span className={cx("block h-full rounded-full", v < 70 ? "bg-warm" : "bg-atlantic")} style={{ width: `${v}%` }} />
                </span>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

export default async function MatchingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.matching}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.matching,
          title: TITLE,
          description: DESCRIPTION,
          crumb: NAME,
          features: [NAME],
          faq: FAQ,
        })}
      />

      {/* 1. Hero */}
      <section className="wrap flex flex-col gap-12 pt-6 pb-14 lg:gap-14 lg:pt-14 xl:flex-row xl:gap-10 xl:pt-10 xl:pb-20">
        <div className="max-w-[640px] xl:w-[400px] xl:shrink-0 xl:pt-8">
          <Breadcrumb items={crumbsFor(NAME)} />
          <h1 className="mt-3 text-[37px] leading-[1.1] font-semibold tracking-[-0.015em] text-text lg:mt-4 lg:text-[48px]">
            <span className="t-eyebrow mb-3 block tracking-[0.04em] text-atlantic max-lg:text-[12px] lg:mb-5">
              Matching prédictif<span className="sr-only"> de l&apos;ATS Hiry</span>
            </span>{" "}
            Les candidats compatibles d&apos;abord, avec un score expliqué.
          </h1>
          <p className="mt-4 text-[17px] leading-[26px] text-muted lg:mt-5 lg:text-[18px] lg:leading-[27px]">
            Hiry compare le profil à 360° de chaque candidat à votre offre et à votre culture d&apos;entreprise, sur 12
            dimensions. Les candidats compatibles à plus de 70&nbsp;% arrivent en tête. Chaque score est expliqué, et vous
            gardez la décision.
          </p>
          <div className="mt-8 flex flex-col gap-x-5 gap-y-4 sm:flex-row sm:items-center lg:mt-10">
            <Button href={ROUTES.demo}>Réserver une démo</Button>
            <Button href={ROUTES.commentCaMarche} variant="link" className="w-fit whitespace-nowrap">
              Voir comment ça marche
            </Button>
          </div>
        </div>
        <MatchingLayers />
      </section>

      {/* 2. En bref */}
      <div className="wrap">
        <EnBref
          tone="accent"
          question="Qu'est-ce que le matching prédictif de Hiry&nbsp;?"
          after={
            <div className="mt-4 grid gap-3 lg:mt-6 lg:grid-cols-[520fr_572fr] lg:gap-5">
              <Lecture />
              <Lecture hiry />
            </div>
          }
        >
          <p>
            C&apos;est la fonctionnalité de l&apos;ATS Hiry qui classe les candidatures. Chaque candidat échange une
            seule fois avec Hiron, l&apos;IA de Hiry, pendant 10 à 15 minutes. Cet échange crée son profil à 360°. Ce
            profil est comparé à votre offre et à votre culture sur 12 dimensions. Les compatibles à plus de 70&nbsp;%
            arrivent en tête, avec un score expliqué.
          </p>
        </EnBref>
      </div>

      {/* 3. Le problème */}
      <section
        className="wrap grid gap-x-20 gap-y-10 py-[72px] lg:py-24 xl:grid-cols-[520px_1fr] xl:grid-rows-[auto_1fr]"
        aria-labelledby="probleme-titre"
      >
        <div className="xl:pt-6">
          <RichHead eyebrow="Le problème" title="Un tri par mots-clés passe à côté des bons profils." id="probleme-titre" />
          <p className="mt-5 text-[16px] leading-[25px] text-muted lg:text-[17px] lg:leading-[26px]">
            Un ATS classique filtre les CV sur des mots-clés. Un bon profil qui n&apos;emploie pas les bons mots
            disparaît. Un profil qui les coche remonte, même s&apos;il ne correspond pas. Résultat&nbsp;: vous lisez des
            dizaines de candidatures hors sujet, et vous risquez de manquer la bonne.
          </p>
        </div>
        <div className="e rounded-[24px] bg-soft p-[18px] lg:p-8 xl:col-start-2 xl:row-span-2 xl:row-start-1" data-t=".95,.7">
          <p className="font-mono text-[12px] leading-4 tracking-[0.04em] text-muted uppercase">Même candidature, deux lectures</p>
          <div className="mt-3.5 flex flex-col gap-3 lg:gap-3.5">
            {[
              ["L'offre demande", "De la prospection B2B"],
              ["Le candidat raconte", "«\u00a0J'ai ouvert mon propre portefeuille de clients PME, en partant de zéro.\u00a0»"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[14px] border border-line bg-white px-4 py-[17px] lg:px-5">
                <p className="font-mono text-[11.5px] leading-4 tracking-[0.04em] text-muted uppercase">{k}</p>
                <p className="mt-1.5 text-[16px] leading-[22px] font-medium text-text">{v}</p>
              </div>
            ))}
            <Verdict title="ATS classique · " skip="recherche de " end="mots-clés">
              Écarté&nbsp;: le mot «&nbsp;prospection&nbsp;» n&apos;apparaît pas
            </Verdict>
            <Verdict ok title="Hiry · sens et contexte (NLP)">
              Compris&nbsp;: prospection démontrée
            </Verdict>
          </div>
        </div>
        <div className="border-t border-line pt-6 xl:col-start-1 xl:-mt-5 xl:self-start">
          <p className="text-[38px] leading-tight font-semibold tracking-[-0.01em] text-atlantic lg:text-[44px]">83,6&nbsp;%</p>
          <p className="mt-2 text-[16px] leading-[23px] text-muted">
            des recruteurs qui anticipent des difficultés citent l&apos;inadéquation des profils.
          </p>
          <p className="mt-1.5 text-[14px] leading-5 font-medium text-atlantic">
            Source&nbsp;:{" "}
            <a href="https://statistiques.francetravail.org/BMO" className="hit underline underline-offset-2">
              France Travail, enquête BMO 2026
            </a>
          </p>
        </div>
      </section>

      {/* 4. Comment ça marche */}
      <section className="bg-soft py-[72px] lg:py-28" aria-labelledby="etapes-titre">
        <div className="wrap">
          <RichHead
            eyebrow="Comment ça marche"
            title="4 étapes, du profil au score expliqué."
            intro="Le matching s'appuie sur ce que le candidat a montré, pas sur les mots de son CV."
            id="etapes-titre"
          />
          <StepCards steps={ETAPES} />
        </div>
      </section>

      {/* 5. Les 12 dimensions */}
      <section className="wrap py-[72px] lg:py-[104px]" aria-labelledby="dimensions-titre">
        <RichHead
          eyebrow="Les 12 dimensions"
          title="12 dimensions, en 5 familles."
          intro="Chaque dimension compare un aspect du profil à votre offre ou à votre culture. Le score est expliqué, dimension par dimension."
          id="dimensions-titre"
          className="lg:max-w-[780px]"
        />
        <ul className="mt-14 hidden gap-6 text-[14.5px] leading-5 font-medium text-muted lg:flex">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3.5 rounded-[4px] border border-[#b9d9e8] bg-accent" />
            Pèse le plus dans le score
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3.5 rounded-[4px] border border-line bg-white" />
            Filtre d&apos;abord les profils hors cible
          </li>
        </ul>
        {/* Mobile : une carte par famille. Desktop : 12 tuiles de même hauteur. */}
        <div className="mt-9 flex flex-col gap-4 lg:mt-5 lg:grid lg:grid-cols-3 xl:grid-cols-4">
          {FAMILLES.map((fam, i) => (
            <section
              key={fam.name}
              aria-label={fam.name}
              className={cx("rounded-[18px] p-5 lg:contents", fam.main ? "bg-accent" : "border border-line")}
            >
              <div className="lg:hidden">
                <h3 className="font-mono text-[12px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">{fam.name}</h3>
                <p
                  className={cx(
                    "mt-2 w-fit rounded-pill px-2.5 py-[3px] text-[12px] leading-4 font-medium",
                    fam.main ? "bg-atlantic text-white" : "bg-soft text-muted",
                  )}
                >
                  {fam.main ? "Pèse le plus" : "Filtre d'abord"}
                </p>
              </div>
              {fam.dims.map(([name, text], j) => (
                <div
                  key={name}
                  className={cx(
                    "e mt-3 flex gap-3 lg:mt-0 lg:min-h-[157px] lg:flex-col lg:gap-0 lg:rounded-[18px] lg:px-[22px] lg:py-5",
                    fam.main ? "lg:bg-accent" : "lg:border lg:border-line lg:bg-white",
                  )}
                  data-t=".95,.7"
                >
                  <p className="flex justify-between gap-2 font-mono text-[12px] leading-5 text-muted">
                    <span className="lg:text-[13px] lg:font-medium lg:text-atlantic">{num(START[i] + j)}</span>
                    <span aria-hidden="true" className="hidden text-[11.5px] tracking-[-0.02em] lg:block">
                      {fam.name}
                    </span>
                  </p>
                  <div className="lg:mt-[18px]">
                    <h4 className="text-[16.5px] leading-6 font-semibold text-text lg:text-[18px]">{name}</h4>
                    <p className="mt-0.5 text-[14.5px] leading-[21px] text-muted lg:mt-1.5">{text}</p>
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
        <ul className="mt-9 grid gap-x-8 gap-y-5 lg:grid-cols-3">
          {NOTES.map(([t, d]) => (
            <li key={t} className="border-t-2 border-atlantic pt-4">
              <h3 className="text-[16px] leading-6 font-semibold text-text">{t}</h3>
              <p className="mt-1 text-[15px] leading-[22px] text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Exemple de score */}
      <section className="bg-soft py-[72px] lg:py-28" aria-labelledby="score-titre">
        <div className="wrap flex flex-col gap-10 xl:flex-row xl:items-center xl:justify-between xl:gap-[74px]">
          <div className="xl:w-[486px] xl:shrink-0">
            <RichHead eyebrow="Exemple de score" title="Pourquoi Camille obtient 87&nbsp;%." id="score-titre" />
            <p className="mt-5 text-[16px] leading-6 text-muted lg:text-[17px] lg:leading-[26px]">
              Chaque score est expliqué&nbsp;: ce qui correspond à votre offre, et ce qu&apos;il faut vérifier en entretien.
              Vous voyez le détail des 12 dimensions, pas seulement un chiffre.
            </p>
            <p className="mt-5 text-[16px] leading-[23px] font-medium text-text">
              Un score de compatibilité n&apos;est jamais une probabilité de réussite. L&apos;IA propose, vous choisissez.
            </p>
            <p className="mt-5 text-[14px] leading-5 text-muted">Profil fictif, à titre d&apos;illustration.</p>
          </div>
          <div
            className="e min-w-0 rounded-[24px] border border-line bg-white p-[18px] shadow-[0_24px_60px_rgb(14_26_36/0.08)] lg:p-8 xl:w-[640px]"
            data-t=".95,.7"
          >
            <div className="flex items-center gap-3 lg:gap-3.5">
              <Avatar who="camille-r" size={52} />
              <div className="min-w-0 flex-1">
                <h3 className="text-[17px] leading-6 font-semibold text-text lg:text-[18px]">Camille R.</h3>
                <p className="text-[14px] leading-5 text-muted">Commerciale B2B · Poste&nbsp;: commercial grands comptes</p>
              </div>
              <Ring value={87} size={88} className="max-sm:!size-16 max-sm:[&_b]:!text-[16px]" />
            </div>
            <h4 className="mt-5 font-mono text-[12px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">
              Pourquoi 87&nbsp;%
            </h4>
            <ul className="mt-3 flex flex-col gap-2.5 text-[15.5px] leading-[22px] text-text">
              {RAISONS.map(([k, v], i) => (
                <li key={k} className="flex gap-2.5">
                  <span aria-hidden="true" className={cx("w-3 shrink-0 font-semibold", i === 3 ? "text-warm" : "text-positive")}>
                    {i === 3 ? "!" : "✓"}
                  </span>
                  <span>
                    <b className="font-semibold">{k}&nbsp;:</b> {v}
                  </span>
                </li>
              ))}
            </ul>
            <hr className="my-6 border-line" />
            <h4 className="font-mono text-[12px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">
              Détail par dimension
            </h4>
            <div className="mt-2.5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <Barres families={FAMILLES.slice(0, 2)} />
              <Barres families={FAMILLES.slice(2)} />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Ce que le matching ne fait pas */}
      <section className="wrap pt-[72px] lg:pt-28" aria-labelledby="limites-titre">
        <RichHead eyebrow="Ce que le matching ne fait pas" title="L'IA propose, vous choisissez." id="limites-titre" />
        <ul className="mt-9 grid gap-3.5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-5">
          {NE_FAIT_PAS.map(([t, d]) => (
            <li key={t} className="e flex gap-3.5 rounded-[20px] bg-soft p-[18px] lg:min-h-[270px] lg:flex-col lg:p-[26px]" data-t=".95,.7">
              <Cross />
              <div>
                <h3 className="text-[17px] leading-[23px] font-semibold text-text lg:text-[18px]">{t}</h3>
                <p className="mt-1.5 text-[15px] leading-[23px] text-muted lg:mt-3">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <DiscoverMore cards={[DISCOVER.profil, DISCOVER.suivi, DISCOVER.redaction, DISCOVER.conformite]} />
      <div className="bg-soft">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal title="Voyez le matching sur vos postes, en 30 minutes." checks={CTA_PRODUIT.checks} />
    </SiteChrome>
  );
}
