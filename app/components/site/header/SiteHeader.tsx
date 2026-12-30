// ============================================================
// Header du site (Figma : composant 500:465 ; mobile 510:5073).
// Desktop à partir de 1 280 px : Logo · Produit ⌄ · Solutions ⌄ · Tarifs ·
// Ressources ⌄ · Candidats · Se connecter · Réserver une démo.
// En dessous : logo, bouton « Démo » et menu bento.
// ============================================================
import NextLink from "next/link";
import { APP_LINKS, ROUTES } from "@/lib/site/navigation";
import Logo from "../Logo";
import DesktopNav from "./DesktopNav";
import MobileMenu from "./MobileMenu";
import { ProductPanel, ResourcesPanel, SolutionsPanel } from "./MegaPanels";

export default function SiteHeader({ current }: { current?: string }) {
  // Collant : le header reste visible au défilement (décision du 24 décembre 2026).
  return (
    <header className="site-header sticky top-0 z-50 border-b border-line bg-white">
      {/* Desktop */}
      <div className="wrap hidden h-[86px] items-center justify-between xl:flex">
        <NextLink href={ROUTES.home} className="hit text-text" aria-label="Hiry, accueil">
          <Logo className="h-[26px] w-auto" title="" />
        </NextLink>
        <DesktopNav
          current={current}
          panels={[
            { id: "produit", label: "Produit", content: <ProductPanel current={current} /> },
            { id: "solutions", label: "Solutions", content: <SolutionsPanel current={current} /> },
            { id: "ressources", label: "Ressources", content: <ResourcesPanel current={current} /> },
          ]}
          links={[{ label: "Tarifs", href: ROUTES.tarifs, after: 2 }]}
        />
        <div className="flex items-center gap-[22px] text-[14.5px] leading-[1.4]">
          <NextLink
            href={ROUTES.candidats}
            aria-current={current === ROUTES.candidats ? "page" : undefined}
            className="hit text-text transition-colors hover:text-atlantic aria-[current=page]:text-atlantic"
          >
            Candidats
          </NextLink>
          <a href={APP_LINKS.signin} className="hit text-text transition-colors hover:text-atlantic">
            Se connecter
          </a>
          <NextLink
            href={ROUTES.demo}
            className="hit rounded-[10px] bg-atlantic px-4 py-[9px] text-[13.5px] leading-5 font-semibold text-white transition-colors hover:bg-atlantic-hover"
          >
            Réserver une démo
          </NextLink>
        </div>
      </div>

      {/* Mobile et tablette */}
      <div className="wrap flex items-center justify-between py-3 xl:hidden">
        <NextLink href={ROUTES.home} className="hit text-text" aria-label="Hiry, accueil">
          <Logo className="h-6 w-auto" title="" />
        </NextLink>
        <div className="flex items-center gap-4">
          <NextLink
            href={ROUTES.demo}
            className="hit rounded-pill bg-atlantic px-4 py-2.5 text-[15px] leading-5 font-medium text-white"
          >
            Démo
          </NextLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
