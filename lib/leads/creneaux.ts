// ============================================================
// Créneaux de démo (/fr/demo, étape 2) : semaine affichée, heure de Paris.
//
// Trois sources, dans cet ordre :
// 1. DEMO_SLOTS_DOUBLURE=1 : créneaux fictifs, pour les aperçus et les
//    tests. Rien ne part vers HubSpot.
// 2. HUBSPOT_MEETINGS_SLUG (+ HUBSPOT_ACCESS_TOKEN) : API Meetings de
//    HubSpot (scheduler v3). Accès à vérifier avant de l'activer :
//    le jeton d'application privée doit avoir le scope « scheduler.meetings.meeting-link.read »
//    et la réservation doit être autorisée sur le lien.
// 3. Sinon : null, et la page affiche le module HubSpot Meetings intégré,
//    pré-rempli avec l'étape 1 (repli prévu pour le lancement).
// ============================================================

export const TZ = "Europe/Paris";
export const SLOT_MS = 30 * 60 * 1000;
/** Semaines proposées, celle en cours comprise. */
export const WEEKS_AHEAD = 4;

export type Slot = { start: string; time: string; free: boolean };
export type Day = {
  ymd: string;
  /** « LUN. » */
  short: string;
  /** « 16 » */
  num: string;
  /** « mercredi 16 décembre » */
  long: string;
  slots: Slot[];
};
export type Week = {
  offset: number;
  /** « Semaine du 14 décembre » */
  label: string;
  canPrev: boolean;
  canNext: boolean;
  days: Day[];
};

export type SlotSource = "doublure" | "hubspot" | "embed";

export function slotSource(env: Record<string, string | undefined> = process.env): SlotSource {
  if (env.DEMO_SLOTS_DOUBLURE === "1") return "doublure";
  if (env.HUBSPOT_MEETINGS_SLUG && env.HUBSPOT_ACCESS_TOKEN) return "hubspot";
  return "embed";
}

// ---------- Dates à l'heure de Paris ----------

const partsFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  weekday: "short",
});

function parisParts(ms: number) {
  const p = Object.fromEntries(partsFmt.formatToParts(ms).map((x) => [x.type, x.value]));
  return {
    ymd: `${p.year}-${p.month}-${p.day}`,
    hour: Number(p.hour),
    minute: Number(p.minute),
    // 0 = lundi … 6 = dimanche
    dow: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday),
  };
}

/** Instant UTC d'une heure locale de Paris (« 2026-12-16 », 10, 30). */
export function parisToUtc(ymd: string, hour: number, minute: number): number {
  const [y, m, d] = ymd.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d, hour, minute);
  // Décalage de Paris à cet instant (1 h ou 2 h), appliqué deux fois pour
  // tomber juste autour des changements d'heure.
  let t = guess;
  for (let i = 0; i < 2; i++) {
    const p = parisParts(t);
    const shown = Date.UTC(Number(p.ymd.slice(0, 4)), Number(p.ymd.slice(5, 7)) - 1, Number(p.ymd.slice(8, 10)), p.hour, p.minute);
    t += guess - shown;
  }
  return t;
}

function addDays(ymd: string, n: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}

/** Lundi (heure de Paris) de la semaine `offset` à partir de `now`. */
export function mondayOf(offset: number, now: number): string {
  const p = parisParts(now);
  return addDays(p.ymd, offset * 7 - p.dow);
}

const noonUtc = (ymd: string) => parisToUtc(ymd, 12, 0);
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("fr-FR", { timeZone: TZ, ...o });
const fShort = fmt({ weekday: "short" });
const fLong = fmt({ weekday: "long", day: "numeric", month: "long" });
const fDayMonth = fmt({ day: "numeric", month: "long" });

export const timeLabel = (ms: number) => {
  const p = parisParts(ms);
  return `${p.hour}:${String(p.minute).padStart(2, "0")}`;
};

/**
 * Semaine affichée : 5 jours ouvrés. Les heures proposées sont celles où
 * au moins un jour de la semaine a un créneau libre ; ailleurs, le même
 * horaire apparaît barré (pris).
 */
