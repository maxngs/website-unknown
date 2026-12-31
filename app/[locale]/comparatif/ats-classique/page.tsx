// ============================================================
// Comparatif « Hiry ou ATS classique » (refonte/pages/
// comparatif-ats-classique.md ; Figma 462:11 desktop, 462:387 mobile).
// On compare à une catégorie : aucun éditeur n'est nommé.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import ComparisonTable, { type ComparisonRow } from "@/app/components/site/ComparisonTable";
import { CtaFinal, DiscoverMore, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { cx, SmartLink } from "@/app/components/site/ui";
import { Avatar, CTA_PRODUIT, DISCOVER, Tick } from "@/app/components/site/produit/ui";
import { CARTE_ATS, CenterHead, CompareHero, crumbsComparer, LinkRow, NumberedSection, RELEVE } from "@/app/components/site/comparatif/ui";
import { ROUTES } from "@/lib/site/navigation";
import { articleLd, breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Hiry ou ATS classique\u00a0: quelle différence\u00a0? | Hiry";
const DESCRIPTION =
  "Un ATS classique vous laisse trier des CV. Hiry préqualifie chaque candidat et vous présente d'abord les profils compatibles. Le comparatif, critère par critère.";
const PATH = ROUTES.comparatifAts;

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ogType: "article" });

const REPERES = [
  { title: "Tout ce que fait un ATS", text: "Offres, multidiffusion, suivi des candidatures, avis des managers\u00a0: tout y est.", card: "bg-[#eef1f4]", tone: "text-muted" },
  { title: "Ce que Hiry ajoute", text: "La préqualification de chaque candidat, et un profil à 360° au lieu d'un CV.", card: "bg-sky", tone: "text-atlantic" },
  { title: "Ce que vous ne faites plus", text: "Trier une pile de CV hors sujet, classés sur des mots-clés.", card: "bg-white", tone: "text-positive" },
];

const CRITERES: ComparisonRow[] = [
  { label: "Ce que vous recevez", other: "Des CV dans l'ordre d'arrivée, la plupart hors sujet", hiry: "5 à 10 profils compatibles d'abord, chacun avec son profil à 360°" },
  { label: "Quand le candidat est évalué", other: "Après sa candidature, par vous", hiry: "Avant sa candidature, pendant 10 à 15 minutes avec Hiron" },
  { label: "Préqualification", other: "Appels et tri à la main", hiry: "Un échange unique avec Hiron, pour chaque candidat" },
  { label: "Ce qui ressort", other: "Le parcours et les mots du CV", hiry: "Compétences démontrées, motivation, façon de travailler" },
  {
    label: "Comment le profil est analysé",
    other: "Une recherche de mots-clés dans le CV, avec une IA souvent de façade",
    hiry: "Une analyse du sens et du contexte (NLP), puis notre algorithme de matching sur 12 dimensions",
  },
  { label: "Comment le classement s'explique", other: "Les filtres que vous réglez", hiry: "Un score de compatibilité expliqué, dimension par dimension" },
  { label: "Diffusion des offres", other: "Multidiffusion, selon l'éditeur", hiry: "Une dizaine de jobboards, en un clic" },
  { label: "Suivi et décision", other: "Étapes, avis des managers, décision humaine", hiry: "Étapes, automatisations, avis des managers, décision humaine" },
  { label: "Données", other: "Selon l'éditeur", hiry: "Hébergées dans l'Union européenne\u00a0; RGPD, conçu pour l'AI Act" },
  { label: "Prix", other: "Selon l'éditeur", hiry: "À partir de 199\u00a0€ HT par mois, sans frais de mise en place" },
];

const DIFFERENCE = [
  {
    eyebrow: "Comme un ATS classique",
    title: "Tout ce que vous attendez d'un ATS\u00a0:",
    items: [
      "Rédaction et diffusion de vos offres sur une dizaine de jobboards.",
      "Suivi de chaque recrutement, étape par étape.",
      "Avis de vos managers et décision humaine.",
      "Reprise de vos données au démarrage, export à tout moment.",
    ],
    card: "bg-soft",
    tick: "!text-muted",
  },
  {
    eyebrow: "Ce que Hiry ajoute",
    title: "Et ce qu'un ATS classique ne fait pas\u00a0:",
    items: [
      "Chaque candidat est préqualifié par un échange unique de 10 à 15 minutes avec Hiron.",
      "Vous recevez un profil à 360°\u00a0: compétences démontrées, motivation, façon de travailler, et bien plus.",
      "Fini la pile de CV hors sujet\u00a0: vous recevez d'abord 5 à 10 profils compatibles.",
      "Pas d'IA de façade qui trie des CV sur des mots-clés\u00a0: un score expliqué sur 12 dimensions.",
    ],
    card: "bg-sky-pale",
    tick: "",
  },
];

