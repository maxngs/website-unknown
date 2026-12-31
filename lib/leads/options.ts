// ============================================================
// Valeurs du formulaire de démo — source unique, en snake_case.
// Les libellés affichés vivent dans lib/leads/labels.ts ;
// les valeurs ci-dessous sont celles envoyées à HubSpot (propriétés de
// type « liste déroulante » : les valeurs internes doivent correspondre).
// ============================================================

export const MODES = ["demo", "video"] as const;
export type DemoMode = (typeof MODES)[number];

/**
 * L'option « Recevoir la vidéo » n'est proposée qu'une fois la vidéo en
 * ligne (DEMO_VIDEO_URL). À n'appeler que côté serveur.
 */
export const videoAvailable = () => Boolean(process.env.DEMO_VIDEO_URL);

export const FONCTIONS = [
  "dirigeant",
  "rh",
  "recruteur",
  "manager",
  "autre",
] as const;

export const TAILLES = [
  "1_10",
  "11_49",
  "50_249",
  "250_999",
  "1000_plus",
] as const;
export type Taille = (typeof TAILLES)[number];

export const RECRUTEMENTS = ["1_5", "6_15", "16_50", "50_plus"] as const;

export const TYPES_POSTES = [
  "stage",
  "alternance",
  "premier_emploi",
  "experimente",
] as const;

export const OUTILS = [
  "aucun",
  "jobboards",
  "ats",
  "cabinet",
  "autre",
] as const;

export const ECHEANCES = [
  "ce_mois",
  "1_3_mois",
  "plus_tard",
  "renseigne",
] as const;

/** Problématique principale (dropdown) et « autres problématiques ». */
export const PROBLEMATIQUES = [
  "trop_candidatures",
  "tri_chronophage",
  "cv_insuffisant",
  "erreurs_casting",
  "redaction_offre",
  "visibilite_offre",
  "marque_employeur",
  "site_carrieres",
  "suivi_process",
  "ats_insatisfaisant",
  "campagnes_volume",
  "salons",
  "autre",
] as const;
export type Problematique = (typeof PROBLEMATIQUES)[number];

/** Formule cliquée dans la grille tarifaire (champ caché). */
export const FORMULES_SOUHAITEES = [
  "liberte",
  "saison",
  "horizon",
  "sur_mesure",
] as const;
export type FormuleSouhaitee = (typeof FORMULES_SOUHAITEES)[number];

/** Cases du bloc « Cochez ce qui vous ressemble ». */
export const CHECKLIST = [
  "volume",
  "hors_sujet",
  "cv_similaires",
  "grands_groupes",
] as const;
export type ChecklistKey = (typeof CHECKLIST)[number];

export const CHECKLIST_TO_PROBLEMATIQUE: Record<ChecklistKey, Problematique> = {
  volume: "trop_candidatures",
  hors_sujet: "trop_candidatures",
  cv_similaires: "cv_insuffisant",
  grands_groupes: "marque_employeur",
};

/**
 * Cases cochées (dans l'ordre où elles l'ont été) → pré-remplissage du
 * formulaire : la première devient la problématique principale, les
 * suivantes vont dans « Autres problématiques », sans doublon.
 */
export function prefillFromChecklist(checked: readonly ChecklistKey[]): {
  principale?: Problematique;
  autres: Problematique[];
} {
  const mapped = checked.map((k) => CHECKLIST_TO_PROBLEMATIQUE[k]);
  const unique = [...new Set(mapped)];
  const [principale, ...autres] = unique;
  return { principale, autres };
}

/** 250 salariés et plus : segment Grands Comptes, sinon PME. */
export function segmentFromTaille(taille: Taille | TailleSite): "pme" | "grands_comptes" {
  return taille === "250_999" ||
    taille === "1000_plus" ||
    taille === "250_4999" ||
    taille === "5000_plus"
    ? "grands_comptes"
    : "pme";
}

// ------------------------------------------------------------
// Formulaire de démo du nouveau site (/fr/demo, refonte 2027).
// Tranches et défis de la fiche validée ; libellés affichés tels quels
// et envoyés en clair (taille → company_size, défis → message).
// ------------------------------------------------------------

export const TAILLES_SITE = ["1_9", "10_49", "50_249", "250_4999", "5000_plus"] as const;
export type TailleSite = (typeof TAILLES_SITE)[number];

export const TAILLES_SITE_LABELS: Record<TailleSite, string> = {
  "1_9": "1 à 9 salariés",
  "10_49": "10 à 49 salariés",
  "50_249": "50 à 249 salariés",
  "250_4999": "250 à 4 999 salariés",
  "5000_plus": "5 000 salariés et plus",
};

export const DEFIS = [
  "hors_sujet",
  "postes_difficiles",
  "tri_cv",
  "partage_managers",
  "changer_ats",
  "autre",
] as const;
export type Defi = (typeof DEFIS)[number];

export const DEFIS_LABELS: Record<Defi, string> = {
  hors_sujet: "Trop de candidatures hors sujet",
  postes_difficiles: "Des postes difficiles à pourvoir",
  tri_cv: "Trop de temps passé à trier les CV",
  partage_managers: "Partager les candidats avec mes managers",
  changer_ats: "Changer d'ATS",
  autre: "Autre",
};

/**
 * Défis qui correspondent sans ambiguïté à une valeur de la liste
 * HubSpot « hiry_problematique ». Les autres ne sont transmis qu'en
 * clair, dans le message : aucune nouvelle valeur n'est créée côté HubSpot.
 */
export const DEFI_TO_PROBLEMATIQUE: Partial<Record<Defi, Problematique>> = {
  hors_sujet: "trop_candidatures",
  tri_cv: "tri_chronophage",
  changer_ats: "ats_insatisfaisant",
};

/** Domaines de messagerie grand public : avertissement non bloquant. */
const FREE_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.fr",
  "hotmail.com",
  "hotmail.fr",
  "outlook.com",
  "outlook.fr",
  "live.com",
  "live.fr",
  "msn.com",
  "orange.fr",
  "wanadoo.fr",
  "free.fr",
  "sfr.fr",
  "neuf.fr",
  "laposte.net",
  "bbox.fr",
  "icloud.com",
  "me.com",
  "aol.com",
  "gmx.fr",
  "gmx.com",
  "protonmail.com",
  "proton.me",
]);

export function isFreeEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1];
  return Boolean(domain && FREE_DOMAINS.has(domain));
}
