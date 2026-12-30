"use client";

// Sommaire « Sur cette page » d'un document légal : la partie en cours est
// mise en avant. Les liens sont dans le HTML du serveur.
import { useEffect, useState } from "react";
import { cx } from "../ui";

export default function SommaireLegal({ entries }: { entries: { id: string; label: string }[] }) {
  const [active, setActive] = useState(entries[0]?.id);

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
  }, [entries]);

  return (
    <ol>
      {entries.map((e) => (
        <li key={e.id}>
          <a
            href={`#${e.id}`}
            aria-current={active === e.id ? "true" : undefined}
            className={cx(
              "block py-[3px] text-[14px] leading-[1.4] transition-colors hover:text-atlantic",
              active === e.id ? "font-medium text-atlantic" : "text-faint",
            )}
          >
            {e.label}
          </a>
        </li>
      ))}
    </ol>
  );
}
