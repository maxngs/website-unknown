// ============================================================
// Le Mag : rubriques, sous-thèmes, couvertures, articles à la une.
// Textes : maquettes validées et refonte/pages/mag.md, mag-silo.md.
// ============================================================
import { getAuthor, type Author } from "@/lib/authors";
import { getPostsBySilo, type BlogPostMeta } from "@/lib/blog";
import type { SiloSlug } from "@/lib/silos";
import { ROUTES, STUDIES_PUBLISHED } from "./navigation";

export type MagSilo = SiloSlug;

/** Chapeau de l'accueil du Mag, repris par le flux RSS. */
export const MAG_LEAD =
  "Guides, fiches de poste et conseils pour les PME, les ETI et les candidats. Écrits par l'équipe Hiry, sourcés et mis à jour.";

export interface MagSiloInfo {
  slug: MagSilo;
  name: string;
  href: string;
  /** Carte « Rubriques » de l'accueil : texte, texte court (mobile), ligne mono. */
  card: { text: string; short: string; note: string };
  title: string;
  description: string;
  /** H1 : début, puis fin en dégradé. */
  h1: [string, string];
  lead: string;
}

const SILOS: Record<MagSilo, MagSiloInfo> = {
  entreprises: {
    slug: "entreprises",
    name: "Entreprises",
    href: ROUTES.magEntreprises,
    card: {
      text: "Recruter en PME et en ETI\u00a0: offres, tri, entretiens, conformité.",
      short: "Recruter en PME et ETI",
      note: "Pour celles et ceux qui recrutent",
    },
    title: "Recruter en PME et en ETI\u00a0: guides et conseils | Hiry",
    description:
      "Offres, tri des candidatures, entretiens, IA et conformité\u00a0: les guides de Hiry pour recruter les bons profils en PME et en ETI, sourcés et mis à jour.",
    h1: ["Recruter", "en PME et en ETI."],
    lead: "Offres, tri, entretiens, conformité\u00a0: des guides pratiques pour recruter les bons profils sans y passer vos journées. Écrits par l'équipe Hiry, sourcés et mis à jour.",
  },
  candidats: {
    slug: "candidats",
    name: "Candidats",
    href: ROUTES.magCandidats,
    card: {
      text: "Trouver un stage, une alternance, un premier emploi ou un nouveau poste.",
      short: "Stage, alternance, emploi",
      note: "Pour les candidats",
    },
    title: "Trouver un emploi\u00a0: conseils pour les candidats | Hiry",
    // Pas de description, de titre ni de chapeau dans la fiche : composés avec ses textes. À valider.
    description:
      "CV, entretien, carrière\u00a0: les conseils de Hiry pour trouver un stage, une alternance, un premier emploi ou un nouveau poste.",
    h1: ["Trouver", "un emploi."],
    lead: "Trouver un stage, une alternance, un premier emploi ou un nouveau poste\u00a0: les conseils de l'équipe Hiry.",
  },
  etudes: {
    slug: "etudes",
    name: "Études",
    href: ROUTES.magEtudes,
    card: {
      text: "Les données de Hiry sur ce que le CV ne dit pas.",
      short: "Ce que le CV ne dit pas",
      note: "Méthode publiée, chiffres sourcés",
    },
    title: "Études de Hiry\u00a0: ce que le CV ne dit pas | Hiry",
    description: "Les données de Hiry sur ce que le CV ne dit pas. Méthode publiée, chiffres sourcés.",
    h1: ["Ce que le CV", "ne dit pas."],
    lead: "Les données de Hiry sur ce que le CV ne dit pas. Méthode publiée, chiffres sourcés.",
  },
};

/** Rubriques en ligne. Études : masquée tant que rien n'est publié (décision 13). */
export const MAG_SILOS: MagSiloInfo[] = [
  SILOS.entreprises,
  SILOS.candidats,
  ...(STUDIES_PUBLISHED ? [SILOS.etudes] : []),
];

