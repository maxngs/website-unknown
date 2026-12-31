// ============================================================
// app/components/shared/MicrosoftClarity.tsx
// Microsoft Clarity — heatmaps + session recordings
// Activé uniquement si l'utilisateur a accepté les cookies analytics.
// Project ID via la variable d'env NEXT_PUBLIC_CLARITY_ID.
// ============================================================
"use client";

import Script from "next/script";
import { useTrackingAllowed } from "./useCookieConsent";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export function MicrosoftClarity() {
  const consent = useTrackingAllowed();

  if (!CLARITY_ID || !consent) return null;

  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_ID}");
        `,
      }}
    />
  );
}