export function buildWeek(offset: number, freeStarts: number[], now: number): Week {
  const monday = mondayOf(offset, now);
  const ymds = [0, 1, 2, 3, 4].map((i) => addDays(monday, i));
  const inWeek = freeStarts.filter((ms) => ms > now && ymds.includes(parisParts(ms).ymd));
  const minutes = [...new Set(inWeek.map((ms) => { const p = parisParts(ms); return p.hour * 60 + p.minute; }))].sort((a, b) => a - b);
  const free = new Set(inWeek);

  const days: Day[] = ymds.map((ymd) => ({
    ymd,
    short: fShort.format(noonUtc(ymd)).toUpperCase(),
    num: String(Number(ymd.slice(8, 10))),
    long: fLong.format(noonUtc(ymd)),
    slots: minutes.map((min) => {
      const ms = parisToUtc(ymd, Math.floor(min / 60), min % 60);
      return { start: new Date(ms).toISOString(), time: timeLabel(ms), free: free.has(ms) };
    }),
  }));

  return {
    offset,
    label: `Semaine du ${fDayMonth.format(noonUtc(monday))}`,
    canPrev: offset > 0,
    canNext: offset < WEEKS_AHEAD - 1,
    days,
  };
}

/** « mercredi 16 décembre » et « 10:30 » pour un instant donné. */
export function describeSlot(iso: string) {
  const ms = Date.parse(iso);
  return { day: fLong.format(ms), time: timeLabel(ms) };
}

// ---------- Doublure ----------

/** Horaires de la maquette : 9:00 à 11:30, puis 14:00 à 16:30. */
const DOUBLURE_TIMES = [540, 570, 600, 630, 660, 690, 840, 870, 900, 930, 960, 990];

/** Créneaux fictifs, stables d'un appel à l'autre (environ 1 sur 4 pris). */
export function doublureFree(offset: number, now: number): number[] {
  const monday = mondayOf(offset, now);
  const out: number[] = [];
  for (let i = 0; i < 5; i++) {
    const ymd = addDays(monday, i);
    for (const min of DOUBLURE_TIMES) {
      const seed = Number(ymd.replaceAll("-", "")) + min * 7;
      if (seed % 4 === 1) continue;
      out.push(parisToUtc(ymd, Math.floor(min / 60), min % 60));
    }
  }
  return out;
}

// ---------- HubSpot Meetings (scheduler v3), non activé par défaut ----------

const SCHEDULER = "https://api.hubapi.com/scheduler/v3/meetings/meeting-links/book";

type Availability = {
  linkAvailability?: {
    linkAvailabilityByDuration?: Record<string, { availabilities?: { startMillisUtc: number }[] }>;
  };
};

/** Débuts des créneaux libres de 30 minutes sur le mois `monthOffset`. */
export async function hubspotFree(
  monthOffset: number,
  env = { slug: process.env.HUBSPOT_MEETINGS_SLUG, token: process.env.HUBSPOT_ACCESS_TOKEN }
): Promise<number[]> {
  if (!env.slug || !env.token) return [];
  const url = `${SCHEDULER}/availability-page/${encodeURIComponent(env.slug)}?timezone=${encodeURIComponent(TZ)}&monthOffset=${monthOffset}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${env.token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HubSpot Meetings ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as Availability;
  const byDuration = data.linkAvailability?.linkAvailabilityByDuration ?? {};
  return (byDuration[String(SLOT_MS)]?.availabilities ?? []).map((a) => a.startMillisUtc);
}

export async function hubspotBook(
  booking: { start: string; firstName: string; lastName: string; email: string },
  env = { slug: process.env.HUBSPOT_MEETINGS_SLUG, token: process.env.HUBSPOT_ACCESS_TOKEN }
): Promise<void> {
  if (!env.slug || !env.token) throw new Error("HubSpot Meetings non configuré");
  const res = await fetch(SCHEDULER, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      slug: env.slug,
      duration: SLOT_MS,
      startTime: booking.start,
      firstName: booking.firstName,
      lastName: booking.lastName,
      email: booking.email,
      timezone: TZ,
      locale: "fr",
    }),
  });
  if (!res.ok) throw new Error(`HubSpot Meetings ${res.status}: ${await res.text()}`);
}
