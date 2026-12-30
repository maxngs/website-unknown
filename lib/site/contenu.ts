// ============================================================
// Lecture des contenus MDX (Mag, fiches de poste, glossaire) pour les
// gabarits de la refonte : liens, découpage en parties, tableaux, listes.
// Fonctions pures, testées dans contenu.test.ts.
// ============================================================

/**
 * Contenus fusionnés par la refonte. Ils sortent des listes, de la recherche et
 * du plan du site ; leurs adresses sont redirigées (lib/redirects-refonte.ts) et
 * les liens qui les citent, réécrits (contentHref).
 */
export const MOVED: Record<string, string> = {
  "/mag/entreprises/comparatif-ats-pme-2026": "/fr/comparatif/logiciel-recrutement-pme",
  "/mag/entreprises/pourquoi-le-cv-ne-suffit-plus": "/fr/fonctionnalites/profil-360-hiron",
  "/mag/candidats/matching-affinitaire-comment-ca-marche": "/fr/glossaire/matching-ia",
  "/glossaire/big-five-personnalite": "/fr/glossaire/soft-skills",
  "/glossaire/rncp": "/fr/glossaire",
};

/** Pages de l'ancien site encore citées dans un contenu. */
const PAGES: Record<string, string> = {
  "/entreprises": "/fr",
  "/entreprises/demo": "/fr/demo",
  "/entreprises#modules": "/fr/fonctionnalites",
  "/ecoles": "/fr",
};

const FICHE = /^\/mag\/entreprises\/fiche-de-poste-(.+)$/;

/** Adresse de la refonte pour un lien écrit dans un contenu. */
export function contentHref(href: string): string {
  const path = href.replace(/^https?:\/\/(www\.)?hiry\.fr(?=\/|$)/, "").replace(/^\/fr(?=\/|$)/, "") || "/";
  if (!path.startsWith("/")) return href;
  if (path === "/") return "/fr";
  if (PAGES[path]) return PAGES[path];
  if (MOVED[path]) return MOVED[path];
  const fiche = path.match(FICHE);
  if (fiche) return `/fr/recruter/${fiche[1]}`;
  return `/fr${path}`;
}

/** « Qu'est-ce qu'un ATS ? » → « qu-est-ce-qu-un-ats » */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Markdown en ligne → texte brut. */
export function plain(md: string): string {
  return md
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export interface Section {
  id: string;
  title: string;
  body: string;
}

/** Coupe un contenu à ses titres de niveau 2. Les blocs de code sont ignorés. */
export function splitSections(content: string): { intro: string; sections: Section[] } {
  const intro: string[] = [];
  const sections: { title: string; lines: string[] }[] = [];
  let code = false;
  for (const line of content.split("\n")) {
    if (line.startsWith("```")) code = !code;
    const h2 = !code && line.match(/^##\s+(.+)$/);
    if (h2) sections.push({ title: plain(h2[1]), lines: [] });
    else (sections.at(-1)?.lines ?? intro).push(line);
  }
  return {
    intro: intro.join("\n").trim(),
    sections: sections.map((s) => ({ id: slugify(s.title), title: s.title, body: s.lines.join("\n").trim() })),
  };
}

/** Premier paragraphe en gras (réponse directe) : le chapeau, sorti du corps. */
export function takeLead(intro: string): { lead: string | null; rest: string } {
  const m = intro.match(/^\*\*([\s\S]+?)\*\*[ \t]*(?:\n\s*\n|$)/);
  if (!m || m[1].includes("\n\n")) return { lead: null, rest: intro };
  return { lead: m[1].trim(), rest: intro.slice(m[0].length).trim() };
}

const CLOSING = /\[(Réserver une démo[^\]]*|Créer votre profil)\]\([^)]*\)\.?\s*$/;

export interface ArticleParts {
  lead: string | null;
  intro: string;
  sections: Section[];
  sources: string | null;
  /** Dernière partie d'invitation : elle devient le bloc final de la page. */
  closing: { title: string; text: string } | null;
}