export function getMagSilo(slug: string): MagSiloInfo | null {
  return MAG_SILOS.find((s) => s.slug === slug) ?? null;
}

export function magPosts(): BlogPostMeta[] {
  return MAG_SILOS.flatMap((s) => getPostsBySilo(s.slug)).sort((a, b) => b.date.localeCompare(a.date));
}

// ── Sous-thèmes (silo Entreprises) ───────────────────────────

/** Déduits des étiquettes des articles : la première règle qui correspond gagne. */
const THEMES: [string, RegExp][] = [
  ["IA et conformité", /conformit|ai act|rgpd/i],
  ["Tri des candidatures", /tri des/i],
  ["Entretiens", /entretien|soft skills/i],
  ["Outils et logiciels", /logiciel|\bats\b/i],
  ["Offres d'emploi", /offre|fiche de poste/i],
];
/** Ordre des puces dans la maquette. */
export const THEME_ORDER = [
  "Offres d'emploi",
  "Tri des candidatures",
  "Entretiens",
  "IA et conformité",
  "Outils et logiciels",
];

export function postTheme(post: Pick<BlogPostMeta, "silo" | "tags">): string | null {
  if (post.silo !== "entreprises") return null;
  return THEMES.find(([, re]) => post.tags.some((t) => re.test(t)))?.[0] ?? null;
}

// ── Couvertures ──────────────────────────────────────────────

/** Mots-clés écrits dans les maquettes. Les autres : première étiquette de l'article. */
const KEYWORDS: Record<string, string> = {
  "trop-de-candidatures-hors-sujet": "Hors sujet",
  "ia-trier-cv-ce-que-dit-la-loi": "IA et loi",
  "cv-format-ats": "CV et ATS",
  "evaluer-soft-skills-entretien": "Entretien",
};
export const coverKeyword = (post: Pick<BlogPostMeta, "slug" | "tags" | "title">): string =>
  KEYWORDS[post.slug] ?? post.tags[0] ?? post.title;

// ── À la une : 1 grande carte et 2 cartes ────────────────────

const UNE = {
  accueil: ["trop-de-candidatures-hors-sujet", "ia-trier-cv-ce-que-dit-la-loi", "cv-format-ats"],
  entreprises: ["trop-de-candidatures-hors-sujet", "ia-trier-cv-ce-que-dit-la-loi", "evaluer-soft-skills-entretien"],
  candidats: ["cv-format-ats", "cv-etudiant-sans-experience", "ia-cv-entretien-nouvelles-regles"],
  etudes: [],
} as const;

/** Les articles choisis, complétés par les plus récents si l'un d'eux disparaît. */
export function pickUne(key: keyof typeof UNE, posts: BlogPostMeta[]): BlogPostMeta[] {
  const chosen = UNE[key].flatMap((slug) => posts.find((p) => p.slug === slug) ?? []);
  return [...chosen, ...posts.filter((p) => !chosen.includes(p))].slice(0, 3);
}

/** Cartes par page de silo (maquette 496:5097). */
export const PAGE_SIZE = 6;

export function siloPages(silo: MagSilo) {
  const all = getPostsBySilo(silo);
  const une = pickUne(silo, all);
  const list = all.filter((p) => !une.includes(p));
  return { all, une, list, pages: Math.max(1, Math.ceil(list.length / PAGE_SIZE)) };
}
export const pageHref = (silo: MagSiloInfo, n: number) => (n === 1 ? silo.href : `${silo.href}/page/${n}`);

// ── Auteurs ──────────────────────────────────────────────────

/** Nom et rôle affichés. Sans fiche d'auteur : l'article est signé par l'équipe. */
export function signature(post: { author?: string; authorSlug?: string }): {
  name: string;
  role: string | null;
  author: Author | null;
} {
  const author = post.authorSlug ? getAuthor(post.authorSlug) : null;
  if (!author) return { name: post.author ?? "Hiry", role: null, author: null };
  return { name: author.name, role: `${author.role.replace("&", "et")} de Hiry`, author };
}
