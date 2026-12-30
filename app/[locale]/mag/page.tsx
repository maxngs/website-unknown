// ============================================================
// Le Mag, accueil (refonte/pages/mag.md ; Figma 330:590, 330:1875).
// La recherche (/fr/mag?q=…) est servie par mag/recherche (réécriture dans
// next.config.ts) : cette page reste statique.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal } from "@/app/components/site/blocks";
import { SmartLink } from "@/app/components/site/ui";
import { BandeauFiches, CarteGlossaire, CenteredHero, ChipLink } from "@/app/components/site/mag/Blocs";
import { ArticleCard, siloGradient, Une } from "@/app/components/site/mag/Cartes";
import ListeArticles from "@/app/components/site/mag/ListeArticles";
import { ROUTES } from "@/lib/site/navigation";
import { MAG_LEAD, MAG_SILOS, magPosts, pickUne } from "@/lib/site/mag";
import { breadcrumbLd, graph, itemListLd, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Le Mag de Hiry\u00a0: tout pour recruter les bons profils";
const LEAD = MAG_LEAD;

export const metadata: Metadata = pageMetadata({ title: TITLE, description: LEAD, path: ROUTES.mag });

const DOTS = { entreprises: "bg-atlantic", candidats: "bg-violet", etudes: "bg-text" };

export default async function MagPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  const posts = magPosts();
  const une = pickUne("accueil", posts);
  const list = posts.filter((p) => !une.includes(p));

  return (
    <SiteChrome current={ROUTES.mag}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.mag, name: TITLE, description: LEAD, type: "CollectionPage" }),
          itemListLd("Articles du Mag", posts.map((p) => ({ name: p.title, path: `/fr${p.href}` }))),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Mag" }], ROUTES.mag),
        )}
      />
      <CenteredHero
        crumbs={[{ name: "Accueil", href: ROUTES.home }, { name: "Mag" }]}
        crumbsLeft
        eyebrow="Le Mag de Hiry"
        title={
          <span className="mx-auto block max-w-[860px]">
            Tout pour recruter <span className="text-gradient">les bons profils.</span>
          </span>
        }
        lead={LEAD}
        search={{ placeholder: "Rechercher un article, un métier, un terme…" }}
      >
        <ul aria-label="Rubriques" className="mt-4 flex flex-wrap justify-center gap-2.5">
          {MAG_SILOS.map((s) => (
            <li key={s.slug}>
              <ChipLink href={s.href} dot={DOTS[s.slug]}>
                {s.name}
              </ChipLink>
            </li>
          ))}
        </ul>
      </CenteredHero>

      <Une posts={une} title="À la une" />

      <section className="mt-16 bg-fade-soft py-[100px] lg:mt-10 lg:py-[150px]" aria-labelledby="rubriques-titre">
        <div className="wrap">
          <div className="e" data-t=".95,.7">
            <p className="t-eyebrow text-atlantic">Les rubriques</p>
            <h2 id="rubriques-titre" className="mt-3 text-[29px] leading-9 font-semibold tracking-[-0.015em] lg:text-[42px] lg:leading-[50px]">
              Un Mag, {MAG_SILOS.length} rubriques.
            </h2>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 max-[339px]:grid-cols-1 lg:mt-9 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-6">
            {MAG_SILOS.map((s) => (
              <li key={s.slug} className="e group relative flex min-w-0 flex-col rounded-[22px] border border-line bg-white p-4 transition-colors hover:border-atlantic lg:p-6" data-t=".95,.7">
                <span aria-hidden="true" className={`size-[34px] rounded-[10px] lg:size-11 lg:rounded-[12px] ${siloGradient(s.slug)}`} />
                <h3 className="mt-3 text-[17px] leading-6 font-semibold text-text lg:text-[21px] lg:leading-7">{s.name}</h3>
                <p className="mt-1.5 text-[14px] leading-5 text-muted lg:hidden">{s.card.short}</p>
                <p className="mt-2 text-[15.5px] leading-6 text-muted max-lg:hidden">{s.card.text}</p>
                <p className="mt-2 mb-3 font-mono text-[11px] leading-4 text-faint max-lg:hidden">{s.card.note}</p>
                <SmartLink
                  href={s.href}
                  className={`mt-auto pt-2 text-[14.5px] leading-6 font-medium after:absolute after:inset-0 after:rounded-[22px] group-hover:underline lg:text-[15.5px] ${s.slug === "candidats" ? "text-violet" : "text-atlantic"}`}
                >
                  Explorer <span className="sr-only">la rubrique {s.name}</span>
                  <span aria-hidden="true">→</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="derniers-titre">
        <ListeArticles
          groups={MAG_SILOS.map((s) => s.name)}
          more="Voir tous les articles"
          headline={
            <div>
              <p className="t-eyebrow text-atlantic">Derniers articles</p>
              <h2 id="derniers-titre" className="mt-3 text-[29px] leading-9 font-semibold tracking-[-0.015em] lg:text-[42px] lg:leading-[50px]">
                Les derniers articles.
              </h2>
            </div>
          }
          items={list.map((p, i) => ({
            key: p.slug,
            group: MAG_SILOS.find((s) => s.slug === p.silo)?.name ?? null,
            shown: i < 6,
            node: <ArticleCard post={p} />,
          }))}
        />
      </section>

      <BandeauFiches className="pt-16 lg:pt-[120px]" />
      <CarteGlossaire className="pt-6 lg:pt-8" />
      <CtaFinal />
    </SiteChrome>
  );
}
