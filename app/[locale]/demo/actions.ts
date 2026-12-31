"use server";

// Formulaire de démo du nouveau site (/fr/demo).
// Étape 1 : la demande part dans le circuit existant (lib/leads : HubSpot,
// Google Sheet, e-mail interne), validation rejouée ici.
// Étape 2 : créneaux et réservation (lib/leads/creneaux.ts).
import { cookies, headers } from "next/headers";
import { z } from "zod";
import { siteDemoLeadSchema } from "@/lib/leads/schema";
import {
  defaultDeps,
  processDemoRequest,
  type DemoResult,
  type SubmitMeta,
} from "@/lib/leads/submit";
import { bookingLink } from "@/lib/leads/email";
import {
  WEEKS_AHEAD,
  buildWeek,
  doublureFree,
  hubspotBook,
  hubspotFree,
  mondayOf,
  slotSource,
  type Week,
} from "@/lib/leads/creneaux";

export type Step1Result =
  | (Extract<DemoResult, { ok: true }> & {
      /** « site » : calendrier de la page ; « embed » : module HubSpot. */
      calendar: "site" | "embed";
      embedUrl?: string;
    })
  | Extract<DemoResult, { ok: false }>;

export async function envoyerDemande(input: unknown, meta: SubmitMeta): Promise<Step1Result> {
  const h = await headers();
  const c = await cookies();

  const res = await processDemoRequest(
    input,
    meta,
    {
      ip: h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || undefined,
      userAgent: h.get("user-agent") ?? undefined,
      sourceUrl: h.get("referer") ?? undefined,
      fbc: c.get("_fbc")?.value,
      fbp: c.get("_fbp")?.value,
      marketingConsent: c.get("cookie-consent")?.value === "accepted",
    },
    defaultDeps,
    { schema: siteDemoLeadSchema, confirmProspect: false },
  );
  if (!res.ok) return res;

  if (slotSource() !== "embed") return { ...res, calendar: "site" };

  // Repli : module HubSpot Meetings, pré-rempli avec l'étape 1.
  const base = process.env.NEXT_PUBLIC_DEMO_BOOKING_URL;
  const parsed = siteDemoLeadSchema.safeParse(input);
  if (!base || !parsed.success) return { ...res, calendar: "embed" };
  const url = new URL(bookingLink(base, parsed.data));
  url.searchParams.set("embed", "true");
  return { ...res, calendar: "embed", embedUrl: url.toString() };
}

async function freeStarts(offset: number, now: number): Promise<number[]> {
  const source = slotSource();
  if (source === "doublure") return doublureFree(offset, now);
  // L'API répond par mois : la semaine peut chevaucher deux mois.
  const monday = mondayOf(offset, now);
  const today = mondayOf(0, now);
  const monthDiff = (a: string, b: string) =>
    (Number(a.slice(0, 4)) - Number(b.slice(0, 4))) * 12 + Number(a.slice(5, 7)) - Number(b.slice(5, 7));
  const first = Math.max(0, monthDiff(monday, today));
  const months = [first, first + 1];
  const lists = await Promise.all(months.map((m) => hubspotFree(m)));
  return lists.flat();
}

const offsetSchema = z.number().int().min(0).max(WEEKS_AHEAD - 1);

/**
 * Semaine `offset` (0 = semaine en cours). Avec `auto`, avance jusqu'à la
 * première semaine qui a un créneau libre. null : pas de calendrier du site.
 */
export async function chargerSemaine(offset: number, auto = false): Promise<Week | null> {
  if (slotSource() === "embed") return null;
  const now = Date.now();
  let o = offsetSchema.parse(offset);
  for (;;) {
    const week = buildWeek(o, await freeStarts(o, now), now);
    const hasFree = week.days.some((d) => d.slots.some((s) => s.free));
    if (!auto || hasFree || o >= WEEKS_AHEAD - 1) return week;
    o += 1;
  }
}

const bookingSchema = z.object({
  start: z.iso.datetime(),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.email().max(160),
});

export type BookingResult = { ok: true } | { ok: false; error: "pris" | "server" };

export async function reserverCreneau(input: unknown): Promise<BookingResult> {
  const parsed = bookingSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "server" };
  const booking = parsed.data;
  const source = slotSource();
  if (source === "embed") return { ok: false, error: "server" };

  // Le créneau doit être encore libre au moment de confirmer.
  const now = Date.now();
  const start = Date.parse(booking.start);
  let stillFree = false;
  for (let o = 0; o < WEEKS_AHEAD && !stillFree; o++) {
    stillFree = (await freeStarts(o, now)).includes(start) && start > now;
  }
  if (!stillFree) return { ok: false, error: "pris" };

  if (source === "doublure") {
    console.info("Démo (doublure) : créneau réservé, rien n'est envoyé", booking.start);
    return { ok: true };
  }
  try {
    await hubspotBook(booking);
    return { ok: true };
  } catch (e) {
    console.error("Démo : réservation HubSpot impossible", e);
    return { ok: false, error: "server" };
  }
}
