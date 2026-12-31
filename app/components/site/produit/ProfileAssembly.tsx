"use client";

// ============================================================
// Hero de « Profil à 360° » : le profil se compose au défilement.
// Référence : prototypes/hero-profil-360-scroll.html.
// La page défile normalement. Dans le HTML, chaque carte est déjà dans sa
// case ; ce script la décale vers sa place de départ, autour du titre, et
// la ramène à mesure que le bloc remonte. Sans JavaScript et en mouvement
// réduit, le profil est donc complet d'emblée.
// ============================================================
import { useEffect, useRef, type ReactNode } from "react";

/** Départ : [x, y, échelle, rotation, retard]. x : écart au centre de la page. */
type Start = [number, number, number, number, number];

// Desktop : maquette de 1 440 px, y sur un premier écran de 816 px.
const DESK: Record<string, Start> = {
  photo: [-570, 86, 2.6, -6, 0],
  apropos: [-660, 406, 0.55, 4, 0.04],
  accompli: [360, 66, 0.55, 3, 0.02],
  decide: [410, 366, 0.8, -4, 0.08],
  organise: [-510, 626, 0.8, -3, 0.1],
  competences: [300, 560, 0.55, 5, 0.06],
  collabore: [-1020, 536, 0.8, -6, 0.16],
  apprends: [760, 556, 0.8, 6, 0.2],
  moteurs: [-1060, 756, 0.7, -4, 0.24],
  langues: [180, 10, 0.7, 7, 0.12],
  passions: [-680, 266, 0.7, -8, 0.14],
};
// Mobile : maquette de 390 px. y négatif : compté depuis le bas de l'écran.
const MOB: Record<string, Start> = {
  photo: [-177, 40, 1.9, -6, 0],
  apropos: [-231, -160, 0.55, 4, 0.04],
  accompli: [67, 70, 0.55, 5, 0.02],
  decide: [41, -150, 0.72, -4, 0.08],
  organise: [-91, -78, 0.72, -3, 0.1],
  competences: [-87, 34, 0.42, -3, 0.06],
  langues: [67, -50, 0.7, 5, 0.12],
  passions: [-217, -58, 0.7, -6, 0.14],
};

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function ProfileAssembly({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const q = (s: string) => root.querySelector<HTMLElement>(s)!;
    const screen = q("[data-screen]");
    const frame = q("[data-frame]");
    const badge = q("[data-badge]");
    const bubble = q("[data-bubble]");
    const hint = q("[data-hint]");
    const tiles = [...root.querySelectorAll<HTMLElement>("[data-tile]")].map((el, i) => ({
      el,
      i,
      key: el.dataset.tile!,
      slot: el.parentElement!,
      start: null as Start | null,
      // Case d'arrivée, puis place de départ, dans le repère du hero.
      sx: 0,
      sy: 0,
      ix: 0,
      iy: 0,
      cur: null as [number, number, number, number] | null,
    }));

    let land = 1;
    let scale = 1;
    let bubbleY = 0;
    const measure = () => {
      const box = root.getBoundingClientRect();
      const desk = innerWidth >= 1024;
      const w = box.width;
      const h = screen.offsetHeight;
      scale = desk ? Math.min(w / 1440, 1.25) : Math.min(w / 390, 1.6);
      const k = h / 816;
      for (const t of tiles) {
        const s = (desk ? DESK : MOB)[t.key];
        t.start = s ?? null;
        t.cur = null;
        if (!s) {
          t.el.style.transform = "";
          continue;
        }
        const r = t.slot.getBoundingClientRect();
        t.sx = r.left - box.left;
        t.sy = r.top - box.top;
        t.ix = w / 2 + s[0] * scale;
        t.iy = desk ? s[1] * k : s[1] < 0 ? h + s[1] : s[1];
      }
      bubbleY = 204 * k;
      // Le profil est complet quand il arrive sous l'en-tête collant.
      land = Math.max(1, frame.getBoundingClientRect().top + scrollY - (desk ? 110 : 84));
    };

    const draw = (time: number) => {
      const p = clamp(scrollY / land);
      const desk = innerWidth >= 1024;
      hint.style.opacity = String(1 - clamp(p / 0.06));
      badge.style.opacity = String(clamp((p - 0.88) / 0.12));
      bubble.style.opacity = desk ? String(1 - clamp((p - 0.1) / 0.35)) : "0";
      const bx = root.clientWidth / 2 + lerp(370 * scale, 28, p);
      const by = lerp(bubbleY, frame.offsetTop + 28, p) + Math.sin(time * 1.3 + 2) * 5 * (1 - p);
      bubble.style.transform = `translate(${bx}px,${by}px) rotate(${lerp(3, 0, p)}deg) scale(${lerp(Math.min(1, scale), 0.7, p)})`;
      for (const t of tiles) {
        if (!t.start) continue;
        const [, , s0, r0, delay] = t.start;
        const e = clamp((p - delay) / (1 - delay));
        const target: [number, number, number, number] = [
          lerp(t.ix - t.sx, 0, e),
          lerp(t.iy - t.sy, 0, e),
          lerp(s0 * (desk ? scale : 1), 1, e),
          lerp(r0, 0, e),
        ];
        // Petite inertie : la carte suit le défilement dans les 2 sens.
        t.cur = t.cur ? (t.cur.map((v, n) => v + (target[n] - v) * 0.28) as typeof target) : target;
        const [x, y, s, r] = t.cur;
        const bob = Math.sin(time * 1.1 + t.i * 1.7) * 6 * (1 - e);
        t.el.style.transform = `translate(${x.toFixed(2)}px,${(y + bob).toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${s.toFixed(4)})`;
        t.el.style.setProperty("--sh", (1 - e).toFixed(3));
        t.el.style.zIndex = e > 0.99 ? "1" : "5";
      }
    };

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      draw(now / 1000);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (mq.matches) {
        root.classList.remove("live");
        for (const el of [badge, bubble, hint]) el.removeAttribute("style");
        for (const t of tiles) t.el.removeAttribute("style");
        return;
      }
      root.classList.add("live");
      measure();
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(root);
    const ro = new ResizeObserver(sync);
    ro.observe(root);
    mq.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section ref={ref} className="p360 relative [overflow-x:clip]">
      {children}
    </section>
  );
}
