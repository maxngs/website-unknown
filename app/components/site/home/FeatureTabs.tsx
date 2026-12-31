"use client";

// Onglets « Fonctionnalités » (Figma 110:7553 ; mobile : accordéon 124:3642).
// Desktop : passage automatique à l'onglet suivant toutes les 7 s, tant que la
// section est visible et que personne n'a cliqué. Mobile : un seul ouvert à
// la fois, pas de passage automatique. Tout le texte est dans le HTML.
import { useEffect, useRef, useState } from "react";
import { SmartLink, cx } from "../ui";
import { DIAGRAMS, DiagramFrame } from "./FeatureDiagrams";

export interface FeatureTab {
  title: string;
  text: string;
  link: string;
  href: string;
}

export default function FeatureTabs({ tabs }: { tabs: FeatureTab[] }) {
  const [active, setActive] = useState(0);
  const [manual, setManual] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || manual) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktop = matchMedia("(min-width: 1024px)");
    let timer = 0;
    let visible = false;
    const schedule = () => {
      clearInterval(timer);
      if (visible && desktop.matches)
        timer = window.setInterval(
          () => setActive((a) => (a + 1) % tabs.length),
          7000,
        );
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        schedule();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    desktop.addEventListener("change", schedule);
    return () => {
      io.disconnect();
      desktop.removeEventListener("change", schedule);
      clearInterval(timer);
    };
  }, [manual, tabs.length]);

  const select = (i: number) => {
    setManual(true);
    setActive(i);
  };

  return (
    <div
      ref={ref}
      className="lg:grid lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-10"
    >
      <div className="border-b border-[#dce3e9] lg:border-b-0">
        {tabs.map((t, i) => {
          const on = i === active;
          const Diagram = DIAGRAMS[i];
          return (
            <div
              key={t.title}
              className={cx(
                "border-t",
                on
                  ? "border-[#dce3e9] lg:border-t-2 lg:border-atlantic"
                  : "border-[#dce3e9]",
              )}
            >
              <h3>
                <button
                  type="button"
                  id={`onglet-${i}`}
                  aria-expanded={on}
                  aria-controls={`onglet-${i}-contenu`}
                  onClick={() => select(i)}
                  className="flex w-full cursor-pointer items-baseline gap-3.5 py-[18px] text-left"
                >
                  <span
                    className={cx(
                      "font-mono text-[12px] leading-4 font-medium tracking-[0.05em]",
                      on ? "text-atlantic" : "text-faint",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cx(
                      "flex-1 leading-[1.25] transition-colors",
                      on
                        ? "text-[19px] font-semibold text-text lg:text-[22px]"
                        : "text-[19px] text-faint hover:text-text",
                    )}
                  >
                    {t.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[20px] leading-none text-muted lg:hidden"
                  >
                    {on ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div
                id={`onglet-${i}-contenu`}
                role="region"
                aria-labelledby={`onglet-${i}`}
                hidden={!on}
                className="pb-6 lg:-mt-2 lg:pb-[18px]"
              >
                <p className="text-[15px] leading-[1.55] text-muted">
                  {t.text}
                </p>
                <div className="mt-5 lg:hidden" aria-hidden="true">
                  <DiagramFrame tab={t.title}>
                    <Diagram />
                  </DiagramFrame>
                </div>
                <SmartLink
                  href={t.href}
                  className="hit mt-4 inline-flex gap-2 text-[14px] leading-5 font-medium text-atlantic hover:underline lg:mt-2.5"
                >
                  {t.link} <span aria-hidden="true">→</span>
                </SmartLink>
              </div>
            </div>
          );
        })}
      </div>
      <div className="hidden min-w-0 lg:block" aria-hidden="true">
        {tabs.map((t, i) => {
          const Diagram = DIAGRAMS[i];
          return (
            <div key={t.title} hidden={i !== active} className="tab-in">
              <DiagramFrame tab={t.title}>
                <Diagram />
              </DiagramFrame>
            </div>
          );
        })}
      </div>
    </div>
  );
}
