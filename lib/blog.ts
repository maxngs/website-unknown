// lib/blog.ts
// Lecture des articles MDX du Mag, organisés par silo SEO : content/mag/<silo>/<slug>.mdx
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { SILO_SLUGS, type SiloSlug } from "./silos";
import { MOVED, readingTime } from "./site/contenu";

const BLOG_DIR = path.join(process.cwd(), "content/mag");

/** Question/réponse balisée FAQPage Schema.org en fin d'article. */
export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPostMeta {
  silo: SiloSlug;
  slug: string;
  /** Chemin URL complet : /mag/<silo>/<slug> */
  href: string;
  title: string;
  description: string;
  /** Date de publication (frontmatter, ISO 8601). */
  date: string;
  /** Date de dernière modification : frontmatter `updated`, sinon `date` (ISO 8601). */
  dateModified: string;
  author: string;
  /** Slug d'auteur Person (cf. lib/authors.ts). Si absent, on utilise `author` comme Organization. */
  authorSlug?: string;
  tags: string[];
  /** Image OG (ex: "/blog/mon-article.png"). Optionnelle. */
  image?: string;
  published: boolean;
  /** Temps de lecture : mots / 230. */
  readingTimeMin: number;
  /** Requête SEO cible principale (utilisée en interne pour audit éditorial). */
  targetQuery?: string;
  /** Questions FAQ structurées (balisées FAQPage). */
  faq?: FaqItem[];
  /** « L'essentiel » : 3 points affichés en tête de l'article. */
  tldr?: string[];
}

export interface BlogPost extends BlogPostMeta {
  /** Contenu MDX brut (sans frontmatter). */
  content: string;
}

/**
 * Date de dernière modification affichée et balisée (dateModified).
 * Priorité au champ `updated` du frontmatter (vraie mise à jour éditoriale),
 * puis à `date` (publication). Le mtime du fichier n'est qu'un dernier recours :
 * il change à chaque déploiement et donnerait la même date à tous les articles.
 */
function resolveDateModified(data: Record<string, unknown>, filePath: string): string {
  const toIso = (v: unknown): string | null => {
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v.toISOString().slice(0, 10);
    if (typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10);
    return null;
  };
  return (
    toIso(data.updated) ??
    toIso(data.date) ??
    fs.statSync(filePath).mtime.toISOString().slice(0, 10)
  );
}

/** Une fiche de poste vit dans content/mag/entreprises, mais s'affiche sous /recruter. */
const FICHE_PREFIX = "fiche-de-poste-";

function readPost(silo: SiloSlug, slug: string): BlogPost {
  const filePath = path.join(BLOG_DIR, silo, `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(filePath, "utf-8"));
  return {
    silo,
    slug,
    href: slug.startsWith(FICHE_PREFIX)
      ? `/recruter/${slug.slice(FICHE_PREFIX.length)}`
      : `/mag/${silo}/${slug}`,
    title: data.title ?? "Sans titre",
    description: data.description ?? "",
    date: data.date ?? "1970-01-01",
    dateModified: resolveDateModified(data, filePath),
    author: data.author ?? "Hiry",
    authorSlug: data.authorSlug,
    tags: Array.isArray(data.tags) ? data.tags : [],
    image: data.image,
    published: data.published !== false,
    readingTimeMin: readingTime(content),
    targetQuery: data.targetQuery,
    faq: Array.isArray(data.faq) ? (data.faq as FaqItem[]) : undefined,
    tldr: Array.isArray(data.tldr) ? (data.tldr as string[]) : undefined,
    content,
  };
}

/** Tous les fichiers publiés d'un silo, fiches de poste comprises, du plus récent au plus ancien. */
function readSilo(silo: SiloSlug): BlogPost[] {
  const dir = path.join(BLOG_DIR, silo);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readPost(silo, f.replace(/\.mdx$/, "")))
    .filter((p) => p.published && !MOVED[`/mag/${silo}/${p.slug}`])
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** Un article sans son contenu, pour les listes. */
export function toMeta(post: BlogPost): BlogPostMeta {
  const meta: BlogPostMeta & { content?: string } = { ...post };
  delete meta.content;
  return meta;
}

/** Fiches de poste publiées (content/mag/entreprises/fiche-de-poste-*.mdx). */
export function getFichePosts(): BlogPost[] {
  return readSilo("entreprises").filter((p) => p.slug.startsWith(FICHE_PREFIX));
}

/** Articles publiés d'un silo, avec leur contenu. */
export function getPostsWithContent(silo: SiloSlug): BlogPost[] {
  return readSilo(silo).filter((p) => !p.slug.startsWith(FICHE_PREFIX));
}

/** Liste les articles publiés d'un silo, triés du plus récent au plus ancien. */
export function getPostsBySilo(silo: SiloSlug): BlogPostMeta[] {
  return getPostsWithContent(silo).map(toMeta);
}

/** Liste tous les articles publiés (tous silos confondus), triés par date desc. */
export function getAllPosts(): BlogPostMeta[] {
  return SILO_SLUGS.flatMap((silo) => getPostsBySilo(silo)).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

/** Lit un article complet (meta + contenu MDX) à partir de son silo + slug. */
export function getPost(silo: SiloSlug, slug: string): BlogPost | null {
  return getPostsWithContent(silo).find((p) => p.slug === slug) ?? null;
}

/** Articles liés : même silo, ceux qui partagent le plus d'étiquettes d'abord, puis les plus récents. */
export function getRelatedPosts(
  current: { silo: SiloSlug; slug: string },
  limit = 3,
): BlogPostMeta[] {
  const posts = getPostsBySilo(current.silo);
  const tags = new Set(posts.find((p) => p.slug === current.slug)?.tags);
  const common = (p: BlogPostMeta) => p.tags.filter((t) => tags.has(t)).length;
  return posts
    .filter((p) => p.slug !== current.slug)
    .sort((a, b) => common(b) - common(a))
    .slice(0, limit);
}

/** Tous les couples (silo, slug) pour generateStaticParams. */
export function getAllPostParams(): { silo: SiloSlug; slug: string }[] {
  return SILO_SLUGS.flatMap((silo) =>
    getPostsBySilo(silo).map((p) => ({ silo, slug: p.slug })),
  );
}
