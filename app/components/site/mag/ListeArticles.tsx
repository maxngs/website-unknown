"use client";

// Liste d'articles filtrable. Toutes les cartes sont dans le HTML : celles
// qui ne sont pas affichées sont masquées, pas absentes.
import { useState, type ReactNode } from "react";
import { cx } from "../ui";

export interface ListeItem {
  key: string;
  /** Rubrique ou sous-thème. */
  group: string | null;
  /** Affichée sans filtre. */
  shown: boolean;
  node: ReactNode;
}

export default function ListeArticles({
  items,
  groups,
  more,
  children,
  headline,
}: {
  items: ListeItem[];
  groups: string[];
  /** Bouton qui affiche toute la liste (accueil du Mag). */
  more?: string;
  /** Encart et pagination : masqués quand un filtre est actif. */
  children?: ReactNode;
  /** Titre, à gauche des filtres. */
  headline: ReactNode;
}) {
  const [group, setGroup] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const visible = (it: ListeItem) => (group ? it.group === group : all || it.shown);
  const count = items.filter(visible).length;

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-5">
        {headline}
        {groups.length > 1 && (
          <div role="group" aria-label="Filtrer les articles" className="flex flex-wrap gap-2">
            {[null, ...groups].map((g) => (
              <button
                key={g ?? "tous"}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={cx(
                  "hit cursor-pointer rounded-pill border px-3.5 py-1.5 text-[14px] leading-5 font-medium transition-colors",
                  group === g ? "border-text bg-text text-white" : "border-line bg-white text-text hover:border-atlantic",
                )}
              >
                {g ?? "Tous"}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="sr-only" role="status">
        {group ? `${count} article${count > 1 ? "s" : ""}` : ""}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:mt-8 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.key} hidden={!visible(it)} className="min-w-0">
            {it.node}
          </li>
        ))}
      </ul>
      {more && !group && !all && items.some((it) => !it.shown) && (
        <p className="mt-6 text-center lg:mt-8">
          <button type="button" onClick={() => setAll(true)} className="btn btn-quiet cursor-pointer max-sm:w-full">
            {more}
          </button>
        </p>
      )}
      <div hidden={!!group}>{children}</div>
    </>
  );
}
