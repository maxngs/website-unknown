// @ts-expect-error : copie interne de Next, sans types. La même que celle qui applique les redirections.
import { compile, match } from "next/dist/compiled/path-to-regexp";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { redirectsRefonte } from "./redirects-refonte";

/** Première règle qui correspond, comme Next.js. */
function follow(path: string): { to: string; permanent: boolean } | null {
  for (const rule of redirectsRefonte) {
    const m = match(rule.source, { decode: decodeURIComponent })(path);
    if (m) return { to: compile(rule.destination, { validate: false })(m.params), permanent: rule.permanent };
  }
  return null;
}
const urls = sitemap().map((e) => e.url.replace("https://hiry.fr", ""));

// Ancienne adresse → page finale. Les adresses /fr et /en viennent du plan du site en ligne (30 décembre 2026).
const PERMANENT: Record<string, string> = {
  "/index.html": "/fr",
  "/entreprise.html": "/fr",
  "/entreprise": "/fr",
  "/contact.html": "/fr/contact",
  "/blog": "/fr/mag",
  "/blog/un-tres-vieil-article": "/fr/mag",
  "/blog/ecoles/x": "/fr/mag",
  "/blog/tag/rgpd": "/fr/mag",
  "/blog/entreprises/comparatif-ats-pme-2026": "/fr/comparatif/logiciel-recrutement-pme",
  "/blog/entreprises/cout-recrutement-rate-pme": "/fr/mag/entreprises/cout-recrutement-rate-pme",
  "/blog/entreprises/fiche-de-poste-commercial": "/fr/recruter/commercial",
  "/entreprises": "/fr",
  "/fr/entreprises": "/fr",
  "/entreprises/demo": "/fr/demo",
  "/fr/entreprises/demo": "/fr/demo",
  "/ecoles": "/fr",
  "/fr/ecoles": "/fr",
  "/presse": "/fr/a-propos",
  "/fr/presse": "/fr/a-propos",
  "/fr/hiry-en-bref": "/fr/a-propos",
  "/auteur/maxime-nogues": "/fr/a-propos",
  "/fr/auteur/maxime-nogues": "/fr/a-propos",
  "/fr/auteur/stephanie-nogues": "/fr/a-propos",
  "/fr/fonctionnalites/suivi-kanban": "/fr/fonctionnalites/suivi-candidatures",
  "/fr/mag/entreprises/comparatif-ats-pme-2026": "/fr/comparatif/logiciel-recrutement-pme",
  "/mag/entreprises/pourquoi-le-cv-ne-suffit-plus": "/fr/fonctionnalites/profil-360-hiron",
  "/fr/mag/candidats/matching-affinitaire-comment-ca-marche": "/fr/glossaire/matching-ia",
  "/fr/mag/entreprises/fiche-de-poste-commercial": "/fr/recruter/commercial",
  "/fr/mag/entreprises/fiche-de-poste-assistant-rh": "/fr/recruter/assistant-rh",
  "/mag/entreprises/fiche-de-poste-assistant-de-direction": "/fr/recruter/assistant-de-direction",
  "/fr/mag/ecoles": "/fr/mag",
  "/fr/mag/tag": "/fr/mag",
  "/fr/mag/tag/soft-skills": "/fr/mag",
  "/mag/tag/soft-skills": "/fr/mag",
  "/fr/glossaire/big-five-personnalite": "/fr/glossaire/soft-skills",
  "/glossaire/rncp": "/fr/glossaire",
  "/glossaire/soft-skills": "/fr/glossaire/soft-skills",
  "/mag": "/fr/mag",
  "/mag/entreprises": "/fr/mag/entreprises",
  "/mag/candidats/cv-format-ats": "/fr/mag/candidats/cv-format-ats",
  "/candidats": "/fr/candidats",
  "/a-propos": "/fr/a-propos",
  "/contact": "/fr/contact",
  "/tarifs": "/fr/tarifs",
  "/fonctionnalites": "/fr/fonctionnalites",
  "/glossaire": "/fr/glossaire",
  "/cgu": "/fr/cgu",
  "/cgv": "/fr/cgv",
  "/mentions-legales": "/fr/mentions-legales",
  "/politique-confidentialite": "/fr/politique-confidentialite",
};
const TEMPORARY: Record<string, string> = {
  "/en": "/fr",
  "/en/a-propos": "/fr/a-propos",
  "/en/candidats": "/fr/candidats",
  "/en/cgu": "/fr/cgu",
  "/en/cgv": "/fr/cgv",
  "/en/contact": "/fr/contact",
  "/en/ecoles": "/fr",
  "/en/entreprises": "/fr",
  "/en/entreprises/demo": "/fr/demo",
  "/en/mentions-legales": "/fr/mentions-legales",
  "/en/politique-confidentialite": "/fr/politique-confidentialite",
  "/en/presse": "/fr/a-propos",
  "/en/mag/entreprises/x": "/fr",
  "/mag/etudes": "/fr/mag",
  "/fr/mag/etudes": "/fr/mag",
};

describe("redirections de la refonte", () => {
  it.each([
    ...Object.entries(PERMANENT).map(([from, to]) => [from, to, true] as const),
    ...Object.entries(TEMPORARY).map(([from, to]) => [from, to, false] as const),
  ])("%s → %s, en 1 saut", (from, to, permanent) => {
    expect(follow(from)).toEqual({ to, permanent });
    expect(follow(to)).toBeNull();
    expect(urls).toContain(to);
  });

  it("ne touche ni aux pages du plan du site, ni au flux RSS", () => {
    expect(urls.filter((u) => follow(u))).toEqual([]);
    expect(follow("/mag/feed.xml")).toBeNull();
    expect(follow("/fr/demo")).toBeNull();
  });
});

describe("plan du site", () => {
  it("une seule entrée par page, toutes datées et en français", () => {
    expect(new Set(urls).size).toBe(urls.length);
    for (const e of sitemap()) {
      expect(e.url).toMatch(/^https:\/\/hiry\.fr\/fr(\/|$)/);
      expect(e.lastModified, e.url).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
