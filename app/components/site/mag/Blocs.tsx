// ============================================================
// Blocs des pages du Mag : hero, bandeau fiches, carte glossaire, encarts,
// signature, bloc final.
// ============================================================
import Image from "next/image";
import type { ReactNode } from "react";
import type { MagSiloInfo } from "@/lib/site/mag";
import { signature } from "@/lib/site/mag";
import { getFiches } from "@/lib/site/fiches";
import { getAllGlossaryEntries } from "@/lib/glossaire";
import { letters } from "@/lib/site/glossaire";
import { APP_LINKS, ROUTES } from "@/lib/site/navigation";
import { Breadcrumb, CtaFinal, SearchForm, type BreadcrumbItem } from "../blocks";
import { Halos } from "../produit/ui";
import { Button, cx, Halo, SmartLink } from "../ui";
import { MONO } from "./Rendu";

// ── Hero centré (Mag, rubrique, hub des fiches, glossaire) ───

export function CenteredHero({
  crumbs,
  eyebrow,
  eyebrowTone = "dot",
  title,
  lead,
  search,
  children,
  crumbsLeft = false,
}: {
  crumbs: BreadcrumbItem[];
  eyebrow: string;
  /** « dot » : pastille blanche à point (Mag). */
  eyebrowTone?: "dot" | "accent" | "positive";
  title: ReactNode;
  lead: string;
  search: { placeholder: string; dans?: string; night?: boolean; defaultValue?: string };
  /** Puces sous la recherche. */
  children?: ReactNode;
  /** Fil d'Ariane à gauche en desktop (Mag). */
  crumbsLeft?: boolean;
}) {
  return (
    <section className={cx("relative pb-11 lg:pb-[72px]", crumbsLeft ? "pt-5 lg:pt-6" : "pt-6 lg:pt-16")}>
      <Halos>
        <Halo color="sky" size={620} className="top-[180px] left-[-420px] lg:top-[-20px] lg:left-[calc(50%-900px)]" />
        <Halo color="peach" size={560} className="top-[-60px] left-[58%] lg:left-[calc(50%+330px)]" />
      </Halos>
      <div className="wrap relative z-[1] flex flex-col items-center text-center">
        <Breadcrumb items={crumbs} className={crumbsLeft ? "lg:self-start" : undefined} />
        <h1 className="mt-4 max-w-[1120px] text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] text-text [&_.text-gradient]:-mr-[0.05em] [&_.text-gradient]:pr-[0.05em] max-[359px]:text-[34px] lg:mt-6 lg:text-[64px] lg:leading-[1.06]">
          <span
            className={cx(
              "mx-auto mb-4 flex w-fit items-center gap-2 rounded-pill tracking-normal lg:mb-5",
              eyebrowTone === "dot"
                ? "border border-line bg-white px-3.5 py-1.5 text-[13.5px] leading-5 font-medium text-atlantic"
                : "px-3 py-1.5 font-mono text-[11.5px] leading-4 font-medium !tracking-[0.06em] uppercase",
              eyebrowTone === "accent" && "bg-accent text-atlantic",
              eyebrowTone === "positive" && "bg-positive-bg text-positive",
            )}
          >
            {eyebrowTone === "dot" && <span aria-hidden="true" className="size-2 rounded-full bg-culture" />}
            {eyebrow}
          </span>{" "}
          {title}
        </h1>
        <p className="mt-4 max-w-[680px] text-[16.5px] leading-[26px] text-slate lg:mt-6 lg:text-[19px] lg:leading-[29px]">{lead}</p>
        <SearchForm
          size="lg"
          placeholder={search.placeholder}
          dans={search.dans}
          tone={search.night ? "night" : "atlantic"}
          defaultValue={search.defaultValue}
          className="mt-6 w-full max-w-[640px] lg:mt-7"
        />
        {children}
      </div>
    </section>
  );
}

/** Puce blanche bordée, sous la recherche. */
export function ChipLink({ href, children, dot }: { href: string; children: ReactNode; dot?: string }) {
  return (
    <SmartLink
      href={href}
      className="hit inline-flex items-center gap-2 rounded-pill border border-line bg-white px-3.5 py-1.5 text-[14px] leading-5 font-medium text-text transition-colors hover:border-atlantic"
    >
      {dot && <span aria-hidden="true" className={cx("size-[7px] rounded-full", dot)} />}
      {children}
    </SmartLink>
  );
}

