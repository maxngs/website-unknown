// ============================================================
// Gabarit unique des 4 documents légaux (refonte/pages/legal.md ; Figma
// 496:4161, 496:4267, 496:4388, 496:4505 ; mobile 496:4628, 496:4696,
// 496:4768, 496:4842). Aucun mouvement, aucun CTA commercial.
// Le texte vient de content/legal, sans modification : seules les espaces
// insécables de la typographie française sont posées à l'affichage.
// ============================================================
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { contentHref, slugify } from "@/lib/site/contenu";
import { getLegalDoc, LEGAL_NAV, legalPdf, type LegalSlug } from "@/lib/site/legal";
import { ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";
import { frTypo } from "@/lib/site/typo";
import { Breadcrumb } from "../blocks";
import JsonLd from "../JsonLd";
import { remarkTypo, textOf } from "../mag/Rendu";
import SiteChrome from "../SiteChrome";
import { cx, SmartLink } from "../ui";
import SommaireLegal from "./SommaireLegal";

const navItem = (slug: LegalSlug) => LEGAL_NAV.find((d) => d.slug === slug)!;

export function legalMetadata(slug: LegalSlug): Metadata {
  const { title, description } = getLegalDoc(slug);
  return pageMetadata({ title: `${title} | Hiry`, description: frTypo(description), path: navItem(slug).href });
}

const longDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

const components = {
  a: ({ href = "", children }: { href?: string; children?: ReactNode }) => (
    <SmartLink href={contentHref(href)} className="text-atlantic link-underline hover:no-underline">
      {children}
    </SmartLink>
  ),
  h3: ({ children }: { children?: ReactNode }) => (
    <h3 id={slugify(textOf(children))} className="text-[16px] leading-[1.35] font-medium lg:text-[17.5px]">
      {children}
    </h3>
  ),
  h4: ({ children }: { children?: ReactNode }) => (
    <h4 id={slugify(textOf(children))} className="font-medium">
      {children}
    </h4>
  ),
  strong: ({ children }: { children?: ReactNode }) => <strong className="font-medium">{children}</strong>,
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="flex list-none flex-col gap-1.5 [&>li]:relative [&>li]:pl-5 lg:[&>li]:pl-6 [&>li]:before:absolute [&>li]:before:left-2 lg:[&>li]:before:left-2.5 [&>li]:before:content-['•']">
      {children}
    </ul>
  ),
};
/** Mentions légales : le gras du Word n'est pas repris dans la maquette. */
const plainComponents = { ...components, strong: ({ children }: { children?: ReactNode }) => <>{children}</> };

function LegalText({ source, plain }: { source: string; plain?: boolean }) {
  return (
    <MDXRemote
      source={source}
      components={plain ? plainComponents : components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkTypo] } }}
    />
  );
}

const LABEL = "font-mono font-medium uppercase";

/** Bloc repliable mobile : libellé, valeur, signe. */
function MobileMenu({ label, value, sign, children }: { label: string; value: string; sign: "chevron" | "plus"; children: ReactNode }) {
  return (
    <details className="rounded-[12px] bg-soft">
      <summary className="flex items-center gap-2 px-4 py-[13px]">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cx(LABEL, "text-[10.5px] leading-[14px] tracking-[0.06em] text-faint")}>{label}</span>
          <span className="text-[15px] leading-[1.25] font-medium text-text">{value}</span>
        </span>
        <span aria-hidden="true" className="acc-plus text-[18px] leading-none font-medium text-atlantic">
          {sign === "plus" ? "+" : "⌄"}
        </span>
        <span aria-hidden="true" className="acc-minus text-[18px] leading-none font-medium text-atlantic">
          {sign === "plus" ? "−" : "⌃"}
        </span>
      </summary>
      <div className="px-4 pb-3">{children}</div>
    </details>
  );
}

