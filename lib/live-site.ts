// Seul le site en ligne est mesuré : ni le poste de travail (localhost, tunnels),
// ni les aperçus Vercel. Sinon leurs visites faussent GA4, Meta et Clarity.
const LIVE_HOSTS = ["hiry.fr", "www.hiry.fr"];

export const isLiveHost = (hostname: string) => LIVE_HOSTS.includes(hostname.toLowerCase());

/** Vrai si l'adresse vient d'ailleurs que du site en ligne. Adresse absente : on ne bloque pas. */
export function isOffSite(url?: string) {
  if (!url) return false;
  try {
    return !isLiveHost(new URL(url).hostname);
  } catch {
    return false;
  }
}
