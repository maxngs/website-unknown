// ============================================================
// Documents légaux (content/legal/*.mdx). Les fichiers sont convertis depuis
// les Word et repris mot pour mot : ne jamais corriger un texte ici, corriger
// le Word puis reconvertir (refonte/pages/legal.md).
// ============================================================
import { readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { splitSections, type Section } from "./contenu";
import { ROUTES } from "./navigation";

export type LegalSlug = "mentions-legales" | "cgu" | "cgv" | "politique-confidentialite";

/** Ordre et noms du menu « Documents légaux » ; `short` : fil d'Ariane. */
export const LEGAL_NAV: { slug: LegalSlug; title: string; short: string; href: string }[] = [
  { slug: "mentions-legales", title: "Mentions légales", short: "Mentions légales", href: ROUTES.mentionsLegales },
  { slug: "cgu", title: "Conditions générales d'utilisation", short: "CGU", href: ROUTES.cgu },
  { slug: "cgv", title: "Conditions générales de vente", short: "CGV", href: ROUTES.cgv },
  { slug: "politique-confidentialite", title: "Politique de confidentialité", short: "Confidentialité", href: ROUTES.confidentialite },
];

export interface LegalSection extends Section {
  /** Phrase de contact en italique qui ferme la partie, affichée en encadré. */
  note?: string;
}

export interface LegalDoc {
  title: string;
  description: string;
  version?: string;
  /** Date ISO. */
  updated: string;
  /** Paragraphe en italique placé avant la première partie. */
  intro?: string;
  sections: LegalSection[];
}

/**
 * PDF du document (public/legal), nommé d'après sa version : une nouvelle
 * version sans son PDF fait échouer les tests. Aucun pour les mentions légales.
 */
export const legalPdf = (slug: LegalSlug, { version }: Pick<LegalDoc, "version">) =>
  version ? `/legal/hiry-${slug}-v${version}.pdf` : undefined;

/** Paragraphe entièrement en italique (« *…* », pas « **…** »). */
const ITALIC = /^\*(?!\*)([^\n]+[^*\n])\*$/;

export function parseLegal(source: string): LegalDoc {
  const { data, content } = matter(source);
  const { intro, sections } = splitSections(content);
  const opening = intro.match(ITALIC);
  if (intro && !opening) throw new Error(`Introduction inattendue : ${data.title}`);
  return {
    title: data.title,
    description: data.description,
    version: data.version,
    updated: data.updated,
    intro: opening?.[1],
    sections: sections.map((s) => {
      const paragraphs = s.body.split(/\n{2,}/);
      const note = paragraphs.at(-1)?.match(ITALIC);
      return note ? { ...s, body: paragraphs.slice(0, -1).join("\n\n"), note: note[1] } : s;
    }),
  };
}

export function getLegalDoc(slug: LegalSlug): LegalDoc {
  return parseLegal(readFileSync(join(process.cwd(), "content/legal", `${slug}.mdx`), "utf-8"));
}
