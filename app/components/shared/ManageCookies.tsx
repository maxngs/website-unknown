"use client";

// Lien « Gérer mes cookies » du footer : oublie le choix enregistré, ce qui
// rouvre le bandeau (CookieBanner.tsx). Sans nouveau choix, rien n'est accepté.
import { denyConsent } from "./GoogleTagManager";
import { CONSENT_EVENT, cookieConsent } from "./useCookieConsent";

/** Cookies des outils de mesure et de publicité : GA4, Meta, Clarity. */
const TRACKERS = /^(_ga|_gid|_gcl|_fbp|_fbc|_clck|_clsk)/;

function expire(name: string) {
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.slice(0, -1).map((_, i) => `;domain=.${parts.slice(i).join(".")}`)];
  for (const d of domains) document.cookie = `${name}=;path=/;max-age=0${d}`;
}

export default function ManageCookies() {
  const onClick = () => {
    const accepted = cookieConsent();
    expire("cookie-consent");
    if (accepted) {
      denyConsent();
      for (const c of document.cookie.split(/;\s*/)) {
        const name = c.split("=")[0];
        if (TRACKERS.test(name)) expire(name);
      }
      // Les outils déjà chargés ne s'arrêtent qu'avec la page.
      location.reload();
      return;
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
  };
  return (
    <button type="button" onClick={onClick} className="hit cursor-pointer transition-colors hover:text-white">
      Gérer mes cookies
    </button>
  );
}
