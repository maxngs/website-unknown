// ============================================================
// Contact (refonte/pages/contact.md ; Figma 496:3901, mobile 496:4048).
// Aucun mouvement sur cette page.
// ============================================================
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Breadcrumb, Faq, type FaqEntry } from "@/app/components/site/blocks";
import ContactForm from "@/app/components/site/contact/ContactForm";
import JsonLd from "@/app/components/site/JsonLd";
import SiteChrome from "@/app/components/site/SiteChrome";
import { cx, SmartLink } from "@/app/components/site/ui";
import { APP_LINKS, ROUTES } from "@/lib/site/navigation";
import { breadcrumbLd, faqLd, graph, organizationLd, pageMetadata, webPageLd, websiteLd } from "@/lib/site/seo";

const TITLE = "Contact\u00a0: écrire à l'équipe Hiry | Hiry";
const DESCRIPTION =
  "Une question sur Hiry\u00a0? Écrivez-nous, nous répondons sous 24\u00a0h ouvrées. Entreprises, candidats, presse et partenaires\u00a0: voici comment nous joindre.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: ROUTES.contact });

const LINK = "text-atlantic underline underline-offset-2 hover:no-underline";

const FAQ: FaqEntry[] = [
  {
    question: "Sous quel délai répondez-vous\u00a0?",
    answer: "Sous 24\u00a0h ouvrées, du lundi au vendredi.",
  },
  {
    question: "Comment exercer mes droits sur mes données\u00a0?",
    answer: "Écrivez à dataprotection@hiry.fr. Le détail est dans notre politique de confidentialité.",
    rich: (
      <>
        Écrivez à <a href="mailto:dataprotection@hiry.fr" className={LINK}>dataprotection@hiry.fr</a>. Le détail est dans notre{" "}
        <SmartLink href={ROUTES.confidentialite} className={LINK}>politique de confidentialité</SmartLink>.
      </>
    ),
  },
  {
    question: "Je cherche un emploi\u00a0: comment créer mon profil\u00a0?",
    answer:
      "Créez votre compte depuis la page Candidats, puis échangez une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes. Votre profil à 360° sert ensuite pour toutes les offres de Hiry.",
    rich: (
      <>
        Créez votre compte depuis la page <SmartLink href={ROUTES.candidats} className={LINK}>Candidats</SmartLink>, puis échangez
        une seule fois avec Hiron, l&apos;IA de Hiry, pendant 10 à 15 minutes. Votre profil à 360° sert ensuite pour toutes les
        offres de Hiry.
      </>
    ),
  },
];

/** Texte propre au mobile et au bureau, comme dans les deux maquettes. */
type Dual = { mobile: string; desktop: string };
const CARTES: { surtitre: Dual; texte: Dual; lien: Dual; href: string }[] = [
  {
    surtitre: { mobile: "Vous recrutez\u00a0?", desktop: "Vous recrutez\u00a0?" },
    texte: {
      mobile: "Voyez Hiry sur vos postes, en 30 minutes, sans engagement.",
      desktop: "Voyez Hiry sur vos postes, en 30 minutes, sans engagement.",
    },
    lien: { mobile: "Réserver une démo", desktop: "Réserver une démo" },
    href: ROUTES.demo,
  },
  {
    surtitre: { mobile: "Emploi", desktop: "Vous cherchez un emploi\u00a0?" },
    texte: {
      mobile: "Créez votre profil une seule fois\u00a0: il sert pour toutes les offres.",
      desktop: "Créez votre profil une seule fois\u00a0: il sert pour toutes les offres de Hiry.",
    },
    lien: { mobile: "Créer votre profil", desktop: "Créer votre profil" },
    href: APP_LINKS.signupCandidate,
  },
  {
    surtitre: { mobile: "Presse", desktop: "Presse et partenariats" },
    texte: {
      mobile: "Retombées, informations et contact presse.",
      desktop: "Retombées, informations sur Hiry et contact presse.",
    },
    lien: { mobile: "Espace presse", desktop: "Voir l'espace presse" },
    href: ROUTES.presse,
  },
];

function DualText({ t }: { t: Dual }) {
  if (t.mobile === t.desktop) return <>{t.desktop}</>;
  return (
    <>
      <span className="md:hidden">{t.mobile}</span>
      <span className="max-md:hidden">{t.desktop}</span>
    </>
  );
}

const Arrow = () => <span aria-hidden="true">&nbsp;&nbsp;→</span>;

