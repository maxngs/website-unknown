"use client";

// Consentement du bandeau cookies (CookieBanner.tsx), lu par tous les outils
// de mesure et de publicité : aucun ne se charge sans « accepted ».
import { useSyncExternalStore } from "react";
import { isLiveHost } from "@/lib/live-site";

/** Émis par le bandeau à chaque choix. */
export const CONSENT_EVENT = "cookie-consent-changed";

const subscribe = (onChange: () => void) => {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
};
/** Consentement au moment de l'appel, hors rendu (clic, envoi). */
export const cookieConsent = () => /(?:^|;\s*)cookie-consent=accepted(?:;|$)/.test(document.cookie);

const trackingAllowed = () => cookieConsent() && isLiveHost(window.location.hostname);

/** Vrai seulement après « Accepter », et sur le site en ligne. Toujours faux dans le HTML du serveur. */
export const useTrackingAllowed = () => useSyncExternalStore(subscribe, trackingAllowed, () => false);
