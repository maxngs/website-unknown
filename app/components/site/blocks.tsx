// ============================================================
// Blocs réutilisables des pages (Figma, page « Design system » et maquettes
// validées) : CTA final, FAQ, fil d'Ariane, En bref, À découvrir aussi,
// cartes de liens, recherche. Composants serveur.
// ============================================================
import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/lib/site/navigation";
import FaqMobileClosed from "./FaqMobileClosed";
import { Button, cx } from "./ui";

// ── CTA final (Figma 497:11958) ──────────────────────────────

const CTA_CHECKS = [
  "Vos postes à pourvoir",
  "La compréhension de vos besoins",
  "Hiry appliqué à vos offres",
  "Le démarrage en 1 à 2 semaines",
];

export function CtaFinal({
  title = "Voyez Hiry en 30 minutes.",
  checks = CTA_CHECKS,
  text = "Nous commençons par vos besoins, puis nous vous montrons la plateforme.",
  className,
}: {
  /** Le titre peut changer selon la page (maquette de la page). */
  title?: string;
  /** Les 4 points « Ce que nous verrons ensemble » (maquette de la page). */
  checks?: string[];
  /** Phrase sous le titre (fiche de la page). */
  text?: string;
  className?: string;
}) {
  return (
    <section className={cx("wrap py-16 lg:py-[120px]", className)} aria-labelledby="cta-final-titre">
      <div className="flex flex-col gap-10 rounded-[24px] bg-[linear-gradient(90deg,#0f4b70_0%,#8cd9ed_100%)] px-6 py-10 max-lg:bg-[linear-gradient(160deg,#0f4b70_0%,#8cd9ed_100%)] md:p-12 lg:min-h-[450px] lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:p-[72px]">
        <div className="flex min-w-0 flex-col items-start">
          <h2 id="cta-final-titre" className="t-h2 text-white">
            {title}
          </h2>
          <p className="t-lead mt-5 max-w-[560px] text-sky">
            {text}
          </p>
          <Button href={ROUTES.demo} variant="night" className="mt-8">
            Réserver une démo
          </Button>
          <p className="mt-3 text-[14px] leading-5 text-white/80">30 minutes, sans engagement.</p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3.5 rounded-[16px] bg-white p-6 md:p-8 lg:w-[440px]">
          <p className="t-eyebrow text-atlantic">Ce que nous verrons ensemble</p>
          <ul className="flex flex-col gap-3.5">
            {checks.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[17px] leading-7 text-text">
                <span
                  aria-hidden="true"
                  className="mt-[3px] grid size-[22px] shrink-0 place-items-center rounded-full bg-soft text-[13px] text-atlantic"
                >
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-3">
            <div className="flex shrink-0 gap-2">
              <Image
                src="/images/personnes/maxime-nogues-256.webp"
                alt="Maxime Noguès"
                width={36}
                height={36}
                className="size-9 rounded-full border-2 border-white object-cover"
              />
              <Image
                src="/images/personnes/stephanie-nogues-200.webp"
                alt="Stéphanie Noguès"
                width={36}
                height={36}
                className="size-9 rounded-full border-2 border-white object-cover"
              />
            </div>
            <p className="text-[14px] leading-5 text-muted">
              Avec un membre de l&apos;équipe Hiry, en visio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQ (Figma, section « Questions fréquentes ») ────────────

export interface FaqEntry {
  question: string;
  /** Réponse en texte brut : affichée et reprise dans le JSON-LD FAQPage. */
  answer: string;
  /** Même réponse avec ses liens, pour l'affichage (le JSON-LD garde `answer`). */
  rich?: ReactNode;
}

export function Faq({
  items,
  title = "Questions fréquentes",
  intro = "Une autre question\u00a0? Parlons-en pendant la démo.",
  closedOnMobile = false,
  eyebrow,
  accent = "atlantic",
  className,
}: {
  items: FaqEntry[];
  title?: string;
  intro?: string | null;
  /** Surtitre et couleur de la page Candidats. */
  eyebrow?: string;
  accent?: "atlantic" | "violet";
  /** Sous 1 024 px, la première question est repliée elle aussi. */
  closedOnMobile?: boolean;
  className?: string;
}) {
  const sign = accent === "violet" ? "text-violet" : "text-atlantic";
  return (
    <section className={cx("wrap py-16 lg:py-[120px]", className)} aria-labelledby="faq-titre">
      <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
        <div className="lg:w-[400px] lg:shrink-0">
          {eyebrow && <p className={cx("t-eyebrow mb-3 text-[12px]", sign)}>{eyebrow}</p>}
          <h2 id="faq-titre" className="t-h2">
            {title}
          </h2>
          {intro && <p className="t-body mt-4 text-muted">{intro}</p>}
        </div>
        <div id="faq-liste" className="min-w-0 flex-1 border-t border-line">
          {closedOnMobile && <FaqMobileClosed />}
          {items.map((q, i) => (
            <details key={q.question} open={i === 0} className="border-b border-line">
              <summary className="flex items-start justify-between gap-6 py-6">
                <span className="text-[18px] leading-7 font-medium text-text lg:text-[20px] lg:leading-8">
                  {q.question}
                </span>
                <span aria-hidden="true" className={cx("acc-plus text-[24px] leading-8", sign)}>
                  +
                </span>
                <span aria-hidden="true" className={cx("acc-minus text-[24px] leading-8", sign)}>
                  −
                </span>
              </summary>
              <p className="t-body -mt-2 pb-6 text-muted">{q.rich ?? q.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Fil d'Ariane ─────────────────────────────────────────────

export interface BreadcrumbItem {
  /** Masqué en mobile */
  wide?: boolean;
  name: string;
  /** Absent pour la page en cours. */
  href?: string;
  /** Nom court affiché sous 640 px (maquettes mobiles), le nom complet reste lu. */
  short?: string;
  /** Niveau intermédiaire sans page (« Solutions », « Comparer ») : texte seul. */
  plain?: boolean;
}

export function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav aria-label="Fil d'Ariane" className={className}>
      <ol className="flex flex-wrap items-center font-mono text-[11.5px] leading-5 text-faint sm:text-[12.5px]">
        {items.map((it, i) => (
          <li key={it.name} className={cx("flex items-center", it.wide && "max-sm:hidden")}>
            {i > 0 && (
              <span aria-hidden="true" className="px-2">
                ›
              </span>
            )}
            {it.href ? (
              <NextLink href={it.href} className="hit transition-colors hover:text-atlantic">
                {it.name}
              </NextLink>
            ) : it.plain ? (
              <span>{it.name}</span>
            ) : (
              <span aria-current="page" className="text-text">
                {it.short && (
                  <span aria-hidden="true" className="sm:hidden">
                    {it.short}
                  </span>
                )}
                <span className={it.short && "max-sm:sr-only"}>{it.name}</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// ── En bref (Figma 506:529) ──────────────────────────────────

export function EnBref({
  question,
  eyebrow = "En bref",
  children,
  after,
  tone = "sky",
  className,
}: {
  question: string;
  /** Comparatifs : « Notre verdict ». */
  eyebrow?: string;
  children: ReactNode;
  /** Contenu ajouté sous la réponse, dans le même encadré. */
  after?: ReactNode;
  /** « accent » : fond bleu clair sans filet (Matching, Profil, Comment ça marche). */
  tone?: "sky" | "accent";
  className?: string;
}) {
  const accent = tone === "accent";
  return (
    <aside
      aria-label={eyebrow}
      className={cx(
        "relative z-[1] flex flex-col gap-3.5",
        accent
          ? "rounded-[24px] bg-accent px-5 py-7 lg:px-11 lg:pt-10 lg:pb-11"
          : "rounded-[28px] border border-sky bg-sky-pale p-6 lg:p-10",
        className,
      )}
    >
      <p className="font-mono text-[12px] leading-4 font-medium tracking-[0.08em] text-atlantic uppercase">
        {eyebrow}
      </p>
      <p
        className={cx(
          "text-[22px] text-text",
          accent
            ? "leading-7 font-semibold lg:text-[26px] lg:leading-[33px]"
            : "leading-[30px] font-medium lg:text-[28px] lg:leading-9",
        )}
      >
        {question}
      </p>
      <div className={cx("t-body", accent ? "text-text lg:text-[18px]" : "text-slate")}>{children}</div>
      {after}
    </aside>
  );
}

// ── Cartes de liens ──────────────────────────────────────────

export interface CardLink {
  title: string;
  text: string;
  href: string;
  /** Lien du pied de carte, « Découvrir » par défaut. */
  cta?: string;
}

/**
 * Carte « À découvrir aussi » : pied « Découvrir → » calé en bas. En mobile,
 * une ligne compacte avec la flèche à droite.
 */
export function DiscoverCard({ card }: { card: CardLink }) {
  return (
    <NextLink
      href={card.href}
      className="group relative flex h-full flex-col gap-1 rounded-[16px] border border-line bg-white py-4 pr-14 pl-[18px] transition-colors hover:border-atlantic sm:min-h-[176px] sm:gap-2.5 sm:p-6"
    >
      <span className="text-[17px] leading-[1.3] font-semibold text-text">{card.title}</span>
      <span className="text-[14.5px] leading-[1.5] text-muted">{card.text}</span>
      <span className="text-[14px] leading-5 font-medium text-atlantic max-sm:absolute max-sm:top-1/2 max-sm:right-5 max-sm:-translate-y-1/2 sm:mt-auto sm:pt-1">
        <span className="max-sm:sr-only">{card.cta ?? "Découvrir"} </span>
        <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </NextLink>
  );
}

export function DiscoverMore({
  cards,
  title = "À découvrir aussi",
  eyebrow,
  className,
}: {
  cards: CardLink[];
  title?: string;
  /** Surtitre (page Profil à 360°) : le titre passe alors en grand. */
  eyebrow?: string;
  className?: string;
}) {
  return (
    <section className={cx("wrap py-16 lg:py-24", className)} aria-labelledby="decouvrir-titre">
      {eyebrow && <p className="t-eyebrow mb-3 text-atlantic">{eyebrow}</p>}
      <h2
        id="decouvrir-titre"
        className={cx(
          "font-semibold",
          eyebrow ? "text-[24px] leading-[30px] lg:text-[30px] lg:leading-10" : "text-[22px] leading-8 lg:text-[24px]",
        )}
      >
        {title}
      </h2>
      <ul className={cx("grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4", eyebrow ? "mt-8 lg:mt-10" : "mt-5 lg:mt-6")}>
        {cards.map((c) => (
          <li key={c.href} className="min-w-0">
            <DiscoverCard card={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Carte de lien simple (404 : « Les pages les plus consultées »). */
export function LinkCard({ card, className }: { card: CardLink; className?: string }) {
  return (
    <NextLink
      href={card.href}
      className={cx(
        "group flex h-full flex-col gap-2 rounded-[18px] border border-line bg-white transition-colors hover:border-atlantic",
        className,
      )}
    >
      <span className="text-[16px] leading-6 font-medium text-atlantic md:text-[18px] md:leading-7">
        {card.title}
        <span aria-hidden="true" className="ml-2.5 inline-block transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
      <span className="text-[14px] leading-[1.5] text-muted md:text-[15px]">{card.text}</span>
    </NextLink>
  );
}

// ── Recherche (GET /fr/mag?q=…, marche sans JavaScript) ─────

export function SearchForm({
  className,
  placeholder = "Rechercher un article, un métier, un terme…",
  dans,
  size = "md",
  tone = "atlantic",
  defaultValue,
}: {
  className?: string;
  placeholder?: string;
  /** Limite la recherche : « fiches », « glossaire », une rubrique du Mag. */
  dans?: string;
  /** « lg » : hero du Mag, des fiches et du glossaire ; bouton rond en mobile. */
  size?: "md" | "lg";
  tone?: "atlantic" | "night";
  defaultValue?: string;
}) {
  const lg = size === "lg";
  return (
    <form
      role="search"
      action={ROUTES.mag}
      method="get"
      className={cx(
        "flex items-center gap-2 rounded-pill border border-line bg-white py-2 pr-2 pl-5 focus-within:border-atlantic has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-atlantic",
        lg && "shadow-[0_10px_28px_rgb(15_46_77/0.08)]",
        className,
      )}
    >
      <label htmlFor="recherche-site" className="sr-only">
        {lg ? placeholder.replace(/…$/, "") : "Rechercher sur le site"}
      </label>
      {lg && <Loupe className="mr-1 text-muted max-sm:hidden" />}
      <input
        id="recherche-site"
        type="search"
        name="q"
        required
        maxLength={120}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="min-h-10 min-w-0 flex-1 appearance-none bg-transparent text-[16px] leading-6 text-ellipsis text-text placeholder:text-muted focus-visible:outline-none"
      />
      {dans && <input type="hidden" name="dans" value={dans} />}
      <button
        type="submit"
        className={cx(
          "min-h-10 shrink-0 cursor-pointer rounded-pill px-4 py-2.5 text-[14px] leading-5 font-medium text-white transition-colors",
          tone === "night" ? "bg-text hover:bg-night" : "bg-atlantic hover:bg-atlantic-hover",
          lg && "hit max-sm:grid max-sm:size-10 max-sm:place-items-center max-sm:p-0 sm:px-5",
        )}
      >
        {lg && <Loupe className="sm:hidden" />}
        <span className={lg ? "max-sm:sr-only" : undefined}>Rechercher</span>
      </button>
    </form>
  );
}

function Loupe({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={cx("size-4 shrink-0", className)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="7" cy="7" r="4.6" />
      <path d="M10.6 10.6L14 14" />
    </svg>
  );
}
