import { describe, expect, it } from "vitest";
import { frTypo } from "./typo";

describe("frTypo", () => {
  it("met une espace insécable avant la ponctuation haute, % et €", () => {
    expect(frTypo("Trop de candidatures : 7 causes ?")).toBe(
      "Trop de candidatures\u00a0: 7 causes\u00a0?",
    );
    expect(frTypo("87 % pour 199 € HT")).toBe("87\u00a0% pour 199\u00a0€ HT");
    expect(frTypo("« Bientôt »")).toBe("«\u00a0Bientôt\u00a0»");
  });
  it("garde les milliers ensemble, sans toucher aux autres nombres", () => {
    expect(frTypo("1 897,35 € et 2 274 951 projets")).toBe(
      "1\u00a0897,35\u00a0€ et 2\u00a0274\u00a0951 projets",
    );
    expect(frTypo("06 00 00 00 00, en 2027 2 mois")).toBe("06 00 00 00 00, en 2027 2 mois");
  });
  it("ne touche pas aux deux-points d'une URL", () => {
    expect(frTypo("https://hiry.fr")).toBe("https://hiry.fr");
  });
});
