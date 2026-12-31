"use client";
// Suivi des liens cassés (refonte/pages/page-404.md) : événement « page_404 »
// poussé dans le dataLayer avec l'URL demandée et le référent. GTM, qui le
// transmet à GA4, ne se charge qu'avec le consentement cookies.
import { useEffect } from "react";

export default function Track404() {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "page_404",
      page_path: window.location.pathname + window.location.search,
      referrer: document.referrer || undefined,
    });
  }, []);
  return null;
}
