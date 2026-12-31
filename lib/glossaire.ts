// lib/glossaire.ts
// Lecture des entrées du glossaire SEO : content/glossaire/<slug>.mdx
// Le glossaire est le seul "pont" inter-silos : ses pages peuvent être liées
// depuis n'importe quel article de blog (cf. blueprint § 8).
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { MOVED, readingTime } from "./site/contenu";

const GLOSSAIRE_DIR = path.join(process.cwd(), "content/glossaire");

export interface GlossaryEntryMeta {
  slug: string;
  href: string;
  /** Terme affiché (ex: "Soft Skills"). */
  term: string;
  /** Définition courte ("citation magnet" pour les IA, 1-2 phrases). */
  shortDefinition: string;
  /** Description meta SEO. */
  description: string;
  /** Termes apparentés (autres slugs du glossaire). */
  seeAlso: string[];
  published: boolean;
  /** Catégorie (« Sourcing »). Absente : la pastille et la ligne sont masquées. */
  category?: string;
  /** « Aussi appelé ». */
  aliases: string[];
  /** Page de la refonte vers laquelle mène « Avec Hiry », avec /fr. */
  hiryHref?: string;
  authorSlug?: string;
  updated?: string;
  readingTimeMin: number;
}

export interface GlossaryEntry extends GlossaryEntryMeta {
  content: string;
}

function readEntry(slug: string): GlossaryEntry {
  const { data, content } = matter(fs.readFileSync(path.join(GLOSSAIRE_DIR, `${slug}.mdx`), "utf-8"));
  return {
    slug,
    href: `/glossaire/${slug}`,
    term: data.term ?? slug,
    shortDefinition: data.shortDefinition ?? "",
    description: data.description ?? data.shortDefinition ?? "",
    seeAlso: Array.isArray(data.seeAlso) ? data.seeAlso : [],
    published: data.published !== false,
    category: data.category,
    aliases: Array.isArray(data.aliases) ? data.aliases : [],
    hiryHref: data.hiryHref ? `/fr${data.hiryHref}` : undefined,
    authorSlug: data.authorSlug,
    updated: data.updated,
    readingTimeMin: readingTime(content),
    content,
  };
}

/** Toutes les entrées publiées avec leur contenu, par ordre alphabétique. */
export function getGlossaryWithContent(): GlossaryEntry[] {
  if (!fs.existsSync(GLOSSAIRE_DIR)) return [];
  return fs
    .readdirSync(GLOSSAIRE_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readEntry(f.replace(/\.mdx$/, "")))
    .filter((e) => e.published && !MOVED[e.href])
    .sort((a, b) => a.term.localeCompare(b.term, "fr"));
}

/** Un terme sans son contenu, pour les listes. */
function toMeta(entry: GlossaryEntry): GlossaryEntryMeta {
  const meta: GlossaryEntryMeta & { content?: string } = { ...entry };
  delete meta.content;
  return meta;
}

/** Toutes les entrées publiées, triées alphabétiquement par terme. */
export function getAllGlossaryEntries(): GlossaryEntryMeta[] {
  return getGlossaryWithContent().map(toMeta);
}

/** Lit une entrée complète. */
export function getGlossaryEntry(slug: string): GlossaryEntry | null {
  return getGlossaryWithContent().find((e) => e.slug === slug) ?? null;
}

export function getAllGlossarySlugs(): string[] {
  return getAllGlossaryEntries().map((e) => e.slug);
}