const DIRECT: { label: string; value: ReactNode }[] = [
  { label: "Contact général", value: <a href="mailto:contact@hiry.fr" className="hit hover:underline">contact@hiry.fr</a> },
  { label: "Données personnelles", value: <a href="mailto:dataprotection@hiry.fr" className="hit hover:underline">dataprotection@hiry.fr</a> },
  { label: "Adresse", value: <>Hiry SAS, L&apos;Escalator<br />36-40 rue Raspail, 92300 Levallois-Perret</> },
  {
    label: "Réseaux",
    value: (
      <>
        <a href="https://www.linkedin.com/company/hiry-recrutement" className="hit hover:underline">LinkedIn</a>
        <span aria-hidden="true">&nbsp; · &nbsp;</span>
        <a href="https://www.instagram.com/hiry.app" className="hit hover:underline">Instagram</a>
      </>
    ),
  },
];

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr") notFound();

  return (
    <SiteChrome current={ROUTES.contact}>
      <JsonLd
        data={graph(
          organizationLd({
            contactPoint: {
              "@type": "ContactPoint",
              email: "contact@hiry.fr",
              contactType: "customer support",
              areaServed: "FR",
              availableLanguage: "fr",
            },
          }),
          websiteLd(),
          { ...webPageLd({ path: ROUTES.contact, name: TITLE, description: DESCRIPTION }), "@type": "ContactPage" },
          breadcrumbLd([{ name: "Accueil", path: ROUTES.home }, { name: "Contact" }], ROUTES.contact),
        )}
      />
      <JsonLd data={{ "@context": "https://schema.org", ...faqLd(FAQ) }} />

      <section className="bg-soft pt-9 pb-14 lg:pt-[72px] lg:pb-24" aria-labelledby="contact-titre">
        <div className="wrap flex flex-col gap-7 lg:gap-10">
          <div className="flex flex-col gap-3.5">
            <Breadcrumb items={[{ name: "Accueil", href: ROUTES.home }, { name: "Contact" }]} />
            <h1
              id="contact-titre"
              className="text-[36px] leading-[1.1] font-semibold tracking-[-0.02em] text-text lg:text-[56px] lg:leading-[1.08]"
            >
              <span className="t-eyebrow mb-3 block text-[12px] text-atlantic lg:text-[13px]">Contact</span>{" "}
              Une question&nbsp;? <span className="text-gradient inline-block">Écrivez-nous.</span>
            </h1>
            <p className="max-w-[680px] text-[16px] leading-[1.55] text-muted lg:text-[19px]">
              Nous répondons sous 24&nbsp;h ouvrées. Pour voir Hiry sur vos postes, le plus rapide reste la démo.
            </p>
          </div>

          <ul className="grid gap-2.5 min-[360px]:grid-cols-2 md:grid-cols-3 md:gap-5">
            {CARTES.map((c, i) => (
              <li
                key={c.href}
                className={cx(
                  "flex min-w-0 flex-col items-start rounded-[16px] p-4 md:min-h-[159px] md:rounded-[18px] md:p-[22px]",
                  i === 0 ? "bg-sky min-[360px]:max-md:col-span-2" : "border border-[#dce3e9] bg-white",
                )}
              >
                <p className="t-eyebrow text-[11px] tracking-[0.08em] text-atlantic md:text-[12px]">
                  <DualText t={c.surtitre} />
                </p>
                <p className={cx("mt-2 leading-[1.4] font-medium text-text md:text-[17px]", i === 0 ? "text-[15.5px]" : "text-[14px]")}>
                  <DualText t={c.texte} />
                </p>
                <SmartLink
                  href={c.href}
                  className={cx(
                    "hit mt-auto pt-3 leading-[1.35] font-medium text-atlantic underline-offset-2 hover:underline md:text-[15px]",
                    i === 0 ? "text-[15px]" : "text-[13.5px]",
                  )}
                >
                  <DualText t={c.lien} />
                  <Arrow />
                </SmartLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-10">
            <ContactForm />
            <aside aria-label="Autres moyens de nous joindre" className="flex flex-col gap-7 lg:w-[380px] lg:shrink-0 lg:gap-5 xl:w-[440px]">
              <div className="flex flex-col gap-4 rounded-[20px] bg-[linear-gradient(142deg,#0f4b70_0%,#1b6c96_71.4%)] p-5 lg:p-7">
                <h2 className="t-eyebrow text-[11.5px] tracking-[0.08em] text-sky">Écrire directement</h2>
                <dl className="flex flex-col gap-4">
                  {DIRECT.map((d) => (
                    <div key={d.label} className="flex flex-col gap-0.5">
                      <dt className="text-[13.5px] leading-[1.4] text-sky">{d.label}</dt>
                      <dd className="text-[15px] leading-[1.45] font-medium text-white lg:text-[16.5px]">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-col items-start gap-2 rounded-[18px] border border-[#dce3e9] bg-white p-5 lg:p-[22px]">
                <h2 className="t-eyebrow text-[11.5px] tracking-[0.08em] text-atlantic">Grands comptes et groupes</h2>
                <p className="text-[16px] leading-[1.45] font-medium text-text">
                  Plusieurs sites, beaucoup de postes&nbsp;? Parlons de votre organisation.
                </p>
                <SmartLink href={ROUTES.eti} className="hit text-[15px] leading-[1.35] font-medium text-atlantic underline-offset-2 hover:underline">
                  Voir l&apos;offre ETI
                  <Arrow />
                </SmartLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Faq items={FAQ} intro={"Pour voir Hiry sur vos postes\u00a0: réservez une démo."} />
    </SiteChrome>
  );
}
