// ============================================================
// app/components/shared/CookieBanner.tsx
// Bannière RGPD cookies — Analytics + Publicité (Meta Ads)
// Styles : .cookie-banner, app/site.css
// ============================================================
"use client";

import { useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ROUTES } from "@/lib/site/navigation";
import { grantConsent, denyConsent } from "./GoogleTagManager";
import { CONSENT_EVENT } from "./useCookieConsent";

// ============================================================
// COOKIE HELPERS
// ============================================================
const COOKIE_NAME = "cookie-consent";
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60;

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
};
const hasChoice = () => new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=[^;]`).test(document.cookie);

function setCookie(name: string, value: string, maxAge: number) {
  document.cookie = `${name}=${encodeURIComponent(
    value
  )};path=/;max-age=${maxAge};SameSite=Lax`;
}

// ============================================================
// COMPONENT
// ============================================================
export default function CookieBanner() {
  const t = useTranslations("cookies");
  // Sans choix enregistré, le bandeau s'affiche. Jamais dans le HTML du serveur.
  const chosen = useSyncExternalStore(subscribe, hasChoice, () => true);
  // Sortie en CSS : on garde la carte montée le temps du fondu.
  const [closing, setClosing] = useState(false);

  const dismiss = () => {
    setClosing(true);
    setTimeout(() => setClosing(false), 260);
  };

  const handleAccept = () => {
    setCookie(COOKIE_NAME, "accepted", COOKIE_MAX_AGE);
    grantConsent();
    // Signal à GTM et à Clarity (useTrackingAllowed) : ils se chargent maintenant.
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
    }
    dismiss();
  };

  const handleReject = () => {
    setCookie(COOKIE_NAME, "rejected", COOKIE_MAX_AGE);
    denyConsent();
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
    }
    dismiss();
  };

  if (chosen && !closing) return null;

  return (
    <div
      role="dialog"
      aria-label={t("label")}
      className={closing ? "cookie-banner cookie-out" : "cookie-banner"}
    >
      <div>
        <h2>{t("title")}</h2>
        <p>
          {t("text")}{" "}
          <Link href={ROUTES.confidentialite}>{t("privacy")}</Link>
        </p>
      </div>

      <div className="cookie-actions">
        <button type="button" onClick={handleReject} className="cookie-refuse">
          {t("reject")}
        </button>
        <button type="button" onClick={handleAccept} className="cookie-accept">
          {t("accept")}
        </button>
      </div>
    </div>
  );
}
