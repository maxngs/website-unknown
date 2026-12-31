// ============================================================
// Démo (refonte/pages/demo.md ; Figma 142:8065, 142:8246, 142:8438,
// mobile 142:8588, 142:8726, 142:8875). Aucun mouvement sur cette page.
// ============================================================
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteChrome from "@/app/components/site/SiteChrome";
import JsonLd from "@/app/components/site/JsonLd";
import { Faq, type FaqEntry } from "@/app/components/site/blocks";
import DemoFlow from "@/app/components/site/demo/DemoFlow";
import { ROUTES } from "@/lib/site/navigation";
import {
  ORGANIZATION_ID,
  absoluteUrl,
  breadcrumbLd,
  faqLd,
  graph,
  organizationLd,
  pageMetadata,
  webPageLd,
  websiteLd,
} from "@/lib/site/seo";

const TITLE = "Démo de Hiry, l'ATS des PME et ETI | 30 min";
const DESCRIPTION =
  "Réservez une démo de 30 minutes de Hiry, le logiciel de recrutement IA-native des PME et ETI. Sur vos postes, avec notre équipe, sans engagement.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.demo,
});

const FAQ: FaqEntry[] = [
  {
    question: "Combien de temps dure la démo\u00a0?",
    answer: "30 minutes, en visio sur Google Meet. Vous recevez le lien dans l'invitation.",
  },
  {
    question: "La démo vous engage-t-elle\u00a0?",
    answer: "Non. Elle est sans engagement.",
  },
  {
    question: "Qui sera présent\u00a0?",
    answer: "Un membre de l'équipe Hiry, qui vous présente la plateforme sur vos postes.",
  },
];

const VERRONS = [
  "Vos postes à pourvoir",
  "La compréhension de vos besoins",
  "Un score expliqué, dimension par dimension",
  "Le démarrage en 1 à 2 semaines",
];

// Prix : grille de tarifs.md (décision 10), pas les 249 € / 5 utilisateurs de la maquette.
const EN_BREF = [
  {
    title: "À partir de 199\u00a0€ HT par mois",
    text: "Payé à l'année (249\u00a0€ HT en mensuel), 1 à 3 offres actives, jusqu'à 10 utilisateurs",
  },
  { title: "Données hébergées dans l'Union européenne", text: "RGPD, conçu pour l'AI Act" },
  { title: "Démarrage en 1 à 2 semaines", text: "Plug and play, vos données reprises" },
];

const SOUTIENS = "L'Escalator · Google for Startups · Le Lab RH · Station F · Partenaire de l'APEC";

export default async function DemoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.demo}>
      <JsonLd
        data={graph(
          organizationLd(),
          websiteLd(),
          {
            ...webPageLd({ path: ROUTES.demo, name: TITLE, description: DESCRIPTION }),
            potentialAction: {
              "@type": "ReserveAction",
              name: "Réserver une démo",
              target: {
                "@type": "EntryPoint",
                urlTemplate: absoluteUrl(ROUTES.demo),
                inLanguage: "fr-FR",
                actionPlatform: [
                  "https://schema.org/DesktopWebPlatform",
                  "https://schema.org/MobileWebPlatform",
                ],
              },
              object: {
                "@type": "Service",
                name: "Démo de Hiry, 30 minutes",
                provider: { "@id": ORGANIZATION_ID },
              },
            },
          },
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Démo" }], ROUTES.demo),
        )}
      />
      <JsonLd data={{ "@context": "https://schema.org", ...faqLd(FAQ) }} />

      <section className="bg-soft pt-10 pb-16 lg:pt-[72px] lg:pb-24" aria-labelledby="demo-titre">
        <div className="wrap flex flex-col gap-8 lg:gap-10">
          <div className="flex flex-col gap-3.5">
            <h1
              id="demo-titre"
              className="text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-text lg:max-w-[760px] lg:text-[56px] lg:leading-[1.08]"
            >
              <span className="t-eyebrow mb-3.5 block text-atlantic">Démo de l&apos;ATS Hiry</span>{" "}
              Voyez Hiry sur vos postes,
              <br className="hidden lg:block" /> en 30 minutes.
            </h1>
            <p className="max-w-[680px] text-[16px] leading-[1.55] text-muted lg:text-[19px]">
              Nous commençons par vos besoins, puis nous vous montrons la plateforme sur l&apos;un
              de vos postes. Sans engagement.
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
            <DemoFlow />
            <aside aria-label="La démo en bref" className="flex flex-col gap-5 lg:w-[440px] lg:shrink-0">
              <div className="flex flex-col gap-4 rounded-[20px] bg-[linear-gradient(142deg,#0f4b70_0%,#1b6c96_71.4%)] p-6 sm:p-7">
                <p className="t-eyebrow text-[11.5px] leading-[1.3] tracking-[0.08em] text-sky">
                  Ce que nous verrons ensemble
                </p>
                <ul className="flex flex-col gap-4">
                  {VERRONS.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[15.5px] leading-[1.4] text-white">
                      <span aria-hidden="true" className="text-[15px] font-semibold text-sky">
                        ✓
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <div aria-hidden="true" className="hidden h-px bg-white/18 sm:block" />
                <div className="flex items-center gap-3">
                  <div className="flex shrink-0">
                    <Image
                      src="/images/personnes/maxime-nogues-256.webp"
                      alt=""
                      width={40}
                      height={40}
                      className="-mr-2.5 size-10 rounded-full border-2 border-[#16608a] object-cover"
                    />
                    <Image
                      src="/images/personnes/stephanie-nogues-200.webp"
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-full border-2 border-[#16608a] object-cover"
                    />
                  </div>
                  <p className="flex flex-col gap-0.5 leading-[1.3]">
                    <span className="text-[15px] font-semibold text-white">
                      Avec un membre de l&apos;équipe Hiry
                    </span>
                    <span className="text-[13px] text-sky">
                      <span className="sm:hidden">30 min · visio Google Meet</span>
                      <span className="hidden sm:inline">En visio, sur Google Meet</span>
                    </span>
                  </p>
                </div>
                <p className="hidden self-start rounded-[10px] bg-white/10 px-3 py-2 text-[14px] leading-[1.3] font-medium text-white sm:block">
                  30 minutes, sur l&apos;un de vos postes
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-[20px] border border-[#dce3e9] bg-white px-6 py-6 sm:px-7">
                <p className="t-eyebrow text-[11.5px] leading-[1.3] tracking-[0.08em] text-atlantic">En bref</p>
                <dl className="flex flex-col gap-3">
                  {EN_BREF.map((r) => (
                    <div key={r.title} className="flex flex-col gap-0.5">
                      <dt className="text-[15px] leading-[1.35] font-semibold text-text">{r.title}</dt>
                      <dd className="text-[13.5px] leading-[1.4] text-muted">{r.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col gap-2 pl-1 leading-[1.5]">
                <p className="text-[13px] text-faint">Hiry est accompagné par</p>
                <p className="text-[13.5px] font-medium text-muted">{SOUTIENS}</p>
              </div>
              <a
                href={ROUTES.contact}
                className="self-start text-[14px] leading-[1.5] font-medium text-atlantic underline-offset-2 hover:underline"
              >
                Grands comptes et groupes&nbsp;? Parlons de votre organisation&nbsp;&nbsp;
                <span aria-hidden="true">→</span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      <Faq
        items={FAQ}
        title="Questions sur la démo"
        intro={"Une autre question\u00a0? Posez-la pendant la démo."}
      />
    </SiteChrome>
  );
}
