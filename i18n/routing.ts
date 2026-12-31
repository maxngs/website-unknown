import { defineRouting } from "next-intl/routing";

/**
 * Locales du site.
 *
 * `localePrefix: "always"` → toutes les pages vivent sous /fr ou /en.
 *
 * Pas de page anglaise au lancement (décision 14) : `/` mène toujours à /fr,
 * et les en-têtes hreflang automatiques, qui annonceraient /en, sont coupés.
 * À revoir quand la home sera traduite (EN_READY, lib/redirects-refonte.ts).
 */
export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "always",
  localeDetection: false,
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
