"use client";

// ============================================================
// Les 4 étapes en accordéon (« Comment ça marche »).
// Dès 1 280 px : 4 cartes côte à côte, une seule ouverte, au survol, au
// clic ou au focus clavier (0,55 s). En dessous : cartes empilées, au
// toucher. Chaque carte a un bouton (aria-expanded) et, à part, son lien.
// ============================================================
import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { cx, SmartLink } from "../ui";

export interface AccordionStep {
  kicker: string;
  title: string;
  text: string;
  link: string;
  href: string;
  /** [fond, panneau début, panneau fin, teinte du numéro] */
  colors: [string, string, string, string];
  preview: ReactNode;
}

export default function StepsAccordion({ steps }: { steps: AccordionStep[] }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  const row = () => matchMedia("(min-width: 1280px)").matches;

  return (
    <div className="flex flex-col gap-2.5 xl:h-[540px] xl:flex-row xl:gap-3">
      {steps.map((s, i) => {
        const on = i === open;
        const [bg, p1, p2, tone] = s.colors;
        return (
          <article
            key={s.title}
            className={cx("acc4", on && "open")}
            style={{ "--bg": bg, "--p1": p1, "--p2": p2, "--tone": tone } as CSSProperties}
            onMouseEnter={() => row() && matchMedia("(hover: hover)").matches && setOpen(i)}
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`${id}-${i}`}
                className="acc4-btn"
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && row() && setOpen(i)}
                onClick={() => setOpen(on && !row() ? -1 : i)}
              >
                <span className="acc4-kick">
                  0{i + 1}
                  <span>{s.kicker}</span>
                </span>
                <span className="acc4-title">{s.title}</span>
                <span aria-hidden="true" className="acc4-plus" />
              </button>
            </h3>
            <div id={`${id}-${i}`} inert={!on} className="acc4-body">
              <div className="acc4-in">
                <p className="acc4-text">{s.text}</p>
                <div aria-hidden="true" className="acc4-panel">
                  <span className="acc4-cloud -top-8 -left-10 h-40 w-[220px] opacity-55" />
                  <span className="acc4-cloud -right-16 -bottom-12 h-[200px] w-60 opacity-45" />
                  {s.preview}
                </div>
                <SmartLink href={s.href} className="acc4-link hit">
                  {s.link} <span aria-hidden="true">→</span>
                </SmartLink>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
