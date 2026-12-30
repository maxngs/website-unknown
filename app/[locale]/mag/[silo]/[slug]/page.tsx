// ============================================================
// Article du Mag (refonte/pages/mag-article.md ; Figma 330:2, 330:1558).
// Tous les textes viennent du fichier MDX.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import CopyButton from "@/app/components/site/CopyButton";
import { Breadcrumb } from "@/app/components/site/blocks";
import { Halos } from "@/app/components/site/produit/ui";
import { Button, cx, Halo, SmartLink } from "@/app/components/site/ui";
import { AuthorPhoto, CtaMag, EcritPar } from "@/app/components/site/mag/Blocs";
import { ArticleCard, Cover, SiloTag } from "@/app/components/site/mag/Cartes";
import { Body, FaqList, H2, Inline, MONO, READING, SourcesBox } from "@/app/components/site/mag/Rendu";
import Sommaire from "@/app/components/site/mag/Sommaire";
import { getPost, getPostsBySilo, getRelatedPosts } from "@/lib/blog";
import { dateCourte, plain, splitArticle } from "@/lib/site/contenu";
import { getMagSilo, MAG_SILOS, signature } from "@/lib/site/mag";
import { APP_LINKS, ROUTES } from "@/lib/site/navigation";
import { absoluteUrl, articleLd, breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, websiteLd } from "@/lib/site/seo";
import { frTypo } from "@/lib/site/typo";

type Props = { params: Promise<{ locale: string; silo: string; slug: string }> };

