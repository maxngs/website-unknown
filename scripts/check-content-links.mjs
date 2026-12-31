// Vérifie que tous les liens internes des MDX pointent vers une page existante.
// Usage : node scripts/check-content-links.mjs   (code de sortie 1 si cassé)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, basename } from "node:path";

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)
  );

const files = existsSync("content") ? walk("content").filter((f) => f.endsWith(".mdx") && !f.startsWith("content/legal/")) : [];
const existing = new Set(
  files.map((f) => {
    const parts = f.split("/");
    const slug = basename(f, ".mdx");
    if (parts[1] !== "mag") return `/glossaire/${slug}`;
    return slug.startsWith("fiche-de-poste-")
      ? `/recruter/${slug.slice("fiche-de-poste-".length)}`
      : `/mag/${parts[2]}/${slug}`;
  })
);
// Pages de l'app (hors contenu MDX) : lues dans app/[locale], sans les routes à paramètre.
const app = "app/[locale]";
const routes = new Set([
  "/",
  "/mag/entreprises",
  "/mag/candidats",
  ...walk(app)
    .filter((f) => f.endsWith("/page.tsx") && !f.slice(app.length).includes("[") && !f.includes("/recherche/"))
    .map((f) => f.slice(app.length).replace(/\/page\.tsx$/, "") || "/"),
]);
/** Anciennes adresses : redirigées en ligne, mais un contenu écrit la nouvelle. */
const RENAMED = [
  [/^\/entreprises$/, "/"],
  [/^\/entreprises\/demo$/, "/demo"],
  [/^\/mag\/entreprises\/fiche-de-poste-(.+)$/, "/recruter/$1"],
];

let broken = 0;
for (const f of files) {
  const src = readFileSync(f, "utf-8");
  for (const m of src.matchAll(/\]\((?:https?:\/\/(?:www\.)?hiry\.fr(?:\/fr)?(?=[/)]))?(\/[^)\s#]*)/g)) {
    const href = m[1];
    if (!existing.has(href) && !routes.has(href)) {
      const [re, to] = RENAMED.find(([r]) => r.test(href)) ?? [];
      console.error(`✗ ${f} → ${href}${re ? ` : écrire ${href.replace(re, to)}` : ""}`);
      broken++;
    }
  }
}
console.log(
  broken ? `\n${broken} lien(s) interne(s) mort(s).` : "Tous les liens internes du contenu sont valides."
);
process.exit(broken ? 1 : 0);
