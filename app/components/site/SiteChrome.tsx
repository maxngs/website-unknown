// Habillage commun des pages du nouveau site : bandeau candidats, header,
// contenu principal, footer.
import type { ReactNode } from "react";
import CandidateBanner from "./header/CandidateBanner";
import SiteHeader from "./header/SiteHeader";
import SiteFooter from "./SiteFooter";

export default function SiteChrome({
  children,
  current,
}: {
  children: ReactNode;
  /** Chemin de la page (« /fr/tarifs ») : aria-current dans les menus. */
  current?: string;
}) {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-[80] rounded-pill bg-atlantic px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <CandidateBanner />
      <SiteHeader current={current} />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
