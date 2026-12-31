// ============================================================
// Page Candidats (refonte/pages/candidats.md ; Figma 390:4 desktop,
// 390:489 mobile). Accent violet. Règles : vouvoiement, tous les parcours,
// aucune mention de gratuité, pas de « Réserver une démo » dans le contenu.
// ============================================================
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import EuStars from "@/app/components/site/EuStars";
import { Breadcrumb, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { Button, cx, Halo, SmartLink } from "@/app/components/site/ui";
import { Avatar, Halos } from "@/app/components/site/produit/ui";
import { Ring } from "@/app/components/site/produit/rich";
import { APP_LINKS, ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

// La fiche ne donne pas de balises : composées avec ses phrases validées.
const TITLE = "Candidats\u00a0: créez votre profil à 360° | Hiry";
const DESCRIPTION =
  "Le CV ne dit pas tout. Un seul échange de 10 à 15 minutes avec Hiron, l'IA de Hiry, et votre profil est comparé à toutes les offres de Hiry.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.candidats });

const FAQ: FaqEntry[] = [
  { question: "Combien de temps dure l'échange avec Hiron\u00a0?", answer: "10 à 15 minutes, à l'oral, en direct." },
  {
    question: "Dois-je refaire l'échange pour chaque offre\u00a0?",
    answer: "Non. L'échange a lieu une seule fois. Votre profil validé est comparé à toutes les offres de Hiry.",
  },
  {
    question: "Que voit le recruteur\u00a0?",
    answer:
      "Votre profil à 360° validé et votre score de compatibilité avec son offre. Jamais l'enregistrement ni la transcription de l'échange.",
  },
  { question: "Mon employeur actuel peut-il voir mon profil\u00a0?", answer: "Non, jamais." },
  {
    question: "Hiron analyse-t-il ma voix\u00a0?",
    answer:
      "Hiron n'analyse jamais vos émotions ni le ton de votre voix. Seuls comptent ce que vous dites, votre CV, votre profil LinkedIn et vos centres d'intérêt.",
  },
  {
    question: "Comment créer mon profil\u00a0?",
    answer:
      "Cliquez sur «\u00a0Créer mon profil\u00a0» et déposez votre CV. Vous échangez ensuite 10 à 15 minutes avec Hiron, puis vous vérifiez et validez votre profil.",
  },
  {
    question: "Que contient mon profil à 360°\u00a0?",
    answer:
      "Qui vous êtes, ce que vous avez accompli, vos compétences (rattachées au référentiel européen ESCO), comment vous travaillez, ce que vous cherchez et le cadre de votre recherche (contrat, lieux, télétravail, préavis, rémunération, langues).",
  },
];

const MONO = "font-mono text-[11.5px] leading-[15px] font-medium tracking-[0.07em] uppercase";
const NOIR = "!bg-text text-[16px] hover:!bg-night";

function Head({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="e" data-t=".95,.7">
      <p className={cx(MONO, "text-violet")}>{eyebrow}</p>
      <h2
        id={id}
        className="mt-2.5 max-w-[980px] text-[30px] leading-[1.12] font-semibold tracking-[-0.02em] text-text lg:mt-3 lg:text-[46px] lg:leading-[1.05]"
      >
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-[720px] text-[16px] leading-6 text-muted lg:text-[18px] lg:leading-[26px]">{intro}</p>}
    </div>
  );
}

// ── Hero : bento du profil à 360° (exemple fictif) ───────────

function Tile({ label, tone = "text-violet", className, children }: { label: string; tone?: string; className: string; children: ReactNode }) {
  return (
    <div className={cx("min-w-0 rounded-[18px] p-3 shadow-[0_8px_20px_rgb(15_46_77/0.08)] sm:p-4", className)}>
      <p className={cx("mb-2 font-mono text-[9.5px] leading-3 font-medium tracking-[0.05em] uppercase", tone)}>{label}</p>
      {children}
    </div>
  );
}

const BLANC = "border border-line bg-white";
const chips = (items: string[], tone: string) => (
  <p className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <span key={t} className={cx("rounded-pill px-2 py-1 text-[11.5px] leading-4 font-medium sm:px-2.5 sm:text-[12px]", tone)}>
        {t}
      </span>
    ))}
  </p>
);
const ONDE = [6, 12, 20, 12, 26, 16, 8, 22, 14, 28, 18, 10, 18, 24, 12, 16, 8];

