"use client";

// Bouton « Copier » (modèle de fiche, lien d'article, description presse).
import { useEffect, useState } from "react";
import { cookieConsent } from "../shared/useCookieConsent";

export default function CopyButton({
  text,
  url = false,
  label,
  done = "Copié ✓",
  iconOnly = false,
  modele = false,
  className,
}: {
  text?: string;
  /** Copie l'adresse de la page. */
  url?: boolean;
  label: string;
  done?: string;
  /** Icône seule : le libellé reste lu par les lecteurs d'écran. */
  iconOnly?: boolean;
  /** Modèle prêt à l'emploi : la copie est mesurée (événement « modele_copie »). */
  modele?: boolean;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "ok" | "ko">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2500);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url ? location.origin + location.pathname : (text ?? ""));
      setState("ok");
      // Mesure : uniquement avec le consentement cookies, comme les formulaires.
      if (modele && cookieConsent()) {
        window.dataLayer?.push({ event: "modele_copie", page_path: window.location.pathname });
      }
    } catch {
      setState("ko");
    }
  }

  const message = state === "ok" ? done : state === "ko" ? "Copie impossible" : label;
  return (
    <button type="button" onClick={copy} className={className}>
      {iconOnly && state === "ok" ? (
        <span aria-hidden="true">✓</span>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <rect x="1.5" y="1.5" width="8.5" height="8.5" rx="1.5" />
          <path d="M12.5 6h.5a1.5 1.5 0 011.5 1.5V13a1.5 1.5 0 01-1.5 1.5H7.5A1.5 1.5 0 016 13v-.5" />
        </svg>
      )}
      <span aria-live="polite" className={iconOnly ? "sr-only" : undefined}>
        {message}
      </span>
    </button>
  );
}