const A_SAVOIR = [
  {
    title: "10 à 15 minutes pour le candidat.",
    text: "Chaque candidat échange une fois avec Hiron, à l'oral, avant de postuler. Une seule fois\u00a0: son profil sert ensuite pour toutes les offres de Hiry.",
  },
  {
    title: "Un score, jamais une décision.",
    text: "Le score mesure la compatibilité avec votre offre et votre culture. Ce n'est pas une probabilité de réussite. Toutes les candidatures restent consultables.",
  },
  {
    title: "Un démarrage en 1 à 2 semaines.",
    text: "Vos offres et candidatures existantes sont reprises, sans frais de mise en place. Vous pouvez exporter vos données à tout moment.",
  },
];

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'un ATS classique\u00a0?",
    answer:
      "Un ATS (Applicant Tracking System) est un logiciel de suivi des candidatures. Un ATS classique centralise les CV reçus, vous aide à les trier avec des filtres et des mots-clés, et suit chaque candidat jusqu'à l'embauche.",
  },
  {
    question: "Hiry est-il un ATS\u00a0?",
    answer:
      "Oui. Hiry est un ATS complet, de la création de l'offre à l'embauche. Sa différence\u00a0: chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, et vous recevez d'abord les profils compatibles, avec un score expliqué.",
  },
  {
    question: "Un ATS avec de l'IA, est-ce la même chose que Hiry\u00a0?",
    answer:
      "Pas forcément. Beaucoup d'ATS ajoutent de l'IA pour trier ou résumer des CV. Hiry change ce qui est analysé\u00a0: un profil à 360° créé lors d'un échange avec le candidat, pas seulement son CV.",
  },
  {
    question: "Hiry remplace-t-il mon ATS actuel\u00a0?",
    answer: "Oui. Vos offres et candidatures existantes sont reprises au démarrage, en 1 à 2 semaines, sans frais de mise en place.",
  },
  {
    question: "L'échange avec Hiron décourage-t-il les candidats\u00a0?",
    answer:
      "L'échange dure 10 à 15 minutes et n'a lieu qu'une fois. Ensuite, le profil du candidat est comparé à toutes les offres de Hiry\u00a0: il ne refait pas d'échange pour chaque candidature.",
  },
  { question: "Qui décide à la fin\u00a0?", answer: "Vous. L'IA propose, vous choisissez. Chaque score est expliqué et chaque étape est tracée." },
];

const MONO = "font-mono text-[12px] leading-4 font-medium tracking-[0.06em] uppercase";

