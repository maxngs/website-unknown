"use server";

// Formulaire de contact (/fr/contact) : circuit dans lib/leads/contact.ts,
// validation rejouée côté serveur.
import { cookies, headers } from "next/headers";
import { processContact, type ContactResult } from "@/lib/leads/contact";
import type { SubmitMeta } from "@/lib/leads/submit";

export async function envoyerMessage(input: unknown, meta: SubmitMeta): Promise<ContactResult> {
  const h = await headers();
  const c = await cookies();
  return processContact(input, meta, {
    ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || undefined,
    userAgent: h.get("user-agent") ?? undefined,
    sourceUrl: h.get("referer") ?? undefined,
    fbc: c.get("_fbc")?.value,
    fbp: c.get("_fbp")?.value,
    marketingConsent: c.get("cookie-consent")?.value === "accepted",
  });
}
