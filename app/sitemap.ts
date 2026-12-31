// Plan du site : uniquement des adresses finales (200, indexables), avec la
// date réelle de leur dernière modification. Pas d'anglais au lancement
// (décision 14). Ni priorité ni fréquence : Google ne les lit pas.
import type { MetadataRoute } from "next";
import { RELEVE } from "@/app/components/site/comparatif/ui";
import { getPostsBySilo } from "@/lib/blog";
import { getAllGlossaryEntries } from "@/lib/glossaire";
import { getFiche, getFiches } from "@/lib/site/fiches";
import { getLegalDoc, LEGAL_NAV } from "@/lib/site/legal";
import { MAG_SILOS, magPosts, pageHref, siloPages } from "@/lib/site/mag";
import { ROUTES } from "@/lib/site/navigation";
import { PAGE_DATES } from "@/lib/site/pages";
import { absoluteUrl } from "@/lib/site/seo";

/** Date la plus récente d'une liste : une page de liste change avec ses éléments. */
const latest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1);

export default function sitemap(): MetadataRoute.Sitemap {
  const fiches = getFiches().map((f) => ({ path: f.href, date: getFiche(f.metier)?.post.dateModified }));
  const termes = getAllGlossaryEntries().map((e) => ({ path: `/fr${e.href}`, date: e.updated }));

  const pages: { path: string; date?: string }[] = [
    ...Object.entries(PAGE_DATES).map(([path, date]) => ({ path, date })),
    { path: ROUTES.comparatifAts, date: RELEVE.iso },
    { path: ROUTES.comparatifPme, date: RELEVE.iso },

    { path: ROUTES.mag, date: latest(magPosts().map((p) => p.dateModified)) },
    ...MAG_SILOS.flatMap((silo) => {
      const posts = getPostsBySilo(silo.slug);
      const date = latest(posts.map((p) => p.dateModified));
      return [
        ...Array.from({ length: siloPages(silo.slug).pages }, (_, i) => ({ path: pageHref(silo, i + 1), date })),
        ...posts.map((p) => ({ path: `/fr${p.href}`, date: p.dateModified })),
      ];
    }),

    { path: ROUTES.recruter, date: latest(fiches.map((f) => f.date)) },
    ...fiches,
    { path: ROUTES.glossaire, date: latest(termes.map((t) => t.date)) },
    ...termes,

    ...LEGAL_NAV.map((d) => ({ path: d.href, date: getLegalDoc(d.slug).updated })),
  ];

  return pages.map(({ path, date }) => ({ url: absoluteUrl(path), ...(date ? { lastModified: date } : {}) }));
}
