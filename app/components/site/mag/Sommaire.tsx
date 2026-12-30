"use client";

// Sommaire collant d'un article ou d'une fiche : partie en cours et, pour un
// article, progression de lecture. Les liens sont dans le HTML du serveur.
import { useEffect, useState } from "react";
import { cx } from "../ui";

export interface Entry {
  id: string;
  label: string;
}

export default function Sommaire({
  entries,
  title,
  minutes,
  target = "lecture",
}: {
  entries: Entry[];
  title: string;
  /** Temps de lecture : affiche la barre « Lu à … ». */
  minutes?: number;
  /** id du texte mesuré. */
  target?: string;
}) {
  const [active, setActive] = useState(entries[0]?.id);
  const [read, setRead] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = entries[0]?.id;
      for (const e of entries) {
        const el = document.getElementById(e.id);
        if (el && el.getBoundingClientRect().top <= line) current = e.id;
      }
      setActive(current);
      const box = document.getElementById(target)?.getBoundingClientRect();
      if (box) {
        const done = (window.innerHeight - box.top) / box.height;
        setRead(Math.round(Math.min(1, Math.max(0, box.top > line ? 0 : done)) * 100));
      }
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries, target]);

  return (
    <>
      <nav aria-label={title}>
        <p className="font-mono text-[11px] leading-4 font-medium tracking-[0.06em] text-faint uppercase">{title}</p>
        <ol className="mt-3">
          {entries.map((e, i) => (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                aria-current={active === e.id ? "true" : undefined}
                className={cx(
                  "flex min-h-9 items-start gap-2.5 border-l-2 py-2 pr-2 pl-3 text-[13.5px] leading-[1.4] transition-colors",
                  active === e.id
                    ? "rounded-r-[8px] border-atlantic bg-accent font-medium text-text"
                    : "border-line text-muted hover:text-atlantic",
                )}
              >
                <span aria-hidden="true" className="pt-0.5 font-mono text-[11px] leading-4 text-atlantic">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">{e.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {minutes && (
        <div aria-hidden="true" className="mt-5">
          <div className="h-1 overflow-hidden rounded-full bg-line">
            <div className="h-full bg-culture" style={{ width: `${read}%` }} />
          </div>
          <p className="mt-2 font-mono text-[11px] leading-4 text-faint">
            Lu à {read}&nbsp;% · {minutes}&nbsp;min
          </p>
        </div>
      )}
    </>
  );
}
