// ============================================================
// Recherche du site (/fr/mag?q=…) : articles, fiches de poste et termes du
// glossaire. Sans bibliothèque : tous les mots doivent être présents, un mot
// trouvé dans le titre compte plus que dans le texte.
// ============================================================
import { getPostsWithContent } from "@/lib/blog";
import { getGlossaryWithContent } from "@/lib/glossaire";
import { plain } from "./contenu";
import { getFiche, getFiches } from "./fiches";
import { MAG_SILOS } from "./mag";

/** Périmètre : tout, une rubrique du Mag, les fiches ou le glossaire. */
export type Dans = "entreprises" | "candidats" | "etudes" | "fiches" | "glossaire";

export interface Doc {
  dans: Dans;
  tag: string;
  title: string;
  excerpt: string;
  href: string;
  /** Titre, étiquettes et autres noms, normalisés. */
  strong: string;
  /** Description et texte, normalisés. */
  weak: string;
}

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const STOP = new Set(
  "a au aux avec ce ces comment d dans de des du en est et il l la le les ma mes mon n ou par pour qu que qui quel quelle s sa se ses son sur un une vos votre y".split(" "),
);

export function tokens(query: string): string[] {
  const all = normalize(query.slice(0, 120)).split(" ").filter(Boolean);
  const kept = all.filter((t) => !STOP.has(t));
  // Pluriel simple : « commerciales » trouve « commerciale ».
  return [...new Set((kept.length ? kept : all).map((t) => (t.length > 4 ? t.replace(/[sx]$/, "") : t)))];
}

/** Un mot cherché correspond au début d'un mot du texte : « ats » ne trouve pas « formats ». */
const has = (haystack: string, token: string) => ` ${haystack}`.includes(` ${token}`);

export function searchDocs(docs: Doc[], query: string, dans?: Dans): Doc[] {
  const words = tokens(query);
  if (!words.length) return [];
  return docs
    .filter((d) => !dans || d.dans === dans)
    .map((doc) => ({
      doc,
      score: words.reduce((sum, w) => {
        const s = has(doc.strong, w) ? 5 : has(doc.weak, w) ? 1 : -Infinity;
        return sum + s;
      }, normalize(doc.title) === normalize(query) ? 10 : 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.doc);
}

function buildIndex(): Doc[] {
  const articles = MAG_SILOS.flatMap((s) =>
    getPostsWithContent(s.slug).map((p): Doc => ({
      dans: s.slug,
      tag: s.name,
      title: p.title,
      excerpt: p.description,
      href: `/fr${p.href}`,
      strong: normalize([p.title, ...p.tags].join(" ")),
      weak: normalize(`${p.description} ${plain(p.content)}`),
    })),
  );
  const fiches = getFiches().flatMap((f): Doc[] => {
    const post = getFiche(f.metier)?.post;
    if (!post) return [];
    return [{
      dans: "fiches",
      tag: "Fiche de poste",
      title: post.title,
      excerpt: post.description,
      href: f.href,
      strong: normalize([post.title, f.name, f.famille?.name, ...post.tags].join(" ")),
      weak: normalize(`${post.description} ${plain(post.content)}`),
    }];
  });
  const termes = getGlossaryWithContent().map((e): Doc => ({
    dans: "glossaire",
    tag: "Glossaire",
    title: e.term,
    excerpt: e.shortDefinition,
    href: `/fr${e.href}`,
    strong: normalize([e.term, ...e.aliases].join(" ")),
    weak: normalize(`${e.shortDefinition} ${plain(e.content)}`),
  }));
  return [...fiches, ...termes, ...articles];
}

let index: Doc[] | null = null;
export function search(query: string, dans?: Dans): Doc[] {
  index ??= buildIndex();
  return searchDocs(index, query, dans);
}

export function isDans(value: unknown): value is Dans {
  return typeof value === "string" && ["entreprises", "candidats", "etudes", "fiches", "glossaire"].includes(value);
}
