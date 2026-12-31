// ============================================================
// Fiche de poste d'un métier (refonte/pages/fiche-de-poste.md ;
// Figma 351:3366, 351:4314). Tous les textes viennent du fichier MDX.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Breadcrumb, CtaFinal } from "@/app/components/site/blocks";
import { Halos } from "@/app/components/site/produit/ui";
import { Button, cx, Halo, SmartLink } from "@/app/components/site/ui";
import { Competences, DocumentModele, ModeleComplet, Questions, Regle } from "@/app/components/site/fiches/Blocs";
import { AuthorPhoto } from "@/app/components/site/mag/Blocs";
import { Body, FaqList, H2, HiryBlock, Inline, Md, MONO, READING } from "@/app/components/site/mag/Rendu";
import Sommaire from "@/app/components/site/mag/Sommaire";
import { dateCourte, plain, splitHiry, takeCode, takeList, takeTable, type Section } from "@/lib/site/contenu";
import { bmoFigures, getFiche, getFiches, type Fiche } from "@/lib/site/fiches";
import { signature } from "@/lib/site/mag";
import { ROUTES } from "@/lib/site/navigation";
import { articleLd, breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, websiteLd } from "@/lib/site/seo";
import { frTypo } from "@/lib/site/typo";

type Props = { params: Promise<{ locale: string; metier: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getFiches().map((f) => ({ locale: "fr", metier: f.metier }));

/** « Assistant RH » → « assistant RH » */
const lower = (name: string) => name.charAt(0).toLowerCase() + name.slice(1);
const seoTitle = (f: Fiche) => `Fiche de poste ${lower(f.name)}\u00a0: modèle et questions`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const fiche = getFiche((await params).metier);
  if (!fiche) return {};
  return pageMetadata({ title: seoTitle(fiche), description: fiche.post.description, path: fiche.href, ogType: "article" });
}

/** Chaque partie est reconnue à son contenu ; à défaut, elle s'affiche comme un texte. */
function Partie({ fiche, section }: { fiche: Fiche; section: Section }) {
  const { title, body } = section;
  const code = takeCode(body);
  if (code)
    return (
      <>
        {code.before && <Md source={code.before} />}
        <ModeleComplet fiche={fiche} />
        {code.after && <div className="mt-5"><Md source={code.after} /></div>}
      </>
    );
  const table = takeTable(body);
  if (table && /questions d'entretien/.test(title))
    return (
      <>
        {table.before && <Md source={table.before} />}
        <Questions head={table.head} rows={table.rows} />
        {table.after && <div className="mt-5"><Body source={table.after} /></div>}
      </>
    );
  if (table && table.head[0] === "Type" && table.head.length === 3)
    return (
      <>
        {table.before && <Md source={table.before} />}
        <Competences table={table} />
        {table.after && <div className="mt-5"><Body source={table.after} /></div>}
      </>
    );
  if (/^Combien gagne/.test(title))
    return (
      <div className="flex gap-4 rounded-[20px] bg-warm-bg p-5 max-sm:flex-col max-sm:gap-1 lg:p-6 [&_table]:bg-white">
        <span aria-hidden="true" className="text-[26px] leading-8 font-semibold text-warm">€</span>
        <div className="min-w-0 flex-1"><Body source={body} /></div>
      </div>
    );
  if (/ne dit pas/.test(title)) {
    const blocks = splitHiry(body);
    const list = blocks[0]?.type === "md" ? takeList(blocks[0].source) : null;
    const hiry = blocks.find((b) => b.type === "hiry");
    if (list)
      return (
        <>
          {list.before && <Md source={list.before} />}
          <ol className="mt-5 grid gap-3 md:grid-cols-3 md:gap-4">
            {list.items.map((item, i) => {
              const m = item.match(/^\*\*(.+?)\*\*\s*:\s*(.*)$/);
              return (
                <li key={i} className="rounded-[18px] bg-soft p-5">
                  <p aria-hidden="true" className="font-mono text-[12px] leading-4 text-atlantic">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-2.5 text-[17px] leading-[1.35] font-semibold"><Inline text={m ? m[1] : item} /></p>
                  {m && <p className="mt-2 text-[15px] leading-[1.55] text-slate"><Inline text={m[2].charAt(0).toUpperCase() + m[2].slice(1)} /></p>}
                </li>
              );
            })}
          </ol>
          {list.after && <div className="mt-5"><Md source={list.after} /></div>}
          {hiry && <HiryBlock source={hiry.source} />}
        </>
      );
  }
  return <Body source={body} />;
}

export default async function FichePage({ params }: Props) {
  const { locale, metier } = await params;
  const fiche = getFiche(metier);
  if (locale !== "fr" || !fiche) notFound();

  const { post, parts, famille } = fiche;
  const { name, role, author } = signature(post);
  const h1 = post.title.match(/^(Fiche de poste )(.+?)( ?:.*)$/);
  const chiffres = parts.sections.find((s) => /en chiffres/.test(s.title));
  const bmo = chiffres && bmoFigures(chiffres.body);
  const proches = getFiches().filter((f) => f.metier !== fiche.metier);
  const entries = [
    ...parts.sections.map((s) => ({ id: s.id, label: frTypo(s.title) })),
    ...(post.faq?.length ? [{ id: "questions-frequentes", label: "Questions fréquentes" }] : []),
    ...(parts.sources ? [{ id: "sources", label: "Sources" }] : []),
  ];

  return (
    <SiteChrome current={ROUTES.recruter}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          articleLd({
            path: fiche.href,
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.dateModified,
            image: post.image,
            author: author && role ? { name, jobTitle: role, sameAs: author.linkedin } : null,
          }),
          ...(post.faq?.length ? [faqLd(post.faq.map((q) => ({ question: q.question, answer: plain(q.answer) })))] : []),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Recruter", path: ROUTES.recruter }, { name: fiche.name }], fiche.href),
        )}
      />

      <article>
        <header className="relative pt-5 lg:pt-14">
          <Halos>
            <Halo color="sky" size={560} className="top-[80px] left-[-380px] lg:top-[-40px] lg:left-[calc(50%-900px)]" />
            <Halo color="peach" size={560} className="top-[260px] left-[55%] lg:top-[40px] lg:left-[calc(50%+260px)]" />
          </Halos>
          <div className="wrap relative z-[1] grid gap-7 xl:grid-cols-[660px_440px] xl:justify-between">
            <div className="min-w-0">
              <Breadcrumb
                items={[
                  { name: "Accueil", href: ROUTES.home },
                  { name: "Recruter", href: ROUTES.recruter },
                  ...(famille ? [{ name: famille.name, href: `${ROUTES.recruter}#${famille.id}`, wide: true }] : []),
                  { name: fiche.name },
                ]}
              />
              <p className={cx(MONO, "mt-4 w-fit rounded-pill bg-accent px-3 py-1.5 text-atlantic")}>
                Fiche de poste{famille && ` · ${famille.name}`}
              </p>
              <h1 className="mt-4 text-[31px] leading-[34px] font-semibold tracking-[-0.025em] text-text lg:text-[50px] lg:leading-[54px]">
                {h1 ? (
                  <>
                    {h1[1]}
                    <span className="text-gradient">{h1[2]}</span>
                    {frTypo(h1[3])}
                  </>
                ) : (
                  frTypo(post.title)
                )}
              </h1>
              {parts.lead && (
                <p className="mt-4 max-w-[640px] text-[16.5px] leading-[1.55] font-medium text-[#293845] lg:mt-5 lg:text-[18px] lg:leading-[29px]">
                  <Inline text={parts.lead} />
                </p>
              )}
              <div className="mt-5 flex items-center gap-3">
                <AuthorPhoto slug={author?.slug} size={40} />
                <div>
                  <p className="text-[15px] leading-5 font-semibold text-text">{name}</p>
                  <p className="font-mono text-[11.5px] leading-[18px] text-faint">
                    Mise à jour le <time dateTime={post.dateModified}>{dateCourte(post.dateModified)}</time> · {post.readingTimeMin}&nbsp;min de lecture
                  </p>
                </div>
              </div>
            </div>
            <div className="min-w-0 max-xl:max-w-[560px]">
              <DocumentModele fiche={fiche} />
            </div>
          </div>
        </header>

        {bmo && (
          <section className="wrap relative z-[1] pt-9 lg:pt-20" aria-label="Le métier en chiffres">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
              <p className={cx(MONO, "text-muted")}>Le recrutement en chiffres · tous métiers confondus</p>
              {bmo.source && (
                <a href={bmo.source} target="_blank" rel="noopener noreferrer" className="hit text-[14px] leading-5 font-medium text-atlantic hover:underline">
                  Source&nbsp;: enquête BMO {bmo.year}, France Travail<span className="sr-only"> (nouvel onglet)</span> <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
            <ul className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:gap-5">
              <li className="rounded-[20px] bg-soft p-5 text-atlantic lg:p-6">
                <p className="text-[30px] leading-9 font-semibold tracking-[-0.02em] lg:text-[44px] lg:leading-[52px]">{bmo.millions}&nbsp;millions</p>
                <p className="mt-1.5 text-[16px] leading-6 font-medium text-text">de projets de recrutement prévus en {bmo.year}</p>
                <Regle className="mt-4" />
              </li>
              <li className="rounded-[20px] bg-soft p-5 text-atlantic lg:p-6">
                <p className="text-[30px] leading-9 font-semibold tracking-[-0.02em] lg:text-[44px] lg:leading-[52px]">{bmo.difficult}&nbsp;%</p>
                <p className="mt-1.5 text-[16px] leading-6 font-medium text-text">de ces projets jugés difficiles par les employeurs</p>
                <Regle filled={parseFloat(bmo.difficult.replace(",", "."))} className="mt-4" />
              </li>
            </ul>
          </section>
        )}

        <div className="wrap grid gap-x-20 pt-9 lg:pt-20 xl:grid-cols-[260px_minmax(0,760px)]">
          <div className="max-xl:hidden">
            <div className="sticky top-[120px] max-h-[calc(100dvh-140px)] overflow-y-auto pr-1">
              <Sommaire entries={entries} title="Sur cette page" />
              <aside aria-label="Hiry" className="on-night mt-6 rounded-[18px] bg-[#0b2433] p-5 text-white">
                <p className="font-mono text-[10.5px] leading-4 tracking-[0.06em] text-sky uppercase">Recruter {fiche.phrase}</p>
                <p className="mt-2 text-[16.5px] leading-[1.4] font-semibold">Voyez d&apos;abord les profils compatibles, avec un score expliqué.</p>
                <Button href={ROUTES.demo} variant="night" className="mt-4 !min-h-11 !px-5 !py-2.5 !text-[14px]">Réserver une démo</Button>
              </aside>
            </div>
          </div>

          <div className={cx("min-w-0 max-xl:mx-auto max-xl:w-full max-xl:max-w-[760px]", READING, "!text-[16.5px]")}>
            <details className="mb-9 rounded-[18px] bg-soft xl:hidden">
              <summary className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="text-[16px] leading-6 font-semibold text-text">Sur cette page · {entries.length} parties</span>
                <span aria-hidden="true" className="acc-plus text-[22px] text-atlantic">+</span>
                <span aria-hidden="true" className="acc-minus text-[22px] text-atlantic">−</span>
              </summary>
              <ol className="px-5 pb-3">
                {entries.map((e) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`} className="flex min-h-11 items-center border-t border-line py-2 text-[15px] leading-[1.4] text-text">{e.label}</a>
                  </li>
                ))}
              </ol>
            </details>
            {parts.intro && <Md source={parts.intro} />}
            {parts.sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id} className={i === 0 && !parts.intro ? undefined : "mt-10 lg:mt-14"}>
                <h2 id={s.id} className={cx(H2, "mb-3.5 lg:mb-[18px] lg:!text-[30px]")}>{frTypo(s.title)}</h2>
                <Partie fiche={fiche} section={s} />
              </section>
            ))}
            {post.faq && post.faq.length > 0 && (
              <section aria-labelledby="questions-frequentes" className="mt-10 lg:mt-14">
                <h2 id="questions-frequentes" className={cx(H2, "lg:!text-[30px]")}>Questions fréquentes</h2>
                <FaqList items={post.faq} />
              </section>
            )}
            {parts.sources && (
              <section aria-labelledby="sources" className="mt-10 lg:mt-14">
                <h2 id="sources" className="text-[21px] leading-7 font-semibold text-text">Sources</h2>
                <div className="mt-3 text-[15px] leading-[1.6]"><Md source={parts.sources} /></div>
              </section>
            )}
          </div>
        </div>
      </article>

      {proches.length > 0 && (
        <section className="wrap pt-16 lg:pt-[100px]" aria-labelledby="proches-titre">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            {/* Maquette : « Métiers proches ». Seules 3 fiches existent, de familles différentes. */}
            <h2 id="proches-titre" className="text-[24px] leading-8 font-semibold tracking-[-0.01em] lg:text-[30px] lg:leading-10">Métiers proches</h2>
            <SmartLink href={ROUTES.recruter} className="hit text-[15.5px] leading-6 font-medium text-atlantic hover:underline">
              Toutes les fiches de poste <span aria-hidden="true">→</span>
            </SmartLink>
          </div>
          <ul className="mt-5 flex flex-wrap gap-3 lg:gap-4">
            {proches.map((f) => (
              <li key={f.metier} className="relative min-w-[190px] rounded-[18px] border border-line bg-white p-[18px] transition-colors hover:border-atlantic max-sm:w-full">
                <p className={cx(MONO, "text-[10px] text-faint")}>Fiche de poste</p>
                <SmartLink href={f.href} className="mt-1.5 block text-[17px] leading-6 font-semibold text-text after:absolute after:inset-0">{f.name}</SmartLink>
                <p className="mt-2.5 text-[14px] leading-5 font-medium text-atlantic">Modèle · 10 questions <span aria-hidden="true">→</span></p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaFinal title={`Recrutez votre ${lower(fiche.name)} avec Hiry.`} />
    </SiteChrome>
  );
}
