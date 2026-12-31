import { existsSync, readFileSync } from "node:fs";
import matter from "gray-matter";
import { describe, expect, it } from "vitest";
import { slugify } from "./contenu";
import { getLegalDoc, LEGAL_NAV, legalPdf } from "./legal";

const squash = (s: string) => s.replace(/\s+/g, " ").trim();

describe.each(LEGAL_NAV)("document légal : $slug", ({ slug, title }) => {
  const doc = getLegalDoc(slug);

  it("garde tout le texte du fichier, dans l'ordre", () => {
    const { content } = matter(readFileSync(`content/legal/${slug}.mdx`, "utf-8"));
    const rebuilt = [
      doc.intro && `*${doc.intro}*`,
      ...doc.sections.flatMap((s) => [`## ${s.title}`, s.body, s.note && `*${s.note}*`]),
    ]
      .filter(Boolean)
      .join("\n\n");
    expect(squash(rebuilt)).toBe(squash(content));
  });

  it("a une ancre unique par titre", () => {
    const ids = doc.sections.flatMap((s) => [s.id, ...[...s.body.matchAll(/^#{3,4} (.+)$/gm)].map((m) => slugify(m[1]))]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("a un titre, une date et sa phrase de contact", () => {
    expect(doc.title).toBe(title);
    expect(doc.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    // La politique finit par une partie « 14. Contact », sans phrase en italique.
    expect(doc.sections.filter((s) => s.note)).toHaveLength(slug === "politique-confidentialite" ? 0 : 1);
  });
});

it("garde l'ancre « vos droits » de l'ancien footer", () => {
  expect(getLegalDoc("politique-confidentialite").sections.map((s) => s.id)).toContain("11-vos-droits");
});

it("propose le PDF de la version affichée, sauf pour les mentions légales", () => {
  for (const { slug } of LEGAL_NAV) {
    const pdf = legalPdf(slug, getLegalDoc(slug));
    if (slug === "mentions-legales") expect(pdf).toBeUndefined();
    else expect(existsSync(`public${pdf}`), pdf).toBe(true);
  }
});
