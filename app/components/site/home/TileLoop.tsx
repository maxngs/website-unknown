"use client";

// Boucle des 4 tuiles de la section Tarifs (Figma 93:3610, 93:3903,
// 90:3536, 90:3648). Le HTML du serveur montre l'état « Attente » (final) ;
// quand la moitié de la section est visible, les tuiles alternent entre
// la scène (data-phase="a") et le résultat (data-phase="b"). Tout le
// mouvement est en CSS (site.css, « Tuiles Tarifs »).
import { useRef, type ReactNode } from "react";
import { useStepLoop } from "./useStepLoop";

const DELAYS = [2600, 4200] as const;

export default function TileLoop({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { step } = useStepLoop(ref, DELAYS, { initial: 0, rest: 1 });
  return (
    <div ref={ref} data-phase={step === 0 ? "a" : "b"} className={className}>
      {children}
    </div>
  );
}
