// ============================================================
// Page 404 (refonte/pages/page-404.md ; Figma 496:4919 desktop, 496:5022
// mobile). Code HTTP 404, noindex, aucun mouvement, pas de CTA final.
// ============================================================
import type { Metadata } from "next";
import SiteChrome from "@/app/components/site/SiteChrome";
import Track404 from "@/app/components/site/Track404";
import { LinkCard, SearchForm, type CardLink } from "@/app/components/site/blocks";
import { Button } from "@/app/components/site/ui";
import { ROUTES } from "@/lib/site/navigation";

// Next ajoute lui-même <meta name="robots" content="noindex"> aux 404.
export const metadata: Metadata = {
  title: { absolute: "Erreur 404 | Hiry" },
};

const POPULAR: CardLink[] = [
  { title: "Comment ça marche", text: "Le parcours complet, de l'offre à l'embauche.", href: ROUTES.commentCaMarche },
  { title: "Tarifs", text: "Dès 199\u00a0€ HT par mois, sans frais de mise en place.", href: ROUTES.tarifs },
  { title: "Le Mag", text: "Guides et conseils pour recruter les bons profils.", href: ROUTES.mag },
  { title: "Fiches de poste", text: "Un modèle prêt à l'emploi pour chaque métier.", href: ROUTES.recruter },
  { title: "Candidats", text: "Créez votre profil, une seule fois.", href: ROUTES.candidats },
  { title: "Contact", text: "Une question\u00a0? Écrivez-nous.", href: ROUTES.contact },
];

export default function NotFound() {
  return (
    <SiteChrome>
      <Track404 />
      <section className="bg-soft px-5 pt-14 pb-20 md:px-10 lg:pt-24 lg:pb-[120px]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center text-center">
          <p
            aria-hidden="true"
            className="text-gradient font-mono text-[96px] leading-none font-medium tracking-[-0.02em] lg:text-[180px]"
          >
            404
          </p>
          <p className="mt-6 font-mono text-[12.5px] leading-4 font-medium tracking-[0.12em] text-atlantic uppercase">
            Erreur 404
          </p>
          <h1 className="mt-3 max-w-[350px] text-[30px] leading-[1.2] font-medium tracking-[-0.015em] text-text md:max-w-none lg:text-[52px] lg:leading-[1.12]">
            Cette page n&apos;existe pas, ou plus.
          </h1>
          <p className="mt-3.5 max-w-[590px] text-[16px] leading-[1.5] text-muted md:text-[18.5px]">
            Le lien est peut-être ancien, ou l&apos;adresse contient une faute de frappe. Voici où
            aller.
          </p>
          <div className="mt-7 flex w-full max-w-[350px] flex-col gap-3 md:w-auto md:max-w-none md:flex-row">
            <Button href={ROUTES.home} className="text-[15.5px]">
              Retour à l&apos;accueil
            </Button>
            <Button href={ROUTES.demo} variant="quiet" className="text-[15.5px]">
              Réserver une démo
            </Button>
          </div>
          <SearchForm className="mt-12 w-full max-w-[620px]" />
          <h2 className="mt-16 font-mono text-[12px] leading-4 font-medium tracking-[0.1em] text-muted uppercase">
            Les pages les plus consultées
          </h2>
          <ul className="mt-4 grid w-full grid-cols-2 gap-2.5 text-left md:grid-cols-3 md:gap-5">
            {POPULAR.map((c) => (
              <li key={c.href} className="min-w-0">
                <LinkCard card={c} className="p-[17px] md:px-[22px] md:py-6" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteChrome>
  );
}