export const generateStaticParams = () =>
  MAG_SILOS.flatMap((s) => getPostsBySilo(s.slug).map((p) => ({ locale: "fr", silo: s.slug, slug: p.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { silo, slug } = await params;
  const info = getMagSilo(silo);
  const post = info && getPost(info.slug, slug);
  if (!post) return {};
  const path = `/fr${post.href}`;
  return {
    ...pageMetadata({
      title: `${frTypo(post.title)} | Hiry`,
      description: post.description,
      path,
      ogType: "article",
      ogImage: `${path}/opengraph-image`,
    }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, silo: siloSlug, slug } = await params;
  if (locale !== "fr") notFound();
  const silo = getMagSilo(siloSlug);
  const post = silo && getPost(silo.slug, slug);
  if (!silo || !post) notFound();

  const candidat = silo.slug === "candidats";
  const path = `/fr${post.href}`;
  const url = absoluteUrl(path);
  const parts = splitArticle(post.content);
  const { name, role, author } = signature(post);
  const entries = [
    ...parts.sections.map((s) => ({ id: s.id, label: frTypo(s.title) })),
    ...(post.faq?.length ? [{ id: "questions-frequentes", label: "Questions fréquentes" }] : []),
  ];
  const summary = `${entries.length} parties · ${post.readingTimeMin}\u00a0min de lecture`;

  return (
    <SiteChrome current={silo.href}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          articleLd({
            path,
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            dateModified: post.dateModified,
            image: `${path}/opengraph-image`,
            author: author && role ? { name, jobTitle: role, sameAs: author.linkedin } : null,
          }),
          ...(post.faq?.length ? [faqLd(post.faq.map((q) => ({ question: q.question, answer: plain(q.answer) })))] : []),
          breadcrumbLd(
            [{ name: "Accueil", path: ROUTES.home }, { name: "Mag", path: ROUTES.mag }, { name: silo.name, path: silo.href }, { name: post.title }],
            path,
          ),
        )}
      />

      <article>
        <header className="relative pt-5 lg:pt-6">
          <Halos>
            <Halo color="sky" size={560} className="top-[120px] left-[-380px] lg:top-[-20px] lg:left-[calc(50%-920px)]" />
            <Halo color="peach" size={520} className="top-[-40px] left-[60%] lg:left-[calc(50%+400px)]" />
          </Halos>
          <div className="wrap relative z-[1]">
            <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Mag", href: ROUTES.mag }, { name: silo.name, href: silo.href }]} />
            <div className="mx-auto mt-4 max-w-[680px] lg:mt-6 xl:ml-[280px]">
              <SiloTag silo={silo.slug} dot>{silo.name}</SiloTag>
              <h1 className="mt-3 text-[31px] leading-[1.12] font-semibold tracking-[-0.02em] text-text [overflow-wrap:anywhere] lg:mt-4 lg:text-[46px] lg:leading-[51px]">
                {frTypo(post.title)}
              </h1>
              {parts.lead && (
                <p className="mt-4 text-[17.5px] leading-[1.5] font-medium text-[#293845] lg:mt-5 lg:text-[20px]">
                  <Inline text={parts.lead} />
                </p>
              )}
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5 lg:mt-6">
                <div className="flex items-center gap-3">
                  <AuthorPhoto slug={author?.slug} size={44} />
                  <div>
                    <p className="text-[15px] leading-5 font-semibold text-text">{name}</p>
                    {role && <p className="text-[13.5px] leading-5 text-muted">{role}</p>}
                  </div>
                </div>
                <p className="font-mono text-[12px] leading-[18px] text-faint sm:border-l sm:border-line sm:pl-4">
                  Publié le <time dateTime={post.date}>{dateCourte(post.date)}</time>
                  {post.dateModified > post.date && (
                    <>
                      {" "}· Mis à jour le <time dateTime={post.dateModified}>{dateCourte(post.dateModified)}</time>
                    </>
                  )}
                  <br />
                  {post.readingTimeMin}&nbsp;min de lecture
                </p>
              </div>
              <Cover post={post} size="page" className="mt-5 h-[186px] rounded-[20px] sm:h-[357px] lg:mt-8" />
            </div>
          </div>
        </header>

        <div className="wrap grid gap-10 pt-5 lg:pt-14 xl:grid-cols-[240px_680px_200px]">
          <div className="max-xl:hidden">
            <div className="sticky top-[120px] max-h-[calc(100dvh-140px)] overflow-y-auto pr-1">
              <Sommaire entries={entries} title="Sommaire" minutes={post.readingTimeMin} />
              <div className="mt-6 flex items-center gap-2.5">
                <p className={cx(MONO, "text-faint")}>Partager</p>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="hit grid size-[30px] place-items-center rounded-[8px] bg-soft text-[13px] font-semibold text-atlantic hover:bg-accent">
                  <span aria-hidden="true">in</span>
                  <span className="sr-only">Partager sur LinkedIn (nouvel onglet)</span>
                </a>
                <a href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="hit grid size-[30px] place-items-center rounded-[8px] bg-soft text-[13px] text-atlantic hover:bg-accent">
                  <span aria-hidden="true">𝕏</span>
                  <span className="sr-only">Partager sur X (nouvel onglet)</span>
                </a>
                <CopyButton url iconOnly label="Copier le lien" done="Lien copié" className="hit grid size-[30px] cursor-pointer place-items-center rounded-[8px] bg-soft text-atlantic hover:bg-accent" />
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[680px] min-w-0">
            <details className="mb-4 rounded-[18px] border border-line bg-white xl:hidden">
              <summary className="flex items-center justify-between gap-4 px-[18px] py-3.5">
                <span>
                  <span className={cx(MONO, "block text-faint")}>Sommaire</span>
                  <span className="mt-0.5 block text-[15.5px] leading-6 font-medium text-text">{summary}</span>
                </span>
                <span aria-hidden="true" className="acc-plus text-[22px] text-atlantic">+</span>
                <span aria-hidden="true" className="acc-minus text-[22px] text-atlantic">−</span>
              </summary>
              <ol className="border-t border-line px-[18px] py-2">
                {entries.map((e, i) => (
                  <li key={e.id}>
                    <a href={`#${e.id}`} className="flex min-h-11 items-center gap-3 py-2 text-[15px] leading-[1.4] text-text">
                      <span aria-hidden="true" className="font-mono text-[11px] text-atlantic">{String(i + 1).padStart(2, "0")}</span>
                      {e.label}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            <div id="lecture" className={READING}>
              {post.tldr && (
                <section aria-labelledby="essentiel" className="mb-9 rounded-[20px] bg-accent p-5 lg:mb-12 lg:p-[26px]">
                  <h2 id="essentiel" className={cx(MONO, "text-atlantic")}>L&apos;essentiel</h2>
                  <ol className="mt-3.5 flex flex-col gap-3">
                    {post.tldr.map((t, i) => (
                      <li key={i} className="flex gap-3 text-[16px] leading-[1.55]">
                        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-white font-mono text-[12px] text-atlantic">{i + 1}</span>
                        <span className="min-w-0"><Inline text={t} /></span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
              {parts.intro && <Body source={parts.intro} />}
              {parts.sections.map((s, i) => (
                <section key={s.id} aria-labelledby={s.id} className={i === 0 && !parts.intro ? undefined : "mt-10 lg:mt-14"}>
                  <h2 id={s.id} className={cx(H2, "mb-3.5 lg:mb-[18px]")}>{frTypo(s.title)}</h2>
                  <Body source={s.body} />
                </section>
              ))}
              {post.faq && post.faq.length > 0 && (
                <section aria-labelledby="questions-frequentes" className="mt-10 lg:mt-14">
                  <h2 id="questions-frequentes" className={H2}>Questions fréquentes</h2>
                  <FaqList items={post.faq} />
                </section>
              )}
            </div>
            <div className="mt-10 flex flex-col gap-4 lg:mt-14">
              {parts.sources && <SourcesBox source={parts.sources} />}
              <EcritPar post={post} />
            </div>
          </div>

          <aside aria-label="Hiry" className="max-xl:hidden">
            <div className={cx("on-night sticky top-[120px] rounded-[18px] p-5 text-white", candidat ? "bg-[linear-gradient(150deg,#5c45b2,#8a4f95)]" : "bg-[linear-gradient(150deg,#0f4b70,#1a6e9c)]")}>
              <p className="font-mono text-[10px] leading-4 tracking-[0.06em] uppercase opacity-90">Hiry, l&apos;ATS IA-native</p>
              <p className="mt-2 text-[16.5px] leading-[1.4] font-semibold">
                {candidat ? "Créez votre profil une seule fois. Il sert pour toutes les offres de Hiry." : "Recevez d'abord les profils compatibles, avec un score expliqué."}
              </p>
              <Button href={candidat ? APP_LINKS.signupCandidate : ROUTES.demo} variant="night" className={cx("mt-4 !min-h-11 w-full !px-2 !py-2.5 !text-[14px]", candidat && "!bg-white !text-violet")}>
                {candidat ? "Créer votre profil" : "Réserver une démo"}
              </Button>
              {!candidat && (
                <SmartLink href={ROUTES.tarifs} className="hit mt-3 inline-block text-[13.5px] leading-5 font-medium text-white hover:underline">
                  Voir les tarifs <span aria-hidden="true">→</span>
                </SmartLink>
              )}
            </div>
          </aside>
        </div>
      </article>

      <section className="mt-6 bg-fade-soft py-[100px] lg:mt-0 lg:py-[150px]" aria-labelledby="lire-titre">
        <div className="wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="lire-titre" className="text-[26px] leading-8 font-semibold tracking-[-0.01em] lg:text-[32px] lg:leading-10">À lire aussi</h2>
            <SmartLink href={silo.href} className={cx("hit text-[15.5px] leading-6 font-medium hover:underline", candidat ? "text-violet" : "text-atlantic")}>
              Tous les articles {silo.name} <span aria-hidden="true">→</span>
            </SmartLink>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:mt-8 lg:grid-cols-3">
            {getRelatedPosts(post, 3).map((p) => (
              <li key={p.slug} className="e min-w-0" data-t=".95,.7">
                <ArticleCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaMag
        candidat={candidat}
        title={parts.closing ? `${frTypo(parts.closing.title)}` : candidat ? undefined : "Recevez les bons profils, sans trier 100 CV."}
        text={parts.closing ? frTypo(parts.closing.text) : undefined}
      />
    </SiteChrome>
  );
}