// ── Fiches de poste ──────────────────────────────────────────

/** Seuls les métiers dont la fiche est publiée sont affichés. */
export function BandeauFiches({ className }: { className?: string }) {
  return (
    <section className={cx("wrap", className)} aria-labelledby="fiches-titre">
      <div className="e on-night flex flex-col gap-6 rounded-[24px] bg-[linear-gradient(156deg,#0f4b70,#0b2433)] p-6 text-white lg:flex-row lg:items-center lg:gap-14 lg:rounded-[28px] lg:p-11" data-t=".95,.7">
        <div className="lg:w-[420px] lg:shrink-0">
          <p className={cx(MONO, "text-sky")}>Fiches de poste</p>
          <h2 id="fiches-titre" className="mt-3 text-[26px] leading-8 font-semibold tracking-[-0.01em] lg:text-[32px] lg:leading-[38px]">
            Une fiche de poste pour chaque métier.
          </h2>
          <p className="mt-3 text-[16px] leading-[26px] text-white/85">
            Un modèle prêt à copier, les missions, les soft skills et 10 questions d&apos;entretien, pour chaque métier.
          </p>
          <SmartLink href={ROUTES.recruter} className="hit mt-4 inline-block text-[15.5px] leading-6 font-medium text-white hover:underline max-lg:hidden">
            Toutes les fiches de poste <span aria-hidden="true">→</span>
          </SmartLink>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {getFiches().map((f) => (
            <li key={f.metier}>
              <SmartLink href={f.href} className="hit inline-flex min-h-10 items-center rounded-pill border border-white/25 bg-white/10 px-4 py-2 text-[15px] leading-5 font-medium transition-colors hover:bg-white/20">
                {f.name}
              </SmartLink>
            </li>
          ))}
        </ul>
        <SmartLink href={ROUTES.recruter} className="hit self-start text-[15.5px] leading-6 font-medium text-white hover:underline lg:hidden">
          Toutes les fiches de poste <span aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </section>
  );
}

// ── Glossaire ────────────────────────────────────────────────

const TERMES = ["ats-applicant-tracking-system", "fiche-de-poste", "soft-skills", "marque-employeur", "multidiffusion", "profil-a-360"];

export function CarteGlossaire({ className }: { className?: string }) {
  const entries = getAllGlossaryEntries();
  return (
    <section className={cx("wrap", className)} aria-labelledby="glossaire-titre">
      <div className="e rounded-[24px] border border-line bg-white p-6 lg:rounded-[28px] lg:p-8" data-t=".95,.7">
        <p className={cx(MONO, "text-atlantic")}>Glossaire du recrutement</p>
        <h2 id="glossaire-titre" className="mt-3 text-[24px] leading-[30px] font-semibold tracking-[-0.01em] text-text lg:text-[28px] lg:leading-9">
          Les mots du recrutement, expliqués simplement.
        </h2>
        <ul aria-label="Termes par lettre" className="mt-4 flex flex-wrap gap-1.5">
          {letters(entries).map(({ letter, used }) => (
            <li key={letter}>
              {used ? (
                <SmartLink href={`${ROUTES.glossaire}#lettre-${letter}`} className="hit grid size-8 place-items-center rounded-[8px] bg-soft font-mono text-[12px] text-atlantic transition-colors hover:bg-atlantic hover:text-white">
                  {letter}
                </SmartLink>
              ) : (
                <span aria-hidden="true" className="grid size-8 place-items-center font-mono text-[12px] text-[#c3ccd4]">{letter}</span>
              )}
            </li>
          ))}
        </ul>
        <ul className="mt-4 flex flex-wrap gap-2">
          {TERMES.flatMap((slug) => entries.find((e) => e.slug === slug) ?? []).map((e) => (
            <li key={e.slug}>
              <SmartLink href={`/fr${e.href}`} className="hit inline-flex rounded-pill bg-accent px-3.5 py-1.5 text-[14px] leading-5 font-medium text-atlantic transition-colors hover:bg-sky">
                {e.term}
              </SmartLink>
            </li>
          ))}
        </ul>
        <SmartLink href={ROUTES.glossaire} className="hit mt-5 inline-block text-[15.5px] leading-6 font-medium text-atlantic hover:underline">
          Tout le glossaire <span aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </section>
  );
}

