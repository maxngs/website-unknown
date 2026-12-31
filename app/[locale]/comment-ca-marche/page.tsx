// ============================================================
// Comment ça marche (refonte/pages/comment-ca-marche.md ;
// Figma 266:4 desktop, 266:392 mobile).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Breadcrumb, CtaFinal, EnBref, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx, Eyebrow, Halo } from "@/app/components/site/ui";
import { Avatar, Halos, Pill, Score, type Person } from "@/app/components/site/produit/ui";
import { Seuil, Wave } from "@/app/components/site/produit/previews";
import { RichHead, Ring } from "@/app/components/site/produit/rich";
import RecruitmentLine from "@/app/components/site/produit/RecruitmentLine";
import StepsAccordion, { type AccordionStep } from "@/app/components/site/produit/StepsAccordion";
import { produitGraph } from "@/app/components/site/produit/ld";
import { ROUTES } from "@/lib/site/navigation";
import { howToLd, pageMetadata } from "@/lib/site/seo";

const TITLE = "Comment fonctionne l'ATS Hiry\u00a0: de l'offre à l'embauche";
const DESCRIPTION =
  "Hiry, l'ATS IA-native des PME et ETI, en 4 étapes\u00a0: offre diffusée, échange unique avec Hiron, matching sur 12 dimensions, décision humaine.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.commentCaMarche });

// ── Aperçus de l'accordéon (exemples fictifs, aria-hidden) ───

function Fenetre({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <div
      className={cx(
        "relative w-[276px] max-w-[calc(100%-24px)] rounded-[16px] p-4 text-[12.5px] leading-[18px] font-medium shadow-[0_18px_40px_rgb(14_26_36/0.14)]",
        dark ? "bg-[linear-gradient(150deg,#0f4b70,#0b2433)] text-white" : "bg-white text-text",
      )}
    >
      {children}
    </div>
  );
}

function Ligne({ who, name, score }: { who: Person; name: string; score: number }) {
  const ok = score >= 70;
  return (
    <p className={cx("mt-[7px] flex items-center gap-2 rounded-[10px] px-2 py-1.5", ok ? "border border-line" : "bg-soft text-muted")}>
      <Avatar who={who} size={24} />
      {name}
      <Score value={score} className="ml-auto !py-0.5" />
    </p>
  );
}

