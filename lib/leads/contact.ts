// ============================================================
// Formulaire de contact (/fr/contact). Même circuit que la démo : anti-spam,
// validation, puis HubSpot, Google Sheet, e-mail interne et Meta, chacun
// avec sa gestion d'erreur.
//
// Différences avec une demande de démo :
// - HubSpot : propriétés standard seulement, l'objet est en tête du message.
//   « hiry_type_demande » est une liste fermée, sans valeur « contact ».
// - Google Sheet : celle des contacts du site (NEXT_PUBLIC_GOOGLE_SHEET_URL),
//   au même format que l'ancien formulaire, pas celle des démos.
// ============================================================
import { sendMetaEvent } from "@/lib/meta-capi";
import { contactNotification, sendMail } from "./email";
import { createOrUpdateContact } from "./hubspot";
import { isRateLimited } from "./rateLimit";
import { contactSchema, OBJETS_LABELS, type ContactRequest } from "./contact-schema";
import { toFieldErrors } from "./schema";
import { MIN_FILL_MS, recipients, type DemoResult, type RequestContext, type SubmitMeta } from "./submit";

/** Propriétés HubSpot : uniquement des propriétés standard. */
export function contactProperties(c: ContactRequest): Record<string, string> {
  return {
    email: c.email,
    firstname: c.firstName,
    lastname: c.lastName,
    message: `Objet : ${OBJETS_LABELS[c.objet]}\n\n${c.message}`,
  };
}

/** Ligne de la Google Sheet des contacts : format de l'ancien formulaire. */
export function contactSheetBody(c: ContactRequest) {
  return {
    firstName: c.firstName,
    lastName: c.lastName,
    email: c.email,
    phone: "",
    profile: `[Contact] ${OBJETS_LABELS[c.objet]}`,
    message: c.message,
  };
}

async function appendContact(
  c: ContactRequest,
  url = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL,
): Promise<"ok" | "skipped"> {
  if (!url) return "skipped";
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    redirect: "follow",
    body: JSON.stringify(contactSheetBody(c)),
  });
  if (!res.ok) throw new Error(`Google Sheets ${res.status}`);
  return "ok";
}

type Outcome = "ok" | "skipped";

export type ContactDeps = {
  hubspot: (c: ContactRequest) => Promise<Outcome>;
  sheet: (c: ContactRequest) => Promise<Outcome>;
  notifyTeam: (c: ContactRequest, hubspot: string) => Promise<Outcome>;
  track: (c: ContactRequest, ctx: RequestContext) => Promise<unknown>;
};

export const contactDeps: ContactDeps = {
  // Seule une entreprise est une piste commerciale (étape « lead »).
  hubspot: (c) => createOrUpdateContact(contactProperties(c), c.objet === "entreprise"),
  sheet: (c) => appendContact(c),
  notifyTeam: (c, hubspot) =>
    sendMail({ to: recipients(), ...contactNotification(c, OBJETS_LABELS[c.objet], hubspot) }),
  track: (c, ctx) =>
    sendMetaEvent({
      eventName: "Lead",
      eventId: c.eventId,
      sourceUrl: ctx.sourceUrl,
      userData: { email: c.email, firstName: c.firstName, lastName: c.lastName, fbc: ctx.fbc, fbp: ctx.fbp },
      customData: {
        lead_type: "Contact",
        content_name: "lead_form",
        content_category: "Contact",
        source: "contact_page",
      },
      clientIp: ctx.ip,
      clientUserAgent: ctx.userAgent,
    }),
};

export type ContactResult = Exclude<DemoResult, { ok: true }> | { ok: true };

export async function processContact(
  input: unknown,
  meta: SubmitMeta,
  ctx: RequestContext,
  deps: ContactDeps = contactDeps,
): Promise<ContactResult> {
  const now = ctx.now ?? Date.now();

  // Robots : « succès » sans rien envoyer, comme pour la démo.
  if (meta.honeypot) return { ok: true };
  if (!meta.startedAt || now - meta.startedAt < MIN_FILL_MS) return { ok: true };
  if (isRateLimited(`contact:${ctx.ip ?? "unknown"}`, now)) return { ok: false, error: "rate_limited" };

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid", fieldErrors: toFieldErrors(parsed.error) };
  const contact = parsed.data;

  const hubspotP = deps.hubspot(contact);
  const label = hubspotP.then(
    (r) => (r === "ok" ? "contact à jour" : "non configuré"),
    () => "ÉCHEC : créer le contact à la main",
  );
  const [hubspot, sheet, team, track] = await Promise.allSettled([
    hubspotP,
    deps.sheet(contact),
    label.then((l) => deps.notifyTeam(contact, l)),
    ctx.marketingConsent ? deps.track(contact, ctx) : Promise.resolve("skipped"),
  ]);
  for (const [name, r] of Object.entries({ hubspot, sheet, team, track })) {
    if (r.status === "rejected") console.error(`Contact (${contact.email}) : échec ${name}`, r.reason);
  }

  // Message sauvé si un canal interne l'a reçu, ou si aucun n'est configuré (local).
  const internal = [hubspot, sheet, team];
  const delivered = internal.some((r) => r.status === "fulfilled" && r.value !== "skipped");
  const configured = internal.some((r) => r.status === "rejected" || r.value !== "skipped");
  if (!configured) console.warn("Contact : aucun canal configuré, rien n'est envoyé");
  return configured && !delivered ? { ok: false, error: "server" } : { ok: true };
}
