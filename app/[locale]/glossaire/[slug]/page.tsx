// ============================================================
// Terme du glossaire (refonte/pages/glossaire.md ; Figma 362:343, 362:851).
// Un bloc sans donnée dans le fichier n'est pas affiché.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Breadcrumb, CtaFinal } from "@/app/components/site/blocks";
import { Halos } from "@/app/components/site/produit/ui";
import { Button, cx, Halo, SmartLink } from "@/app/components/site/ui";
import { Regle } from "@/app/components/site/fiches/Blocs";
import { AuthorPhoto } from "@/app/components/site/mag/Blocs";
import { Body, Inline, Md, MONO } from "@/app/components/site/mag/Rendu";
import { getAllGlossaryEntries, getGlossaryEntry } from "@/lib/glossaire";
import { dateCourte, splitSections, takeLastLink, takeList } from "@/lib/site/contenu";
import { articlesFor, letterOf, produit } from "@/lib/site/glossaire";
import { getMagSilo, signature } from "@/lib/site/mag";
import { ROUTES } from "@/lib/site/navigation";
import { absoluteUrl, breadcrumbLd, graph, ORGANIZATION_ID, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";
import { frTypo } from "@/lib/site/typo";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const generateStaticParams = () => getAllGlossaryEntries().map((e) => ({ locale: "fr", slug: e.slug }));

const seoTitle = (term: string) => `${term}\u00a0: définition | Hiry`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getGlossaryEntry((await params).slug);
  if (!entry) return {};
  return pageMetadata({ title: seoTitle(entry.term), description: entry.description, path: `/fr${entry.href}` });
}

const LOI = /^Que dit (la CNIL|la loi)/;
const H2 = "text-[26px] leading-8 font-semibold tracking-[-0.01em] text-text lg:text-[32px] lg:leading-10";