function BentoProfil() {
  return (
    <figure
      role="img"
      aria-label={"Exemple fictif de profil à 360°\u00a0: Camille R., commerciale B2B, 4 ans d'expérience, profil validé. Ce qu'elle a accompli, ses compétences, sa façon de travailler, ce qu'elle cherche, le cadre de sa recherche, et une offre compatible à 87\u00a0%."}
      className="grid grid-cols-12 gap-2 sm:gap-3"
    >
      <div
        className={cx(
          "col-span-7 row-span-2 flex min-w-0 flex-col overflow-hidden rounded-[18px] shadow-[0_8px_20px_rgb(15_46_77/0.08)] sm:col-span-8 sm:row-span-1 sm:flex-row sm:items-center sm:gap-4 sm:p-4",
          BLANC,
        )}
      >
        <Image
          src="/images/personnes/camille-r-768.webp"
          alt=""
          width={768}
          height={768}
          sizes="(min-width: 640px) 104px, 60vw"
          preload
          className="h-[138px] w-full grow object-cover sm:grow-0 object-[50%_25%] sm:h-[118px] sm:w-[104px] sm:shrink-0 sm:rounded-[14px]"
        />
        <div className="min-w-0 p-3 sm:p-0">
          <p className="font-mono text-[9.5px] leading-3 font-medium tracking-[0.05em] text-violet uppercase">Qui vous êtes</p>
          <p className="mt-1 text-[17px] leading-6 font-semibold text-text sm:text-[21px] sm:leading-7">Camille R.</p>
          <p className="text-[12.5px] leading-[18px] text-muted">Commerciale B2B · 4 ans</p>
          <p className="mt-0.5 text-[12px] leading-4 text-muted max-sm:hidden">Portefeuille de 40 comptes PME et ETI en Île-de-France.</p>
          <p className="mt-2 w-fit rounded-pill bg-positive-bg px-2 py-1 text-[12px] leading-4 font-medium text-positive">✓ Profil validé</p>
        </div>
      </div>

      <Tile label="Offre compatible" className="col-span-5 bg-lilac sm:col-span-4">
        <div className="flex gap-2.5 max-sm:flex-col sm:items-center">
          <Ring value={87} size={56} stroke={5} className="!text-violet" />
          <p className="min-w-0 text-[12.5px] leading-4 font-semibold text-text">
            Commercial grands comptes <span className="mt-0.5 block text-[11.5px] font-normal text-muted">ETI · Paris</span>
          </p>
        </div>
        <p className="mt-2.5 text-[12px] leading-4 text-slate max-sm:hidden">Score expliqué par dimension.</p>
      </Tile>

      <Tile label="Ce que vous avez accompli" className={cx("order-3 col-span-7 sm:order-none sm:col-span-4", BLANC)}>
        <p className="text-[13px] leading-[17px] font-semibold text-text sm:text-[14px] sm:leading-[18px]">
          {"Signature d'un compte national après 9 mois de cycle."}
        </p>
        <p className="mt-2 text-[12px] leading-[15px] font-medium text-slate max-sm:hidden">
          <span className="block text-[11px] font-normal text-muted">Contexte</span>
          {"appel d'offres, 3 concurrents"}
        </p>
        <p className="mt-2 text-[12px] leading-[15px] font-medium text-slate">
          <span className="block text-[11px] font-normal text-muted">Résultat</span>
          contrat sur 3 ans
        </p>
      </Tile>

      <Tile label="Vos compétences" tone="text-atlantic" className="order-2 col-span-5 bg-sky-pale sm:order-none sm:col-span-4">
        {chips(["Négociation", "Closing", "Prospection B2B", "Gestion de comptes"], "bg-white text-atlantic")}
        <p className="mt-2 text-[11.5px] leading-[14px] text-muted max-sm:hidden">Rattachées au référentiel européen ESCO.</p>
      </Tile>

      <Tile label="Comment vous travaillez" className={cx("order-4 col-span-7 sm:order-none sm:col-span-4", BLANC)}>
        <ul className="flex flex-col gap-2 text-[12px] leading-[14px] text-muted">
          {[
            ["Décide", "sur des faits chiffrés"],
            ["S'organise", "par compte, chaque semaine"],
            ["Collabore", "avec l'avant-vente"],
            ["Apprend", "sur le terrain"],
          ].map(([v, r]) => (
            <li key={v} className="flex items-start gap-2">
              <span className="mt-1 size-1.5 shrink-0 rounded-full bg-violet" />
              <span>
                <b className="font-semibold text-text">{v}</b> {r}
              </span>
            </li>
          ))}
        </ul>
      </Tile>

      <Tile label="Ce que vous cherchez" tone="text-warm" className="order-5 col-span-5 bg-warm-bg sm:order-none sm:col-span-4">
        <p className="text-[13px] leading-[17px] font-semibold text-text sm:text-[14px] sm:leading-[18px]">Grands comptes, secteur mobilité</p>
        <p className="mt-2 text-[12px] leading-4 text-muted max-sm:hidden">
          {"Ce qui la motive\u00a0: les cycles longs et la relation dans la durée."}
        </p>
      </Tile>

      <Tile label="Le cadre de votre recherche" className={cx("order-6 col-span-12 sm:order-none sm:col-span-4", BLANC)}>
        {chips(["CDI", "Paris", "2 j de télétravail", "Préavis 1 mois", "Anglais courant"], "bg-lilac text-text")}
      </Tile>

      <Tile
        label="Échange avec Hiron"
        tone="text-sky"
        className="order-1 col-span-5 bg-[linear-gradient(135deg,#0b1b2b,#3a2a7c)] text-white sm:order-none sm:col-span-4"
      >
        <p className="text-[22px] leading-7 font-semibold sm:text-[28px] sm:leading-9">12:48</p>
        <p className="my-1.5 flex h-7 items-center gap-[3px]">
          {ONDE.map((h, i) => (
            <span key={i} className="w-[2.5px] rounded-full bg-lavender" style={{ height: h }} />
          ))}
        </p>
        <p className="text-[11.5px] leading-[15px] text-white/80">
          {"Une seule fois, à l'oral."}
          <span className="max-sm:hidden"> Vous validez votre profil ensuite.</span>
        </p>
      </Tile>
    </figure>
  );
}

