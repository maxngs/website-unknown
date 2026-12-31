import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getAllPosts, getPost } from "@/lib/blog";
import { getGlossaryWithContent } from "@/lib/glossaire";
import { contentHref, dateCourte, splitArticle, splitHiry, splitSections, takeLastLink, takeList, takeTable } from "./contenu";
import { buildDocx } from "./docx";
import { bmoFigures, getFiche, getFiches } from "./fiches";
import { coverKeyword, MAG_SILOS, magPosts, postTheme, siloPages } from "./mag";
import { search, tokens } from "./recherche";

describe("liens des contenus", () => {
  it("mène aux adresses de la refonte", () => {
    expect(contentHref("/entreprises")).toBe("/fr");
    expect(contentHref("https://hiry.fr/fr/entreprises/demo")).toBe("/fr/demo");
    expect(contentHref("/candidats")).toBe("/fr/candidats");
    expect(contentHref("/glossaire/big-five-personnalite")).toBe("/fr/glossaire/soft-skills");
    expect(contentHref("/mag/entreprises/fiche-de-poste-commercial")).toBe("/fr/recruter/commercial");
    expect(contentHref("https://www.cnil.fr/fr/x")).toBe("https://www.cnil.fr/fr/x");
  });
});

describe("découpage", () => {
  it("ignore les ## des blocs de code", () => {
    const { sections } = splitSections("a\n\n## Un\n```\n## non\n```\n## Deux\nb");
    expect(sections.map((s) => s.id)).toEqual(["un", "deux"]);
  });
  it("sort la citation Hiry et garde les autres", () => {
    expect(splitHiry("a\n\n> **Ce que fait Hiry**\n>\n> Texte. [Voir](/entreprises).\n\nb").map((b) => b.type)).toEqual(["md", "hiry", "md"]);
    expect(splitHiry("> citation").map((b) => b.type)).toEqual(["md"]);
  });
  it("lit tableaux, listes et dernier lien", () => {
    expect(takeTable("x\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\ny")).toEqual({ before: "x", head: ["A", "B"], rows: [["1", "2"]], after: "y" });
    expect(takeList("x\n\n1. a\n2. b\n\ny")).toEqual({ before: "x", items: ["a", "b"], after: "y" });
    expect(takeLastLink("Texte. [Voir](/entreprises).")).toEqual({ text: "Texte.", link: { label: "Voir", href: "/fr" } });
  });
  it("écrit les dates", () => {
    expect(dateCourte("2026-05-01")).toBe("1er mai 2026");
    expect(dateCourte("2026-12-24")).toBe("24 déc. 2026");
  });
});

describe("tous les articles publiés", () => {
  const posts = magPosts();
  it("sans fiche ni article fusionné", () => {
    expect(posts.length).toBeGreaterThan(15);
    expect(posts.length).toBe(getAllPosts().length);
    expect(posts.some((p) => /fiche-de-poste|comparatif-ats-pme|affinitaire/.test(p.slug))).toBe(false);
  });
  it.each(posts.map((p) => [p.slug, p] as const))("%s", (_slug, meta) => {
    const post = getPost(meta.silo, meta.slug)!;
    const parts = splitArticle(post.content);
    expect(parts.lead).toBeTruthy();
    expect(parts.sections.length).toBeGreaterThan(1);
    expect(coverKeyword(post)).toBeTruthy();
    const ids = parts.sections.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    if (post.content.includes("## Sources")) expect(parts.sources).toMatch(/^|- /);
    if (post.content.includes("Ce que fait Hiry"))
      expect(parts.sections.flatMap((s) => splitHiry(s.body)).filter((b) => b.type === "hiry")).toHaveLength(1);
  });
  it("sous-thèmes et pagination", () => {
    expect(postTheme(posts.find((p) => p.slug === "trop-de-candidatures-hors-sujet")!)).toBe("Tri des candidatures");
    for (const s of MAG_SILOS) {
      const { all, une, list } = siloPages(s.slug);
      expect(une).toHaveLength(3);
      expect(une.length + list.length).toBe(all.length);
    }
  });
});

describe("toutes les fiches de poste", () => {
  it.each(getFiches().map((f) => [f.metier]))("%s", (metier) => {
    const f = getFiche(metier)!;
    expect(f.famille).toBeTruthy();
    expect(f.rows.map((r) => r.label)).toEqual(
      expect.arrayContaining(["Intitulé", "Rattachement", "Missions principales", "Compétences techniques", "Soft skills clés", "Conditions"]),
    );
    expect(f.rows.every((r) => r.items.length > 0)).toBe(true);
    const questions = f.parts.sections.find((s) => /questions d'entretien/.test(s.title))!;
    expect(takeTable(questions.body)!.rows).toHaveLength(10);
    expect(takeList(f.parts.sections.find((s) => /ne dit pas/.test(s.title))!.body)!.items).toHaveLength(3);
    expect(bmoFigures(f.parts.sections.find((s) => /en chiffres/.test(s.title))!.body)?.difficult).toBe("43,8");
    expect(f.parts.sources).not.toContain("Vous recrutez");
    // Le .docx est une archive valide.
    const file = join(mkdtempSync(join(tmpdir(), "docx-")), f.docx);
    writeFileSync(file, buildDocx("Fiche", f.rows));
    expect(execFileSync("unzip", ["-t", file]).toString()).toContain("No errors");
  });
});

describe("tous les termes du glossaire", () => {
  const entries = getGlossaryWithContent();
  const slugs = new Set(entries.map((e) => e.slug));
  it.each(entries.map((e) => [e.slug, e] as const))("%s", (_slug, e) => {
    const titles = splitSections(e.content).sections.map((s) => s.title);
    expect(titles).toEqual(expect.arrayContaining(["Un exemple", "Avec Hiry"]));
    expect(takeList(splitSections(e.content).sections.find((s) => s.title === "Un exemple")!.body)!.items).toHaveLength(3);
    expect(e.category && e.hiryHref && e.updated && e.authorSlug).toBeTruthy();
    expect(e.seeAlso.every((s) => slugs.has(s))).toBe(true);
  });
});

describe("recherche", () => {
  it("ignore accents, mots vides et pluriels", () => {
    expect(tokens("Le tri des Candidatures")).toEqual(["tri", "candidature"]);
    expect(search("présélection")[0].href).toBe("/fr/glossaire/preselection");
    expect(search("PRESELECTION")[0].href).toBe("/fr/glossaire/preselection");
  });
  it("couvre articles, fiches et termes", () => {
    expect(search("commercial")[0].href).toBe("/fr/recruter/commercial");
    expect(search("ATS")[0].href).toBe("/fr/glossaire/ats-applicant-tracking-system");
    expect(search("candidatures hors sujet")[0].href).toBe("/fr/mag/entreprises/trop-de-candidatures-hors-sujet");
    expect(new Set(search("soft skills").map((d) => d.dans)).size).toBeGreaterThan(2);
  });
  it("respecte le périmètre et les requêtes vides", () => {
    expect(search("commercial", "glossaire").every((d) => d.dans === "glossaire")).toBe(true);
    expect(search("   ")).toEqual([]);
    expect(search("xyzabc")).toEqual([]);
  });
});
