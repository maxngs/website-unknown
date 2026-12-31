// ============================================================
// Fiches de poste (/fr/recruter) : lues dans
// content/mag/entreprises/fiche-de-poste-<metier>.mdx.
// Familles et métiers : refonte/pages/fiche-de-poste.md, section 2.
// ============================================================
import { getFichePosts, type BlogPost } from "@/lib/blog";
import { plain, slugify, splitArticle, takeCode, type ArticleParts } from "./contenu";
import { ROUTES } from "./navigation";

export type FamilleTone = "atlantic" | "violet" | "positive" | "warm";

export interface Famille {
  id: string;
  name: string;
  glyph: string;
  tone: FamilleTone;
  metiers: string[];
}

export const FAMILLES: Famille[] = [
  { id: "commerce", name: "Commerce et vente", glyph: "€", tone: "atlantic", metiers: ["Commercial", "Technico-commercial", "Vendeur"] },
  { id: "administratif", name: "Administratif et RH", glyph: "✎", tone: "violet", metiers: ["Assistant administratif", "Assistant RH", "Assistante de direction", "Office manager", "Secrétaire"] },
  { id: "comptabilite", name: "Comptabilité et finance", glyph: "%", tone: "positive", metiers: ["Comptable"] },
  { id: "industrie", name: "Industrie et maintenance", glyph: "⚙\ufe0e", tone: "warm", metiers: ["Technicien de maintenance", "Chaudronnier", "Mécanicien automobile"] },
  { id: "logistique", name: "Logistique et transport", glyph: "▦", tone: "atlantic", metiers: ["Magasinier", "Préparateur de commandes", "Conducteur routier"] },
  { id: "tech", name: "Tech et numérique", glyph: "</>", tone: "atlantic", metiers: ["Développeur web"] },
  { id: "communication", name: "Communication et marketing", glyph: "◎", tone: "violet", metiers: ["Chargé de communication"] },
  { id: "hotellerie", name: "Hôtellerie et restauration", glyph: "◇", tone: "warm", metiers: ["Cuisinier", "Serveur", "Employé polyvalent de restauration"] },
  { id: "services", name: "Services", glyph: "✦", tone: "positive", metiers: ["Agent d'entretien"] },
];

/** Adresse d'un métier quand elle diffère de son nom. */
const SLUGS: Record<string, string> = { "Assistante de direction": "assistant-de-direction" };

export interface ModelRow {
  label: string;
  items: string[];
  kind: "text" | "ordered" | "bullets";
}

export interface FicheMeta {
  metier: string;
  /** « Commercial ». */
  name: string;
  famille: Famille | null;
  href: string;
  /** « un commercial », « un(e) assistant(e) RH » : écrit dans la fiche. */
  phrase: string;
}

export interface Fiche extends FicheMeta {
  post: BlogPost;
  parts: ArticleParts;
  /** Modèle à copier, tel qu'écrit dans la fiche. */
  model: string;
  rows: ModelRow[];
  /** « fiche-de-poste-commercial.docx » */
  docx: string;
}

/** Lit le modèle en texte : « Champ : valeur », puis des rubriques en listes. */
export function parseModel(model: string): ModelRow[] {
  const rows: ModelRow[] = [];
  for (const raw of model.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const item = line.match(/^(\d+\.|-)\s+(.*)$/);
    if (item && rows.length) {
      const row = rows[rows.length - 1];
      row.kind = item[1] === "-" ? "bullets" : "ordered";
      row.items.push(item[2]);
      continue;
    }
    const field = line.match(/^([^:]+?)\s*:\s*(.+)$/);
    rows.push(field ? { label: field[1], items: [field[2]], kind: "text" } : { label: line, items: [], kind: "text" });
  }
  return rows;
}

function toMeta(post: BlogPost): FicheMeta {
  const metier = post.slug.replace(/^fiche-de-poste-/, "");
  let name: string | undefined;
  const famille =
    FAMILLES.find((f) => {
      name = f.metiers.find((m) => (SLUGS[m] ?? slugify(m)) === metier);
      return name;
    }) ?? null;
  const cta = post.content.match(/\*\*Vous recrutez (.+?)\s*\?/);
  return {
    metier,
    name: name ?? metier.charAt(0).toUpperCase() + metier.slice(1).replace(/-/g, " "),
    famille,
    href: `${ROUTES.recruter}/${metier}`,
    phrase: cta ? plain(cta[1]) : `un ${metier.replace(/-/g, " ")}`,
  };
}

/** Fiches publiées, par ordre alphabétique du métier. */
export function getFiches(): FicheMeta[] {
  return getFichePosts().map(toMeta).sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

export function getFiche(metier: string): Fiche | null {
  const post = getFichePosts().find((p) => p.slug === `fiche-de-poste-${metier}`);
  if (!post) return null;
  const parts = splitArticle(post.content);
  const model = parts.sections.map((s) => takeCode(s.body)?.code).find(Boolean) ?? "";
  return { ...toMeta(post), post, parts, model, rows: parseModel(model), docx: `${post.slug}.docx` };
}

/** Chiffres de l'enquête BMO lus dans « Le métier en chiffres » (tous métiers confondus). */
export function bmoFigures(body: string): { millions: string; difficult: string; year: string; source: string | null } | null {
  const text = plain(body);
  const a = text.match(/(\d[\d,]*) millions? de projets de recrutement en (\d{4}), tous métiers confondus/);
  const b = text.match(/(\d+(?:,\d+)?) % de ces projets sont jugés difficiles/);
  if (!a || !b) return null;
  return { millions: a[1], year: a[2], difficult: b[1], source: body.match(/\]\((https?:[^)]+)\)/)?.[1] ?? null };
}
