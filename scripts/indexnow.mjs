// Signale les pages du site à Bing et aux moteurs IndexNow (Bing alimente
// Copilot). À lancer après la mise en ligne d'une page nouvelle ou modifiée.
//
//   node scripts/indexnow.mjs                 toutes les pages du plan du site
//   node scripts/indexnow.mjs /fr/tarifs …    seulement ces pages
//   ajouter --dry pour afficher sans envoyer
//
// La clé est publique par principe : elle prouve que le site est à nous.
const KEY = "473a22fa87713cc4ddac9539b2654798";
const SITE = "https://hiry.fr";

const args = process.argv.slice(2);
const paths = args.filter((a) => a.startsWith("/"));
const key = await fetch(`${SITE}/${KEY}.txt`);
if (!key.ok || (await key.text()).trim() !== KEY) throw new Error("Clé IndexNow introuvable en ligne : déployer d'abord.");

const xml = paths.length ? "" : await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = paths.length ? paths.map((p) => SITE + p) : [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("Aucune adresse à envoyer.");

if (args.includes("--dry")) {
  console.log(urlList.join("\n"));
} else {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: "hiry.fr", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log(res.status, res.statusText, `· ${urlList.length} adresse(s)`);
  if (!res.ok) process.exit(1);
}