const ETAPES: AccordionStep[] = [
  {
    kicker: "Vous publiez",
    title: "Créez votre offre, diffusez-la partout.",
    text: "Vous décrivez le poste, l'assistant rédige l'offre. Vous la diffusez depuis Hiry sur France Travail, Welcome to the Jungle, l'APEC et d'autres jobboards. Toutes les candidatures arrivent au même endroit.",
    link: "Multidiffusion",
    href: ROUTES.redaction,
    colors: ["#eaf6fb", "#c4f8ff", "#6fbfe3", "#0f4b70"],
    preview: (
      <Fenetre>
        <p className="text-[14px] font-semibold">Commercial B2B H/F</p>
        <p className="mt-2 flex gap-1.5">
          {["CDI", "Paris", "Hybride"].map((c) => (
            <Pill key={c} tone="soft" className="!px-2 !py-0.5">{c}</Pill>
          ))}
        </p>
        <Pill tone="violet" className="my-2 !px-2 !py-0.5">✦ Rédigée avec l&apos;assistant</Pill>
        {["France Travail", "Welcome to the Jungle", "APEC"].map((c) => (
          <p key={c} className="flex justify-between py-[3px]">
            {c}
            <span className="text-[12px] text-positive">✓ Diffusée</span>
          </p>
        ))}
        <p className="py-[3px] text-muted">Votre site carrières · bientôt</p>
      </Fenetre>
    ),
  },
  {
    kicker: "Le candidat échange avec Hiron",
    title: "Un échange unique, qui crée son profil à 360°.",
    text: "Avant sa première candidature, chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, à l'oral et en direct. Hiron s'adapte à ses réponses pour le connaître au-delà du CV. Le candidat valide ensuite son profil à 360°.",
    link: "Profil à 360° et Hiron",
    href: ROUTES.profil360,
    colors: ["#f0edfc", "#dcd4fb", "#9b8aee", "#5b47b8"],
    preview: (
      <Fenetre dark>
        <p className="flex items-center gap-2.5 text-[13.5px] font-semibold">
          <span className="grid size-[34px] shrink-0 place-items-center rounded-[10px] bg-sky text-[16px] text-atlantic">H</span>
          Hiron, l&apos;IA de Hiry
          <span className="ml-auto flex items-center gap-1.5 rounded-pill bg-[#2a5a78] px-2 py-1 font-mono text-[11px] leading-3 font-normal">
            <span className="size-[7px] rounded-full bg-[#ff6b6b]" />
            12:48
          </span>
        </p>
        <div className="my-3 overflow-hidden">
          <Wave n={34} h={52} bar={4} gap={3} className="bg-[linear-gradient(#c4f8ff,#2b9ac9)]" />
        </div>
        <p className="font-normal text-[#b9cfdc]">Échange unique · 10 à 15 min · à l&apos;oral</p>
        <p className="mt-2.5 rounded-[10px] bg-positive-bg px-2.5 py-2 text-[12px] text-positive">
          ✓ Profil à 360° validé par la candidate
        </p>
      </Fenetre>
    ),
  },
  {
    kicker: "Le matching compare",
    title: "Les compatibles d'abord, avec un score expliqué.",
    text: "Dès qu'il est validé, le profil est comparé à toutes les offres de Hiry, à commencer par les vôtres, sur 12 dimensions. Les candidats compatibles à plus de 70\u00a0% arrivent en tête. Vous pouvez baisser ce seuil\u00a0: les autres candidatures restent consultables.",
    link: "Matching prédictif",
    href: ROUTES.matching,
    colors: ["#e7f6ef", "#c9eedc", "#58b98c", "#0a7a50"],
    preview: (
      <Fenetre>
        <p className="font-semibold">Commercial B2B H/F · 42 candidatures</p>
        <Ligne who="camille-r" name="Camille R." score={87} />
        <Ligne who="hugo-t" name="Hugo T." score={84} />
        <Ligne who="lea-m" name="Léa M." score={82} />
        <Seuil className="mt-2.5" />
        <Ligne who="tom-d" name="Tom D." score={64} />
      </Fenetre>
    ),
  },
  {
    kicker: "Vous décidez",
    title: "Vous choisissez, avec vos managers.",
    text: "Vous suivez chaque recrutement, étape par étape, planifiez les entretiens et partagez les profils avec vos managers, qui donnent leur avis. La veille de profils vous prévient dès qu'un profil compatible arrive. Chaque étape est tracée.",
    link: "Suivi des candidatures",
    href: ROUTES.suivi,
    colors: ["#fdeee2", "#ffdcc2", "#f09a62", "#b54708"],
    preview: (
      <Fenetre>
        <div className="flex items-center gap-2.5 rounded-[12px] bg-positive-bg px-3 py-2.5 text-positive">
          <Avatar who="marc" size={28} />
          <p>
            <b className="block font-semibold">Marc · Manager</b>
            Camille R.&nbsp;: à rencontrer.
          </p>
        </div>
        <div className="mt-2.5 flex items-center gap-2.5 rounded-[12px] border border-line px-3 py-2">
          <span className="grid size-[38px] shrink-0 place-items-center content-center rounded-[8px] bg-atlantic text-[14px] leading-[15px] font-semibold text-white">
            <span className="font-mono text-[9px] leading-[10px] text-sky">JEU</span>10
          </span>
          <p className="text-[12px] leading-4 font-normal text-muted">
            <b className="block text-[12.5px] font-semibold text-text">Entretien planifié</b>
            Jeudi, 10:00 · en visio
          </p>
        </div>
        <div className="mt-2.5 rounded-[12px] border border-line px-3 py-2.5 shadow-2">
          <p className="font-mono text-[10px] leading-3 tracking-[0.06em] text-atlantic uppercase">● Veille de profils</p>
          <p className="mt-1 font-semibold">Nouveau profil compatible · 91&nbsp;%</p>
        </div>
      </Fenetre>
    ),
  },
];

// ── 12 dimensions ────────────────────────────────────────────

