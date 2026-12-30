"use client";

// Barre A–Z collante du glossaire. Les liens marchent sans JavaScript ; le
// script ne fait que marquer la lettre en cours.
import { useEffect, useRef, useState } from "react";
import { cx } from "../ui";

export default function BarreLettres({ letters }: { letters: { letter: string; used: boolean }[] }) {
  const firstUsed = letters.find((l) => l.used)?.letter;
  const [active, setActive] = useState(firstUsed);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = firstUsed;
      for (const el of document.querySelectorAll<HTMLElement>("[data-lettre]"))
        if (el.getBoundingClientRect().top <= 200) current = el.dataset.lettre;
      setActive(current);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [firstUsed]);

  // En mobile, la barre suit la lettre en cours (défilement horizontal seul).
  useEffect(() => {
    const ul = list.current;
    const el = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && el && ul.scrollWidth > ul.clientWidth) ul.scrollLeft = el.offsetLeft - ul.clientWidth / 2 + el.offsetWidth / 2;
  }, [active]);

  return (
    <nav aria-label="Termes par lettre" className="sticky top-[68px] z-20 border-y border-line bg-white xl:top-[84px]">
      <ul ref={list} className="relative mx-auto flex max-w-[1200px] gap-1.5 overflow-x-auto px-5 py-3 [scrollbar-width:none] lg:justify-center lg:gap-1.5">
        {letters.map(({ letter, used }) => (
          <li key={letter} className="shrink-0">
            {used ? (
              <a
                href={`#lettre-${letter}`}
                aria-current={active === letter ? "true" : undefined}
                className={cx(
                  "hit grid size-8 place-items-center rounded-[8px] font-mono text-[13px] font-medium lg:size-9",
                  active === letter ? "bg-text text-white" : "bg-soft text-atlantic hover:bg-accent",
                )}
              >
                {letter}
              </a>
            ) : (
              <span aria-hidden="true" className="grid size-8 place-items-center font-mono text-[13px] text-[#c3ccd4] lg:size-9">{letter}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