// ── Encart après les cartes d'une rubrique ───────────────────

export function Encart({ silo }: { silo: MagSiloInfo }) {
  const candidat = silo.slug === "candidats";
  return (
    <aside
      aria-label="Hiry"
      className={cx(
        "on-night mt-6 flex flex-col items-start gap-5 rounded-[24px] p-6 text-white sm:flex-row sm:items-center sm:justify-between lg:mt-8 lg:px-10 lg:py-9",
        candidat ? "bg-[linear-gradient(100deg,#5c45b2_0%,#8a4f95_55%,#a84f66_100%)]" : "bg-night",
      )}
    >
      <div>
        {!candidat && <p className={cx(MONO, "text-sky")}>Hiry, l&apos;ATS IA-native</p>}
        <p className={cx("text-[21px] leading-[1.3] font-medium lg:text-[28px]", !candidat && "mt-2")}>
          {candidat
            ? "Créez votre profil une seule fois. Il sert pour toutes les offres de Hiry."
            : "Recevez les bons profils, sans trier 100 CV."}
        </p>
      </div>
      {candidat ? (
        <Button href={APP_LINKS.signupCandidate} className="shrink-0 !bg-white !text-violet hover:!bg-lilac">
          Créer votre profil
        </Button>
      ) : (
        <Button href={ROUTES.demo} variant="night" className="shrink-0">
          Réserver une démo
        </Button>
      )}
    </aside>
  );
}

// ── Signature ────────────────────────────────────────────────

const PHOTOS: Record<string, string> = {
  "maxime-nogues": "/images/personnes/maxime-nogues-256.webp",
  "stephanie-nogues": "/images/personnes/stephanie-nogues-200.webp",
};

export function AuthorPhoto({ slug, size }: { slug?: string; size: number }) {
  const src = slug && PHOTOS[slug];
  if (!src) return null;
  return <Image src={src} alt="" width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover" />;
}

/** « Écrit par », en bas d'un article signé par une personne. */
export function EcritPar({ post }: { post: { author?: string; authorSlug?: string } }) {
  const { name, role, author } = signature(post);
  if (!author) return null;
  return (
    <section aria-label="Écrit par" className="flex items-start gap-4 rounded-[16px] border border-line bg-white p-5">
      <AuthorPhoto slug={author.slug} size={56} />
      <div>
        <p className={cx(MONO, "text-faint")}>Écrit par</p>
        <p className="mt-1.5 text-[18px] leading-6 font-semibold text-text">{name}</p>
        <p className="mt-1 text-[14.5px] leading-[22px] text-muted">
          {role}.{author.slug === "stephanie-nogues" && " Elle écrit sur les process de recrutement en PME."}
        </p>
        {author.linkedin && (
          <a href={author.linkedin} target="_blank" rel="noopener noreferrer" className="hit mt-1 inline-block text-[14.5px] leading-6 font-medium text-atlantic hover:underline">
            LinkedIn <span className="sr-only">de {name} (nouvel onglet)</span>
            <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </section>
  );
}

// ── Bloc final ───────────────────────────────────────────────

export function CtaMag({ candidat = false, title, text }: { candidat?: boolean; title?: string; text?: string }) {
  if (!candidat) return <CtaFinal title={title} {...(text ? { text } : {})} />;
  return (
    <div className="wrap py-16 lg:py-[120px]">
      <section
        aria-labelledby="cta-final-titre"
        className="flex flex-col items-center rounded-[32px] bg-[linear-gradient(120deg,#5c45b2_0%,#8a4f95_45%,#a84f66_100%)] px-6 py-11 text-center text-white lg:py-[72px]"
      >
        <h2 id="cta-final-titre" className="max-w-[900px] text-[29px] leading-[1.15] font-semibold tracking-[-0.02em] lg:text-[46px]">
          {title ?? "Montrez ce que votre CV ne dit pas."}
        </h2>
        <p className="mt-3.5 max-w-[640px] text-[16px] leading-6 lg:text-[18px] lg:leading-7">
          {text ?? "Un seul échange de 10 à 15 minutes. Ensuite, votre profil travaille pour vous."}
        </p>
        <Button href={APP_LINKS.signupCandidate} className="mt-6 !bg-white text-[16px] !text-violet hover:!bg-lilac">
          Créer votre profil
        </Button>
      </section>
    </div>
  );
}
