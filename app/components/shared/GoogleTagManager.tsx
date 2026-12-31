// ============================================================
// app/components/shared/GoogleTagManager.tsx
// GTM + Consent Mode v2 — Analytics + Ads (Meta, Google Ads…)
// GTM n'est chargé qu'après « Accepter » dans le bandeau cookies. Sans cela,
// Consent Mode envoie quand même des pages vues sans cookie à Google, ce que
// la politique de confidentialité (article 12.2) exclut. Pas de variante
// <noscript> : sans JavaScript, aucun consentement ne peut être donné.
// ============================================================
"use client";

import Script from "next/script";
import { useTrackingAllowed } from "./useCookieConsent";

const GTM_ID = "GTM-W2CMZ3PZ";

export function GoogleTagManagerHead() {
  const consent = useTrackingAllowed();
  return (
    <>
      {/* 1. Consent Mode v2 — défaut : tout refusé */}
      <Script
        id="gtm-consent-default"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){dataLayer.push(arguments);}
            window.gtag('consent', 'default', {
              'analytics_storage': 'denied',
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'functionality_storage': 'granted',
              'security_storage': 'granted',
              'wait_for_update': 500
            });
          `,
        }}
      />

      {/* 2. Restauration immédiate du consentement SI le cookie existe déjà */}
      <Script
        id="gtm-consent-restore"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var match = document.cookie.match(/(^| )cookie-consent=([^;]+)/);
                if (match && decodeURIComponent(match[2]) === 'accepted') {
                  window.gtag('consent', 'update', {
                    'analytics_storage': 'granted',
                    'ad_storage': 'granted',
                    'ad_user_data': 'granted',
                    'ad_personalization': 'granted'
                  });
                }
              } catch(e) {}
            })();
          `,
        }}
      />

      {/* 3. GTM, avec consentement seulement */}
      {consent && (
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `,
          }}
        />
      )}
    </>
  );
}

// ============================================================
// CONSENT FUNCTIONS — appelées depuis le CookieBanner
// ============================================================

/**
 * Accepter TOUT (analytics + publicité)
 * → Débloque GA4, Meta Pixel, Google Ads, etc.
 */
export function grantConsent() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  }
}

/**
 * Accepter UNIQUEMENT analytics (pas de pub)
 */
export function grantAnalyticsOnly() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}

/**
 * Tout refuser
 */
export function denyConsent() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
}