export function splitArticle(content: string): ArticleParts {
  // Dernière ligne en gras des fiches (« Vous recrutez… Réserver une démo ») : reprise par le bloc final.
  const source = content.trim().replace(/\n\*\*[^\n]*\[Réserver une démo[^\n]*\*\*$/, "");
  const { intro, sections } = splitSections(source);
  const { lead, rest } = takeLead(intro);
  const sources = sections.find((s) => s.title === "Sources")?.body ?? null;
  const closing = sections.find((s) => !s.body.includes("\n\n") && CLOSING.test(s.body));
  return {
    lead,
    intro: rest,
    sections: sections.filter((s) => s.title !== "Sources" && s !== closing),
    sources,
    closing: closing ? { title: closing.title, text: plain(closing.body.replace(CLOSING, "")) } : null,
  };
}

const HIRY_TITLE = /^\*\*Ce que fait Hiry\.?\*\*\s*/;

/** Dernier lien d'un paragraphe : « … texte. [Lien](url). » → texte + lien. */
export function takeLastLink(text: string): { text: string; link: { label: string; href: string } | null } {
  const m = text.trim().match(/^([\s\S]*?)\s*\[([^\]]+)\]\(([^)]+)\)\.?$/);
  if (!m) return { text: text.trim(), link: null };
  return { text: m[1].trim(), link: { label: m[2], href: contentHref(m[3]) } };
}

/** Sépare la citation « Ce que fait Hiry » du texte qui l'entoure. */
export type Block = { type: "md"; source: string } | { type: "hiry"; source: string };

export function splitHiry(body: string): Block[] {
  const blocks: Block[] = [];
  let md: string[] = [];
  let quote: string[] = [];
  const flushMd = () => {
    const source = md.join("\n").trim();
    if (source) blocks.push({ type: "md", source });
    md = [];
  };
  const flushQuote = () => {
    if (!quote.length) return;
    const source = quote.map((l) => l.replace(/^>\s?/, "")).join("\n").trim();
    if (HIRY_TITLE.test(source)) {
      flushMd();
      blocks.push({ type: "hiry", source: source.replace(HIRY_TITLE, "").trim() });
    } else md.push(...quote);
    quote = [];
  };
  for (const line of body.split("\n")) {
    if (line.startsWith(">")) quote.push(line);
    else {
      flushQuote();
      md.push(line);
    }
  }
  flushQuote();
  flushMd();
  return blocks;
}

/** Premier tableau d'un texte, avec ce qui l'entoure. Les cellules restent en Markdown. */
export function takeTable(body: string): { before: string; head: string[]; rows: string[][]; after: string } | null {
  const lines = body.split("\n");
  const start = lines.findIndex((l, i) => l.startsWith("|") && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1] ?? ""));
  if (start < 0) return null;
  let end = start;
  while (lines[end]?.startsWith("|")) end++;
  const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  return {
    before: lines.slice(0, start).join("\n").trim(),
    head: cells(lines[start]),
    rows: lines.slice(start + 2, end).map(cells),
    after: lines.slice(end).join("\n").trim(),
  };
}

/** Première liste (numérotée ou à tirets) d'un texte, avec ce qui l'entoure. */
export function takeList(body: string): { before: string; items: string[]; after: string } | null {
  const lines = body.split("\n");
  const re = /^(?:\d+\.|-)\s+/;
  const start = lines.findIndex((l) => re.test(l));
  if (start < 0) return null;
  let end = start;
  while (re.test(lines[end] ?? "")) end++;
  return {
    before: lines.slice(0, start).join("\n").trim(),
    items: lines.slice(start, end).map((l) => l.replace(re, "").trim()),
    after: lines.slice(end).join("\n").trim(),
  };
}

/** Bloc ```text d'une fiche ou d'un article, avec ce qui l'entoure. */
export function takeCode(body: string): { before: string; code: string; after: string } | null {
  const m = body.match(/```\w*\n([\s\S]*?)\n```/);
  if (!m || m.index === undefined) return null;
  return { before: body.slice(0, m.index).trim(), code: m[1], after: body.slice(m.index + m[0].length).trim() };
}

export type BodyBlock =
  | Block
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "code"; code: string };

/** Découpe une partie : texte, tableaux, blocs à copier, « Ce que fait Hiry ». */
export function splitBlocks(body: string): BodyBlock[] {
  const cut = (source: string): BodyBlock[] => {
    if (!source.trim()) return [];
    const code = takeCode(source);
    if (code) return [...cut(code.before), { type: "code", code: code.code }, ...cut(code.after)];
    const table = takeTable(source);
    if (table) return [...cut(table.before), { type: "table", head: table.head, rows: table.rows }, ...cut(table.after)];
    return [{ type: "md", source: source.trim() }];
  };
  return splitHiry(body).flatMap((b) => (b.type === "md" ? cut(b.source) : [b]));
}

/** Temps de lecture : mots / 230, au moins 1 minute (fiche du Mag). */
export function readingTime(content: string): number {
  return Math.max(1, Math.round(content.trim().split(/\s+/).filter(Boolean).length / 230));
}

/** « 24 déc. 2026 », « 1er mai 2026 ». */
export function dateCourte(iso: string): string {
  return new Date(iso)
    .toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
    .replace(/^1 /, "1er ");
}
