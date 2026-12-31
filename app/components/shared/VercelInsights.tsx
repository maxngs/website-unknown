"use client";

// Mesure d'audience et de vitesse de Vercel, avec consentement seulement,
// comme GTM et Clarity.
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useCookieConsent } from "./useCookieConsent";

export function VercelInsights() {
  if (!useCookieConsent()) return null;
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
