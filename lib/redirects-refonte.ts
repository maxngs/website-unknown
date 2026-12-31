// ============================================================
// Redirections de la refonte 2027, lues par next.config.ts.
// L'ordre compte : la première règle qui correspond gagne. Chaque règle mène
// à la page finale en 1 seul saut (vérifié par redirects-refonte.test.ts).
// /project/* et /style-guide répondent 410 : voir proxy.ts.
// ============================================================
import { MOVED as MERGED } from "./site/contenu";
import { STUDIES_PUBLISHED } from "./site/navigation";

export interface Redirection {
  source: string;
  destination: string;
  permanent: boolean;
}

const r = (source: string, destination: string, permanent = true): Redirection => ({ source, destination, permanent });

/** Rubriques du Mag en ligne. */
const SILOS = STUDIES_PUBLISHED ? "entreprises|candidats|etudes" : "entreprises|candidats";

/** Pages supprimées ou déplacées. Appliqué sans préfixe et avec /fr. */
const MOVED: [string, string][] = [
  // Pages
  ["/entreprises", "/fr"],
  ["/entreprises/demo", "/fr/demo"],
  ["/hiry-en-bref", "/fr/a-propos"],
  ["/presse", "/fr/a-propos"],
  ["/auteur/:slug*", "/fr/a-propos"],
  ["/auteurs/:slug*", "/fr/a-propos"],
  ["/fonctionnalites/suivi-kanban", "/fr/fonctionnalites/suivi-candidatures"],
  // Le Mag et le glossaire : contenus fusionnés
  ...Object.entries(MERGED),
  // Le Mag : fiches de poste déplacées
  ["/mag/entreprises/fiche-de-poste-:metier", "/fr/recruter/:metier"],
  // Le Mag : silo écoles et étiquettes supprimés
  ["/mag/ecoles/:slug*", "/fr/mag"],
  ["/mag/tag/:tag*", "/fr/mag"],
];

/** Pages qui gardent leur adresse sous /fr : seule l'ancienne forme sans /fr est redirigée. */
const KEPT = [
  "/candidats", "/a-propos", "/contact", "/tarifs", "/fonctionnalites", "/glossaire", "/glossaire/:slug",
  "/mag", "/cgu", "/cgv", "/mentions-legales", "/politique-confidentialite",
];

/**
 * Pages déjà traduites en anglais, à compléter une par une : ["/", "/tarifs"].
 * Pour chacune, déclarer aussi son hreflang anglais (lib/site/seo.ts).
 */
const EN_READY: string[] = [];
/** Pages anglaises qui ont leur équivalent français à la même adresse. */
const EN_SAME = [
  "/candidats", "/contact", "/a-propos", "/tarifs", "/fonctionnalites", "/glossaire", "/mag", "/demo",
  "/cgu", "/cgv", "/mentions-legales", "/politique-confidentialite",
];

export const redirectsRefonte: Redirection[] = [
  // 1. Très anciennes adresses
  r("/index.html", "/fr"),
  r("/entreprise.html", "/fr"),
  r("/entreprise", "/fr"),
  r("/contact.html", "/fr/contact"),
  // Les anciens /blog/<article fusionné> d'abord, puis le reste du blog
  ...MOVED.filter(([s]) => s.startsWith("/mag/")).map(([s, d]) => r(s.replace("/mag/", "/blog/"), d)),
  r("/blog", "/fr/mag"),
  r(`/blog/:silo(${SILOS})/:slug*`, "/fr/mag/:silo/:slug*"),
  r("/blog/:path*", "/fr/mag"),

  // 2. Pages déplacées, avec et sans /fr
  ...MOVED.flatMap(([s, d]) => [r(s, d), r(`/fr${s}`, d)]),

  // 3. Écoles et CFA : page supprimée au lancement (décision du 24 décembre 2026)
  r("/ecoles", "/fr"),
  r("/fr/ecoles", "/fr"),
  //    Études : rubrique masquée tant que rien n'est publié (décision 13). Temporaire.
  ...(STUDIES_PUBLISHED ? [] : [r("/mag/etudes", "/fr/mag", false), r("/fr/mag/etudes", "/fr/mag", false)]),

  // 4. Pages conservées : ajout du /fr
  ...KEPT.map((s) => r(s, `/fr${s}`)),
  r(`/mag/:silo(${SILOS})`, "/fr/mag/:silo"),
  r(`/mag/:silo(${SILOS})/:slug`, "/fr/mag/:silo/:slug"),

  // 5. Anglais : pages traduites au fur et à mesure. Redirection TEMPORAIRE tant que la page n'existe pas.
  //    Dès qu'une page est traduite, ajouter son chemin à EN_READY : elle n'est plus redirigée.
  r("/en/entreprises/demo", "/fr/demo", false),
  r("/en/entreprises", "/fr", false),
  r("/en/presse", "/fr/a-propos", false),
  ...EN_SAME.filter((s) => !EN_READY.includes(s)).map((s) => r(`/en${s}`, `/fr${s}`, false)),
  ...(EN_READY.includes("/") ? [] : [r("/en", "/fr", false)]),
  r(`/en/:path((?!${[...EN_READY, "/__"].map((s) => s.slice(1)).filter(Boolean).join("|")}).+)`, "/fr", false),
];
