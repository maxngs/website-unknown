// Formulaire de contact (/fr/contact). Toutes les dépendances sont des doublures.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { contactProperties, contactSheetBody, processContact, type ContactDeps } from "./contact";
import { contactSchema } from "./contact-schema";
import { contactNotification } from "./email";
import { createOrUpdateContact } from "./hubspot";
import { resetRateLimit } from "./rateLimit";
import { MIN_FILL_MS } from "./submit";

const input = {
  firstName: " Julie ",
  lastName: "Martin",
  email: "julie.martin@exemple.fr",
  objet: "ecole",
  message: "Bonjour <b>Hiry</b>",
  attribution: { utm_source: "linkedin" },
};
const now = 1_000_000;
const meta = { startedAt: now - MIN_FILL_MS - 1 };
const ctx = { marketingConsent: false, now, ip: "1.2.3.4" };

const deps = (): { [K in keyof ContactDeps]: ReturnType<typeof vi.fn> } & ContactDeps => ({
  hubspot: vi.fn(async () => "ok" as const),
  sheet: vi.fn(async () => "ok" as const),
  notifyTeam: vi.fn(async () => "ok" as const),
  track: vi.fn(async () => undefined),
});

beforeEach(() => resetRateLimit());
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("contact : données transmises", () => {
  const c = contactSchema.parse(input);

  it("n'utilise que des propriétés HubSpot standard", () => {
    expect(contactProperties(c)).toEqual({
      email: "julie.martin@exemple.fr",
      firstname: "Julie",
      lastname: "Martin",
      message: "Objet : Je représente une école ou un CFA\n\nBonjour <b>Hiry</b>",
    });
  });

  it("garde le format de la feuille des contacts", () => {
    expect(contactSheetBody(c)).toMatchObject({ phone: "", profile: "[Contact] Je représente une école ou un CFA" });
  });

  it("prépare l'e-mail interne, HTML neutralisé, réponse à l'expéditeur", () => {
    const mail = contactNotification(c, "Autre", "contact à jour");
    expect(mail.replyTo).toBe("julie.martin@exemple.fr");
    expect(mail.html).not.toContain("<b>Hiry</b>");
    expect(mail.text).toContain("Bonjour <b>Hiry</b>");
  });

  it("ne marque « lead » à la création que si demandé", async () => {
    const bodies: Record<string, unknown>[] = [];
    vi.stubGlobal("fetch", vi.fn(async (_u: string, init: RequestInit) => {
      bodies.push(JSON.parse(String(init.body)).properties);
      return new Response("{}", { status: 201 });
    }));
    await createOrUpdateContact({ email: "a@b.fr" }, false, "doublure");
    await createOrUpdateContact({ email: "a@b.fr" }, true, "doublure");
    expect(bodies[0]).not.toHaveProperty("lifecyclestage");
    expect(bodies[1]).toHaveProperty("lifecyclestage", "lead");
  });
});

describe("contact : envoi", () => {
  it("prévient HubSpot, la feuille et l'équipe, sans Meta sans consentement", async () => {
    const d = deps();
    expect(await processContact(input, meta, ctx, d)).toEqual({ ok: true });
    expect(d.hubspot).toHaveBeenCalledOnce();
    expect(d.sheet).toHaveBeenCalledOnce();
    expect(d.notifyTeam).toHaveBeenCalledWith(expect.anything(), "contact à jour");
    expect(d.track).not.toHaveBeenCalled();
  });

  it("mesure avec consentement", async () => {
    const d = deps();
    await processContact(input, meta, { ...ctx, marketingConsent: true }, d);
    expect(d.track).toHaveBeenCalledOnce();
  });

  it("refuse les champs vides, sans rien envoyer", async () => {
    const d = deps();
    const r = await processContact({}, meta, ctx, d);
    expect(r).toMatchObject({ ok: false, error: "invalid" });
    if (!r.ok && r.error === "invalid")
      expect(Object.keys(r.fieldErrors).sort()).toEqual(["email", "firstName", "lastName", "message", "objet"]);
    expect(d.hubspot).not.toHaveBeenCalled();
  });

  it("ignore les robots en silence", async () => {
    const d = deps();
    expect(await processContact(input, { ...meta, honeypot: "x" }, ctx, d)).toEqual({ ok: true });
    expect(await processContact(input, { startedAt: now - 10 }, ctx, d)).toEqual({ ok: true });
    expect(d.sheet).not.toHaveBeenCalled();
  });

  it("limite les envois répétés", async () => {
    const d = deps();
    for (let i = 0; i < 5; i++) await processContact(input, meta, ctx, d);
    expect(await processContact(input, meta, ctx, d)).toEqual({ ok: false, error: "rate_limited" });
  });

  it("un canal en échec n'empêche pas l'envoi ; tous en échec : erreur", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const fail = () => vi.fn(async () => Promise.reject(new Error("panne")));
    const d = { ...deps(), hubspot: fail() };
    expect(await processContact(input, meta, ctx, d)).toEqual({ ok: true });
    expect(d.notifyTeam).toHaveBeenCalledWith(expect.anything(), expect.stringContaining("ÉCHEC"));
    const all = { ...deps(), hubspot: fail(), sheet: fail(), notifyTeam: fail() };
    expect(await processContact(input, meta, ctx, all)).toEqual({ ok: false, error: "server" });
  });
});
