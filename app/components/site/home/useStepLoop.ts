"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/**
 * Boucle d'états des animations de la home (maquettes Figma : chaque état a
 * un délai avant de passer au suivant). La boucle ne tourne que si la moitié
 * de l'élément est visible (IntersectionObserver, seuil 0,5) et s'arrête dès
 * qu'il sort de l'écran. Avec prefers-reduced-motion, elle ne démarre jamais :
 * l'état `rest` (état final) reste affiché.
 */
export function useStepLoop(
  ref: RefObject<HTMLElement | null>,
  delays: readonly number[],
  {
    initial = 0,
    rest = initial,
    ssr = rest,
    threshold = 0.5,
  }: { initial?: number; rest?: number; ssr?: number; threshold?: number } = {},
) {
  // Rendu serveur et sans JavaScript : l'état `ssr` (par défaut l'état final).
  const [step, setStep] = useState(ssr);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // Nombre de tours complets : sert de clé pour le fondu entre 2 tours.
  const [cycle, setCycle] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setStep(rest);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [rest]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        // Premier passage à l'écran : on repart de l'état initial.
        if (e.isIntersecting && !started.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          started.current = true;
          setStep(initial);
        }
        setVisible(e.isIntersecting);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, initial]);

  const running = visible && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      const next = (step + 1) % delays.length;
      if (next === 0) setCycle((c) => c + 1);
      setStep(next);
    }, delays[step]);
    return () => window.clearTimeout(t);
  }, [running, step, delays]);

  const goTo = useCallback((s: number, pause = false) => {
    started.current = true;
    setStep(s);
    setPaused(pause);
  }, []);

  return { step, goTo, running, reduced, cycle };
}
