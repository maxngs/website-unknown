// ============================================================
// Navigation du site : source unique du header, du mega menu, du menu
// mobile et du footer.
//
// Textes : maquettes validées (Figma, page « ✅ Pages validées »),
// mega menu desktop 506:450 / 506:566 / 506:682, mobile 510:5073 à
// 510:5263, footer 496:4979 / 496:5075. Liens : refonte/pages/mega-menu.md
// et footer.md. Seules les pages prévues au lancement y figurent.
// ============================================================

export const ROUTES = {
  home: "/fr",
  demo: "/fr/demo",
  tarifs: "/fr/tarifs",
  candidats: "/fr/candidats",
  commentCaMarche: "/fr/comment-ca-marche",
  fonctionnalites: "/fr/fonctionnalites",
  redaction: "/fr/fonctionnalites/redaction-offre-multidiffusion",
  profil360: "/fr/fonctionnalites/profil-360-hiron",
  matching: "/fr/fonctionnalites/matching-predictif",
  suivi: "/fr/fonctionnalites/suivi-candidatures",
  veille: "/fr/fonctionnalites/veille-profils",
  conformite: "/fr/conformite",
  pme: "/fr/solutions/pme",
  eti: "/fr/solutions/eti",
  salons: "/fr/solutions/eti#salons",
  comparatifAts: "/fr/comparatif/ats-classique",
  comparatifPme: "/fr/comparatif/logiciel-recrutement-pme",
  mag: "/fr/mag",
  magEntreprises: "/fr/mag/entreprises",
  magCandidats: "/fr/mag/candidats",
  magEtudes: "/fr/mag/etudes",
  recruter: "/fr/recruter",
  glossaire: "/fr/glossaire",
  aPropos: "/fr/a-propos",
  presse: "/fr/a-propos#presse",
  contact: "/fr/contact",
  mentionsLegales: "/fr/mentions-legales",
  cgu: "/fr/cgu",
  cgv: "/fr/cgv",
  confidentialite: "/fr/politique-confidentialite",
} as const;

/** Liens confirmés (decisions-et-points-ouverts.md). */
export const APP_LINKS = {
  signupCandidate: "https://app.hiry.fr/auth/signup?role=candidate",
  signin: "https://app.hiry.fr/auth/signin",
} as const;

/**
 * Études : rubrique et liens masqués tant qu'aucune étude n'est publiée
 * (décision 13, première étude prévue en mars 2027). Passer à true le
 * jour de la publication.
 */
export const STUDIES_PUBLISHED = false;

export type IconName =
  | "redaction"
  | "profil"
  | "matching"
  | "suivi"
  | "veille"
  | "site"
  | "pme"
  | "eti"
  | "ats"
  | "liste"
  | "entreprises"
  | "candidats"
  | "etudes"
  | "fiche"
  | "glossaire";

export interface MenuLink {
  label: string;
  text?: string;
  /** Absent : élément « bientôt », affiché sans lien. */
  href?: string;
  icon?: IconName;
  soon?: boolean;
}

// ── Mega menu desktop ─────────────────────────────────────────

export const PRODUCT_DISCOVER: MenuLink[] = [
  { label: "Comment ça marche", text: "Le parcours complet, de l'offre à l'embauche.", href: ROUTES.commentCaMarche },
  { label: "Toutes les fonctionnalités", text: "La vue d'ensemble de l'ATS.", href: ROUTES.fonctionnalites },
  { label: "Conformité", text: "RGPD, AI Act et décision humaine.", href: ROUTES.conformite },
];

export const PRODUCT_FEATURES: MenuLink[] = [
  { label: "Rédaction d'offre et diffusion", text: "Une offre claire, sur une dizaine de jobboards.", href: ROUTES.redaction, icon: "redaction" },
  { label: "Profil à 360° et Hiron", text: "Un échange de 10 à 15 min, pas un simple CV.", href: ROUTES.profil360, icon: "profil" },
  { label: "Matching prédictif", text: "Les profils compatibles d'abord, score expliqué.", href: ROUTES.matching, icon: "matching" },
  { label: "Suivi des candidatures", text: "Chaque étape, avec l'avis de vos managers.", href: ROUTES.suivi, icon: "suivi" },
  { label: "Veille de profils", text: "Une alerte dès qu'un profil compatible arrive.", href: ROUTES.veille, icon: "veille" },
  // Décision 3 : site carrières pas disponible, « bientôt », sans lien.
  { label: "Site carrières", text: "Une page à vos couleurs pour vos offres.", icon: "site", soon: true },
];

export const SOLUTIONS_COMPANY: MenuLink[] = [
  { label: "PME", text: "Recrutez les bons profils sans y passer vos journées.", href: ROUTES.pme, icon: "pme" },
  { label: "ETI et grands comptes", text: "Plusieurs sites, plusieurs équipes, un seul outil.", href: ROUTES.eti, icon: "eti" },
];

export const SOLUTIONS_COMPARE: MenuLink[] = [
  { label: "Hiry ou un ATS classique ?", text: "Ce qui change, critère par critère.", href: ROUTES.comparatifAts, icon: "ats" },
  { label: "Logiciels de recrutement PME 2027", text: "11 logiciels comparés, sources à l'appui.", href: ROUTES.comparatifPme, icon: "liste" },
];

export const RESOURCES_MAG: MenuLink[] = [
  { label: "Entreprises", text: "Offres, tri, entretiens, IA.", href: ROUTES.magEntreprises, icon: "entreprises" },
  { label: "Candidats", text: "CV, entretien, carrière.", href: ROUTES.magCandidats, icon: "candidats" },
  ...(STUDIES_PUBLISHED
    ? [{ label: "Études", text: "Ce que le CV ne dit pas.", href: ROUTES.magEtudes, icon: "etudes" as const }]
    : []),
];

