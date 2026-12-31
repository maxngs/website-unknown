import { describe, expect, it } from "vitest";
import { bestPlan, computeRoi, fmtInt, fmtNet, fmtOne, planFor, ROI_DEFAULTS } from "./roi";

const norm = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");

describe("calculateur de la page Tarifs", () => {
  it("donne le coût complet avec les valeurs par défaut", () => {
    const r = computeRoi(ROI_DEFAULTS);
    expect([r.sans, r.avec, r.heures].map(fmtInt)).toEqual(["118", "12", "106"]);
    expect(fmtInt(r.jours)).toBe("15");
    expect(r.valeurTemps).toBeCloseTo(4770);
    expect(r.annoncesEnMoins).toBe(12);
    expect(r.valeurAnnonces).toBe(5280);
    expect(r.valeurOutils).toBe(1200);
    expect(r.plan).toEqual({ name: "Starter", year: 2388 });
    expect(norm(fmtNet(r.net!))).toBe("+8 862 €");
    expect(fmtOne(r.multiple!)).toBe("4,7");
  });

  it("reste positif sans compter une seule annonce en moins", () => {
    const r = computeRoi({ ...ROI_DEFAULTS, annoncesHiry: 2 });
    expect(r.valeurAnnonces).toBe(0);
    expect(r.net).toBeCloseTo(3582);
  });

  it("ne compte jamais une annonce ou une rédaction en plus avec Hiry", () => {
    const r = computeRoi({ ...ROI_DEFAULTS, annonces: 0, annoncesHiry: 3, redaction: 15, redactionHiry: 60 });
    expect(r.valeurAnnonces).toBe(0);
    expect(r.avecRedaction).toBe(r.sansRedaction);
  });

  it("n'embellit pas un résultat négatif", () => {
    const r = computeRoi({ ...ROI_DEFAULTS, postes: 2, candidatures: 10, appels: 0, annonces: 0, outils: 0 });
    expect(r.net!).toBeLessThan(0);
  });

  it("conseille Flex pour un seul recrutement dans l'année", () => {
    expect(bestPlan(1, 3)).toEqual({ name: "Flex", year: 748 });
    expect(bestPlan(2, 1)?.name).toBe("Starter");
    expect(bestPlan(12, 11)).toBeNull();
  });

  it("choisit l'offre selon le nombre d'offres actives", () => {
    expect([1, 3, 4, 10, 11].map((o) => planFor(o)?.name ?? "devis")).toEqual(["Starter", "Starter", "Growth", "Growth", "devis"]);
  });

  it("met les nombres en forme comme Intl en français", () => {
    const nf = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });
    for (const n of [0, 7, 999, 1000, 4230, 123456, 1234567]) expect(norm(fmtInt(n))).toBe(norm(nf.format(n)));
    expect(norm(fmtNet(-1250))).toBe("−1 250 €");
    expect([fmtOne(2), fmtOne(0.04), fmtOne(1.97), fmtOne(12.34)]).toEqual(["2", "0", "2", "12,3"]);
  });
});