// ── Contenus ─────────────────────────────────────────────────

const POURQUOI = [
  {
    title: "Un seul échange, pas un entretien par offre.",
    text: "Vous échangez une seule fois avec Hiron. Votre profil est ensuite comparé à toutes les offres de Hiry.",
    card: "bg-lilac",
    num: "text-violet",
  },
  {
    title: "Votre profil parle pour vous.",
    text: "Ce que vous savez faire, ce qui vous motive, votre façon de travailler. Pas seulement les mots-clés de votre CV.",
    card: "bg-[#fff4ec]",
    num: "text-warm",
  },
  {
    title: "Les offres qui vous correspondent, d'abord.",
    text: "Votre profil est comparé à toutes les offres de Hiry. Vous voyez en premier celles qui vous correspondent.",
    card: "bg-accent",
    num: "text-atlantic",
  },
];

const ETAPES = [
  {
    title: "Créez votre compte.",
    text: "Déposez votre CV et, si vous le souhaitez, votre profil LinkedIn. Vous donnez votre accord avant l'échange\u00a0: vous savez que vous parlez à une IA et ce qui sera analysé.",
  },
  {
    title: "Échangez avec Hiron.",
    text: "10 à 15 minutes, à l'oral, en direct. Pas de questions à préparer\u00a0: Hiron s'adapte à vos réponses.",
  },
  {
    title: "Vérifiez et validez votre profil.",
    text: "Votre profil à 360° se construit en quelques secondes. Vous pouvez corriger ou masquer chaque élément avant qu'un recruteur le voie.",
  },
  {
    title: "Recevez les offres compatibles.",
    text: "Votre profil est comparé à toutes les offres de Hiry, à commencer par celle à laquelle vous postulez.",
  },
];

