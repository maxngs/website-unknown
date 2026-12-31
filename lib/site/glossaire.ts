// Aides du glossaire : lettres, termes liés, liens vers les pages Produit.
import type { GlossaryEntryMeta } from "@/lib/glossaire";
import { getPostsWithContent, toMeta, type BlogPostMeta } from "@/lib/blog";
import { MAG_SILOS } from "./mag";
import { ROUTES } from "./navigation";

export function letterOf(term: string): string {
  return term.normalize("NFD").charAt(0).toUpperCase();
}

/** De A à Z, avec les lettres qui ont au moins un terme. */
export function letters(entries: Pick<GlossaryEntryMeta, "term">[]): { letter: string; used: boolean }[] {
  const used = new Set(entries.map((e) => letterOf(e.term)));
  return Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)).map((letter) => ({ letter, used: used.has(letter) }));
}

/** Page Hiry liée à un terme : nom affiché et texte du lien. */
const PRODUIT: Record<string, { name: string; cta: string }> = {
  [ROUTES.profil360]: { name: "Profil à 360° et Hiron", cta: "Découvrir le profil à 360°" },
  [ROUTES.matching]: { name: "Matching prédictif", cta: "Découvrir le matching prédictif" },
  [ROUTES.redaction]: { name: "Rédaction d'offre et multidiffusion", cta: "Découvrir la rédaction d'offre et la multidiffusion" },
  [ROUTES.veille]: { name: "Veille de profils", cta: "Découvrir la veille de profils" },
  [ROUTES.suivi]: { name: "Suivi des candidatures", cta: "Découvrir le suivi des candidatures" },
  [ROUTES.conformite]: { name: "Conformité", cta: "Découvrir la conformité de Hiry" },
};
export const produit = (href?: string) => (href ? (PRODUIT[href] ?? null) : null);

/** Articles qui citent ce terme, les plus récents d'abord. */
export function articlesFor(slug: string, limit = 2): BlogPostMeta[] {
  return MAG_SILOS.flatMap((s) => getPostsWithContent(s.slug))
    .filter((p) => new RegExp(`/glossaire/${slug}\\b(?!-)`).test(p.content))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)
    .map(toMeta);
}
