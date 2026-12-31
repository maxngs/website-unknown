// Écrit le jumeau Markdown des pages clés (public/fr/tarifs.md…), pour les IA.
// Le texte vient des pages affichées : rien n'est à rédiger ici.
//
// Usage, site construit et lancé (npm run build && npm start) :
//   node scripts/gen-markdown.mjs [http://localhost:3000]           écrit les fichiers
//   node scripts/gen-markdown.mjs [http://localhost:3000] --check   code 1 si un fichier est périmé
// Les pages : MARKDOWN_PAGES (lib/site/pages.ts), lues dans l'en-tête de chaque page.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const check = args.includes("--check");
const base = args.find((a) => a.startsWith("http")) ?? "http://localhost:3000";

/** Dans la page : le contenu de <main> en Markdown. */
function toMarkdown() {
  const SKIP = "script,style,svg,form,button,input,select,textarea,noscript,[aria-hidden=true],[role=img],nav,dialog";
  const squash = (s) => s.replace(/[\t\n\r ]+/g, " ");
  const href = (a) => new URL(a.getAttribute("href"), "https://hiry.fr" + location.pathname).href;
  // Masqué par une règle d'affichage (doublon mobile), et non par un onglet ou un accordéon fermé.
  const duplicate = (el) =>
    getComputedStyle(el).display === "none" && !el.hidden && !el.closest("details:not([open]),[hidden],[role=tabpanel]");
  // Un titre d'onglet ou d'accordéon est un bouton dans un titre : on le garde.
  const skipped = (el) => (el.matches(SKIP) && !(el.matches("button") && el.closest("h2,h3,h4"))) || duplicate(el);
  // Un élément « sr-only » est positionné, donc « block », mais se lit dans la phrase.
  const isBlock = (el) => !el.classList.contains("sr-only") && !/^(inline|contents|none)/.test(getComputedStyle(el).display) || /^(P|DIV|H\d|LI|UL|OL|TABLE|DL|SECTION|SUMMARY|DETAILS)$/.test(el.tagName);

  const inline = (node) => {
    if (node.nodeType === 3) return squash(node.data);
    if (node.nodeType !== 1) return "";
    if (node.matches("[role=img]") && !duplicate(node)) return node.getAttribute("aria-label") ?? "";
    if (skipped(node)) return "";
    if (node.tagName === "BR") return " ";
    let text = [...node.childNodes].map(inline).join("");
    if (node.tagName === "A" && text.trim()) {
      const link = `[${squash(text).trim()}](${href(node)})`;
      return isBlock(node) ? ` ${link} ` : link;
    }
    if (/^(STRONG|B)$/.test(node.tagName) && text.trim()) return `**${text.trim()}**`;
    // Deux blocs côte à côte : une espace, pas deux mots collés.
    return isBlock(node) ? ` ${text} ` : text;
  };
  const line = (el) => el.getAttribute("aria-label") ?? squash([...el.childNodes].map(inline).join("")).replace(/ ([.,)])/g, "$1").trim();

  const out = [];
  const push = (s) => s && out.push(s);
  const walk = (el) => {
    if (skipped(el)) return;
    const tag = el.tagName;
    if (/^H[1-6]$/.test(tag)) return push(`${"#".repeat(+tag[1])} ${line(el)}`);
    if (tag === "SUMMARY") return push(el.querySelector("h3,h4") ? [...el.querySelectorAll("h3,h4")].map((h) => `### ${line(h)}`).join("\n\n") : `### ${line(el)}`);
    if (tag === "TABLE") {
      const rows = [...el.rows].map((r) => [...r.cells].map((c) => line(c).replace(/\|/g, "\\|")));
      if (rows.length) push([rows[0], rows[0].map(() => "---"), ...rows.slice(1)].map((r) => `| ${r.join(" | ")} |`).join("\n"));
      return;
    }
    if (/^(UL|OL)$/.test(tag)) {
      const items = [...el.children].filter((li) => !skipped(li));
      // Liste de cartes (titres, plusieurs blocs) : on descend dedans.
      if (el.querySelector("h2,h3,h4,p + p,ul,ol,table,dl")) return items.forEach(walk);
      return push(items.map(line).filter(Boolean).map((t, i) => `${tag === "OL" ? `${i + 1}.` : "-"} ${t}`).join("\n"));
    }
    if (tag === "DL") {
      const pairs = [];
      for (const d of el.querySelectorAll("dt,dd")) {
        if (skipped(d)) continue;
        if (d.tagName === "DT") pairs.push([line(d), []]);
        else pairs.at(-1)?.[1].push(line(d));
      }
      return push(pairs.map(([t, d]) => `- **${t}** : ${d.join(" ")}`).join("\n"));
    }
    // Bouton ou lien seul sur sa ligne.
    if (tag === "A" && !el.querySelector("h2,h3,h4,p")) return push(inline(el).trim());
    if (tag === "P" || ![...el.children].some((c) => !skipped(c) && isBlock(c))) return push(line(el));
    for (const child of el.childNodes) {
      if (child.nodeType === 3) push(squash(child.data).trim());
      else if (child.nodeType === 1) walk(child);
    }
  };
  walk(document.querySelector("main"));
  // Un même bloc écrit 2 fois de suite n'apporte rien.
  const body = out.filter((s, i) => s !== out[i - 1]).join("\n\n");
  const meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content ?? "";
  return { title: document.title, description: meta("description"), body };
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce", javaScriptEnabled: true });
// Aucun appel hors du site : ni mesure d'audience, ni service tiers.
await context.route((url) => url.origin !== new URL(base).origin, (r) => r.abort());

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const dates = Object.fromEntries([...sitemap.matchAll(/<loc>https:\/\/hiry\.fr([^<]*)<\/loc>\s*<lastmod>([^<]*)/g)].map((m) => [m[1], m[2]]));

let stale = 0;
let written = 0;
async function convert(path) {
  const html = await (await fetch(base + path)).text();
  if (!html.includes(`${path}.md"`)) return; // pas de jumeau déclaré
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: "load" });
  const { title, description, body } = await page.evaluate(toMarkdown);
  await page.close();
  const note = /Camille R\.|fictif/.test(body) ? "\n> Les profils cités sont fictifs, à titre d'illustration.\n" : "";
  const md = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: https://hiry.fr${path}\nupdated: ${dates[path]}\n---\n${note}\n${body}\n`;
  const file = `public${path}.md`;
  written++;
  let old = null;
  try { old = readFileSync(file, "utf-8"); } catch {}
  if (old === md) return;
  stale++;
  console.log(`${check ? "✗ périmé" : "écrit"} : ${file}`);
  if (!check) { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, md); }
}
const queue = Object.keys(dates).filter((p) => !/^\/fr\/(mag|recruter|glossaire)\//.test(p));
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await convert(queue.shift()); }));
await browser.close();
console.log(`${written} page(s) avec jumeau, ${stale} ${check ? "périmée(s)" : "fichier(s) écrit(s)"}.`);
process.exit(check && stale ? 1 : 0);
