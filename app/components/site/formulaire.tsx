"use client";

// Éléments communs aux formulaires du site (démo, contact) : champs,
// messages d'erreur, horodatage anti-robot et attribution.
import { useEffect, useRef, type ReactNode } from "react";
import type { Attribution } from "@/lib/leads/schema";
import { cx } from "./ui";

// Messages d'erreur de l'ancien formulaire.
export const FORM_ERRORS = {
  required: "Ce champ est requis.",
  email: "Saisissez une adresse email valide.",
  too_long: "Ce texte est trop long.",
  summary: "Certains champs sont à corriger.",
  server: "L'envoi n'a pas abouti. Réessayez dans un instant ou écrivez-nous à contact@hiry.fr.",
  rateLimited:
    "Plusieurs demandes ont déjà été envoyées. Réessayez dans quelques minutes ou écrivez-nous à contact@hiry.fr.",
} as const;

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const UTM_STORAGE = "hiry-utm";

/** Horodatage anti-robot et attribution (UTM gardés pour la session). */
export function useLeadMeta() {
  const startedAt = useRef(0);
  const attribution = useRef<Attribution>({});
  useEffect(() => {
    startedAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    let utm: Attribution = {};
    try {
      utm = JSON.parse(sessionStorage.getItem(UTM_STORAGE) ?? "{}");
    } catch {}
    const fresh = Object.fromEntries(
      UTM_KEYS.flatMap((k) => (params.get(k) ? [[k, params.get(k)!.slice(0, 200)]] : [])),
    );
    if (Object.keys(fresh).length) {
      utm = fresh;
      try {
        sessionStorage.setItem(UTM_STORAGE, JSON.stringify(utm));
      } catch {}
    }
    attribution.current = {
      ...utm,
      page: window.location.pathname,
      ...(document.referrer ? { referrer: document.referrer.slice(0, 500) } : {}),
    };
  }, []);
  return { startedAt, attribution };
}

type FieldProps = {
  id: string;
  name: string;
  required: true;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
  className: string;
};

export function Field({
  prefix,
  id,
  label,
  error,
  children,
}: {
  /** Préfixe des identifiants, propre à chaque formulaire. */
  prefix: string;
  id: string;
  label: string;
  error?: string;
  children: (p: FieldProps) => ReactNode;
}) {
  const inputId = `${prefix}-${id}`;
  const errId = `${inputId}-erreur`;
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={inputId} className="text-[14px] leading-[1.5] font-medium text-text">
        {label}
      </label>
      {children({
        id: inputId,
        name: id,
        required: true,
        ...(error ? { "aria-invalid": true, "aria-describedby": errId } : {}),
        className: cx(
          "h-[50px] w-full rounded-[10px] border bg-white px-4 text-[15px] leading-[1.5] text-text placeholder:text-faint focus:border-[1.5px] focus:border-atlantic focus:outline-none",
          error ? "border-error" : "border-input",
        ),
      } as FieldProps & { id: string })}
      {error && (
        <p id={errId} className="text-[13px] leading-[1.4] text-error">
          {FORM_ERRORS[error as keyof typeof FORM_ERRORS] ?? FORM_ERRORS.required}
        </p>
      )}
    </div>
  );
}

export function FormMessage({ message }: { message: string | null }) {
  return (
    <p role="alert" className={cx("text-[14px] leading-[1.5] text-error", !message && "sr-only")}>
      {message ?? ""}
    </p>
  );
}
