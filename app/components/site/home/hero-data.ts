// Données de l'animation du hero (Figma 75:3960 desktop, 85:4756 mobile).
// Personnes et entreprise fictives, comme dans la maquette.

export type Avec = { id: string; name: string; traits: string; score: number; img: string };

export const CV_CARDS = [
  { name: "Kevin D.", role: "CV · Développeur web", tag: "Hors sujet", img: "kevin-d" },
  { name: "Lucie M.", role: "CV · Aide-soignante", tag: "Hors sujet", img: "lucie-m" },
  { name: "Ahmed B.", role: "CV · Commercial grands comptes", tag: "À trier", img: "ahmed-b" },
  { name: "Sofia P.", role: "CV · Hôtesse d'accueil", tag: "Hors sujet", img: "sofia-p" },
  { name: "Hugo T.", role: "CV · Étudiant en droit", tag: "Hors sujet", img: "hugo-t" },
  { name: "Chloé R.", role: "CV · Chargée de recrutement", tag: "Hors sujet", img: "chloe-r" },
] as const;

export const AVEC: Record<string, Avec> = {
  camille: { id: "camille", name: "Camille R.", traits: "Persévérante · organisée", score: 87, img: "camille-r" },
  lea: { id: "lea", name: "Léa K.", traits: "Créative · curieuse", score: 76, img: "lea-k" },
  thomas: { id: "thomas", name: "Thomas L.", traits: "Négociateur · calme", score: 74, img: "thomas-l" },
  hugo: { id: "hugo", name: "Hugo M.", traits: "Terrain · autonome", score: 72, img: "hugo-m" },
  sarah: { id: "sarah", name: "Sarah M.", traits: "Rigoureuse · analytique", score: 84, img: "sarah-m" },
  yanis: { id: "yanis", name: "Yanis B.", traits: "Dynamique · persuasif", score: 81, img: "yanis-b" },
  ines: { id: "ines", name: "Inès D.", traits: "Organisée · empathique", score: 79, img: "ines-d" },
  nadia: { id: "nadia", name: "Nadia B.", traits: "Méthodique · tenace", score: 82, img: "nadia-b" },
  karim: { id: "karim", name: "Karim T.", traits: "Énergique · sociable", score: 78, img: "karim-t" },
  julien: { id: "julien", name: "Julien P.", traits: "Stratège · posé", score: 80, img: "julien-p" },
};

/** Délai de chaque état avant le suivant (ms), puis durée du passage. */
// Durée de chaque état (ms). Les états courts (2, 4, 5) laissent finir leur
// transition : plus de mouvement coupé en route.
export const HERO_DELAYS = [2400, 2000, 450, 3600, 700, 450, 2600, 3200] as const;
// Transition d'entrée dans l'état k + 1 (la dernière : retour à l'état 0).
export const HERO_TRANSITIONS = [900, 400, 700, 600, 400, 900, 900, 700] as const;

export const CAMILLE_WHY = [
  { ok: true, text: "Prospection démontrée sur un cycle de vente long" },
  { ok: true, text: "Motivée par le secteur de la mobilité" },
  { ok: true, text: "Méthodique\u00a0: un point chaque semaine avec ses clients" },
  { ok: false, text: "À regarder\u00a0: peu d'expérience des grands comptes" },
] as const;

export const img = (name: string) => `/images/home/av-${name}.webp`;