export default async function TermePage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "fr") notFound();
  const entry = getGlossaryEntry(slug);
  if (!entry) notFound();

  const all = getAllGlossaryEntries();
  const index = all.findIndex((e) => e.slug === slug);
  const voisin = all[index - 1] ?? all[index + 1];
  const path = `/fr${entry.href}`;
  const { intro, sections } = splitSections(entry.content);
  const special = /^(Un exemple|Avec Hiry|Sources)$/;
  const explications = sections.filter((s) => !special.test(s.title) && !LOI.test(s.title));
  const loi = sections.find((s) => LOI.test(s.title));
  const exemple = takeList(sections.find((s) => s.title === "Un exemple")?.body ?? "");
  const hiry = takeLastLink(sections.find((s) => s.title === "Avec Hiry")?.body ?? "");
  const sources = sections.find((s) => s.title === "Sources")?.body;
  const page = produit(entry.hiryHref);
  const { name } = signature(entry);
  const lies = entry.seeAlso.flatMap((s) => all.find((e) => e.slug === s) ?? []);
  const articles = articlesFor(slug);
  const words = entry.term.split(" ");
  const last = words.pop();

  const enBref = [
    ...(entry.aliases.length ? [{ label: "Aussi appelé", value: entry.aliases.join(", ").replace(/^./, (c) => c.toUpperCase()) }] : []),
    ...(entry.category ? [{ label: "Catégorie", value: entry.category }] : []),
    ...(page && entry.hiryHref ? [{ label: "Fonctionnalité Hiry", value: page.name, href: entry.hiryHref }] : []),
  ];

  return (
    <SiteChrome current={ROUTES.glossaire}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path, name: seoTitle(entry.term), description: entry.description, dateModified: entry.updated }),
          {
            "@type": "DefinedTerm",
            "@id": `${absoluteUrl(path)}#term`,
            name: entry.term,
            ...(entry.aliases.length ? { alternateName: entry.aliases } : {}),
            description: entry.shortDefinition,
            url: absoluteUrl(path),
            inLanguage: "fr-FR",
            inDefinedTermSet: { "@type": "DefinedTermSet", "@id": `${absoluteUrl(ROUTES.glossaire)}#termset`, name: "Glossaire du recrutement", url: absoluteUrl(ROUTES.glossaire), publisher: { "@id": ORGANIZATION_ID } },
          },
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Glossaire", path: ROUTES.glossaire }, { name: entry.term }], path),
        )}
      />

      <article className="relative pt-5 lg:pt-14">
        <Halos>
          <Halo color="sky" size={520} className="top-[120px] left-[-360px] lg:top-[60px] lg:left-[calc(50%-900px)]" />
          <Halo color="peach" size={520} className="top-[-60px] left-[60%] lg:top-[-20px] lg:left-[calc(50%+320px)]" />
        </Halos>
        <div className="wrap relative z-[1] grid gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[760px_376px]">
          <header className="min-w-0">
            <Breadcrumb
              items={[
                { name: "Accueil", href: ROUTES.home },
                { name: "Glossaire", href: ROUTES.glossaire },
                { name: letterOf(entry.term), href: `${ROUTES.glossaire}#lettre-${letterOf(entry.term)}` },
                { name: entry.term },
              ]}
            />
            <p className={cx(MONO, "mt-4 w-fit rounded-pill bg-positive-bg px-3 py-1.5 text-positive")}>Glossaire{entry.category && ` · ${entry.category}`}</p>
            <h1 className="mt-3 text-[40px] leading-[1.06] font-semibold tracking-[-0.03em] text-text [overflow-wrap:anywhere] max-[359px]:text-[34px] lg:mt-4 lg:text-[64px]">
              {words.length > 0 && `${words.join(" ")} `}
              <span className="text-gradient">{last}</span>
            </h1>
            <div className="relative mt-5 rounded-[20px] border border-line bg-white px-5 py-5 lg:mt-6 lg:px-7 lg:py-6">
              <span aria-hidden="true" className="absolute inset-y-5 left-[-1px] w-1 bg-positive lg:inset-y-6" />
              <p className={cx(MONO, "text-positive")}>Définition</p>
              <p className="mt-2 text-[18px] leading-[1.45] font-semibold text-text lg:text-[21px] lg:leading-[30px]">{frTypo(entry.shortDefinition)}</p>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <AuthorPhoto slug={entry.authorSlug} size={36} />
              <p className="font-mono text-[12px] leading-[18px] text-faint">
                {name}
                {entry.updated && (
                  <>
                    {" "}· Mis à jour le <time dateTime={entry.updated}>{dateCourte(entry.updated)}</time>
                  </>
                )}{" "}
                · {entry.readingTimeMin}&nbsp;min de lecture
              </p>
            </div>
          </header>

          {enBref.length > 0 && (
            <aside aria-labelledby="en-bref" className="self-start rounded-[24px] border border-line bg-white p-5 max-lg:border-0 max-lg:bg-soft lg:p-[26px] lg:shadow-[0_20px_48px_rgb(15_46_77/0.08)]">
              <h2 id="en-bref" className={cx(MONO, "text-atlantic")}>En bref</h2>
              <dl className="mt-3">
                {enBref.map((l) => (
                  <div key={l.label} className="border-t border-line py-3 last:pb-0 max-lg:first:border-t-0 max-lg:first:pt-0">
                    <dt className="font-mono text-[11px] leading-4 text-muted">{l.label}</dt>
                    <dd className="mt-1 text-[16px] leading-6 text-text">
                      {l.href ? <SmartLink href={l.href} className="hit text-atlantic hover:underline">{l.value}</SmartLink> : l.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}

          <div className="min-w-0 pt-6 text-[16.5px] leading-[27px] text-text [overflow-wrap:anywhere] lg:row-span-2 lg:pt-14">
            {intro && <div className="mb-8"><Body source={intro} /></div>}
            <h2 className={H2}>Explication</h2>
            <div className="mt-5">
              {explications.map((s, i) => (
                <section key={s.id} aria-labelledby={s.id} className="border-t border-line py-5 lg:flex lg:gap-4 lg:py-6">
                  <p aria-hidden="true" className="font-mono text-[12px] leading-6 text-positive lg:w-6 lg:shrink-0">{String(i + 1).padStart(2, "0")}</p>
                  <div className="min-w-0">
                    <h3 id={s.id} className="mb-1.5 text-[19px] leading-[26px] font-semibold lg:text-[20px]">{frTypo(s.title)}</h3>
                    <Body source={s.body} />
                  </div>
                </section>
              ))}
            </div>
            {loi && (
              <section aria-labelledby={loi.id} className="mt-3 rounded-[20px] bg-accent p-5 lg:flex lg:gap-4 lg:p-6">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-white text-[20px] font-semibold text-atlantic max-lg:mb-3">§</span>
                <div className="min-w-0">
                  <h3 id={loi.id} className="mb-1 text-[18px] leading-7 font-semibold text-atlantic">{frTypo(loi.title)}</h3>
                  <Body source={loi.body} />
                </div>
              </section>
            )}
            {exemple && (
              <section aria-labelledby="exemple" className="mt-10 lg:mt-12">
                <h2 id="exemple" className={H2}>Exemple</h2>
                {exemple.before && <div className="mt-4"><Md source={exemple.before} /></div>}
                <ol className="mt-5 grid overflow-hidden rounded-[20px] border border-line md:grid-cols-3">
                  {exemple.items.map((t, i) => {
                    const end = i === exemple.items.length - 1;
                    return (
                      <li key={i} className={cx("border-line p-5 lg:p-[22px]", i > 0 && "max-md:border-t md:border-l", end && "bg-positive-bg")}>
                        <Regle filled={1} className={cx("max-w-[70px] max-md:hidden", end ? "text-positive" : "text-text")} />
                        <p aria-hidden="true" className={cx("font-mono text-[11px] leading-4 md:mt-2.5", end ? "text-positive" : "text-muted")}>0{i + 1}</p>
                        <p className="mt-2 text-[16px] leading-[23px] font-medium"><Inline text={t} /></p>
                      </li>
                    );
                  })}
                </ol>
                {exemple.after && <div className="mt-4"><Md source={exemple.after} /></div>}
              </section>
            )}
            {hiry.text && (
              <aside aria-labelledby="avec-hiry" className="on-night mt-5 rounded-[20px] bg-[#0b2433] p-5 text-white lg:p-7">
                <h2 id="avec-hiry" className={cx(MONO, "text-sky")}>Avec Hiry</h2>
                <p className="mt-2.5 text-[17px] leading-[1.45] font-medium lg:text-[19px] lg:leading-[27px] [&_a]:!text-sky"><Inline text={hiry.text} /></p>
                {(page || hiry.link) && (
                  <SmartLink href={page && entry.hiryHref ? entry.hiryHref : hiry.link!.href} className="hit mt-3 inline-block text-[15px] leading-6 font-medium text-sky hover:underline">
                    {page ? page.cta : hiry.link!.label} <span aria-hidden="true">→</span>
                  </SmartLink>
                )}
              </aside>
            )}
            {sources && (
              <section aria-labelledby="sources" className="mt-10 lg:mt-12">
                <h2 id="sources" className="text-[21px] leading-7 font-semibold">Sources</h2>
                <div className="mt-2.5 text-[15px] leading-6"><Md source={sources} /></div>
              </section>
            )}
          </div>

          <div className="lg:pt-14">
            <div className="flex flex-col gap-4 lg:sticky lg:top-[110px]">
              {lies.length > 0 && (
                <section aria-labelledby="termes-lies" className="rounded-[20px] bg-soft p-5 lg:p-[22px]">
                  <h2 id="termes-lies" className={cx(MONO, "text-muted")}>Termes liés</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {lies.map((e) => (
                      <li key={e.slug}>
                        <SmartLink href={`/fr${e.href}`} className="hit inline-flex rounded-pill bg-white px-3 py-1.5 text-[14px] leading-5 font-medium text-atlantic hover:bg-accent">{e.term}</SmartLink>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {articles.length > 0 && (
                <section aria-labelledby="dans-le-mag" className="rounded-[20px] border border-line bg-white p-5 lg:p-[22px]">
                  <h2 id="dans-le-mag" className={cx(MONO, "text-muted")}>Dans le Mag</h2>
                  <ul className="mt-2">
                    {articles.map((p) => (
                      <li key={p.slug} className="border-t border-line py-3 first:border-t-0 last:pb-0">
                        <p className={cx("font-mono text-[10px] leading-4 tracking-[0.05em] uppercase", p.silo === "candidats" ? "text-violet" : "text-atlantic")}>{getMagSilo(p.silo)?.name}</p>
                        <SmartLink href={`/fr${p.href}`} className="mt-0.5 block text-[15.5px] leading-[21px] font-semibold text-text hover:text-atlantic">{frTypo(p.title)}</SmartLink>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <aside aria-label="Hiry" className="on-night rounded-[20px] bg-[#0b2433] p-5 text-white max-lg:hidden">
                <p className="font-mono text-[10.5px] leading-4 tracking-[0.06em] text-sky uppercase">Hiry, l&apos;ATS IA-native</p>
                <p className="mt-2 text-[17px] leading-[1.35] font-semibold">Recevez d&apos;abord les profils compatibles, avec un score expliqué.</p>
                <Button href={ROUTES.demo} variant="night" className="mt-3.5 !min-h-11 !px-5 !py-2.5 !text-[14px]">Réserver une démo</Button>
              </aside>
            </div>
          </div>
        </div>

        <nav aria-label="Autres termes" className="wrap mt-8 grid grid-cols-2 gap-2.5 lg:mt-16 lg:gap-4">
          {voisin && (
            <SmartLink href={`/fr${voisin.href}`} className="rounded-[18px] border border-line bg-white p-4 transition-colors hover:border-atlantic lg:px-6 lg:py-5">
              <span className={cx(MONO, "block text-faint")}>
                <span aria-hidden="true">← </span>
                <span className="max-sm:hidden">Terme </span>
                {all[index - 1] ? "précédent" : "suivant"}
              </span>
              <span className="mt-1 block text-[17px] leading-6 font-semibold text-text lg:text-[19px]">{voisin.term}</span>
            </SmartLink>
          )}
          <SmartLink href={ROUTES.glossaire} className="rounded-[18px] border border-line bg-white p-4 text-right transition-colors hover:border-atlantic lg:px-6 lg:py-5">
            <span className={cx(MONO, "block text-faint")}>Glossaire <span aria-hidden="true">→</span></span>
            <span className="mt-1 block text-[17px] leading-6 font-semibold text-text lg:text-[19px]">
              <span className="max-sm:hidden">Tous les termes de A à Z</span>
              <span className="sm:hidden">De A à Z</span>
            </span>
          </SmartLink>
        </nav>
      </article>

      <CtaFinal title="Recevez les bons profils, sans trier 100 CV." />
    </SiteChrome>
  );
}