const FAMILLES: { name: string; bg: string; dot: string; num: string; dims: string[] }[] = [
  {
    name: "Compétences",
    bg: "bg-positive-bg",
    dot: "bg-positive",
    num: "text-positive",
    dims: ["Compétences techniques obligatoires de l'offre", "Compétences techniques souhaitées, en bonus", "Savoir-être"],
  },
  {
    // La maquette écrit en #2B9AC9 : foncé ici pour le contraste AA.
    name: "Façon de travailler et culture",
    bg: "bg-accent",
    dot: "bg-culture",
    num: "text-[#1b6f96]",
    dims: [
      "Façon de travailler, face aux traits recherchés",
      "Motivations, face aux objectifs du poste",
      "Compatibilité avec la culture de l'entreprise",
    ],
  },
  { name: "Formation", bg: "bg-lilac", dot: "bg-violet", num: "text-violet", dims: ["Domaine d'études", "Niveau d'études"] },
  { name: "Logistique", bg: "bg-warm-bg", dot: "bg-warm", num: "text-warm", dims: ["Localisation", "Télétravail", "Type de contrat"] },
  { name: "Langues", bg: "bg-gold-bg", dot: "bg-gold", num: "text-gold", dims: ["Langues demandées"] },
];
const START = FAMILLES.map((_, i) => FAMILLES.slice(0, i).reduce((n, f) => n + f.dims.length, 1));

const EXEMPLE = [
  ["Compétences", "La prospection B2B et le cycle de vente long, démontrés pendant l'échange.", "bg-positive-bg text-positive"],
  [
    "Façon de travailler et culture",
    "Autonome, aime structurer son activité, cohérent avec le poste.",
    "bg-accent text-[#1b6f96]",
  ],
  ["Logistique", "Paris, hybride, CDI. Correspond.", "bg-warm-bg text-warm"],
];

const FAIT = [
  "Préqualifier chaque candidat par un échange unique avec Hiron",
  "Comparer chaque profil à votre offre et à votre culture, sur 12 dimensions",
  "Expliquer chaque score",
  "Vous présenter d'abord les profils compatibles",
];
const JAMAIS = [
  "Décider à votre place",
  "Vous cacher une candidature\u00a0: toutes restent consultables",
  "Analyser les émotions ou le ton de la voix",
  "Tenir compte de l'âge, du genre, de l'origine ou de la photo",
  "Vous donner accès à l'enregistrement ou à la transcription de l'échange",
  "Acheter des bases de CV",
];
const GARANTIES = [
  "Données hébergées dans l'Union européenne",
  "RGPD, conçu pour l'AI Act dès le premier jour",
];

const COMPARAISON = [
  ["Ce que vous recevez", "Des CV, dans l'ordre d'arrivée", "Des profils à 360°, les compatibles d'abord"],
  ["Préqualification", "Appels et tri à la main", "Un échange unique de 10 à 15 minutes avec Hiron, pour chaque candidat"],
  ["Analyse", "Les mots-clés du CV", "Le sens et le contexte, puis le matching sur 12 dimensions"],
  ["Classement", "Par mots-clés ou par date", "Par score de compatibilité, expliqué"],
  ["Décision", "Le recruteur", "Le recruteur\u00a0: l'IA propose, vous choisissez"],
  ["Couverture", "De l'offre à l'embauche", "De l'offre à l'embauche"],
];

