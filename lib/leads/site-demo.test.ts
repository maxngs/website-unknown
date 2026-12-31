// Formulaire de démo du nouveau site (/fr/demo) et créneaux de l'étape 2.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { siteDemoLeadSchema, siteDemoSchema, toFieldErrors } from "./schema";
import { segmentFromTaille } from "./options";
import { createOrUpdateContact, toHubspotProperties } from "./hubspot";
import { toSheetRow } from "./sheets";
import { internalNotification } from "./email";
import { LEAD_LABELS_FR } from "./labels";
import { MIN_FILL_MS, hubspotFailure, processDemoRequest, type LeadDeps } from "./submit";
import { resetRateLimit } from "./rateLimit";
import { buildWeek, describeSlot, doublureFree, mondayOf, parisToUtc, slotSource } from "./creneaux";

const site = {
  firstName: "Julie",
  lastName: "Martin",
  email: "julie.martin@entreprise.fr",
  company: "Atelier Nova",
  taille: "50_249",
  defis: ["hors_sujet", "postes_difficiles", "tri_cv"],
  attribution: { utm_source: "linkedin" },
};

describe("formulaire de démo du nouveau site", () => {
  it("exige coordonnées et taille, pas les défis", () => {
    const r = siteDemoSchema.safeParse({ defis: [] });
    expect(r.success).toBe(false);
    const errors = toFieldErrors(r.error!);
    expect(Object.keys(errors).sort()).toEqual(["company", "email", "firstName", "lastName", "taille"]);
    expect(siteDemoSchema.safeParse({ ...site, defis: [] }).success).toBe(true);
  });

  it("ramène la demande au format commun, sans inventer de problématique", () => {
    const lead = siteDemoLeadSchema.parse(site);
    expect(lead.mode).toBe("demo");
    expect(lead.fonction).toBeUndefined();
    expect(lead.problematique).toBe("trop_candidatures");
    expect(lead.autresProblematiques).toEqual(["tri_chronophage"]);
    expect(lead.message).toBe(
      "Défis de recrutement : Trop de candidatures hors sujet, Des postes difficiles à pourvoir, Trop de temps passé à trier les CV",
    );
    expect(lead.attribution.page).toBe("/fr/demo");
  });

  it("sans défi : ni problématique ni message", () => {
    const lead = siteDemoLeadSchema.parse({ ...site, defis: ["postes_difficiles"] });
    expect(lead.problematique).toBeUndefined();
    const { standard, custom } = toHubspotProperties(
      siteDemoLeadSchema.parse({ ...site, defis: [] }),
      LEAD_LABELS_FR,
    );
    expect(custom.hiry_problematique).toBeUndefined();
    expect(standard.jobtitle).toBeUndefined();
    expect(standard.message).toBeUndefined();
  });

  it("envoie la taille en clair et le bon segment", () => {
    const lead = siteDemoLeadSchema.parse({ ...site, taille: "250_4999" });
    const { standard, custom } = toHubspotProperties(lead, LEAD_LABELS_FR);
    expect(standard.company_size).toBe("250 à 4 999 salariés");
    expect(custom.hiry_segment).toBe("grands_comptes");
    expect(custom.hiry_type_demande).toBe("demo");
    expect(segmentFromTaille("10_49")).toBe("pme");
    expect(toSheetRow(lead, LEAD_LABELS_FR).Taille).toBe("250 à 4 999 salariés");
    expect(toSheetRow(lead, LEAD_LABELS_FR).Fonction).toBe("");
    expect(internalNotification(lead, LEAD_LABELS_FR, "ok").text).toContain("Défis de recrutement");
  });

  describe("envoi (doublures)", () => {
    beforeEach(() => resetRateLimit());

    const deps = (): LeadDeps => ({
      hubspot: vi.fn(async () => "ok" as const),
      sheet: vi.fn(async () => "ok" as const),
      notifyTeam: vi.fn(async () => "ok" as const),
      confirmProspect: vi.fn(async () => "ok" as const),
      trackLead: vi.fn(async () => undefined),
      env: { bookingUrl: "https://meetings-eu1.hubspot.com/x" },
    });

    it("passe par le circuit existant, sans l'e-mail « choisissez votre créneau »", async () => {
      const d = deps();
      const now = 1_000_000;
      const r = await processDemoRequest(
        site,
        { startedAt: now - MIN_FILL_MS - 1 },
        { marketingConsent: false, now, ip: "1.2.3.4" },
        d,
        { schema: siteDemoLeadSchema, confirmProspect: false },
      );
      expect(r.ok).toBe(true);
      expect(d.hubspot).toHaveBeenCalledOnce();
      expect(d.sheet).toHaveBeenCalledOnce();
      expect(d.notifyTeam).toHaveBeenCalledOnce();
      expect(d.confirmProspect).not.toHaveBeenCalled();
      expect(d.trackLead).not.toHaveBeenCalled();
    });
  });
});

