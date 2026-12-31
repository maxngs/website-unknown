// /llms.txt : présentation du site pour les IA (format llmstxt.org). Construit
// au build. Les textes viennent du socle (docs/machine/socle-et-discours.md),
// des menus et des contenus publiés : rien n'est écrit seulement ici.
import { getAllGlossaryEntries } from "@/lib/glossaire";
import { getFiches } from "@/lib/site/fiches";
import { MAG_SILOS, magPosts } from "@/lib/site/mag";
import {
  PRODUCT_DISCOVER,
  PRODUCT_FEATURES,
  ROUTES,
  SOLUTIONS_COMPANY,
  SOLUTIONS_COMPARE,
  type MenuLink,
} from "@/lib/site/navigation";
import { MARKDOWN_PAGES } from "@/lib/site/pages";
import { absoluteUrl } from "@/lib/site/seo";

export const dynamic = "force-static";

/** Jumeau Markdown quand il existe, sinon la page. */
const url = (path: string) => absoluteUrl(MARKDOWN_PAGES.includes(path) ? `${path}.md` : path);
const line = (label: string, path: string, text?: string) => `- [${label}](${url(path)})${text ? ` : ${text}` : ""}`;
const menu = (links: MenuLink[]) => links.flatMap((l) => (l.href ? [line(l.label, l.href, l.text)] : [])).join("\n");

export function GET() {
  const body = `# Hiry

> Hiry est un ATS IA-native français pour les PME et ETI. Chaque candidat échange une seule fois avec Hiron, l'IA de Hiry, pendant 10 à 15 minutes, pour créer son profil à 360°. Le recruteur reçoit d'abord les profils compatibles, avec un score expliqué sur 12 dimensions. Données hébergées dans l'Union européenne.

Hiry (hiry.fr) est une société française indépendante, sans lien avec hiry.com.

## À lire en premier

${line("À propos de Hiry", ROUTES.aPropos, "la description officielle, l'histoire, ce que Hiry ne fait pas, les réponses aux questions courantes.")}
${line("Accueil", ROUTES.home)}
${line("Tarifs", ROUTES.tarifs, "dès 199 € HT par mois, sans frais de mise en place.")}

## Produit

${menu(PRODUCT_DISCOVER)}
${menu(PRODUCT_FEATURES)}

## Solutions et comparatifs

${menu(SOLUTIONS_COMPANY)}
${menu(SOLUTIONS_COMPARE)}

## Candidats

${line("Candidats", ROUTES.candidats, "créer son profil, une seule fois.")}

## Fiches de poste

${line("Toutes les fiches de poste", ROUTES.recruter, "un modèle à copier par métier.")}
${getFiches().map((f) => line(`Fiche de poste ${f.name}`, f.href)).join("\n")}

${MAG_SILOS.map((s) => {
  const posts = magPosts().filter((p) => p.silo === s.slug);
  return `## Le Mag : ${s.name}\n\n${posts.map((p) => line(p.title, `/fr${p.href}`, p.description)).join("\n")}`;
}).join("\n\n")}

## Glossaire

${getAllGlossaryEntries().map((e) => line(e.term, `/fr${e.href}`, e.shortDefinition)).join("\n")}

## Optional

${line("Réserver une démo", ROUTES.demo, "30 minutes, sans engagement.")}
${line("Contact", ROUTES.contact)}
- [Flux RSS du Mag](${absoluteUrl("/mag/feed.xml")})
- [Plan du site](${absoluteUrl("/sitemap.xml")})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
