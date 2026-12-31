// Libellés français des valeurs du formulaire, pour HubSpot et les emails
// internes : l'équipe lit toujours les demandes en français.
import { TAILLES_SITE_LABELS, type TailleSite } from "./options";
import type { Lead } from "./schema";

export const LEAD_LABELS_FR = {
  fonction: {
    dirigeant: "Dirigeant·e / fondateur·rice",
    rh: "DRH / responsable RH",
    recruteur: "Chargé·e de recrutement / talent acquisition",
    manager: "Manager opérationnel",
    autre: "Autre",
  },
  taille: {
    "1_10": "1 à 10\u00a0salariés",
    "11_49": "11 à 49\u00a0salariés",
    "50_249": "50 à 249\u00a0salariés",
    "250_999": "250 à 999\u00a0salariés",
    "1000_plus": "1\u00a0000\u00a0salariés et plus",
  },
  recrutements: {
    "1_5": "1 à 5",
    "6_15": "6 à 15",
    "16_50": "16 à 50",
    "50_plus": "Plus de 50",
  },
  "typesPostes": {
    stage: "Stage",
    alternance: "Alternance",
    premier_emploi: "Premier emploi",
    experimente: "3 à 15\u00a0ans d'expérience",
  },
  problematique: {
    trop_candidatures: "Je reçois trop de candidatures qui ne correspondent pas au poste",
    tri_chronophage: "Le tri des CV me prend trop de temps",
    cv_insuffisant: "Le CV ne me suffit pas pour évaluer la motivation et la personnalité",
    erreurs_casting: "Mes recrutements ne tiennent pas (erreurs de casting, départs ou ruptures précoces)",
    redaction_offre: "Rédiger des offres attractives me prend trop de temps",
    visibilite_offre: "Mes offres manquent de visibilité, je publie site par site",
    marque_employeur: "Ma marque employeur ne fait pas le poids face aux grands groupes",
    site_carrieres: "Je n'ai pas de site carrières, ou il ne me ressemble pas",
    suivi_process: "Je jongle entre mails, tableurs et jobboards pour suivre mes candidats",
    ats_insatisfaisant: "Mon outil actuel ne m'aide pas à trier ni à choisir",
    campagnes_volume: "Je recrute en volume (campagnes de stages ou d'alternance, plusieurs postes en parallèle)",
    salons: "Je recrute sur des salons ou des job datings",
    autre: "Autre",
  },
  outil: {
    aucun: "Aucun, mails et tableurs",
    jobboards: "Jobboards uniquement",
    ats: "Un ATS",
    cabinet: "Un cabinet / prestataire",
    autre: "Autre",
  },
  echeance: {
    ce_mois: "Ce mois-ci",
    "1_3_mois": "Dans 1 à 3\u00a0mois",
    plus_tard: "Plus tard",
    renseigne: "Je me renseigne",
  },
};

export type LeadLabels = typeof LEAD_LABELS_FR;

/** Libellé de la taille, ancien formulaire ou nouveau site. */
export function tailleLabel(labels: LeadLabels, taille: Lead["taille"]): string {
  return (
    (labels.taille as Record<string, string>)[taille] ??
    TAILLES_SITE_LABELS[taille as TailleSite] ??
    taille
  );
}
