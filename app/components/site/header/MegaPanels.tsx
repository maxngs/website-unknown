// ============================================================
// Contenu des 3 panneaux du mega menu desktop (Figma 506:450, 506:566,
// 506:682). Composants serveur : tout le texte et tous les liens sont dans
// le HTML, même menu fermé.
// ============================================================
import type { ReactNode } from "react";
import { getPost } from "@/lib/blog";
import { frTypo } from "@/lib/site/typo";
import {
  FEATURED_ARTICLE,
  PRODUCT_DISCOVER,
  PRODUCT_FEATURES,
  RESOURCES_HIRY,
  RESOURCES_MAG,
  RESOURCES_TOOLS,
  ROUTES,
  SOLUTIONS_COMPANY,
  SOLUTIONS_COMPARE,
  type MenuLink,
} from "@/lib/site/navigation";
import Icon from "../Icon";
import MagCover from "../MagCover";
import ProfilePreview from "../ProfilePreview";
import { SmartLink, cx } from "../ui";

export function isCurrent(href: string | undefined, current?: string) {
  return !!href && !!current && href.split("#")[0] === current;
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.08em] text-atlantic uppercase">
      {children}
    </p>
  );
}

/** Lien avec pastille d'icône, titre et description. */
function IconLink({ link, current }: { link: MenuLink; current?: string }) {
  const body = (
    <>
      <span
        className={cx(
          "grid size-10 shrink-0 place-items-center rounded-[11.2px] bg-sky-pale text-atlantic transition-colors",
          link.soon ? "opacity-55" : "group-hover:bg-sky group-aria-[current=page]:bg-sky",
        )}
      >
        {link.icon && <Icon name={link.icon} />}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span
          className={cx(
            "flex items-center gap-2 text-[15.5px] leading-[1.4] font-medium transition-colors",
            link.soon
              ? "text-muted"
              : "text-text group-hover:text-atlantic group-aria-[current=page]:text-atlantic",
          )}
        >
          {link.label}
          {link.soon && (
            <span className="rounded-pill bg-soft px-2 py-0.5 text-[11.5px] leading-4 font-normal text-muted">
              Bientôt
            </span>
          )}
        </span>
        {link.text && (
          <span className="text-[13.5px] leading-[1.45] text-muted">{link.text}</span>
        )}
      </span>
    </>
  );
  const cls = "group flex gap-3.5 rounded-[14px] py-2.5 pr-2";
  if (!link.href) return <div className={cls}>{body}</div>;
  return (
    <SmartLink
      href={link.href}
      className={cls}
      aria-current={isCurrent(link.href, current) ? "page" : undefined}
    >
      {body}
    </SmartLink>
  );
}

function IconList({ links, current, cols = 1 }: { links: MenuLink[]; current?: string; cols?: 1 | 2 }) {
  return (
    <ul className={cx("grid gap-y-1.5", cols === 2 && "grid-cols-2 gap-x-3")}>
      {links.map((l) => (
        <li key={l.label}>
          <IconLink link={l} current={current} />
        </li>
      ))}
    </ul>
  );
}

/** Barre du bas, commune aux 3 panneaux. */
function BottomBar({ text, link }: { text: string; link: { label: string; href: string } }) {
  return (
    <div className="bg-soft">
      <div className="wrap flex items-center justify-between gap-6 py-[18px] text-[14px] leading-5">
        <p className="text-muted">{text}</p>
        <SmartLink href={link.href} className="hit group font-medium text-atlantic">
          {link.label}{" "}
          <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </SmartLink>
      </div>
    </div>
  );
}

function PanelBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("wrap flex justify-between gap-8 pt-9 pb-8", className)}>{children}</div>
  );
}

// ── Produit ──────────────────────────────────────────────────