export default async function ComparatifAtsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={PATH}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: PATH, name: TITLE, description: DESCRIPTION, dateModified: RELEVE.iso }),
          articleLd({ path: PATH, headline: "Hiry ou ATS classique\u00a0: quelle différence\u00a0?", description: DESCRIPTION, dateModified: RELEVE.iso }),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Hiry ou ATS classique" }], PATH),
        )}
      />

      <CompareHero
        crumbs={crumbsComparer("Hiry ou ATS classique")}
        eyebrow="Comparatif"
        title={
          <>
            {"Hiry ou ATS classique\u00a0:"} <span className="text-gradient lg:block">{"quelle différence\u00a0?"}</span>
          </>
        }
        lead={"Les deux centralisent vos candidatures, de l'offre à l'embauche. La différence se joue avant le tri\u00a0: un ATS classique vous laisse lire des CV, Hiry vous présente d'abord des profils."}
        secondary={{ label: "Voir comment ça marche", href: ROUTES.commentCaMarche }}
        minutes={6}
      />

      <div className="wrap">
        <EnBref
          eyebrow="Notre verdict"
          question={"Hiry ou ATS classique\u00a0: quelle différence\u00a0?"}
          after={
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">
              {REPERES.map((r, i) => (
                <li key={r.title} className={cx("rounded-[16px] px-4 py-4 lg:px-[18px]", r.card, i === 2 && "sm:max-lg:col-span-2")}>
                  <p className={cx(MONO, r.tone)}>{r.title}</p>
                  <p className="mt-1.5 text-[15.5px] leading-[23px] text-text">{r.text}</p>
                </li>
              ))}
            </ul>
          }
        >
          {
            "Hiry fait tout ce que fait un ATS classique, de l'offre à l'embauche. La différence se joue avant le tri\u00a0: chaque candidat est préqualifié par un échange unique avec Hiron, l'IA de Hiry, qui crée son profil à 360°, et vous recevez d'abord 5 à 10 profils compatibles au lieu de trier une pile de CV, dont la grande majorité sont hors sujet."
          }
        </EnBref>
      </div>

      {/* Transition forte de la page : la colonne Hiry se déroule. */}
      <section className="wrap py-16 lg:pt-[120px] lg:pb-28" aria-labelledby="criteres-titre">
        <CenterHead id="criteres-titre" eyebrow="Critère par critère" title="10 critères pour comparer." intro={`Mis à jour le ${RELEVE.text}`} />
        <div className="mx-auto mt-6 max-w-[1040px] lg:mt-16">
          <ComparisonTable rows={CRITERES} caption="Hiry et un ATS classique, comparés sur 10 critères" animated split />
          <p className="mt-4 text-[13.5px] leading-[22px] text-muted lg:mt-5">
            {`Colonne Hiry\u00a0: fonctionnalités disponibles au ${RELEVE.text}. Colonne ATS classique\u00a0: le fonctionnement type de la catégorie\u00a0; chaque éditeur peut proposer d'autres options. Prix Hiry\u00a0: `}
            <SmartLink href={ROUTES.tarifs} className="hit font-medium text-atlantic underline underline-offset-2">
              voir les tarifs
            </SmartLink>
            .
          </p>
        </div>
      </section>

      <section className="bg-soft py-16 lg:py-28" aria-labelledby="exemple-titre">
        <div className="wrap">
          <CenterHead
            id="exemple-titre"
            eyebrow="Exemple"
            title="Même candidature, deux lectures."
            intro="L'offre demande de la prospection B2B. Camille R. raconte son parcours."
          />
          <figure className="e mx-auto mt-8 flex max-w-[808px] items-start gap-4 rounded-[20px] border border-line bg-white p-5 lg:mt-10 lg:items-center lg:p-6" data-t=".95,.7">
            <Avatar who="camille-r" size={56} />
            <div>
              <blockquote className="text-[18px] leading-7 font-medium text-text lg:text-[20px]">
                {"«\u00a0J'ai ouvert mon propre portefeuille de clients PME, en partant de zéro.\u00a0»"}
              </blockquote>
              <figcaption className="mt-1 text-[14px] leading-5 text-muted">Camille R. · Commerciale B2B · 4 ans</figcaption>
            </div>
          </figure>
          <div className="mx-auto mt-5 grid max-w-[1040px] gap-5 lg:mt-7 lg:grid-cols-2 lg:gap-6">
            <div className="e flex flex-col items-start rounded-[20px] border border-line bg-white p-6 lg:p-7" data-t=".95,.7">
              <p className={cx(MONO, "text-atlantic")}>ATS classique</p>
              <h3 className="mt-2.5 text-[21px] leading-7 font-medium text-text">La candidature reste dans la pile.</h3>
              <p className="mt-2.5 mb-6 text-[15.5px] leading-[25px] text-muted">
                {"Le mot «\u00a0prospection\u00a0» n'apparaît pas dans le CV. La candidature reste au même rang que les autres, et vous risquez de passer à côté."}
              </p>
              <p className="mt-auto rounded-pill bg-soft px-3 py-1.5 text-[13.5px] leading-4 font-medium text-muted">Mot-clé absent</p>
            </div>
            <div className="e flex flex-col items-start rounded-[20px] border border-sky bg-sky p-6 lg:p-7" data-t=".95,.7">
              <p className={cx(MONO, "text-atlantic")}>Hiry</p>
              <h3 className="mt-2.5 text-[21px] leading-7 font-medium text-text">La prospection est démontrée.</h3>
              <p className="mt-2.5 mb-6 text-[15.5px] leading-[25px] text-slate">
                {"Pendant l'échange, Hiron comprend qu'elle a prospecté seule, sur un cycle de vente long. Son profil arrive parmi les compatibles, avec un score expliqué."}
              </p>
              <p className="mt-auto rounded-pill bg-white px-3 py-1.5 text-[13.5px] leading-4 font-medium text-positive">
                <Tick /> {"Compétence démontrée · 87\u00a0%"}
              </p>
            </div>
          </div>
          <p className="mx-auto mt-7 max-w-[760px] text-[15px] leading-[23px] text-muted lg:text-center">
            {"83,6\u00a0% des recruteurs qui anticipent des difficultés citent l'inadéquation des profils. Source\u00a0: "}
            <a
              href="https://statistiques.francetravail.org/BMO"
              target="_blank"
              rel="noopener"
              className="hit font-medium text-atlantic underline underline-offset-2"
            >
              {"France Travail, enquête Besoins en main-d'œuvre 2026"}
            </a>
            .<span className="mt-1 block text-[13px]">{"Profil fictif, à titre d'illustration."}</span>
          </p>
        </div>
      </section>

      <section className="wrap py-16 lg:py-28" aria-labelledby="difference-titre">
        <CenterHead id="difference-titre" eyebrow="La différence" title="Tout ce que fait un ATS. Et ce qui change tout." />
        <div className="mx-auto mt-8 grid max-w-[1040px] gap-5 lg:mt-11 lg:grid-cols-2 lg:gap-6">
          {DIFFERENCE.map((d) => (
            <div key={d.eyebrow} className={cx("e rounded-[20px] p-6 lg:p-8", d.card)} data-t=".95,.7">
              <p className={cx(MONO, "text-atlantic")}>{d.eyebrow}</p>
              <h3 className="mt-3 text-[20px] leading-7 font-medium text-text lg:text-[23px] lg:leading-8">{d.title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {d.items.map((t) => (
                  <li key={t} className="flex gap-2.5 text-[15.5px] leading-6 text-text">
                    <Tick className={d.tick} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <LinkRow
          links={[
            { label: "Hiry pour les PME", href: ROUTES.pme },
            { label: "Hiry pour les ETI", href: ROUTES.eti },
          ]}
        />
      </section>

      <section className="bg-soft py-16 lg:py-28" aria-labelledby="savoir-titre">
        <div className="wrap">
          <CenterHead id="savoir-titre" eyebrow="En toute transparence" title="Ce qu'il faut savoir avant de choisir." />
        </div>
        {/* Mobile : cartes à faire défiler, défilement natif, accessible au clavier. */}
        <div
          role="region"
          aria-labelledby="savoir-titre"
          tabIndex={0}
          className="mt-8 overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:scroll-px-5 max-md:pb-2 lg:mt-11"
        >
          <ul className="mx-5 flex gap-3 max-md:w-max md:wrap md:grid md:grid-cols-3 md:gap-4 lg:gap-6">
            {A_SAVOIR.map((c, i) => (
              <li key={c.title} className="rounded-[20px] border border-line bg-white p-6 max-md:w-[280px] max-md:snap-start lg:p-7">
                <p aria-hidden="true" className="font-mono text-[12.5px] leading-4 font-medium text-atlantic">0{i + 1}</p>
                <h3 className="mt-3 text-[19px] leading-6 font-medium text-text lg:text-[20px] lg:leading-7">{c.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-[25px] text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <p aria-hidden="true" className="mt-3 text-center text-[14px] text-muted md:hidden">Faites défiler →</p>
      </section>

      <NumberedSection
        id="methode-titre"
        eyebrow="Méthode"
        title="Comment nous avons comparé."
        text="Une page écrite par Hiry, avec les règles qui vont avec."
        className="pt-16 lg:pt-28"
        items={[
          { text: "Ce comparatif est rédigé par Hiry. Nous le disons, pour que vous puissiez le lire en connaissance de cause." },
          {
            text: "Nous comparons Hiry à une catégorie, l'ATS classique, et non à un éditeur. Nous décrivons son fonctionnement type\u00a0: réception des CV, tri par l'équipe, filtres et mots-clés.",
          },
          { text: "La colonne Hiry ne contient que des fonctionnalités disponibles à la date de mise à jour. Le site carrières, en préparation, n'y figure pas." },
          { text: `Nous mettons cette page à jour à chaque évolution du produit. Dernière mise à jour\u00a0: ${RELEVE.text}.` },
        ]}
      />

      {/* La maquette disait « Bientôt » pour le 3e lien : la page existe. */}
      <DiscoverMore
        title="À lire aussi"
        cards={[
          { title: "Comment ça marche", text: "Le parcours complet, de l'offre à l'embauche.", href: ROUTES.commentCaMarche },
          DISCOVER.matching,
          { title: "Meilleurs logiciels de recrutement pour PME en 2027", text: "11 logiciels comparés, sources à l'appui.", href: ROUTES.comparatifPme },
          CARTE_ATS,
        ]}
        className="lg:pt-28"
      />

      <Faq items={FAQ} closedOnMobile className="!pt-0" />
      <CtaFinal {...CTA_PRODUIT} className="!pt-0" />
    </SiteChrome>
  );
}
