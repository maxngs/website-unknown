// next.config.ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { redirectsRefonte } from "./lib/redirects-refonte";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  // La recherche lit les contenus à la demande : ils partent avec la fonction.
  outputFileTracingIncludes: { "/[locale]/mag/recherche": ["./content/**/*"] },
  // Recherche du site : /fr/mag?q=… affiche les résultats, /fr/mag reste statique.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/fr/mag", has: [{ type: "query", key: "q", value: "(?<q>.+)" }], destination: "/fr/mag/recherche" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return redirectsRefonte;
  },
  // Jumeaux Markdown (public/fr/*.md) : la page HTML reste l'adresse de référence.
  async headers() {
    return [
      {
        source: "/fr/:page*.md",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "Link", value: '<https://hiry.fr/fr/:page*>; rel="canonical"' },
        ],
      },
      {
        source: "/fr.md",
        headers: [
          { key: "Content-Type", value: "text/markdown; charset=utf-8" },
          { key: "Link", value: '<https://hiry.fr/fr>; rel="canonical"' },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
