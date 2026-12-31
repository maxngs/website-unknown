// Flux RSS 2.0 du Mag, à /mag/feed.xml (adresse inchangée : des lecteurs y
// sont abonnés). Construit au build, à partir des articles publiés.
import { getMagSilo, MAG_LEAD, magPosts, signature } from "@/lib/site/mag";
import { ROUTES } from "@/lib/site/navigation";
import { absoluteUrl } from "@/lib/site/seo";
import { frTypo } from "@/lib/site/typo";

export const dynamic = "force-static";

const xml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (iso: string) => new Date(iso).toUTCString();

export function GET() {
  const posts = magPosts();
  const updated = posts.map((p) => p.dateModified).sort().at(-1);

  const items = posts
    .map((post) => {
      const url = absoluteUrl(`/fr${post.href}`);
      const categories = [getMagSilo(post.silo)?.name, ...post.tags].filter((c): c is string => Boolean(c));
      return `    <item>
      <title>${xml(frTypo(post.title))}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${xml(frTypo(post.description))}</description>
      <pubDate>${rfc822(post.date)}</pubDate>
      <dc:creator>${xml(signature(post).name)}</dc:creator>
${categories.map((c) => `      <category>${xml(c)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Le Mag de Hiry</title>
    <link>${absoluteUrl(ROUTES.mag)}</link>
    <atom:link href="${absoluteUrl("/mag/feed.xml")}" rel="self" type="application/rss+xml" />
    <description>${xml(MAG_LEAD)}</description>
    <language>fr-FR</language>
${updated ? `    <lastBuildDate>${rfc822(updated)}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
