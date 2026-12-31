// ============================================================
// Calculateur de la page Tarifs : coût complet d'un recrutement, sans et avec
// Hiry (décision 20 du 28/12/2026, remplace la formule du prototype, qui ne
// comptait que le temps). Les valeurs par défaut sont des hypothèses, sauf le
// coût horaire (Insee) et le prix d'une annonce.
//
// La diffusion payante passe par les comptes du client : Hiry ne supprime pas
// son prix. Seules les annonces payantes en moins comptent comme économie.
// ============================================================

/** Prix catalogue moyen de 109 formats d'annonces payantes en France
 *  (443 €, relevé d'octobre 2026). Le curseur part de la dizaine inférieure. */
export const PRIX_ANNONCE_MOYEN = 443;

export interface RoiInput {
  /** Postes à pourvoir par an. */
  postes: number;
  /** Offres actives en même temps (11 = « plus de 10 »). */
  offres: number;
  /** Candidatures reçues par poste. */
  candidatures: number;
  /** Rédaction et mise en ligne d'une offre, en minutes par poste. */
  redaction: number;
  /** Lecture d'une candidature, en minutes. */
  lecture: number;
  /** Appels de préqualification par poste. */
  appels: number;
  /** Durée d'un appel, en minutes. */
  duree: number;
  /** Coût horaire d'un recruteur, en euros. */
  cout: number;
  /** Annonces payantes par poste. */
  annonces: number;
  /** Prix moyen d'une annonce, en euros HT. */
  prixAnnonce: number;
  /** Logiciels de recrutement que Hiry remplace, en euros HT par mois. */
  outils: number;
  /** Avec Hiry : part des candidatures compatibles, en pourcentage. */
  compatibles: number;
  /** Avec Hiry : annonces payantes gardées par poste. */
  annoncesHiry: number;
  /** Avec Hiry : rédaction et mise en ligne, en minutes par poste. */
  redactionHiry: number;
}

export const ROI_DEFAULTS: RoiInput = {
  postes: 12,
  offres: 3,
  candidatures: 100,
  redaction: 90,
  lecture: 3,
  appels: 10,
  duree: 20,
  cout: 45,
  annonces: 2,
  prixAnnonce: 440,
  outils: 100,
  compatibles: 10,
  annoncesHiry: 1,
  redactionHiry: 30,
};

export interface RoiPlan {
  name: "Starter" | "Growth" | "Flex";
  /** Prix sur 1 an, en euros HT (Starter et Growth : payé à l'année). */
  year: number;
}

/** Offre selon le nombre d'offres actives. `null` au-delà de 10 : sur devis. */
export function planFor(offres: number): RoiPlan | null {
  if (offres <= 3) return { name: "Starter", year: 199 * 12 };
  if (offres <= 10) return { name: "Growth", year: 399 * 12 };
  return null;
}

/** Offre conseillée : Flex pour un seul recrutement dans l'année, compté sur
 *  2 périodes de 30 jours (399 € puis 349 €). */
export function bestPlan(postes: number, offres: number): RoiPlan | null {
  return postes === 1 ? { name: "Flex", year: 399 + 349 } : planFor(offres);
}

export interface RoiResult {
  /** Heures sur 1 an, sans Hiry. */
  sansRedaction: number;
  sansLecture: number;
  sansAppels: number;
  sans: number;
  /** Heures sur 1 an, avec Hiry (Hiron préqualifie : aucun appel). */
  avecRedaction: number;
  avecLecture: number;
  avec: number;
  heures: number;
  jours: number;
  /** Économies sur 1 an, en euros. */
  valeurTemps: number;
  valeurAnnonces: number;
  valeurOutils: number;
  economies: number;
  /** Annonces payantes en moins sur 1 an. */
  annoncesEnMoins: number;
  plan: RoiPlan | null;
  /** Économies moins le prix, et leur rapport ; `null` si sur devis. */
  net: number | null;
  multiple: number | null;
}

export function computeRoi(i: RoiInput): RoiResult {
  const an = (minutes: number) => (minutes * i.postes) / 60;
  const sansRedaction = an(i.redaction);
  const sansLecture = an(i.candidatures * i.lecture);
  const sansAppels = an(i.appels * i.duree);
  // Hiry ne peut ni rallonger la rédaction, ni ajouter des annonces.
  const avecRedaction = an(Math.min(i.redactionHiry, i.redaction));
  const avecLecture = an(i.candidatures * (i.compatibles / 100) * i.lecture);
  const sans = sansRedaction + sansLecture + sansAppels;
  const avec = avecRedaction + avecLecture;
  const heures = sans - avec;
  const annoncesEnMoins = Math.max(i.annonces - i.annoncesHiry, 0) * i.postes;
  const valeurTemps = heures * i.cout;
  const valeurAnnonces = annoncesEnMoins * i.prixAnnonce;
  const valeurOutils = i.outils * 12;
  const economies = valeurTemps + valeurAnnonces + valeurOutils;
  const plan = bestPlan(i.postes, i.offres);
  return {
    sansRedaction,
    sansLecture,
    sansAppels,
    sans,
    avecRedaction,
    avecLecture,
    avec,
    heures,
    jours: heures / 7,
    valeurTemps,
    valeurAnnonces,
    valeurOutils,
    economies,
    annoncesEnMoins,
    plan,
    net: plan ? economies - plan.year : null,
    multiple: plan ? economies / plan.year : null,
  };
}

// Mise en forme écrite à la main : le serveur et les navigateurs n'ont pas
// tous la même version d'Intl, le HTML doit être identique des deux côtés.
const THIN = "\u00a0"; // L'espace fine de la police colle les chiffres.
const NBSP = "\u00a0";

/** Entier arrondi, milliers séparés (« 4 230 »). */
export function fmtInt(v: number): string {
  const n = Math.round(v);
  const s = String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, THIN);
  return n < 0 ? `−${s}` : s;
}

export const fmtEuro = (v: number) => `${fmtInt(v)}${NBSP}€`;

/** Économie avec son signe (« +1 842 € »). */
export const fmtNet = (v: number) => `${v >= 0 ? "+" : "−"}${fmtEuro(Math.abs(v))}`;

/** Une décimale au plus (« 1,8 », « 2 »). */
export function fmtOne(v: number): string {
  const n = Math.round(v * 10) / 10;
  const int = Math.floor(n);
  const dec = Math.round((n - int) * 10);
  return dec ? `${fmtInt(int)},${dec}` : fmtInt(int);
}
