"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Moteur des transitions entre sections. À monter 1 fois dans app/[locale]/layout.tsx.
 * Il écrit des variables CSS (0 → 1) sur les éléments ; tout le mouvement est décrit en CSS.
 *
 *   data-t="départ,arrivée"   → --p   (part de la hauteur d'écran où se trouve le haut de l'élément)
 *   data-q="départ,arrivée"   → --q   (2e progression, si besoin)
 *   data-cover="id"           → --cover, sur la section recouverte par la section #id
 *   data-in                   → --in  (fenêtre du hero : 0 en haut de page, 1 quand elle
 *                                     arrive à 22 % du haut de l'écran)
 *
 * Sans JavaScript ou avec prefers-reduced-motion, rien n'est écrit : le CSS lit
 * var(--p, 1), donc l'état final. Le contenu reste toujours visible et lisible par Google.
 */
type Item = { el: HTMLElement; name: string; from: number; to: number; last: number };
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const topOf = (el: HTMLElement | null) => {
  let t = 0;
  while (el) { t += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
  return t;
};

export default function SectionTransitions() {
  // Navigation côté client : les éléments de la nouvelle page sont mesurés.
  const pathname = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let items: Item[] = [], raf = 0, target = scrollY, y = scrollY, timer = 0;

    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const tick = () => {
      raf = 0;
      y += (target - y) * 0.2;
      if (Math.abs(target - y) < 0.4) y = target;
      for (const i of items) {
        const p = +(1 - Math.pow(1 - clamp((y - i.from) / (i.to - i.from || 1)), 1.7)).toFixed(4);
        if (p !== i.last) { i.last = p; i.el.style.setProperty(i.name, String(p)); }
      }
      if (y !== target) kick();
    };
    // Toutes les mesures sont faites ici, jamais pendant le défilement.
    const measure = () => {
      const vh = innerHeight;
      const covers = [...document.querySelectorAll<HTMLElement>("[data-cover]")];
      covers.forEach((e) => { e.style.position = "relative"; });
      items = [];
      const add = (el: HTMLElement, name: string, at: number, a: number, b: number) =>
        items.push({ el, name, from: at - a * vh, to: at - b * vh, last: -1 });
      for (const [attr, name] of [["t", "--p"], ["q", "--q"]] as const)
        document.querySelectorAll<HTMLElement>(`[data-${attr}]`).forEach((el) => {
          const [a, b] = el.dataset[attr]!.split(",").map(Number);
          add(el, name, topOf(el), a, b);
        });
      document.querySelectorAll<HTMLElement>("[data-in]").forEach((el) =>
        items.push({ el, name: "--in", from: 0, to: Math.max(160, topOf(el) - vh * 0.22), last: -1 }),
      );
      covers.forEach((el) => {
        const next = document.getElementById(el.dataset.cover!);
        if (next) add(el, "--cover", topOf(next), 1, 0.1);
        el.style.setProperty("--stick", `${Math.min(0, vh - el.offsetHeight)}px`);
      });
      covers.forEach((e) => { e.style.position = ""; });
      kick();
    };
    const onScroll = () => { target = scrollY; kick(); };
    const onResize = () => { clearTimeout(timer); timer = window.setTimeout(measure, 120); };

    measure();
    addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onResize); // images, polices, FAQ ouverte
    ro.observe(document.body);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      ro.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer);
      items.forEach((i) => i.el.style.removeProperty(i.name));
    };
  }, [pathname]);
  return null;
}