describe("créneaux de démo", () => {
  // Mercredi 16 décembre 2026, 8:00 à Paris.
  const now = parisToUtc("2026-12-16", 8, 0);

  it("convertit l'heure de Paris, été comme hiver", () => {
    expect(new Date(parisToUtc("2026-12-16", 10, 30)).toISOString()).toBe("2026-12-16T09:30:00.000Z");
    expect(new Date(parisToUtc("2027-06-16", 10, 30)).toISOString()).toBe("2027-06-16T08:30:00.000Z");
    expect(describeSlot("2026-12-16T09:30:00.000Z")).toEqual({ day: "mercredi 16 décembre", time: "10:30" });
  });

  it("construit la semaine : 5 jours ouvrés, heures barrées quand elles sont prises", () => {
    expect(mondayOf(0, now)).toBe("2026-12-14");
    const free = [parisToUtc("2026-12-16", 10, 30), parisToUtc("2026-12-17", 9, 0)];
    const w = buildWeek(0, free, now);
    expect(w.label).toBe("Semaine du 14 décembre");
    expect(w.days.map((d) => d.short)).toEqual(["LUN.", "MAR.", "MER.", "JEU.", "VEN."]);
    const mer = w.days[2];
    expect(mer.long).toBe("mercredi 16 décembre");
    expect(mer.slots.map((s) => [s.time, s.free])).toEqual([
      ["9:00", false],
      ["10:30", true],
    ]);
    expect(w.canPrev).toBe(false);
  });

  it("ignore les créneaux passés et donne une doublure stable", () => {
    const past = parisToUtc("2026-12-15", 9, 0);
    expect(buildWeek(0, [past], now).days[1].slots).toEqual([]);
    expect(doublureFree(1, now)).toEqual(doublureFree(1, now));
    expect(doublureFree(1, now).length).toBeGreaterThan(30);
  });

  it("choisit la source : doublure, API HubSpot ou module intégré", () => {
    expect(slotSource({ DEMO_SLOTS_DOUBLURE: "1" })).toBe("doublure");
    expect(slotSource({ HUBSPOT_MEETINGS_SLUG: "x", HUBSPOT_ACCESS_TOKEN: "y" })).toBe("hubspot");
    expect(slotSource({})).toBe("embed");
  });
});

describe("hubspotFailure", () => {
  it("nomme la cause d'un jeton refusé", () => {
    expect(hubspotFailure(new Error("HubSpot 401: {}"))).toContain("HUBSPOT_ACCESS_TOKEN");
    expect(hubspotFailure(new Error("HubSpot 400: {}"))).toContain("erreur 400");
    expect(hubspotFailure(new Error("réseau"))).toBe("ÉCHEC : créer le contact à la main");
  });
});

describe("HubSpot plein (402)", () => {
  const reply = (status: number) => new Response("{}", { status });
  const run = async (...statuses: number[]) => {
    const f = vi.fn<typeof fetch>();
    for (const st of statuses) f.mockResolvedValueOnce(reply(st));
    vi.stubGlobal("fetch", f);
    try {
      return await createOrUpdateContact({ email: "a@b.fr" }, true, "jeton");
    } finally {
      vi.unstubAllGlobals();
    }
  };
  it("met à jour la fiche qui existe déjà", async () => {
    await expect(run(402, 200)).resolves.toBe("ok");
  });
  it("garde la limite comme cause si la fiche n'existe pas", async () => {
    await expect(run(402, 404)).rejects.toThrow("HubSpot 402");
    expect(hubspotFailure(new Error("HubSpot 402: {}"))).toContain("limite de contacts");
  });
});
