"use client";
// ============================================================
// Navigation desktop et mega menu (refonte/pages/mega-menu.md, « Notes pour
// le dev ») :
// - ouverture au survol (100 ms) et au clic ; fermeture 200 ms après la
//   sortie, avec Échap ou un clic à l'extérieur ;
// - fondu de 150 ms, aucun mouvement si prefers-reduced-motion (site.css) ;
// - passer d'un menu à l'autre change le contenu sans refermer le panneau ;
// - page derrière assombrie ; button + aria-expanded + aria-controls.
// Les panneaux arrivent du serveur (props) : leur HTML est rendu menu fermé.
// ============================================================
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import NextLink from "next/link";
import { Chevron } from "../Icon";
import { cx } from "../ui";

export interface NavPanel {
  id: string;
  label: string;
  content: ReactNode;
}

export interface NavDirectLink {
  label: string;
  href: string;
  /** Place du lien parmi les menus (index d'insertion). */
  after: number;
}

const OPEN_DELAY = 100;
const CLOSE_DELAY = 200;

export default function DesktopNav({
  panels,
  links,
  current,
}: {
  panels: NavPanel[];
  links: NavDirectLink[];
  current?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  // Passage direct d'un panneau à l'autre : pas de fondu.
  const [instant, setInstant] = useState(false);
  const [backdropTop, setBackdropTop] = useState(0);
  const rootRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const uid = useId();
  const panelId = (id: string) => `${uid}-panel-${id}`;
  const triggerId = (id: string) => `${uid}-trigger-${id}`;

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };

  const show = useCallback((id: string) => {
    setOpen((prev) => {
      setInstant(prev !== null && prev !== id);
      return id;
    });
  }, []);

  const close = useCallback(() => {
    clearTimer();
    setInstant(false);
    setOpen(null);
  }, []);

  // Un clic juste après une ouverture au survol ne doit pas refermer.
  const hoverOpenedAt = useRef(0);
  const scheduleOpen = (id: string) => {
    clearTimer();
    if (open !== null) {
      show(id);
      return;
    }
    timer.current = setTimeout(() => {
      hoverOpenedAt.current = Date.now();
      show(id);
    }, OPEN_DELAY);
  };
  const scheduleClose = () => {
    clearTimer();
    timer.current = setTimeout(close, CLOSE_DELAY);
  };

  // Le fond assombri commence sous le header (bandeau et header restent nets).
  useEffect(() => {
    if (open === null) return;
    const header = rootRef.current?.closest("header");
    const update = () => setBackdropTop(Math.max(0, header?.getBoundingClientRect().bottom ?? 0));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  // Échap et clic à l'extérieur.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = document.getElementById(triggerId(open));
      close();
      trigger?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
    // triggerId ne dépend que de uid, stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, close]);

  useEffect(() => clearTimer, []);

  // Le focus qui quitte le menu (Tab) le referme.
  const onBlur = (e: React.FocusEvent) => {
    if (open !== null && !rootRef.current?.contains(e.relatedTarget as Node)) close();
  };

  const items: ReactNode[] = panels.map((p) => {
    const isOpen = open === p.id;
    return (
      <li key={p.id} onMouseEnter={() => scheduleOpen(p.id)}>
        <button
          type="button"
          id={triggerId(p.id)}
          aria-expanded={isOpen}
          aria-controls={panelId(p.id)}
          onClick={() => {
            clearTimer();
            if (!isOpen) show(p.id);
            else if (Date.now() - hoverOpenedAt.current > 400) close();
          }}
          className={cx(
            "hit flex items-center gap-1.5 rounded-pill px-3.5 py-[9px] text-[14.5px] leading-[1.4] transition-colors",
            isOpen ? "bg-sky-pale font-medium text-atlantic" : "text-text hover:text-atlantic",
          )}
        >
          {p.label}
          <Chevron className={cx("transition-transform duration-150", isOpen && "rotate-180")} />
        </button>
        <div
          id={panelId(p.id)}
          inert={!isOpen}
          className={cx(
            "absolute inset-x-0 top-full z-50 overflow-hidden rounded-b-[28px] bg-white shadow-panel",
            !instant && "transition-[opacity,visibility] duration-150",
            isOpen ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          {p.content}
        </div>
      </li>
    );
  });
  for (const l of [...links].sort((a, b) => b.after - a.after)) {
    items.splice(
      l.after,
      0,
      <li key={l.href} onMouseEnter={open !== null ? scheduleClose : undefined}>
        <NextLink
          href={l.href}
          aria-current={current === l.href ? "page" : undefined}
          className="hit flex rounded-pill px-3.5 py-[9px] text-[14.5px] leading-[1.4] text-text transition-colors hover:text-atlantic aria-[current=page]:font-medium aria-[current=page]:text-atlantic"
        >
          {l.label}
        </NextLink>
      </li>,
    );
  }

  return (
    <nav
      ref={rootRef}
      aria-label="Navigation principale"
      onMouseLeave={scheduleClose}
      onMouseEnter={() => open !== null && clearTimer()}
      onBlur={onBlur}
    >
      <ul className="flex items-center gap-1">{items}</ul>
      <div
        aria-hidden="true"
        onClick={close}
        onMouseEnter={scheduleClose}
        style={{ top: backdropTop }}
        className={cx(
          "fixed inset-x-0 bottom-0 z-40 bg-night/30 transition-[opacity,visibility] duration-150",
          open !== null ? "visible opacity-100" : "invisible opacity-0",
        )}
      />
    </nav>
  );
}
