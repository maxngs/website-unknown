import { afterEach, describe, expect, it, vi } from "vitest";
import { isLiveHost, isOffSite } from "./live-site";

describe("mesure limitée au site en ligne", () => {
  it("reconnaît hiry.fr et rien d'autre", () => {
    expect(["hiry.fr", "www.hiry.fr", "HIRY.FR"].every(isLiveHost)).toBe(true);
    for (const h of ["localhost", "127.0.0.1", "app.hiry.fr", "x.vercel.app", "x.ngrok-free.dev", "hiry.fr.evil.com"])
      expect(isLiveHost(h)).toBe(false);
  });
  it("ne bloque pas une demande sans adresse d'origine", () => {
    expect(isOffSite(undefined)).toBe(false);
    expect(isOffSite("https://hiry.fr/fr/demo")).toBe(false);
    expect(isOffSite("http://localhost:3000/fr/demo")).toBe(true);
  });
});

describe("envoi serveur vers Meta", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
  });
  it("part de hiry.fr, jamais de localhost", async () => {
    vi.stubEnv("META_PIXEL_ID", "1");
    vi.stubEnv("META_CAPI_TOKEN", "jeton-factice");
    const fetchMock = vi.fn(async () => Response.json({ events_received: 1 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.resetModules();
    const { sendMetaEvent } = await import("./meta-capi");
    expect(await sendMetaEvent({ eventName: "Lead", sourceUrl: "http://localhost:3000/fr/demo" })).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await sendMetaEvent({ eventName: "Lead", sourceUrl: "https://hiry.fr/fr/demo" })).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