const RAISONS: [string, string, boolean][] = [
  ["Compétences", "prospection démontrée sur un cycle de vente long", true],
  ["Motivations", "attirée par le secteur de l'offre", true],
  ["Façon de travailler", "méthodique, un point chaque semaine avec ses clients", true],
  ["À regarder", "management d'équipe (souhaité), à voir en entretien", false],
];

const FAMILLES: [string, string | null][] = [
  ["Compétences", "90%"],
  ["Façon de travailler et culture", "86%"],
  ["Logistique", "95%"],
  ["Langues", "80%"],
  ["Formation", null],
];

const VISIBILITE = [
  {
    eyebrow: "Ce qu'il voit",
    title: "Votre profil, tel que vous l'avez validé.",
    items: ["Votre profil à 360°, après votre relecture.", "Votre score de compatibilité avec son offre, expliqué sur 12 dimensions.", "Votre candidature à son offre."],
    note: "Le score aide le recruteur à repérer votre profil. Il ne décide jamais à sa place.",
    card: "bg-positive-bg",
    tone: "text-positive",
    sign: "✓",
  },
  {
    eyebrow: "Ce qu'il ne voit jamais",
    title: "Votre échange avec Hiron reste privé.",
    items: [
      "L'enregistrement de l'échange.",
      "La transcription de l'échange.",
      "Les éléments que vous avez masqués.",
      "Ce que vous ne voulez plus, visible par vous uniquement.",
    ],
    note: "Et votre employeur actuel ne voit jamais votre profil.",
    card: "bg-lilac",
    tone: "text-violet",
    sign: "×",
  },
];

const PARCOURS = [
  {
    eyebrow: "Vous avez de l'expérience",
    title: "3 à 15 ans",
    text: "Votre CV résume des années en une page. Votre profil montre ce que vous avez vraiment accompli, et le poste où vous serez le plus utile.",
  },
  {
    eyebrow: "Vous démarrez",
    title: "Stage, alternance, premier emploi",
    text: "Vous avez peu de lignes sur votre CV, mais beaucoup à montrer. Votre profil le montre.",
  },
];

const GARANTIES = [
  "Vous donnez votre accord avant l'échange.",
  "Vous validez votre profil avant qu'un recruteur le voie.",
  "Vous pouvez corriger ou masquer chaque élément.",
  "Votre employeur actuel ne voit jamais votre profil.",
  "Votre rémunération sert à filtrer les offres, jamais à vous classer.",
  "Certaines informations restent visibles par vous uniquement, comme ce que vous ne voulez plus.",
  "Hiron n'analyse jamais vos émotions ni le ton de votre voix. Jamais votre âge, votre genre, votre origine ni votre photo.",
  "Le recruteur voit votre profil validé, jamais l'enregistrement ni la transcription.",
];

/** Petite règle graduée des étapes (décor). */
function Regle({ last }: { last: boolean }) {
  return (
    <span aria-hidden="true" className="flex h-4 items-end gap-[5px]">
      <span className={cx("h-4 w-[1.5px]", last ? "bg-violet" : "bg-text")} />
      {Array.from({ length: 11 }, (_, i) => (
        <span key={i} className="h-[7px] w-[1.5px] bg-line" />
      ))}
    </span>
  );
}

