// ============================================================
// Footer (Figma 496:4979 desktop, 496:5075 mobile ; refonte/pages/footer.md).
// Desktop (≥ 1 024 px) : colonnes. Mobile : accordéons natifs <details>,
// dont le contenu reste dans le HTML. Les deux blocs portent les mêmes
// liens ; celui qui est masqué (display: none) sort de l'arbre
// d'accessibilité.
// ============================================================
import NextLink from "next/link";
import { FOOTER_COLUMNS, FOOTER_LEGAL, ROUTES, type MenuLink } from "@/lib/site/navigation";
import ManageCookies from "@/app/components/shared/ManageCookies";
import Logo from "./Logo";
import { Button } from "./ui";

function FooterLink({ link }: { link: MenuLink }) {
  if (!link.href) return <span>{link.label}</span>;
  return (
    <NextLink href={link.href} className="hit transition-colors hover:text-white">
      {link.label}
    </NextLink>
  );
}

function LinkItems({ links }: { links: MenuLink[] }) {
  return (
    <ul className="flex flex-col gap-3 text-[14px] leading-5 font-medium text-night-muted">
      {links.map((l) => (
        <li key={l.label}>
          <FooterLink link={l} />
        </li>
      ))}
    </ul>
  );
}

function Legal() {
  return (
    <div className="flex flex-col gap-2 text-[13px] leading-[18px] text-night-muted lg:flex-row lg:items-start lg:justify-between lg:gap-8">
      <p>
        <span>Données hébergées dans l&apos;Union européenne</span>
        <span aria-hidden="true">&nbsp;&nbsp;·&nbsp; </span>
        {FOOTER_LEGAL.map((l, i) => (
          <span key={l.label}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <NextLink href={l.href!} className="hit transition-colors hover:text-white">
              {l.label}
            </NextLink>
          </span>
        ))}
        <span aria-hidden="true"> · </span>
        <ManageCookies />
      </p>
      <p>Hiry (hiry.fr) est une société française indépendante, sans lien avec hiry.com.</p>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="on-night overflow-clip bg-night text-white">
      {/* Desktop */}
      <div className="wrap hidden pt-20 lg:block">
        <div className="flex flex-col gap-12 xl:flex-row">
          <div className="flex w-[280px] shrink-0 flex-col items-start gap-4">
            <NextLink href={ROUTES.home} aria-label="Hiry, accueil" className="hit text-sky">
              <Logo className="h-[26px] w-auto" title="" />
            </NextLink>
            <p className="text-[14px] leading-5 font-medium text-night-muted">
              L&apos;ATS IA-native des PME et ETI.
            </p>
            <Button href={ROUTES.demo} variant="night">
              Réserver une démo
            </Button>
          </div>
          <nav aria-label="Pied de page" className="grid flex-1 grid-cols-5 gap-x-3">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex min-w-0 flex-col gap-3">
                <p className="t-eyebrow font-normal text-sky">{col.title}</p>
                <LinkItems links={col.links} />
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 border-t border-white/12 pt-6">
          <Legal />
        </div>
        {/* Grand logo, calé sur le bas de page. */}
        <Logo className="mt-12 block h-auto w-[min(700px,100%)] text-sky" title="" />
      </div>

      {/* Mobile */}
      <div className="wrap pt-10 pb-12 lg:hidden">
        <NextLink href={ROUTES.home} aria-label="Hiry, accueil" className="hit inline-block text-sky">
          <Logo className="h-6 w-auto" title="" />
        </NextLink>
        <nav aria-label="Pied de page" className="mt-2">
          {FOOTER_COLUMNS.map((col) => (
            <details key={col.title} className="border-b border-white/12">
              <summary className="flex min-h-11 items-center justify-between py-4 text-sky">
                <span className="t-eyebrow leading-5 font-normal">{col.title}</span>
                <span aria-hidden="true" className="acc-plus text-[15px] leading-none">
                  +
                </span>
                <span aria-hidden="true" className="acc-minus text-[15px] leading-none">
                  −
                </span>
              </summary>
              <div className="pb-5">
                <LinkItems links={col.links} />
              </div>
            </details>
          ))}
        </nav>
        <div className="pt-6">
          <Legal />
        </div>
      </div>
    </footer>
  );
}
