"use client";
// ============================================================
// Menu mobile « bento » (Figma 510:5073, 510:5137, 510:5213, 510:5263).
// 4 écrans : accueil, Produit, Solutions, Ressources, avec retour « ← Menu ».
// « Se connecter » et « Réserver une démo » restent collés en bas.
// Tout est rendu dans le HTML du serveur, menu fermé compris (attribut
// hidden) : les liens restent lisibles par Google et les IA.
// ============================================================
import { useEffect, useRef, useState, type ReactNode } from "react";
import NextLink from "next/link";
import Logo from "../Logo";
import Icon from "../Icon";
import ProfilePreview from "../ProfilePreview";
import { cx } from "../ui";
import { APP_LINKS, MOBILE, ROUTES, type IconName, type MenuLink } from "@/lib/site/navigation";

type Screen = "home" | "product" | "solutions" | "resources";

const SCREEN_TITLES: Record<Exclude<Screen, "home">, string> = {
  product: MOBILE.product.title,
  solutions: MOBILE.solutions.title,
  resources: MOBILE.resources.title,
};

function Arrow({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cx("text-[17px] leading-6", className)}>
      →
    </span>
  );
}

/** Tuile : icône et flèche en haut, titre et description en bas. */
function Tile({
  title,
  text,
  icon,
  glyph,
  href,
  onOpen,
  className,
  titleClass = "text-[21px] leading-7",
  textClass = "text-muted",
  iconClass = "text-atlantic",
}: {
  title: string;
  text?: string;
  icon?: IconName;
  /** Signe à la place d'une icône (« € »). */
  glyph?: string;
  href?: string;
  onOpen?: () => void;
  className?: string;
  titleClass?: string;
  textClass?: string;
  iconClass?: string;
}) {
  const inner = (
    <>
      <span className={cx("flex items-start justify-between", iconClass)}>
        {icon ? (
          <Icon name={icon} size={24} />
        ) : (
          <span aria-hidden="true" className="text-[22px] leading-6 font-medium">
            {glyph}
          </span>
        )}
        <Arrow />
      </span>
      <span className="mt-auto flex flex-col gap-1 pt-3">
        <span className={cx("font-medium", titleClass)}>{title}</span>
        {text && <span className={cx("text-[13px] leading-[1.4]", textClass)}>{text}</span>}
      </span>
    </>
  );
  const cls = cx("flex min-w-0 flex-col rounded-[20px] p-4 text-left", className);
  if (href)
    return (
      <NextLink href={href} className={cls}>
        {inner}
      </NextLink>
    );
  return (
    <button type="button" onClick={onOpen} className={cls}>
      {inner}
    </button>
  );
}