export const RESOURCES_TOOLS: MenuLink[] = [
  { label: "Fiches de poste", text: "Un modèle à copier par métier.", href: ROUTES.recruter, icon: "fiche" },
  { label: "Glossaire", text: "Les mots du recrutement, expliqués.", href: ROUTES.glossaire, icon: "glossaire" },
];

export const RESOURCES_HIRY: MenuLink[] = [
  { label: "À propos", href: ROUTES.aPropos },
  { label: "Presse", href: ROUTES.presse },
  { label: "Contact", href: ROUTES.contact },
];

/**
 * Article « À la une » du menu Ressources (1 article choisi dans le Mag).
 * `keyword` : le mot-clé en blanc de la couverture, repris de la maquette.
 */
export const FEATURED_ARTICLE = {
  silo: "entreprises",
  slug: "trop-de-candidatures-hors-sujet",
  keyword: "Hors sujet",
} as const;

// ── Menu mobile (bento) ───────────────────────────────────────

export const MOBILE = {
  product: {
    title: "Produit",
    text: "L'ATS IA-native, de l'offre à l'embauche.",
    tiles: [
      { label: "Matching prédictif", href: ROUTES.matching, icon: "matching" },
      { label: "Suivi des candidatures", href: ROUTES.suivi, icon: "suivi" },
      { label: "Rédaction d'offre et diffusion", href: ROUTES.redaction, icon: "redaction" },
      { label: "Veille de profils", href: ROUTES.veille, icon: "veille" },
    ] satisfies MenuLink[],
    feature: { label: "Profil à 360° et Hiron", text: "Un échange de 10 à 15 min, pas un simple CV.", href: ROUTES.profil360 },
    links: [
      { label: "Comment ça marche", href: ROUTES.commentCaMarche },
      { label: "Toutes les fonctionnalités", href: ROUTES.fonctionnalites },
      { label: "Conformité", href: ROUTES.conformite },
    ] satisfies MenuLink[],
  },
  solutions: {
    title: "Solutions",
    text: "PME, ETI et grands comptes.",
    pme: { label: "PME", text: "Les bons profils, sans y passer vos journées.", href: ROUTES.pme },
    eti: { label: "ETI et grands comptes", text: "Plusieurs sites, un seul outil.", href: ROUTES.eti },
    salons: {
      eyebrow: "QR code",
      label: "Salons et job datings",
      text: "Des candidatures numérisées, pas une pile de CV.",
      href: ROUTES.salons,
    },
    compare: [
      { label: "Hiry ou un ATS classique ?", href: ROUTES.comparatifAts },
      { label: "Logiciels de recrutement PME 2027", href: ROUTES.comparatifPme },
    ] satisfies MenuLink[],
  },
  pricing: { title: "Tarifs", text: "Dès 199 € HT par mois.", href: ROUTES.tarifs },
  resources: {
    title: "Ressources",
    text: "Le Mag, les fiches de poste, le glossaire.",
    mag: [
      { label: "Entreprises", text: "Offres, tri, entretiens, IA.", href: ROUTES.magEntreprises, icon: "entreprises" },
      { label: "Candidats", text: "CV, entretien, carrière.", href: ROUTES.magCandidats, icon: "candidats" },
    ] satisfies MenuLink[],
    tools: [
      { label: "Fiches de poste", text: "Un modèle par métier.", href: ROUTES.recruter, icon: "fiche" },
      { label: "Glossaire", text: "Les mots du recrutement.", href: ROUTES.glossaire, icon: "glossaire" },
    ] satisfies MenuLink[],
    hiry: RESOURCES_HIRY,
  },
  candidates: { title: "Candidats", text: "Créez votre profil, une seule fois.", href: ROUTES.candidats },
} as const;

// ── Footer (refonte/pages/footer.md) ──────────────────────────

export interface FooterColumn {
  title: string;
  links: MenuLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Produit",
    links: [
      { label: "Comment ça marche", href: ROUTES.commentCaMarche },
      { label: "Fonctionnalités", href: ROUTES.fonctionnalites },
      { label: "Rédaction et diffusion", href: ROUTES.redaction },
      { label: "Profil à 360°", href: ROUTES.profil360 },
      { label: "Matching prédictif", href: ROUTES.matching },
      { label: "Suivi des candidatures", href: ROUTES.suivi },
      { label: "Veille de profils", href: ROUTES.veille },
      { label: "Site carrières · bientôt", soon: true },
      { label: "Tarifs", href: ROUTES.tarifs },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "PME", href: ROUTES.pme },
      { label: "ETI", href: ROUTES.eti },
    ],
  },
  {
    title: "Comparer",
    links: [
      { label: "Hiry ou ATS classique", href: ROUTES.comparatifAts },
      { label: "Logiciels PME 2027", href: ROUTES.comparatifPme },
    ],
  },
  {
    title: "Ressources",
    links: [
      { label: "Le Mag", href: ROUTES.mag },
      { label: "Fiches de poste", href: ROUTES.recruter },
      { label: "Glossaire", href: ROUTES.glossaire },
    ],
  },
  {
    title: "Entreprise",
    links: [
      { label: "Conformité", href: ROUTES.conformite },
      { label: "À propos", href: ROUTES.aPropos },
      { label: "Presse", href: ROUTES.presse },
      { label: "Contact", href: ROUTES.contact },
    ],
  },
];

export const FOOTER_LEGAL: MenuLink[] = [
  { label: "Mentions légales", href: ROUTES.mentionsLegales },
  { label: "CGU", href: ROUTES.cgu },
  { label: "CGV", href: ROUTES.cgv },
  { label: "Confidentialité", href: ROUTES.confidentialite },
];
