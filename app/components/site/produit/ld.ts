// Données structurées communes aux pages Produit.
import { ROUTES } from "@/lib/site/navigation";
import {
  breadcrumbLd,
  faqLd,
  graph,
  organizationLd,
  softwareApplicationLd,
  webPageLd,
  websiteLd,
  type QA,
} from "@/lib/site/seo";

export function produitGraph({
  path,
  title,
  description,
  crumb,
  hub = false,
  features,
  faq,
  extra = [],
}: {
  path: string;
  title: string;
  description: string;
  /** Nom de la page dans le fil d'Ariane. */
  crumb: string;
  /** Page rattachée directement à l'accueil (hub, Comment ça marche). */
  hub?: boolean;
  features?: string[];
  faq: QA[];
  extra?: Record<string, unknown>[];
}) {
  return graph(
    organizationLd(),
    websiteLd(),
    webPageLd({ path, name: title, description }),
    ...(features ? [softwareApplicationLd({ featureList: features })] : []),
    ...extra,
    faqLd(faq),
    breadcrumbLd(
      [
        { name: "Accueil", path: ROUTES.home },
        ...(hub ? [] : [{ name: "Fonctionnalités", path: ROUTES.fonctionnalites }]),
        { name: crumb },
      ],
      path,
    ),
  );
}

/** Fil d'Ariane affiché des pages fonctionnalité. */
export const crumbsFor = (name: string, short?: string) => [
  { name: "Accueil", href: ROUTES.home },
  { name: "Fonctionnalités", href: ROUTES.fonctionnalites },
  { name, short },
];
