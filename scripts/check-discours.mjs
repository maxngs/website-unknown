// Vérifie les règles de discours Hiry (docs/machine/socle-et-discours.md) dans des fichiers MDX.
// Usage : node scripts/check-discours.mjs content/mag/entreprises/mon-article.mdx [...]
// Sans argument : tous les fichiers de content/ (utile pour l'audit ; les anciens articles échouent).
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name)) : join(d, e.name)
  );
const files = process.argv.length > 2 ? process.argv.slice(2) : walk("content").filter((f) => f.endsWith(".mdx") && !f.startsWith("content/legal/")); // textes contractuels : repris mot pour mot

const L = "(?<![\\p{L}\\p{N}])";
const R = "(?![\\p{L}\\p{N}])";
const w = (s, f = "giu") => new RegExp(`${L}(?:${s})${R}`, f);
const RULES = [
  ["Psychométrie interdite", w("jung|big five|arch[ée]types?")],
  ["Hiron n'est ni un agent ni un algorithme", w("agent hiron|algorithme (?:de hiry, )?(?:baptis[ée] )?hiron|hiron, (?:notre|l') ?algorithme")],
  ["12 dimensions, pas 10 ou 11", w("1[01] dimensions")],
  ["« Avant de postuler » laisse croire à un échange répété", /avant de postuler, (?:chaque candidat|vous|tu) échang/giu],
  ["Hébergement : Union européenne, jamais « en France »", /héberg[ée]{1,3}s? en france/giu],
  ["Formule interdite", w("pour en échanger|zéro friction|certifié ai act")],
  ["Hiry est un ATS", /hiry n'est pas un ats/giu],
  ["Fournisseur d'IA cité", w("vertex ai|gemini|modèles de google")],
  ["Tiret cadratin", /—/gu],
  ["Tutoiement", w("tu|ton(?! de )|ta|tes|toi")],
  ["Masculin seul", w("le dirigeant|les dirigeants|du dirigeant|au dirigeant")],
  ["Titre : 60 caractères maximum", null, (fm) => (fm.match(/^title: *"?(.*?)"?$/m)?.[1] ?? "").length > 60],
  ["Description : 155 caractères maximum", null, (fm) => (fm.match(/^description: *"?(.*?)"?$/m)?.[1] ?? "").length > 155],
];
// Citations légitimes : prompts IA à passer, noms d'outils, verbatims entre guillemets.
let errors = 0;
for (const f of files) {
  const src = readFileSync(f, "utf-8");
  const fm = src.startsWith("---") ? src.split("---")[1] : "";
  const lines = src.split("\n");
  for (const [name, re, test] of RULES) {
    if (test) {
      if (test(fm)) { console.error(`✗ ${f} : ${name}`); errors++; }
      continue;
    }
    lines.forEach((l, i) => {
      for (const m of l.matchAll(re)) { console.error(`✗ ${f}:${i + 1} ${name} → « ${m[0]} »`); errors++; }
    });
  }
}
console.log(errors ? `\n${errors} point(s) à corriger.` : "Règles de discours respectées.");
process.exit(errors ? 1 : 0);
