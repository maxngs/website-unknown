// ============================================================
// Rubrique du Mag (refonte/pages/mag-silo.md ; Figma 496:5097, 496:5960).
// Partagée par /mag/<silo> et /mag/<silo>/page/<n>.
// ============================================================
import NextLink from "next/link";
import SiteChrome from "../SiteChrome";
import JsonLd from "../JsonLd";
import { CtaFinal } from "../blocks";
import { ROUTES } from "@/lib/site/navigation";
import { PAGE_SIZE, pageHref, postTheme, siloPages, THEME_ORDER, type MagSiloInfo } from "@/lib/site/mag";
import { breadcrumbLd, graph, itemListLd, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";
import { BandeauFiches, CenteredHero, CtaMag, Encart } from "./Blocs";
import { ArticleCard, Une } from "./Cartes";
import ListeArticles from "./ListeArticles";

const pageTitle = (silo: MagSiloInfo, n: number) => (n === 1 ? silo.title : silo.title.replace(" | Hiry", `, page ${n} | Hiry`));

/** Une description par page : les pages 2 et suivantes portent leur numéro. */
const pageDescription = (silo: MagSiloInfo, n: number) => (n === 1 ? silo.description : `${silo.description} Page ${n}.`);

export const siloMetadata = (silo: MagSiloInfo, n: number) =>
  pageMetadata({ title: pageTitle(silo, n), description: pageDescription(silo, n), path: pageHref(silo, n) });

export default function SiloPage({ silo, n }: { silo: MagSiloInfo; n: number }) {
  const { une, list, pages } = siloPages(silo.slug);
  const path = pageHref(silo, n);
  const start = (n - 1) * PAGE_SIZE;
  const inPage = (i: number) => i >= start && i < start + PAGE_SIZE;
  const listed = [...(n === 1 ? une : []), ...list.filter((_, i) => inPage(i))];
  // Un filtre porte sur toute la rubrique, articles à la une compris.
  const cards = [...list, ...une];
  const themes = THEME_ORDER.filter((t) => cards.some((p) => postTheme(p) === t));

  return (
    <SiteChrome current={silo.href}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path, name: pageTitle(silo, n), description: pageDescription(silo, n), type: "CollectionPage" }),
          itemListLd(`Articles ${silo.name}`, listed.map((p) => ({ name: p.title, path: `/fr${p.href}` }))),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Mag", path: ROUTES.mag }, { name: silo.name }], path),
        )}
      />
      <CenteredHero
        crumbs={[{ name: "Accueil", href: ROUTES.home }, { name: "Mag", href: ROUTES.mag }, { name: silo.name }]}
        crumbsLeft
        eyebrow={`Le Mag · ${silo.name}`}
        title={
          <>
            {silo.h1[0]} <span className="text-gradient">{silo.h1[1]}</span>
          </>
        }
        lead={silo.lead}
        search={{ placeholder: `Rechercher dans les articles ${silo.name}…`, dans: silo.slug }}
      />

      {n === 1 && <Une posts={une} title={`À la une · ${silo.name}`} theme />}

      <section className={n === 1 ? "wrap pt-16 lg:pt-[120px]" : "wrap relative z-[1]"} aria-labelledby="tous-titre">
        <ListeArticles
          groups={themes}
          headline={
            <div className="lg:w-full">
              <p className="t-eyebrow text-atlantic">Tous les articles</p>
              <h2 id="tous-titre" className="mt-3 text-[29px] leading-9 font-semibold tracking-[-0.015em] lg:text-[42px] lg:leading-[50px]">
                Tous les articles {silo.name}.
              </h2>
            </div>
          }
          items={cards.map((p, i) => ({
            key: p.slug,
            group: postTheme(p),
            shown: i < list.length && inPage(i),
            node: <ArticleCard post={p} theme />,
          }))}
        >
          <Encart silo={silo} />
          {pages > 1 && (
            <nav aria-label="Pages" className="mt-7 flex justify-center gap-2 lg:mt-8">
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <NextLink
                  key={p}
                  href={pageHref(silo, p)}
                  aria-label={`Page ${p}`}
                  aria-current={p === n ? "page" : undefined}
                  className={`hit grid size-10 place-items-center rounded-full border text-[14.5px] font-medium ${p === n ? "border-atlantic bg-atlantic text-white" : "border-line text-atlantic hover:border-atlantic"}`}
                >
                  {p}
                </NextLink>
              ))}
              {n < pages && (
                <NextLink href={pageHref(silo, n + 1)} aria-label="Page suivante" className="hit grid h-10 place-items-center rounded-pill border border-line px-4 text-atlantic hover:border-atlantic">
                  <span aria-hidden="true">→</span>
                </NextLink>
              )}
            </nav>
          )}
        </ListeArticles>
      </section>

      {silo.slug === "candidats" ? (
        <CtaMag candidat />
      ) : (
        <>
          <BandeauFiches className="pt-16 lg:pt-[110px]" />
          <CtaFinal />
        </>
      )}
    </SiteChrome>
  );
}