export default async function LegalPage({ slug, params }: { slug: LegalSlug; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  const doc = getLegalDoc(slug);
  const { short, href } = navItem(slug);
  const entries = doc.sections.map((s) => ({ id: s.id, label: frTypo(s.title) }));
  const date = longDate(doc.updated);
  const pdf = legalPdf(slug, doc);

  return (
    <SiteChrome current={href}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: href, name: `${doc.title} | Hiry`, description: doc.description, dateModified: doc.updated }),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: doc.title }], href),
        )}
      />
      <div className="wrap flex gap-12 pt-9 pb-16 lg:pt-16 lg:pb-28 xl:gap-20">
        <aside className="hidden w-[260px] shrink-0 lg:block">
          <div className="sticky top-[92px] max-h-[calc(100vh-108px)] overflow-y-auto xl:top-[119px] xl:max-h-[calc(100vh-135px)]">
            <nav aria-labelledby="legal-documents">
              <p id="legal-documents" className={cx(LABEL, "text-[12px] leading-4 tracking-[0.08em] text-atlantic")}>
                Documents légaux
              </p>
              <ul className="mt-[18px] flex flex-col gap-1.5">
                {LEGAL_NAV.map((d) => (
                  <li key={d.slug}>
                    <NextLink
                      href={d.href}
                      aria-current={d.slug === slug ? "page" : undefined}
                      className={cx(
                        "block rounded-[10px] px-3 py-[9px] text-[15px] leading-[1.35] focus-visible:-outline-offset-2",
                        d.slug === slug ? "bg-sky-pale font-medium text-atlantic" : "text-text hover:text-atlantic",
                      )}
                    >
                      {d.title}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="legal-sommaire" className="mt-5 border-t border-line pt-[26px]">
              <p id="legal-sommaire" className={cx(LABEL, "mb-[3px] text-[12px] leading-4 tracking-[0.08em] text-faint")}>
                Sur cette page
              </p>
              <SommaireLegal entries={entries} />
            </nav>
          </div>
        </aside>

        <article className="max-w-[720px] min-w-0 flex-1 [overflow-wrap:anywhere]">
          <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Légal", plain: true }, { name: short }]} />
          <h1 className="mt-[18px] text-[30px] leading-[1.15] font-medium text-text lg:text-[44px]">{doc.title}</h1>
          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14.5px] leading-[1.25]">
            <p className="text-faint">
              {doc.version ? `Version ${doc.version} — mise à jour du ` : "Mise à jour du "}
              <time dateTime={doc.updated}>{date}</time>
            </p>
            {pdf && (
              <a href={pdf} download className="hit font-medium text-atlantic underline-offset-2 hover:underline">
                Télécharger en PDF<span aria-hidden="true">&nbsp;&nbsp;↓</span>
              </a>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-2.5 lg:hidden">
            <MobileMenu label="Documents légaux" value={doc.title} sign="chevron">
              <ul>
                {LEGAL_NAV.map((d) => (
                  <li key={d.slug}>
                    <NextLink
                      href={d.href}
                      aria-current={d.slug === slug ? "page" : undefined}
                      className={cx("flex min-h-11 items-center text-[15px] leading-[1.35]", d.slug === slug ? "font-medium text-atlantic" : "text-text")}
                    >
                      {d.title}
                    </NextLink>
                  </li>
                ))}
              </ul>
            </MobileMenu>
            <MobileMenu label="Sur cette page" value={`${entries.length} parties`} sign="plus">
              <ol>
                {entries.map((e) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`} className="flex min-h-11 items-center py-1.5 text-[14.5px] leading-[1.4] text-text">
                      {e.label}
                    </a>
                  </li>
                ))}
              </ol>
            </MobileMenu>
          </div>

          {doc.intro && (
            <div className="mt-7 rounded-[16px] bg-sky-pale p-[18px] text-[15px] leading-[1.65] text-text lg:mt-9 lg:px-6 lg:py-[22px] lg:text-[16px]">
              <LegalText source={doc.intro} />
            </div>
          )}

          <div className="mt-7 text-[15px] leading-[1.7] text-text lg:mt-9 lg:text-[16px]">
            {doc.sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                <div className={cx("flex flex-col gap-2.5 pb-[22px] lg:gap-3 lg:pb-7", i > 0 && "border-t border-line pt-[22px] lg:pt-7")}>
                  <h2 id={s.id} className="text-[19px] leading-[1.3] font-medium lg:text-[22px]">
                    {frTypo(s.title)}
                  </h2>
                  <LegalText source={s.body} plain={slug === "mentions-legales"} />
                </div>
                {s.note && (
                  <div className={cx("rounded-[14px] bg-soft p-4 text-[14.5px] leading-[1.45] font-medium lg:px-5 lg:py-[18px] lg:text-[15px]", i < doc.sections.length - 1 && "mb-7")}>
                    <LegalText source={s.note} />
                  </div>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </SiteChrome>
  );
}