export function ProductPanel({ current }: { current?: string }) {
  return (
    <>
      <PanelBody>
        <div className="flex w-[232px] shrink-0 flex-col gap-5">
          <GroupTitle>Découvrir</GroupTitle>
          <ul className="flex flex-col gap-5">
            {PRODUCT_DISCOVER.map((l) => (
              <li key={l.label}>
                <SmartLink
                  href={l.href!}
                  className="group flex flex-col gap-[3px]"
                  aria-current={isCurrent(l.href, current) ? "page" : undefined}
                >
                  <span className="text-[20px] leading-[1.25] font-medium whitespace-nowrap text-text transition-colors group-hover:text-atlantic group-aria-[current=page]:text-atlantic">
                    {l.label}
                  </span>
                  <span className="text-[13.5px] leading-[1.45] text-muted">{l.text}</span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex w-[612px] min-w-0 shrink flex-col gap-4">
          <GroupTitle>Fonctionnalités</GroupTitle>
          <IconList links={PRODUCT_FEATURES} current={current} cols={2} />
        </div>
        <div className="flex w-[276px] shrink-0 flex-col gap-3.5 self-start rounded-[20px] bg-night p-5 text-white">
          <ProfilePreview />
          <p className="mt-2 text-[18px] leading-6 font-medium">Voyez Hiry sur vos postes.</p>
          <p className="text-[13.5px] leading-5 text-[#b8ccde]">30 minutes, sans engagement.</p>
          <SmartLink href={ROUTES.demo} className="hit on-night group text-[14px] leading-5 font-medium text-sky">
            Réserver une démo{" "}
            <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </SmartLink>
        </div>
      </PanelBody>
      <BottomBar
        text="Toute la plateforme est incluse dans chaque offre, dès 199 € HT par mois."
        link={{ label: "Voir les tarifs", href: ROUTES.tarifs }}
      />
    </>
  );
}

// ── Solutions ────────────────────────────────────────────────

export function SolutionsPanel({ current }: { current?: string }) {
  return (
    <>
      <PanelBody>
        <div className="flex w-[400px] min-w-0 shrink flex-col gap-4">
          <GroupTitle>Votre entreprise</GroupTitle>
          <IconList links={SOLUTIONS_COMPANY} current={current} />
        </div>
        <div className="flex w-[400px] min-w-0 shrink flex-col gap-4">
          <GroupTitle>Comparer</GroupTitle>
          <IconList links={SOLUTIONS_COMPARE} current={current} />
        </div>
        <SmartLink
          href={ROUTES.salons}
          className="group flex w-[320px] shrink-0 flex-col self-start rounded-[20px] bg-sky p-5 text-text"
        >
          <span className="font-mono text-[11.5px] leading-4 font-medium tracking-[0.08em] text-atlantic uppercase">
            Salons et job datings
          </span>
          <span className="mt-3 text-[20px] leading-[1.25] font-medium">
            Des candidatures, pas une pile de CV.
          </span>
          <span className="mt-4 text-[14px] leading-[1.5]">
            Vos candidats scannent un QR code. Vous repartez avec tout, déjà numérisé.
          </span>
          <span className="mt-4 text-[14px] leading-5 font-medium text-atlantic">
            Découvrir{" "}
            <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </SmartLink>
      </PanelBody>
      <BottomBar
        text="Une organisation particulière ? Parlons-en."
        link={{ label: "Nous écrire", href: ROUTES.contact }}
      />
    </>
  );
}

// ── Ressources ───────────────────────────────────────────────

function FeaturedArticle() {
  const post = getPost(FEATURED_ARTICLE.silo, FEATURED_ARTICLE.slug);
  if (!post) return null;
  const silo = FEATURED_ARTICLE.silo;
  return (
    <SmartLink
      href={`/fr/mag/${silo}/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white"
    >
      <MagCover eyebrow={`Le Mag · ${silo}`} keyword={FEATURED_ARTICLE.keyword} className="h-28 shrink-0" />
      <span className="flex flex-col gap-2.5 px-[18px] pt-3.5 pb-4">
        <span className="self-start rounded-pill bg-[#e8f4f9] px-2 py-0.5 font-mono text-[10px] leading-4 tracking-[0.06em] text-atlantic uppercase">
          {silo}
        </span>
        <span className="text-[16px] leading-[1.35] font-semibold text-text transition-colors group-hover:text-atlantic">
          {frTypo(post.title)}
        </span>
        <span className="font-mono text-[11px] leading-4 text-faint">
          {post.author} · {post.readingTimeMin}&nbsp;min de lecture
        </span>
      </span>
    </SmartLink>
  );
}

export function ResourcesPanel({ current }: { current?: string }) {
  return (
    <>
      <PanelBody>
        <div className="flex w-[292px] min-w-0 shrink flex-col gap-4">
          <GroupTitle>Le Mag</GroupTitle>
          <IconList links={RESOURCES_MAG} current={current} />
        </div>
        <div className="flex w-[292px] min-w-0 shrink flex-col gap-4">
          <GroupTitle>Outils pratiques</GroupTitle>
          <IconList links={RESOURCES_TOOLS} current={current} />
        </div>
        <div className="flex w-[170px] shrink-0 flex-col gap-4">
          <GroupTitle>Hiry</GroupTitle>
          <ul className="flex flex-col gap-[18px] pt-1">
            {RESOURCES_HIRY.map((l) => (
              <li key={l.label}>
                <SmartLink
                  href={l.href!}
                  className="hit text-[17px] leading-6 font-medium text-text transition-colors hover:text-atlantic aria-[current=page]:text-atlantic"
                  aria-current={isCurrent(l.href, current) ? "page" : undefined}
                >
                  {l.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex w-[300px] shrink-0 flex-col gap-4">
          <GroupTitle>À la une</GroupTitle>
          <FeaturedArticle />
        </div>
      </PanelBody>
      <BottomBar
        text="Des guides sourcés, écrits par l'équipe Hiry et mis à jour."
        link={{ label: "Tout le Mag", href: ROUTES.mag }}
      />
    </>
  );
}
