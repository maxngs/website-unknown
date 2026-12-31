// ============================================================
// Résultats de recherche, servis à l'adresse /fr/mag?q=… (réécriture dans
// next.config.ts). Articles, fiches de poste et glossaire. Non indexée.
// ============================================================
import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound, redirect } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import { Breadcrumb, SearchForm } from "@/app/components/site/blocks";
import { cx } from "@/app/components/site/ui";
import { ROUTES } from "@/lib/site/navigation";
import { isDans, search, type Dans } from "@/lib/site/recherche";
import { pageMetadata } from "@/lib/site/seo";
import { MAG_SILOS } from "@/lib/site/mag";
import { frTypo } from "@/lib/site/typo";

export const metadata: Metadata = pageMetadata({
  title: "Recherche | Hiry",
  description: "Rechercher un article, une fiche de poste ou un terme du glossaire.",
  path: ROUTES.mag,
  noindex: true,
});

const FILTERS: { dans?: Dans; name: string }[] = [
  { name: "Tous" },
  ...MAG_SILOS.map((s) => ({ dans: s.slug, name: s.name })),
  { dans: "fiches", name: "Fiches de poste" },
  { dans: "glossaire", name: "Glossaire" },
];

const TONES: Record<Dans, string> = {
  entreprises: "bg-accent text-atlantic",
  candidats: "bg-lilac text-violet",
  etudes: "bg-soft text-text",
  fiches: "bg-warm-bg text-warm",
  glossaire: "bg-positive-bg text-positive",
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function RecherchePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  const sp = await searchParams;
  const q = (one(sp.q) ?? "").trim().slice(0, 120);
  if (!q) redirect(ROUTES.mag);
  const raw = one(sp.dans);
  const dans = isDans(raw) ? raw : undefined;

  const all = search(q);
  const results = dans ? all.filter((d) => d.dans === dans) : all;
  const n = results.length;
  const href = (d?: Dans) => `${ROUTES.mag}?q=${encodeURIComponent(q)}${d ? `&dans=${d}` : ""}`;

  return (
    <SiteChrome current={ROUTES.mag}>
      <div className="wrap min-h-[60vh] pt-5 pb-16 lg:pt-6 lg:pb-[120px]">
        <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Mag", href: ROUTES.mag }, { name: "Recherche" }]} />
        <h1 className="mt-8 text-[30px] leading-[1.15] font-semibold tracking-[-0.02em] [overflow-wrap:anywhere] lg:mt-12 lg:text-[46px]">
          {n > 0 ? "Résultats pour" : "Aucun résultat pour"} «&nbsp;{q}&nbsp;»
        </h1>
        <SearchForm size="lg" dans={dans} defaultValue={q} className="mt-6 max-w-[640px]" />
        <nav aria-label="Filtrer les résultats" className="mt-5">
          <ul className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count = f.dans ? all.filter((d) => d.dans === f.dans).length : all.length;
              if (f.dans && !count && f.dans !== dans) return null;
              const on = f.dans === dans;
              return (
                <li key={f.name}>
                  <NextLink
                    href={href(f.dans)}
                    aria-current={on ? "true" : undefined}
                    className={cx(
                      "hit inline-flex gap-1.5 rounded-pill border px-3.5 py-1.5 text-[14px] leading-5 font-medium",
                      on ? "border-text bg-text text-white" : "border-line bg-white text-text hover:border-atlantic",
                    )}
                  >
                    {f.name} <span className={on ? "text-white/80" : "text-muted"}>{count}</span>
                  </NextLink>
                </li>
              );
            })}
          </ul>
        </nav>
        {n > 0 ? (
          <ul className="mt-8 max-w-[860px] border-t border-line lg:mt-10">
            {results.map((d) => (
              <li key={d.href} className="group relative border-b border-line py-5 lg:py-6">
                <span className={cx("inline-flex rounded-pill px-2 py-0.5 font-mono text-[10px] leading-4 tracking-[0.06em] uppercase", TONES[d.dans])}>{d.tag}</span>
                <h2 className="mt-2 text-[18px] leading-[1.35] font-semibold lg:text-[20px]">
                  <NextLink href={d.href} className="after:absolute after:inset-0 group-hover:text-atlantic">
                    {frTypo(d.title)}
                  </NextLink>
                </h2>
                <p className="mt-1.5 text-[15.5px] leading-6 text-muted">{frTypo(d.excerpt)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-[17px] leading-7 text-muted">
            Essayez un autre mot, ou parcourez{" "}
            <NextLink href={ROUTES.mag} className="text-atlantic link-underline">le Mag</NextLink>,{" "}
            <NextLink href={ROUTES.recruter} className="text-atlantic link-underline">les fiches de poste</NextLink> et{" "}
            <NextLink href={ROUTES.glossaire} className="text-atlantic link-underline">le glossaire</NextLink>.
          </p>
        )}
      </div>
    </SiteChrome>
  );
}
