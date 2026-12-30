// ============================================================
// Aides SEO de la refonte 2027 : metadata Next et données structurées.
//
// Les valeurs viennent des fiches (refonte/pages/*.md) et des textes
// légaux. Rien n'est inventé : un champ inconnu est omis.
// ============================================================
import type { Metadata } from "next";
import { MARKDOWN_PAGES } from "./pages";

export const SITE_URL = "https://hiry.fr";
export const SITE_NAME = "Hiry";

/** Repasser à false remet tout le site en noindex (préproduction). */
export const V3_INDEXABLE = true;
export const v3Robots = V3_INDEXABLE ? undefined : { index: false, follow: true };

export const DEFAULT_OG_IMAGE = "/og-image.png";

/** URL absolue à partir d'un chemin du site (« /fr/tarifs »). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageMetaInput {
  /** Title complet, tel qu'écrit dans la fiche (« … | Hiry » compris). */
  title: string;
  description: string;
  /** Chemin canonique, préfixe de langue compris : « /fr/tarifs ». */
  path: string;
  /** Page à ne pas indexer (404, résultats de recherche…). */
  noindex?: boolean;
  ogImage?: string;
  ogType?: "website" | "article";
}

/**
 * Metadata d'une page de la refonte.
 *
 * Le title est posé en `absolute` : les fiches donnent le title final,
 * le gabarit « %s | Hiry » du layout ne s'y ajoute pas.
 * Pas d'anglais au lancement (décision 14) : seul fr et x-default sont
 * déclarés en hreflang.
 */
export function pageMetadata(input: PageMetaInput): Metadata {
  const { title, description, path, noindex, ogImage = DEFAULT_OG_IMAGE, ogType = "website" } =
    input;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      languages: { fr: path, "x-default": path },
      // Jumeau Markdown des pages clés, pour les IA.
      ...(MARKDOWN_PAGES.includes(path) ? { types: { "text/markdown": `${path}.md` } } : {}),
    },
    robots: noindex ? { index: false, follow: true } : v3Robots,
    openGraph: {
      type: ogType,
      locale: "fr_FR",
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

// ── Données structurées ───────────────────────────────────────

type Thing = Record<string, unknown>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Organization (fiche home, mentions légales, décisions : liens confirmés). */
export function organizationLd(extra: Thing = {}): Thing {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo.svg"),
    email: "contact@hiry.fr",
    sameAs: [
      "https://www.linkedin.com/company/hiry-recrutement",
      "https://www.instagram.com/hiry.app",
    ],
    founder: [
      {
        "@type": "Person",
        name: "Maxime Noguès",
        jobTitle: "Fondateur, CTO",
        sameAs: "https://www.linkedin.com/in/maximenogues/",
      },
      {
        "@type": "Person",
        name: "Stéphanie Noguès",
        jobTitle: "Co-fondatrice, COO",
        sameAs: "https://www.linkedin.com/in/stephanienogues/",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "36-40 rue Raspail",
      postalCode: "92300",
      addressLocality: "Levallois-Perret",
      addressCountry: "FR",
    },
    ...extra,
  };
}

export function websiteLd(): Thing {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "fr-FR",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export interface Crumb {
  name: string;
  /** Chemin (« /fr/tarifs »). Absent pour la page en cours. */
  path?: string;
}

/** BreadcrumbList. Le dernier élément (page en cours) reçoit `pagePath`. */
export function breadcrumbLd(crumbs: Crumb[], pagePath: string): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path ?? pagePath),
    })),
  };
}

export interface QA {
  question: string;
  /** Réponse en texte brut (sans HTML). */
  answer: string;
}

export function faqLd(items: QA[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

export function webPageLd(input: {
  path: string;
  name: string;
  description: string;
  type?: string;
  dateModified?: string;
}): Thing {
  const { path, name, description, type = "WebPage", dateModified } = input;
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "fr-FR",
    isPartOf: { "@id": WEBSITE_ID },
    ...(dateModified ? { dateModified } : {}),
  };
}

/** SoftwareApplication (fiche home). Prix : décision 10, de 199 à 499 € HT. */
export function softwareApplicationLd(extra: Thing = {}): Thing {
  return {
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "ATS, logiciel de recrutement",
    operatingSystem: "Web",
    publisher: { "@id": ORGANIZATION_ID },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: "199",
      highPrice: "499",
    },
    ...extra,
  };
}

/** ItemList : liste ordonnée de pages (hub des fonctionnalités). */
export function itemListLd(name: string, items: { name: string; path: string }[]): Thing {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: absoluteUrl(it.path),
    })),
  };
}

/** HowTo : les étapes d'un parcours (Comment ça marche). */
export function howToLd(input: {
  name: string;
  description: string;
  path: string;
  steps: { name: string; text: string }[];
}): Thing {
  return {
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    inLanguage: "fr-FR",
    step: input.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
      url: absoluteUrl(input.path),
    })),
  };
}

export interface ArticleAuthor {
  name: string;
  jobTitle: string;
  /** Profil LinkedIn. */
  sameAs?: string;
}

const MAXIME: ArticleAuthor = {
  name: "Maxime Noguès",
  jobTitle: "Fondateur et CTO de Hiry",
  sameAs: "https://www.linkedin.com/in/maximenogues/",
};

/**
 * Article signé (Mag, fiches, comparatifs). `author: null` : article signé par
 * l'équipe Hiry. `datePublished` : à poser le jour de la mise en ligne.
 */
export function articleLd(input: {
  path: string;
  headline: string;
  description: string;
  dateModified: string;
  datePublished?: string;
  author?: ArticleAuthor | null;
  image?: string;
}): Thing {
  const { path, headline, description, dateModified, datePublished, author = MAXIME, image } = input;
  return {
    "@type": "Article",
    headline,
    description,
    inLanguage: "fr-FR",
    dateModified,
    ...(datePublished ? { datePublished } : {}),
    ...(image ? { image: absoluteUrl(image) } : {}),
    author: author
      ? {
          "@type": "Person",
          name: author.name,
          jobTitle: author.jobTitle,
          worksFor: { "@id": ORGANIZATION_ID },
          ...(author.sameAs ? { url: author.sameAs, sameAs: author.sameAs } : {}),
        }
      : { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@id": `${absoluteUrl(path)}#webpage` },
  };
}

/** Assemble un graphe JSON-LD. */
export function graph(...nodes: Thing[]): Thing {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/**
 * Sérialise pour une balise <script type="application/ld+json">.
 * « < » est échappé : un texte contenant « </script> » ne peut pas
 * fermer la balise.
 */
export function serializeLd(data: Thing): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
