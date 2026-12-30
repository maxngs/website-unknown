// ============================================================
// Pages fixes du site : date de leur dernière vraie modification, lue par
// sitemap.ts. À changer quand le TEXTE d'une page change, pas à chaque
// déploiement : Google ignore les dates qui bougent sans raison.
// Articles, fiches, termes et textes légaux : date `updated` de leur fichier.
// Comparatifs : RELEVE (app/components/site/comparatif/ui.tsx).
// ============================================================
import { ROUTES } from "./navigation";

export const PAGE_DATES: Record<string, string> = {
  [ROUTES.home]: "2026-12-24",
  [ROUTES.commentCaMarche]: "2026-12-28",
  [ROUTES.fonctionnalites]: "2026-12-28",
  [ROUTES.redaction]: "2026-12-28",
  [ROUTES.profil360]: "2026-12-28",
  [ROUTES.matching]: "2026-12-28",
  [ROUTES.suivi]: "2026-12-28",
  [ROUTES.veille]: "2026-12-28",
  [ROUTES.conformite]: "2026-12-28",
  [ROUTES.pme]: "2026-12-28",
  [ROUTES.eti]: "2026-12-28",
  [ROUTES.tarifs]: "2026-12-28",
  [ROUTES.candidats]: "2026-12-28",
  [ROUTES.aPropos]: "2026-12-28",
  [ROUTES.demo]: "2026-12-24",
  [ROUTES.contact]: "2026-12-29",
};

/**
 * Pages clés qui ont un jumeau en Markdown (« /fr/tarifs.md »), pour les IA.
 * Fichiers écrits par scripts/gen-markdown.mjs dans public/ : à relancer
 * après toute modification de texte.
 */
export const MARKDOWN_PAGES: string[] = [
  ROUTES.aPropos,
  ROUTES.home,
  ROUTES.commentCaMarche,
  ROUTES.fonctionnalites,
  ROUTES.redaction,
  ROUTES.profil360,
  ROUTES.matching,
  ROUTES.suivi,
  ROUTES.veille,
  ROUTES.conformite,
  ROUTES.pme,
  ROUTES.eti,
  ROUTES.comparatifAts,
  ROUTES.comparatifPme,
  ROUTES.tarifs,
  ROUTES.candidats,
];