const FAQ: FaqEntry[] = [
  {
    question: "Comment fonctionne Hiry\u00a0?",
    answer:
      "En 4 étapes. Vous publiez votre offre. Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°. Le matching compare ce profil à votre offre et à votre culture sur 12 dimensions et présente d'abord les compatibles. Vous décidez.",
  },
  {
    question: "Que se passe-t-il pour le candidat\u00a0?",
    answer:
      "Avant sa première candidature, il coche une case de consentement, puis échange une seule fois avec Hiron, à l'oral et en direct. Il n'a pas de questions à préparer. Il valide ensuite son profil à 360°. Il peut corriger ou masquer chaque élément, puis postuler à vos offres avec ce profil.",
  },
  {
    question: "Combien de temps dure l'échange avec Hiron\u00a0?",
    answer:
      "10 à 15 minutes, une seule fois. Le candidat ne refait pas d'échange à chaque offre\u00a0: dès qu'il est validé, son profil est comparé à toutes les offres de Hiry, à commencer par les vôtres.",
  },
  {
    question: "Sur quels critères le matching compare-t-il les candidats\u00a0?",
    answer:
      "Sur 12 dimensions, en 5 familles\u00a0: compétences\u00a0; façon de travailler et culture\u00a0; formation\u00a0; logistique\u00a0; langues. Jamais l'âge, le genre, l'origine ni la photo.",
  },
  {
    question: "Le score dit-il si le recrutement va réussir\u00a0?",
    answer:
      "Non. Le score mesure la compatibilité du profil avec votre offre et votre culture. Ce n'est pas une probabilité de réussite. Chaque score est expliqué, et vous gardez la décision.",
  },
  {
    question: "Le recruteur voit-il l'enregistrement de l'échange\u00a0?",
    answer:
      "Non. Vous voyez le profil à 360° validé par le candidat et le matching, jamais l'enregistrement ni la transcription.",
  },
  {
    question: "Qui prend la décision\u00a0?",
    answer: "Vous. L'IA propose, vous choisissez. Toutes les candidatures restent consultables, et chaque étape est tracée.",
  },
  {
    question: "Hiry remplace-t-il mon ATS\u00a0?",
    answer:
      "Oui. Hiry est un ATS complet, de la création de l'offre à l'embauche. Vos offres et candidatures existantes sont reprises au démarrage.",
  },
  {
    question: "Où sont hébergées les données\u00a0?",
    answer:
      "Dans l'Union européenne. Hiry respecte le RGPD et est conçu pour l'AI Act dès le premier jour.",
  },
];