function VueRecruteur() {
  return (
    <figure
      aria-label="Vue recruteur, exemple fictif"
      className="e min-w-0 rounded-[24px] border border-line bg-white p-5 shadow-[0_12px_30px_rgb(15_46_77/0.08)] lg:p-7"
      data-t=".95,.7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] leading-4 font-medium tracking-[0.05em] text-muted uppercase">Offre · Commercial grands comptes</p>
        <p className="rounded-pill bg-lilac px-2.5 py-1 text-[13px] leading-[18px] font-medium text-violet">Vue recruteur</p>
      </div>
      <div className="mt-4 flex items-center gap-3.5 border-b border-line pb-[18px]">
        <Avatar who="camille-r" size={52} />
        <p className="min-w-0 flex-1 text-[14px] leading-5 text-muted">
          <b className="block text-[18px] leading-6 font-semibold text-text">Camille R.</b>
          Commerciale B2B · 4 ans · Profil validé
        </p>
        <Ring value={87} size={58} stroke={5} className="!text-violet" />
      </div>
      <h3 className="mt-4 text-[16px] leading-6 font-semibold text-text">{"Pourquoi 87\u00a0%\u00a0?"}</h3>
      <ul className="mt-3 flex flex-col gap-2.5">
        {RAISONS.map(([t, d, ok]) => (
          <li key={t} className="flex gap-2.5 text-[14.5px] leading-[22px] text-muted">
            <span
              aria-hidden="true"
              className={cx("grid size-[22px] shrink-0 place-items-center rounded-full text-[13px]", ok ? "bg-positive-bg text-positive" : "bg-warm-bg font-semibold text-warm")}
            >
              {ok ? "✓" : "!"}
            </span>
            <span>
              <b className="font-semibold text-text">{t}</b>
              {`\u00a0: ${d}`}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-[18px] rounded-[16px] bg-soft p-4">
        <p className="font-mono text-[11px] leading-4 font-medium tracking-[0.05em] text-muted uppercase">Détail par famille</p>
        <ul className="mt-2 flex flex-col gap-2 text-[13.5px] leading-[17px] text-muted">
          {FAMILLES.map(([t, w]) => (
            <li key={t} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[190px_minmax(0,1fr)]">
              {t}
              {w ? (
                <span aria-hidden="true" className="h-2 rounded-pill bg-[#e3dcfa]">
                  <span className="block h-2 rounded-pill bg-violet" style={{ width: w }} />
                </span>
              ) : (
                <span className="text-[13px]">{"Ne s'applique pas à ce profil"}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-[18px] flex flex-wrap items-center gap-2.5 text-[14px] leading-5 font-medium">
        {/* Boutons dessinés : ils font partie de l'exemple. */}
        <span aria-hidden="true" className="rounded-pill bg-text px-[18px] py-2 text-white">Présélectionner</span>
        <span aria-hidden="true" className="rounded-pill border border-line px-[18px] py-2 text-text">Voir le profil complet</span>
        <span className="text-[13px] font-normal text-muted sm:ml-auto">Exemple fictif</span>
      </div>
    </figure>
  );
}

export default async function CandidatsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.candidats}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.candidats, name: TITLE, description: DESCRIPTION }),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Candidats" }], ROUTES.candidats),
        )}
      />

      <section className="relative pt-7 pb-14 xl:pt-[72px] xl:pb-[104px]">
        <Halos>
          <Halo color="lavender" size={480} className="top-[480px] left-[-200px] xl:top-[80px] xl:left-[calc(50%-120px)]" />
          <Halo color="sky" size={360} className="top-[560px] left-[60%] xl:top-[-40px] xl:left-[calc(50%+260px)]" />
          <Halo color="peach" size={440} className="top-[800px] left-[50%] xl:top-[300px] xl:left-[calc(50%+260px)]" />
        </Halos>
        <div className="wrap relative z-[1] flex flex-col gap-8 xl:flex-row xl:items-center xl:gap-16">
          <div className="w-full max-w-[640px] xl:w-[512px] xl:shrink-0">
            <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Candidats" }]} />
            <h1 className="mt-3 text-[42px] leading-[1.06] font-semibold tracking-[-0.03em] text-text max-[359px]:text-[35px] md:text-[52px] xl:mt-5 xl:text-[60px] xl:leading-[62px]">
              <span className="mb-4 block w-fit rounded-pill bg-lilac px-3 py-[5px] font-mono text-[11.5px] leading-4 font-medium tracking-[0.07em] text-violet uppercase xl:mb-5">
                Candidats
              </span>{" "}
              Le CV ne dit pas tout.{" "}
              <span className="bg-[linear-gradient(75deg,#5c45b2_0%,#c9696b_100%)] bg-clip-text text-transparent">Montrez le reste</span>.
            </h1>
            <p className="mt-4 text-[16px] leading-6 text-muted lg:text-[18px] lg:leading-[29px] xl:mt-[22px]">
              {"Un seul échange de 10 à 15 minutes avec Hiron, l'IA de Hiry. Votre profil à 360° montre ce que votre CV ne dit pas, et il est comparé à toutes les offres de Hiry."}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:gap-3">
              <Button href={APP_LINKS.signupCandidate} className={NOIR}>
                Créer mon profil
              </Button>
              <Button href={APP_LINKS.signin} variant="quiet" className="text-[16px] text-text">
                Se connecter
              </Button>
            </div>
          </div>
          <div className="w-full min-w-0 max-xl:max-w-[720px] xl:flex-1">
            <BentoProfil />
          </div>
        </div>
      </section>

      <section className="wrap relative z-[1]" aria-labelledby="pourquoi-titre">
        <Head id="pourquoi-titre" eyebrow="Pourquoi Hiry" title="Postulez avec ce que vous savez vraiment faire." />
        <ol className="mt-7 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {POURQUOI.map((c, i) => (
            <li key={c.title} className={cx("e rounded-[24px] p-7", c.card)} data-t=".95,.7">
              <p aria-hidden="true" className={cx("font-mono text-[12px] leading-4 font-medium", c.num)}>0{i + 1}</p>
              <h3 className="mt-3 text-[21px] leading-[27px] font-semibold tracking-[-0.01em] text-text lg:text-[23px]">{c.title}</h3>
              <p className="mt-3 text-[16px] leading-[25px] text-slate">{c.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="mt-14 bg-[linear-gradient(180deg,#fff_0%,var(--color-soft)_16%,var(--color-soft)_84%,#fff_100%)] py-16 lg:mt-20 lg:py-[72px]"
        aria-labelledby="etapes-titre"
      >
        <div className="wrap">
          <Head id="etapes-titre" eyebrow="Comment ça marche" title="15 minutes pour créer votre profil. Une seule fois." />
          <ol className="mt-7 grid gap-4 md:grid-cols-2 lg:gap-5 xl:grid-cols-4">
            {ETAPES.map((s, i) => {
              const last = i === ETAPES.length - 1;
              return (
                <li key={s.title} className="e rounded-[24px] border border-line bg-white p-6" data-t=".95,.7">
                  <Regle last={last} />
                  <p aria-hidden="true" className={cx("mt-3 font-mono text-[12px] leading-4", last ? "text-violet" : "text-muted")}>0{i + 1}</p>
                  <h3 className={cx("mt-2.5 text-[19px] leading-6 font-semibold", last ? "text-violet" : "text-text")}>{s.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-6 text-muted">{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="wrap pt-10 lg:pt-6" aria-labelledby="recruteur-titre">
        <Head
          id="recruteur-titre"
          eyebrow="Côté recruteur"
          title="Ce que voit le recruteur, et ce qu'il ne voit jamais."
          intro="Le recruteur voit votre profil validé et votre score de compatibilité avec son offre, expliqué dimension par dimension. La décision reste la sienne."
        />
        <div className="mt-7 grid gap-5 lg:grid-cols-[617fr_559fr] lg:gap-6">
          <VueRecruteur />
          <div className="grid gap-5 lg:grid-rows-2 lg:gap-6">
            {VISIBILITE.map((v) => (
              <div key={v.eyebrow} className={cx("e flex min-w-0 flex-col rounded-[24px] p-7", v.card)} data-t=".95,.7">
                <p className={cx(MONO, v.tone)}>{v.eyebrow}</p>
                <h3 className="mt-3 text-[21px] leading-7 font-semibold tracking-[-0.01em] text-text lg:text-[23px]">{v.title}</h3>
                <ul className="mt-3.5 mb-5 flex flex-col gap-3">
                  {v.items.map((t) => (
                    <li key={t} className="flex gap-3 text-[15.5px] leading-[22px] text-slate">
                      <span aria-hidden="true" className={cx("grid size-[22px] shrink-0 place-items-center rounded-full bg-white text-[14px]", v.tone)}>
                        {v.sign}
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto text-[13.5px] leading-5 text-slate">{v.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="mt-14 bg-[linear-gradient(180deg,#fff_0%,var(--color-lilac)_16%,#fff4ec_80%,#fff_100%)] py-16 lg:mt-24 lg:py-20"
        aria-labelledby="parcours-titre"
      >
        <div className="wrap">
          <Head id="parcours-titre" eyebrow="Pour tous les parcours" title="Quel que soit votre parcours." />
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {PARCOURS.map((p) => (
              <div key={p.title} className="e rounded-[24px] bg-white p-7 shadow-[0_12px_30px_rgb(92_69_178/0.08)] lg:p-8" data-t=".95,.7">
                <p className={cx(MONO, "text-violet")}>{p.eyebrow}</p>
                <h3 className="mt-3 text-[24px] leading-8 font-semibold tracking-[-0.015em] text-text lg:text-[29px] lg:leading-9">{p.title}</h3>
                <p className="mt-3 text-[17px] leading-[26px] text-slate">{p.text}</p>
                <SmartLink href={APP_LINKS.signupCandidate} className="hit mt-2.5 inline-block text-[16px] leading-6 font-medium text-violet hover:underline">
                  Créer mon profil <span aria-hidden="true">→</span>
                </SmartLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pt-10 lg:pt-14" aria-labelledby="donnees-titre">
        <div className="grid gap-7 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16">
          <div>
            <Head id="donnees-titre" eyebrow="Vos données" title="Vous gardez la main." intro="Votre profil vous appartient. Vous décidez de ce que voient les recruteurs." />
            <p className="mt-4 flex w-fit items-center gap-2.5 rounded-[14px] bg-accent px-3.5 py-2.5 text-[14px] leading-[18px] font-medium text-atlantic">
              <span className="grid h-4 w-6 shrink-0 place-items-center rounded-[2px] bg-[#003399]">
                <EuStars className="size-4" star={9} />
              </span>
              {"Données hébergées dans l'Union européenne"}
            </p>
          </div>
          <ul>
            {GARANTIES.map((g, i) => (
              <li key={g} className={cx("flex gap-3.5 py-3.5 text-[16px] leading-6 font-medium text-text lg:text-[17px]", i > 0 && "border-t border-line")}>
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-lilac text-[14px] text-violet">✓</span>
                <span className="max-w-[660px]">{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={FAQ} eyebrow="Questions fréquentes" title="Vos questions sur Hiry." intro={null} accent="violet" className="lg:!pb-20" />

      <div className="wrap pb-14">
        {/* Dégradé assombri à droite par rapport à la maquette : texte blanc lisible (AA). */}
        <section
          aria-labelledby="cta-final-titre"
          className="flex flex-col items-center rounded-[32px] bg-[linear-gradient(120deg,#5c45b2_0%,#8a4f95_45%,#a84f66_100%)] px-6 py-11 text-center text-white lg:bg-[linear-gradient(100deg,#5c45b2_0%,#8a4f95_40%,#a84f66_74%,#dd7458_100%)] lg:py-[72px]"
        >
          <h2 id="cta-final-titre" className="text-[29px] leading-[1.15] font-semibold tracking-[-0.02em] lg:text-[52px] lg:leading-[62px]">
            Montrez ce que votre CV ne dit pas.
          </h2>
          <p className="mt-3.5 max-w-[640px] text-[16px] leading-6 lg:text-[18px] lg:leading-7">
            Un seul échange de 10 à 15 minutes. Ensuite, votre profil travaille pour vous.
          </p>
          <Button href={APP_LINKS.signupCandidate} className="mt-5 !bg-white text-[16px] !text-violet hover:!bg-lilac">
            Créer mon profil
          </Button>
          <SmartLink href={APP_LINKS.signin} className="hit mt-4 text-[15px] leading-6 font-medium hover:underline">
            {"Déjà un compte\u00a0? Se connecter"}
          </SmartLink>
        </section>
        <div className="mt-8 flex flex-col items-start justify-between gap-x-6 rounded-[18px] bg-soft px-6 py-4 sm:flex-row sm:items-center lg:mt-10">
          <p className="text-[17px] leading-6 font-medium text-text">{"Vous recrutez\u00a0?"}</p>
          <SmartLink href={ROUTES.home} className="hit text-[15.5px] leading-6 font-medium text-atlantic hover:underline">
            Découvrez Hiry pour les entreprises <span aria-hidden="true">→</span>
          </SmartLink>
        </div>
      </div>
    </SiteChrome>
  );
}
