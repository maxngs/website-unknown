import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  breadcrumbLd,
  faqLd,
  graph,
  pageMetadata,
  serializeLd,
} from "./seo";

describe("pageMetadata", () => {
  it("pose le title tel quel, le canonical et le hreflang fr seul", () => {
    const m = pageMetadata({
      title: "Tarifs de Hiry | Hiry",
      description: "Desc",
      path: "/fr/tarifs",
    });
    expect(m.title).toEqual({ absolute: "Tarifs de Hiry | Hiry" });
    expect(m.alternates?.canonical).toBe("/fr/tarifs");
    expect(m.alternates?.languages).toEqual({ fr: "/fr/tarifs", "x-default": "/fr/tarifs" });
    expect(m.openGraph?.url).toBe("https://hiry.fr/fr/tarifs");
  });

  it("met noindex quand demandé", () => {
    const m = pageMetadata({ title: "T", description: "D", path: "/fr/x", noindex: true });
    expect(m.robots).toEqual({ index: false, follow: true });
  });
});

describe("données structurées", () => {
  it("numérote le fil d'Ariane et donne l'URL de la page au dernier élément", () => {
    const ld = breadcrumbLd(
      [{ name: "Accueil", path: "/fr" }, { name: "Tarifs" }],
      "/fr/tarifs",
    ) as { itemListElement: { position: number; item: string }[] };
    expect(ld.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(ld.itemListElement[1].item).toBe("https://hiry.fr/fr/tarifs");
  });

  it("construit une FAQPage", () => {
    const ld = faqLd([{ question: "Q ?", answer: "R." }]) as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(ld.mainEntity[0].name).toBe("Q ?");
    expect(ld.mainEntity[0].acceptedAnswer.text).toBe("R.");
  });

  it("échappe « < » pour qu'un texte ne ferme pas la balise script", () => {
    const s = serializeLd(graph({ "@type": "Thing", name: "</script><b>" }));
    expect(s).not.toContain("</script>");
    expect(JSON.parse(s)["@graph"][0].name).toBe("</script><b>");
  });

  it("rend les chemins absolus", () => {
    expect(absoluteUrl("/fr")).toBe("https://hiry.fr/fr");
    expect(absoluteUrl("https://app.hiry.fr")).toBe("https://app.hiry.fr");
  });
});
