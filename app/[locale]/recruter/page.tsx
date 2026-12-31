// ============================================================
// Fiches de poste, page d'accueil (refonte/pages/fiche-de-poste.md ;
// Figma 351:3892, 351:4699). Seuls les métiers publiés sont affichés.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { CtaFinal, Faq, type FaqEntry } from "@/app/components/site/blocks";
import { cx, SmartLink } from "@/app/components/site/ui";
import { Regle, TONES } from "@/app/components/site/fiches/Blocs";
import { CenteredHero, ChipLink } from "@/app/components/site/mag/Blocs";
import { FAMILLES, getFiches } from "@/lib/site/fiches";
import { ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, faqLd, graph, itemListLd, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Fiches de poste\u00a0: modèles à copier par métier | Hiry";
const LEAD =
  "Modèles prêts à copier, missions, compétences et 10 questions d'entretien par métier. Mis à jour avec les données de France Travail.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: LEAD, path: ROUTES.recruter });

const FAQ: FaqEntry[] = [
  {
    question: "Qu'est-ce qu'une fiche de poste\u00a0?",
    answer:
      "Un document qui décrit un poste\u00a0: son intitulé, son rattachement, ses missions, les compétences attendues et les conditions. Elle sert à recruter, à intégrer et à évaluer.",
  },
  {
    question: "Fiche de poste et offre d'emploi\u00a0: quelle différence\u00a0?",
    answer:
      "La fiche de poste décrit le poste pour l'entreprise. L'offre d'emploi s'adresse aux candidats\u00a0: elle reprend la fiche, avec ce qui donne envie de postuler.",
  },
  {
    // À vérifier et à sourcer avant la mise en ligne (fiche de la page).
    question: "La fiche de poste est-elle obligatoire\u00a0?",
    answer: "Le Code du travail ne l'impose pas de façon générale. Certaines conventions collectives la prévoient.",
  },
];

const ETAPES = [
  { title: "Copiez le modèle", text: "Choisissez le métier et copiez la fiche, ou téléchargez-la en .docx." },
  // Maquette : « entre crochets ». Les modèles utilisent des parenthèses.
  { title: "Adaptez-le à votre entreprise", text: "Complétez les champs entre parenthèses\u00a0: lieu, rémunération, déplacements." },
  { title: "Publiez l'offre avec Hiry", text: "Hiry diffuse votre offre et vous montre d'abord les profils compatibles." },
];

export default async function RecruterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();
  const fiches = getFiches();
  // L'ordre de la maquette : Commercial en premier.
  const une = [...fiches].sort((a, b) => Number(b.metier === "commercial") - Number(a.metier === "commercial")).slice(0, 5);

  return (
    <SiteChrome current={ROUTES.recruter}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          webPageLd({ path: ROUTES.recruter, name: TITLE, description: LEAD, type: "CollectionPage" }),
          itemListLd("Fiches de poste", fiches.map((f) => ({ name: `Fiche de poste ${f.name}`, path: f.href }))),
          faqLd(FAQ),
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Recruter" }], ROUTES.recruter),
        )}
      />
      <CenteredHero
        crumbs={[{ name: "Accueil", href: ROUTES.home }, { name: "Recruter" }]}
        eyebrow="Fiches de poste"
        eyebrowTone="accent"
        title={
          <>
            Une fiche de poste pour <span className="text-gradient">chaque métier</span>.
          </>
        }
        lead={LEAD}
        search={{ placeholder: "Rechercher un métier…", dans: "fiches", night: true }}
      >
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <p className="font-mono text-[12px] leading-5 text-muted max-sm:w-full">Fréquent&nbsp;:</p>
          {une.map((f) => (
            <ChipLink key={f.metier} href={f.href}>{f.name}</ChipLink>
          ))}
        </div>
      </CenteredHero>

      <section className="wrap relative z-[1]" aria-labelledby="consultees-titre">
        <h2 id="consultees-titre" className="text-[24px] leading-8 font-semibold tracking-[-0.01em] lg:text-[30px] lg:leading-10">Les plus consultées</h2>
        <ul className="mt-5 grid gap-3 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:scroll-px-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-2 sm:grid-cols-3 lg:gap-[18px]">
          {une.map((f, i) => (
            <li
              key={f.metier}
              className={cx(
                "e group relative flex min-w-0 flex-col rounded-[20px] p-[22px] max-sm:w-[200px] max-sm:shrink-0 max-sm:snap-start lg:min-h-[213px]",
                i === 0 ? "bg-[#0b2433] text-white" : "bg-soft text-text",
              )}
              data-t=".95,.7"
            >
              <span aria-hidden="true" className={cx("flex h-[62px] flex-col justify-center gap-1.5 rounded-[10px] px-3", i === 0 ? "bg-white/10" : "bg-white")}>
                {[92, 72, 82, 54].map((w) => (
                  <span key={w} className={cx("h-1 rounded-full", i === 0 ? "bg-white/25" : "bg-line")} style={{ width: `${w}%` }} />
                ))}
              </span>
              <p className={cx("mt-4 font-mono text-[10px] leading-4 tracking-[0.05em] uppercase", i === 0 ? "text-sky" : f.famille && TONES[f.famille.tone].text)}>
                {f.famille?.name}
              </p>
              <SmartLink href={f.href} className="mt-1 text-[20px] leading-6 font-semibold after:absolute after:inset-0 after:rounded-[20px] group-hover:underline">
                {f.name}
              </SmartLink>
              <p className={cx("mt-auto pt-3 text-[14px] leading-5", i === 0 ? "text-white/85" : "text-muted")}>Modèle · 10 questions</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-fade-soft py-[100px] lg:mt-4 lg:py-[140px]" aria-labelledby="familles-titre">
        <div className="wrap">
          <div className="e" data-t=".95,.7">
            <p className="t-eyebrow text-atlantic">Par famille de métiers</p>
            <h2 id="familles-titre" className="mt-3 text-[29px] leading-9 font-semibold tracking-[-0.015em] lg:text-[42px] lg:leading-[50px]">Trouvez votre métier.</h2>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
            {FAMILLES.map((fam) => {
              const own = fiches.filter((f) => f.famille?.id === fam.id);
              return (
                <li key={fam.id} id={fam.id} className="min-w-0 rounded-[22px] border border-line bg-white p-5 lg:p-6">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className={cx("grid size-10 shrink-0 place-items-center rounded-[11px] text-[16px] font-semibold", TONES[fam.tone].tile, fam.glyph.length > 2 && "text-[12px]")}>
                      {fam.glyph}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[18px] leading-6 font-semibold text-text">{fam.name}</h3>
                      {own.length > 0 && (
                        <p className="font-mono text-[11px] leading-4 text-faint">
                          {own.length} fiche{own.length > 1 ? "s" : ""}
                        </p>
                      )}
                    </div>
                  </div>
                  <ul className="mt-4">
                    {own.map((f) => (
                      <li key={f.metier} className="border-t border-line">
                        <SmartLink href={f.href} className="flex min-h-11 items-center justify-between gap-3 text-[15.5px] leading-6 text-text hover:text-atlantic">
                          {f.name}
                          <span aria-hidden="true" className={TONES[fam.tone].text}>→</span>
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                  <p className="border-t border-line pt-3 text-[14.5px] leading-[22px] text-muted">D&apos;autres fiches arrivent chaque semaine.</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="etapes-titre">
        <h2 id="etapes-titre" className="text-[27px] leading-[34px] font-semibold tracking-[-0.015em] lg:text-[34px] lg:leading-[42px]">De la fiche de poste à la bonne embauche.</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3 md:gap-0 lg:mt-8">
          {ETAPES.map((e, i) => (
            <li key={e.title} className={cx("e border-line max-md:border-l-2 max-md:pl-5 md:pr-8", i > 0 && "md:border-l md:pl-7")} data-t=".95,.7">
              <Regle className={cx("max-w-[90px] max-md:hidden", i === 2 ? "text-culture" : "text-text")} filled={1} />
              <p aria-hidden="true" className={cx("font-mono text-[12px] leading-5 md:mt-2.5", i === 2 ? "text-atlantic" : "text-faint")}>0{i + 1}</p>
              <h3 className={cx("mt-1.5 text-[19px] leading-7 font-semibold lg:text-[21px]", i === 2 ? "text-atlantic" : "text-text")}>{e.title}</h3>
              <p className="mt-2 text-[15.5px] leading-6 text-muted">{e.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Faq items={FAQ} eyebrow="Questions fréquentes" title="Tout sur la fiche de poste." intro={null} className="!pb-0" />
      <CtaFinal title="Recevez les bons profils, sans trier 100 CV." />
    </SiteChrome>
  );
}
