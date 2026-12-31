// ============================================================
// Glossaire (refonte/pages/glossaire.md ; Figma 362:4, 362:596).
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal } from "@/app/components/site/blocks";
import { cx, SmartLink } from "@/app/components/site/ui";
import { CenteredHero, ChipLink } from "@/app/components/site/mag/Blocs";
import BarreLettres from "@/app/components/site/glossaire/BarreLettres";
import { getAllGlossaryEntries } from "@/lib/glossaire";
import { letterOf, letters } from "@/lib/site/glossaire";
import { ROUTES } from "@/lib/site/navigation";
import { absoluteUrl, breadcrumbLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";
import { frTypo } from "@/lib/site/typo";

const TITLE = "Glossaire du recrutement\u00a0: les définitions simples | Hiry";
const LEAD =
  "Des définitions courtes et sourcées, écrites pour les PME et les ETI. Chaque terme renvoie vers les guides du Mag et les fiches de poste.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: LEAD, path: ROUTES.glossaire });

const FREQUENTS = ["ats-applicant-tracking-system", "vivier-de-candidats", "soft-skills", "marque-employeur", "multidiffusion"];

export default async function GlossairePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  const entries = getAllGlossaryEntries();
  const first = new Set<string>();

  return (
    <SiteChrome current={ROUTES.glossaire}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.glossaire, name: TITLE, description: LEAD, type: "CollectionPage" }),
          {
            "@type": "DefinedTermSet",
            "@id": `${absoluteUrl(ROUTES.glossaire)}#termset`,
            name: "Glossaire du recrutement",
            description: LEAD,
            url: absoluteUrl(ROUTES.glossaire),
            inLanguage: "fr-FR",
            hasDefinedTerm: entries.map((e) => ({
              "@type": "DefinedTerm",
              name: e.term,
              description: e.shortDefinition,
              url: absoluteUrl(`/fr${e.href}`),
            })),
          },
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Glossaire" }], ROUTES.glossaire),
        )}
      />
      <CenteredHero
        crumbs={[{ name: "Accueil", href: ROUTES.home }, { name: "Glossaire" }]}
        eyebrow="Glossaire du recrutement"
        eyebrowTone="positive"
        title={
          <span className="mx-auto block max-w-[940px]">
            Les mots du recrutement, <span className="text-gradient">définis simplement</span>.
          </span>
        }
        lead={LEAD}
        search={{ placeholder: "Rechercher un terme…", dans: "glossaire", night: true }}
      >
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <p className="font-mono text-[12px] leading-5 text-muted max-sm:w-full">Les plus recherchés&nbsp;:</p>
          {FREQUENTS.flatMap((s) => entries.find((e) => e.slug === s) ?? []).map((e) => (
            <ChipLink key={e.slug} href={`/fr${e.href}`}>{e.term}</ChipLink>
          ))}
        </div>
      </CenteredHero>

      <BarreLettres letters={letters(entries)} />

      <section aria-label="Tous les termes" className="bg-fade-soft pt-8 pb-[100px] lg:pt-12 lg:pb-[150px]">
        <ul className="wrap grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {entries.map((e) => {
            const letter = letterOf(e.term);
            const isFirst = !first.has(letter);
            first.add(letter);
            return (
              <li
                key={e.slug}
                id={isFirst ? `lettre-${letter}` : undefined}
                data-lettre={isFirst ? letter : undefined}
                className="group relative flex min-w-0 scroll-mt-[72px] flex-col rounded-[18px] border border-line bg-white p-[18px] transition-colors hover:border-atlantic lg:min-h-[174px] lg:p-[22px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="min-w-0 text-[18px] leading-[26px] font-semibold lg:text-[19px]">
                    <SmartLink href={`/fr${e.href}`} className="text-text after:absolute after:inset-0 after:rounded-[18px] group-hover:text-atlantic">
                      {e.term}
                    </SmartLink>
                  </h2>
                  <span aria-hidden="true" className={cx("grid size-7 shrink-0 place-items-center rounded-[8px] font-mono text-[12px]", isFirst ? "bg-atlantic text-white" : "bg-soft text-atlantic")}>
                    {letter}
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] leading-[22px] text-muted">{frTypo(e.shortDefinition)}</p>
                <p aria-hidden="true" className="mt-auto pt-3.5 text-[14px] leading-5 font-medium text-atlantic max-lg:hidden">Lire la définition →</p>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaFinal title="Recevez les bons profils, sans trier 100 CV." className="!pt-0" />
    </SiteChrome>
  );
}