/** Liste de liens dans un bloc bordé. */
function LinkList({ links }: { links: readonly MenuLink[] }) {
  return (
    <ul className="rounded-[20px] border border-line px-4">
      {links.map((l) => (
        <li key={l.label} className="border-b border-line last:border-b-0">
          <NextLink
            href={l.href!}
            className="flex min-h-12 items-center justify-between gap-3 py-[13px] text-[15.5px] leading-[22px] font-medium text-text"
          >
            {l.label}
            <Arrow className="text-atlantic" />
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 font-mono text-[12px] leading-4 font-medium tracking-[0.08em] text-atlantic uppercase">
      {children}
    </p>
  );
}

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<Screen>("home");
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    openerRef.current?.focus();
  };
  const go = (s: Screen) => {
    setScreen(s);
    // Le focus suit l'écran affiché.
    requestAnimationFrame(() => {
      const target = dialogRef.current?.querySelector<HTMLElement>(
        s === "home" ? "[data-menu-first]" : "[data-menu-back]",
      );
      target?.focus();
    });
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        openerRef.current?.focus();
        return;
      }
      // Le focus reste dans le menu.
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((el) => el.offsetParent !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    // Passage en desktop : le menu se referme.
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  // Un lien suivi referme le menu.
  const onDialogClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) setOpen(false);
  };

  const { product, solutions, pricing, resources, candidates } = MOBILE;

  return (
    <>
      <button
        ref={openerRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label="Ouvrir le menu"
        onClick={() => {
          setScreen("home");
          setOpen(true);
        }}
        className="-mr-3 grid size-11 place-items-center text-text"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M3 5h14M3 10h14M3 15h14" />
        </svg>
      </button>

      <div
        id="menu-mobile"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        onClick={onDialogClick}
        className="fixed inset-0 z-[70] flex flex-col bg-white xl:hidden [&[hidden]]:hidden"
      >
        {/* En-tête */}
        <div className="flex shrink-0 items-center justify-between px-5 py-3">
          {screen === "home" ? (
            <NextLink href={ROUTES.home} className="hit text-text" data-menu-first>
              <Logo className="h-6 w-auto" />
            </NextLink>
          ) : (
            <button
              type="button"
              onClick={() => go("home")}
              data-menu-back
              className="hit flex items-center gap-2 text-[16px] leading-6 font-medium text-atlantic"
            >
              <span aria-hidden="true">←</span> Menu
            </button>
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Fermer le menu"
            className="grid size-11 place-items-center rounded-full bg-soft text-[18px] leading-none text-text"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Écrans */}
        <nav aria-label="Menu mobile" className="min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-3">
          {screen !== "home" && (
            <p className="mb-4 text-[32px] leading-10 font-semibold tracking-[-0.01em] text-text">
              {SCREEN_TITLES[screen]}
            </p>
          )}

          {/* Accueil */}
          <div hidden={screen !== "home"} className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => go("product")}
              className="relative flex h-[244px] flex-col overflow-hidden rounded-[24px] bg-tile-gradient p-[18px] text-left text-white"
            >
              <span className="text-[30px] leading-9 font-semibold">{product.title}</span>
              <span className="mt-1.5 max-w-[160px] text-[14.5px] leading-[1.45] text-[#dbebf5]">
                {product.text}
              </span>
              <span className="mt-auto text-[15px] leading-5 font-medium text-sky">
                Découvrir <span aria-hidden="true">→</span>
              </span>
              <ProfilePreview className="absolute right-[18px] bottom-[18px] w-[158px]" />
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <Tile
                title={solutions.title}
                text={solutions.text}
                icon="pme"
                onOpen={() => go("solutions")}
                className="h-[190px] bg-sky text-text"
              />
              <Tile
                title={pricing.title}
                text={pricing.text}
                glyph="€"
                href={pricing.href}
                className="h-[190px] bg-sky-pale text-text"
              />
              <Tile
                title={resources.title}
                text={resources.text}
                icon="glossaire"
                onOpen={() => go("resources")}
                className="h-[190px] bg-soft text-text"
              />
              <Tile
                title={candidates.title}
                text={candidates.text}
                icon="profil"
                href={candidates.href}
                className="h-[190px] bg-lavender text-text"
                iconClass="text-violet"
                textClass="text-[#5c5c80]"
              />
            </div>
          </div>

          {/* Produit */}
          <div hidden={screen !== "product"} className="flex flex-col gap-2.5">
            <NextLink
              href={product.feature.href}
              className="flex min-h-[164px] items-center gap-3 rounded-[24px] bg-sky p-4 text-text"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[19px] leading-6 font-medium">{product.feature.label}</span>
                <span className="text-[14px] leading-5">{product.feature.text}</span>
              </span>
              <ProfilePreview className="w-[156px] shrink-0" />
            </NextLink>
            <div className="grid grid-cols-2 gap-2.5">
              {product.tiles.map((t) => (
                <Tile
                  key={t.label}
                  title={t.label}
                  icon={t.icon}
                  href={t.href}
                  className="min-h-[104px] bg-soft text-text"
                  titleClass="text-[16.5px] leading-[1.3]"
                />
              ))}
            </div>
            <LinkList links={product.links} />
          </div>

          {/* Solutions */}
          <div hidden={screen !== "solutions"} className="flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <Tile
                title={solutions.pme.label}
                text={solutions.pme.text}
                icon="pme"
                href={solutions.pme.href}
                className="h-[178px] bg-sky text-text"
              />
              <Tile
                title={solutions.eti.label}
                text={solutions.eti.text}
                icon="eti"
                href={solutions.eti.href}
                className="h-[178px] bg-tile-gradient text-white"
                titleClass="text-[19px] leading-6"
                textClass="text-[#dbebf5]"
                iconClass="text-white"
              />
            </div>
            <NextLink
              href={solutions.salons.href}
              className="flex min-h-[112px] flex-col rounded-[20px] bg-soft p-4 text-text"
            >
              <span className="flex items-start justify-between text-atlantic">
                <span className="font-mono text-[12px] leading-4 font-medium tracking-[0.08em] uppercase">
                  {solutions.salons.eyebrow}
                </span>
                <Arrow />
              </span>
              <span className="mt-auto pt-3 text-[17px] leading-6 font-medium">{solutions.salons.label}</span>
              <span className="text-[13px] leading-[1.4] text-muted">{solutions.salons.text}</span>
            </NextLink>
            <GroupTitle>Comparer</GroupTitle>
            <LinkList links={solutions.compare} />
          </div>

          {/* Ressources */}
          <div hidden={screen !== "resources"} className="flex flex-col gap-2.5">
            <GroupTitle>Le Mag</GroupTitle>
            <div className="grid grid-cols-2 gap-2.5">
              <Tile
                title={resources.mag[0].label}
                text={resources.mag[0].text}
                icon={resources.mag[0].icon}
                href={resources.mag[0].href}
                className="min-h-[122px] bg-tile-gradient text-white"
                titleClass="text-[17px] leading-6"
                textClass="text-[#dbebf5]"
                iconClass="text-white"
              />
              <Tile
                title={resources.mag[1].label}
                text={resources.mag[1].text}
                icon={resources.mag[1].icon}
                href={resources.mag[1].href}
                className="min-h-[122px] bg-lavender text-text"
                titleClass="text-[17px] leading-6"
                textClass="text-[#5c5c80]"
                iconClass="text-violet"
              />
            </div>
            <GroupTitle>Outils pratiques</GroupTitle>
            <div className="grid grid-cols-2 gap-2.5">
              {resources.tools.map((t) => (
                <Tile
                  key={t.label}
                  title={t.label}
                  text={t.text}
                  icon={t.icon}
                  href={t.href}
                  className="min-h-[116px] bg-sky-pale text-text"
                  titleClass="text-[17px] leading-6"
                />
              ))}
            </div>
            <GroupTitle>Hiry</GroupTitle>
            <LinkList links={resources.hiry} />
          </div>
        </nav>

        {/* Actions collées en bas */}
        <div className="flex shrink-0 gap-2.5 px-5 pt-3 pb-7">
          <a
            href={APP_LINKS.signin}
            className="flex min-h-[52px] items-center justify-center rounded-pill border border-line px-[18px] text-[15.5px] leading-5 font-medium text-text"
          >
            Se connecter
          </a>
          <NextLink
            href={ROUTES.demo}
            className="flex min-h-[52px] flex-1 items-center justify-center rounded-pill bg-atlantic px-[18px] text-[15.5px] leading-5 font-semibold text-white"
          >
            Réserver une démo
          </NextLink>
        </div>
      </div>
    </>
  );
}