function RoleList({ items, no = false }: { items: string[]; no?: boolean }) {
  return (
    <ul className="mt-4 flex flex-col gap-3.5 lg:mt-6">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 text-[15px] leading-[21px] lg:text-[16px] lg:leading-[23px]">
          <span
            aria-hidden="true"
            className={cx(
              "grid size-[26px] shrink-0 place-items-center rounded-full text-[14px] lg:size-7",
              no ? "bg-[#2a5a78] text-[#ffdcc2]" : "bg-positive-bg text-positive",
            )}
          >
            {no ? "✕" : "✓"}
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export default async function CommentCaMarchePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.commentCaMarche}>
      <JsonLd
        data={produitGraph({
          path: ROUTES.commentCaMarche,
          title: TITLE,
          description: DESCRIPTION,
          crumb: "Comment ça marche",
          hub: true,
          features: ETAPES.map((e) => e.link),
          faq: FAQ,
          extra: [
            howToLd({
              name: "Comment fonctionne l'ATS Hiry",
              description: DESCRIPTION,
              path: ROUTES.commentCaMarche,
              steps: ETAPES.map((e) => ({ name: e.title, text: e.text })),
            }),
          ],
        })}
      />

      {/* 1. Hero : la ligne du recrutement */}
      <section className="relative pt-6 pb-14 xl:pb-[90px]">
        <Halos>
          <Halo color="sky" size={560} className="top-[-20px] left-[-280px] lg:left-[calc(50%-520px)]" />
          <Halo color="peach" size={520} className="top-[180px] left-[45%] lg:top-[40px] lg:left-[calc(50%-20px)]" />
          <Halo color="sky" size={520} className="top-[900px] left-[30%] xl:top-[520px] xl:left-[calc(50%+260px)]" />
        </Halos>
        <div className="wrap relative z-[1]">
          <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Comment ça marche" }]} />
          <div className="mt-6 flex flex-col items-center text-center">
            <h1 className="max-w-[960px] text-[40px] leading-[1.08] font-semibold tracking-[-0.03em] text-text md:text-[52px] lg:text-[64px] lg:leading-[1.06]">
              <span className="mx-auto mb-3.5 flex w-fit items-center gap-2 rounded-pill border border-line bg-white py-1.5 pr-3.5 pl-[11px] text-[13.5px] leading-[18px] font-medium tracking-normal text-atlantic lg:mb-5 lg:text-[14px]">
                <span aria-hidden="true" className="size-2 rounded-full bg-culture" />
                Comment fonctionne l&apos;ATS Hiry
              </span>{" "}
              De l&apos;offre à l&apos;embauche, <br className="max-lg:hidden" />
              <span className="text-gradient">au même endroit.</span>
            </h1>
            <p className="mt-4 max-w-[720px] text-[16px] leading-[25px] text-muted lg:mt-5 lg:text-[18px] lg:leading-7">
              Hiry est un ATS IA-native. Vous publiez votre offre, chaque candidat échange une seule fois avec Hiron,
              l&apos;IA de Hiry, et le matching vous présente d&apos;abord les profils compatibles. Vous gardez la
              décision.
            </p>
            <div className="mt-5 flex w-full flex-col items-center justify-center gap-x-4 gap-y-2 sm:flex-row lg:mt-10">
              <Button href={ROUTES.demo} className="max-sm:w-full">
                Réserver une démo
              </Button>
              <Button href={ROUTES.tarifs} variant="link">
                Voir les tarifs
              </Button>
            </div>
          </div>
          <RecruitmentLine />
        </div>
      </section>

      {/* 2. En bref */}
      <div className="wrap">
        <EnBref tone="accent" question="Comment fonctionne Hiry&nbsp;?">
          <p>
            Hiry est un ATS IA-native français pour les PME et ETI. Il fonctionne en 4 étapes. 1. Vous créez votre
            offre et la diffusez sur une dizaine de jobboards. 2. Chaque candidat échange une seule fois avec Hiron,
            l&apos;IA de Hiry, pendant 10 à 15 minutes, à l&apos;oral&nbsp;: cet échange crée son profil à 360°, qu&apos;il
            valide. 3. Le matching prédictif compare ce profil à votre offre et à votre culture d&apos;entreprise sur
            12 dimensions, et présente d&apos;abord les candidats compatibles à plus de 70&nbsp;%, avec un score expliqué.
            4. Vous décidez, avec vos managers. Données hébergées dans l&apos;Union européenne.
          </p>
        </EnBref>
      </div>

      {/* 3. Les 4 étapes */}
      <section className="wrap py-[72px] lg:py-[104px]" aria-labelledby="etapes-titre">
        <div className="mb-8 flex flex-col gap-3 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <RichHead
            large
            eyebrow="Les 4 étapes"
            title={
              <>
                Un seul parcours, <br className="max-lg:hidden" />
                de l&apos;offre à l&apos;embauche.
              </>
            }
            id="etapes-titre"
          />
          <p className="max-w-[400px] text-[16px] leading-6 text-muted lg:text-[17px] lg:leading-[26px]">
            Vous publiez, Hiron préqualifie chaque candidat, le matching compare, et vous décidez.{" "}
            <span className="max-xl:hidden">Survolez</span>
            <span className="xl:hidden">Touchez</span> chaque étape pour la voir dans Hiry.
          </p>
        </div>
        <StepsAccordion steps={ETAPES} />
      </section>

      <div className="relative bg-soft">
        <Halos>
          <Halo color="sky" size={560} className="top-[1000px] left-[10%] xl:top-[40px] xl:left-[calc(50%+160px)]" />
          <Halo color="peach" size={420} className="top-[1400px] left-[40%] xl:top-[480px] xl:left-[calc(50%+420px)]" />
        </Halos>

        {/* 4. Les 12 dimensions et un exemple de score */}
        <section className="wrap relative z-[1] py-[72px] lg:py-[104px]" aria-labelledby="dimensions-titre">
          <RichHead
            large
            eyebrow="Le matching"
            title="12 dimensions, regroupées en 5 familles."
            intro="Le matching compare le profil à 360° à votre offre et à votre culture d'entreprise. Nous publions les dimensions et leurs familles. Les pondérations et la méthode de calcul restent internes."
            id="dimensions-titre"
          />
          <div className="mt-8 grid gap-8 lg:mt-12 xl:grid-cols-[760px_minmax(0,1fr)] xl:gap-6">
            <div>
              <ul className="grid gap-3 sm:grid-cols-6 lg:gap-5">
                {FAMILLES.map((f, i) => (
                  <li
                    key={f.name}
                    className={cx(
                      "e rounded-[20px] border border-line bg-white p-[18px] lg:p-[22px]",
                      i < 2 ? "sm:col-span-3" : "sm:col-span-2",
                    )}
                    data-t=".95,.7"
                  >
                    <h3 className="flex items-center gap-2.5 text-[17px] leading-6 font-semibold text-text lg:text-[18px]">
                      <span aria-hidden="true" className={cx("grid size-7 shrink-0 place-items-center rounded-[8px]", f.bg)}>
                        <span className={cx("size-2.5 rounded-full", f.dot)} />
                      </span>
                      {f.name}
                    </h3>
                    <ul className="mt-3.5 flex flex-col gap-3.5">
                      {f.dims.map((d, j) => (
                        <li key={d} className="flex gap-2.5 text-[14.5px] leading-5 text-text">
                          <span className={cx("font-mono text-[12px] font-medium", f.num)}>{String(START[i] + j).padStart(2, "0")}</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <ul className="mt-7 flex flex-col gap-2.5 px-4 text-[14.5px] leading-5 text-text lg:mt-9 lg:px-5">
                <li className="flex gap-2.5">
                  <Info />
                  Pour un profil expérimenté, les études n&apos;entrent pas en compte.
                </li>
                <li className="flex gap-2.5">
                  <Info />
                  L&apos;expérience en années n&apos;est pas une dimension.
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="w-3 shrink-0 text-center text-warm">✕</span>
                  Jamais l&apos;âge, le genre, l&apos;origine ni la photo.
                </li>
              </ul>
            </div>

            <div
              className="e self-start rounded-[24px] border border-line bg-white p-5 shadow-[0_20px_50px_rgb(14_26_36/0.08)] lg:p-[26px]"
              data-t=".95,.7"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">
                  Exemple de score expliqué
                </h3>
                <Pill tone="soft" className="shrink-0 !py-[3px]">Exemple fictif</Pill>
              </div>
              <div className="mt-4 flex items-center gap-3.5">
                <Avatar who="camille-r" size={52} />
                <div className="min-w-0 flex-1">
                  <p className="text-[17px] leading-6 font-semibold text-text">Camille R.</p>
                  <p className="text-[14px] leading-[18px] text-muted">Commerciale B2B · Paris</p>
                </div>
                <Ring value={87} size={78} stroke={7} className="[&_b]:text-text" />
              </div>
              <p className="mt-4 text-[16px] leading-6 font-semibold text-text">Pourquoi 87&nbsp;%&nbsp;?</p>
              <ul className="mt-3 flex flex-col gap-3.5">
                {EXEMPLE.map(([k, v, c]) => (
                  <li key={k} className="rounded-[14px] bg-soft px-3.5 py-3">
                    <span className={cx("inline-block rounded-pill px-2.5 py-0.5 text-[12.5px] leading-[17px] font-medium", c)}>{k}</span>
                    <p className="mt-1.5 text-[14.5px] leading-5 text-text">{v}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[13px] leading-[18px] text-muted">
                Un score de compatibilité n&apos;est pas une probabilité de réussite du recrutement.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Le rôle de chacun */}
        <section className="wrap relative z-[1] pt-2 pb-[72px] lg:pt-8 lg:pb-[104px]" aria-labelledby="role-titre">
          <RichHead large eyebrow="Le rôle de chacun" title="L'IA propose, vous choisissez." id="role-titre" />
          <div className="mt-8 grid gap-3 lg:mt-10 lg:grid-cols-2 lg:gap-6">
            <div className="e rounded-[24px] border border-line bg-white p-5 text-text lg:p-[30px]" data-t=".95,.7">
              <h3 className="font-mono text-[12.5px] leading-4 font-medium tracking-[0.04em] text-positive uppercase">Ce que fait Hiry</h3>
              <RoleList items={FAIT} />
            </div>
            <div
              className="e rounded-[24px] bg-[linear-gradient(150deg,#0f4b70,#0b2433_75%)] p-5 text-white shadow-[0_20px_50px_rgb(15_75_112/0.18)] lg:p-[30px]"
              data-t=".95,.7"
            >
              <h3 className="font-mono text-[12.5px] leading-4 font-medium tracking-[0.04em] text-[#ffdcc2] uppercase">
                Ce que Hiry ne fait jamais
              </h3>
              <RoleList items={JAMAIS} no />
            </div>
          </div>
          <div
            className="e mt-3 flex flex-col gap-4 rounded-[24px] border border-[#c9e4ec] bg-[linear-gradient(90deg,#e8f4f9,#dcf7fb)] p-5 lg:mt-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8 lg:py-7"
            data-t=".95,.7"
          >
            <div className="lg:w-[624px]">
              <h3 className="font-mono text-[12px] leading-4 font-medium tracking-[0.04em] text-atlantic uppercase">
                Notre méthode et notre algorithme
              </h3>
              <p className="mt-2 text-[15.5px] leading-6 text-text lg:text-[16px] lg:leading-[25px]">
                Hiry analyse le sens et le contexte de ce que dit le candidat, de son CV, de son profil LinkedIn et de
                ses centres d&apos;intérêt (NLP), puis applique son algorithme de matching. Hiry n&apos;entraîne pas ses
                propres modèles d&apos;IA.
              </p>
            </div>
            <ul className="flex min-w-0 flex-1 flex-col items-start gap-2">
              {GARANTIES.map((g) => (
                <li key={g} className="flex gap-2 rounded-[17px] bg-white px-3 py-1.5 text-[13.5px] leading-5 font-medium text-text lg:text-[14px]">
                  <span aria-hidden="true" className="text-positive">✓</span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* 6. L'ATS classique et Hiry */}
      <section className="wrap py-[72px] lg:py-[104px]" aria-labelledby="compare-titre">
        <div className="e flex flex-col lg:items-center lg:text-center" data-t=".95,.7">
          <Eyebrow className="max-lg:text-[12px]">Ce qui change</Eyebrow>
          <h2 id="compare-titre" className="t-h2 mt-4 lg:text-[40px] lg:leading-[46px] lg:tracking-[-0.02em]">
            L&apos;ATS classique suit des CV. <br className="max-lg:hidden" />
            Hiry révèle des profils.
          </h2>
        </div>
        <div className="relative mx-auto mt-7 max-w-[1000px] lg:mt-10">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-[370px] rounded-[24px] bg-[linear-gradient(150deg,#0f4b70,#0b2433_70%)] shadow-[0_24px_60px_rgb(15_75_112/0.22)] lg:block"
          />
          <table className="relative w-full border-collapse text-left max-lg:block lg:table-fixed">
            <caption className="sr-only">L&apos;ATS classique et Hiry, critère par critère</caption>
            <thead className="max-lg:sr-only">
              <tr className="h-[72px] font-mono text-[13px] tracking-[0.04em] uppercase">
                <td className="w-[284px]" />
                <th scope="col" className="font-medium text-muted">L&apos;ATS classique</th>
                <th scope="col" className="w-[370px] px-6 font-medium text-sky">Hiry</th>
              </tr>
            </thead>
            <tbody className="max-lg:flex max-lg:flex-col max-lg:gap-2.5">
              {COMPARAISON.map(([k, a, h]) => (
                <tr
                  key={k}
                  className="max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-2 max-lg:gap-y-2.5 max-lg:rounded-[18px] max-lg:border max-lg:border-line max-lg:p-4 lg:h-[72px]"
                >
                  <th scope="row" className="text-[16px] leading-[21px] font-semibold text-text max-lg:col-span-2 lg:border-t lg:border-line">
                    {k}
                  </th>
                  <td className="text-[14.5px] leading-[19px] text-muted max-lg:rounded-[10px] max-lg:bg-soft max-lg:p-2.5 lg:border-t lg:border-line lg:pr-6 lg:text-[16px] lg:leading-[21px]">
                    <span aria-hidden="true" className="mb-1 block font-mono text-[11px] leading-3 uppercase lg:hidden">ATS classique</span>
                    {a}
                  </td>
                  <td className="text-[14.5px] leading-[19px] font-medium text-white max-lg:rounded-[10px] max-lg:bg-[linear-gradient(160deg,#0f4b70,#0b2433)] max-lg:p-2.5 lg:px-6 lg:text-[16px] lg:leading-[21px]">
                    <span aria-hidden="true" className="mb-1 block font-mono text-[11px] leading-3 font-normal text-sky uppercase lg:hidden">Hiry</span>
                    <span className="lg:flex lg:h-[72px] lg:items-center lg:border-t lg:border-white/15">{h}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="bg-soft">
        <Faq items={FAQ} closedOnMobile />
      </div>
      <CtaFinal
        title="Voyez le parcours complet sur vos postes, en 30 minutes."
        checks={[
          "Vos postes à pourvoir",
          "La compréhension de vos besoins",
          "Un profil à 360° et son score expliqué",
          "Le démarrage en 1 à 2 semaines",
        ]}
      />
    </SiteChrome>
  );
}

function Info() {
  return (
    <span aria-hidden="true" className="w-3 shrink-0 text-center font-mono font-medium text-atlantic">
      i
    </span>
  );
}
