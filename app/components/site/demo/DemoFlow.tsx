"use client";

// Formulaire de démo en 3 écrans (refonte/pages/demo.md ; Figma 142:8065,
// 142:8246, 142:8438, mobile 142:8588, 142:8726, 142:8875).
// 1. Coordonnées : la demande part dès cet écran (circuit lib/leads).
// 2. Créneau : calendrier du site (doublure ou API HubSpot Meetings) ou,
//    en repli, module HubSpot Meetings intégré et pré-rempli.
// 3. Confirmation.
// Aucun mouvement sur cette page.
import { cookieConsent } from "@/app/components/shared/useCookieConsent";
import { useEffect, useId, useRef, useState, type FormEvent, type RefObject } from "react";
import {
  chargerSemaine,
  envoyerDemande,
  reserverCreneau,
} from "@/app/[locale]/demo/actions";
import { DEFIS, DEFIS_LABELS, TAILLES_SITE, TAILLES_SITE_LABELS, type Defi, type TailleSite } from "@/lib/leads/options";
import { siteDemoSchema, toFieldErrors, type FieldErrors } from "@/lib/leads/schema";
import type { Week } from "@/lib/leads/creneaux";
import { ROUTES } from "@/lib/site/navigation";
import { cx } from "@/app/components/site/ui";
import { Field, FORM_ERRORS, FormMessage, useLeadMeta } from "@/app/components/site/formulaire";

const ERRORS = {
  ...FORM_ERRORS,
  // [À VALIDER] texte absent de la maquette : créneau pris entre-temps.
  pris: "Ce créneau vient d'être réservé. Choisissez-en un autre.",
} as const;

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  taille: TailleSite | "";
  defis: Defi[];
};

const EMPTY: Values = { firstName: "", lastName: "", email: "", company: "", taille: "", defis: [] };

type Chosen = { start: string; day: string; time: string };

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Créneau réservé (étape 2), avec le consentement cookies. */
function trackBooking() {
  if (cookieConsent()) window.dataLayer?.push({ event: "demo_reservee" });
}

export default function DemoFlow() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const [calendar, setCalendar] = useState<"site" | "embed">("site");
  const [embedUrl, setEmbedUrl] = useState<string | undefined>();
  const [week, setWeek] = useState<Week | null>(null);
  const [loadingWeek, setLoadingWeek] = useState(false);
  const [day, setDay] = useState<string | null>(null);
  const [chosen, setChosen] = useState<Chosen | null>(null);
  const [booked, setBooked] = useState<Omit<Chosen, "start"> | null>(null);

  const { startedAt, attribution } = useLeadMeta();
  const honeypot = useRef<HTMLInputElement>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // À chaque changement d'écran, le focus va au titre de l'étape.
  useEffect(() => {
    if (!moved.current) return;
    stepHeading.current?.focus();
  }, [step]);

  // Repli HubSpot : le module intégré signale la réservation par message.
  useEffect(() => {
    if (step !== 2 || calendar !== "embed") return;
    const onMessage = (e: MessageEvent) => {
      if (!/\.hubspot\.com$/.test(new URL(e.origin).hostname)) return;
      const data = e.data as {
        meetingBookSucceeded?: boolean;
        meetingsPayload?: { bookingResponse?: { event?: { dateTime?: number } } };
      };
      if (!data?.meetingBookSucceeded) return;
      const ms = data.meetingsPayload?.bookingResponse?.event?.dateTime;
      setBooked(ms ? describe(ms) : null);
      trackBooking();
      go(3);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [step, calendar]);

  function go(s: 1 | 2 | 3) {
    moved.current = true;
    setMessage(null);
    setStep(s);
  }

  const set = <K extends keyof Values>(k: K, value: Values[K]) => {
    setV((prev) => ({ ...prev, [k]: value }));
    if (errors[k]) {
      const rest = { ...errors, [k]: undefined };
      setErrors(rest);
      if (!Object.values(rest).some(Boolean)) setMessage(null);
    }
  };

  const toggleDefi = (d: Defi) =>
    set("defis", v.defis.includes(d) ? v.defis.filter((x) => x !== d) : [...v.defis, d]);

  async function loadWeek(offset: number, auto = false) {
    setLoadingWeek(true);
    try {
      const w = await chargerSemaine(offset, auto);
      setWeek(w);
      setChosen(null);
      const first = w?.days.find((d) => d.slots.some((s) => s.free)) ?? w?.days[0];
      setDay(first?.ymd ?? null);
    } catch {
      setMessage(ERRORS.server);
    } finally {
      setLoadingWeek(false);
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const input = { ...v, attribution: attribution.current };
    const parsed = siteDemoSchema.safeParse(input);
    if (!parsed.success) {
      const errs = toFieldErrors(parsed.error);
      setErrors(errs);
      setMessage(ERRORS.summary);
      focusFirst(errs);
      return;
    }

    const eventId = crypto.randomUUID();
    setSending(true);
    setMessage(null);
    try {
      const res = await envoyerDemande(
        { ...input, eventId },
        { honeypot: honeypot.current?.value, startedAt: startedAt.current },
      );
      if (!res.ok) {
        if (res.error === "invalid") {
          setErrors(res.fieldErrors);
          setMessage(ERRORS.summary);
          focusFirst(res.fieldErrors);
        } else {
          setMessage(res.error === "rate_limited" ? ERRORS.rateLimited : ERRORS.server);
        }
        return;
      }
      // Mesure : uniquement avec le consentement cookies, comme le
      // formulaire actuel (même event_id que l'événement Meta CAPI).
      if (/(?:^|; )cookie-consent=accepted/.test(document.cookie)) {
        window.dataLayer?.push({
          event: "generate_lead",
          event_id: eventId,
          lead_type: "Entreprise",
          form_name: "demo_site",
        });
        window.dataLayer?.push({ event: "demo_envoyee", event_id: eventId });
      }
      setCalendar(res.calendar);
      setEmbedUrl(res.embedUrl);
      go(2);
      if (res.calendar === "site") await loadWeek(0, true);
    } catch {
      setMessage(ERRORS.server);
    } finally {
      setSending(false);
    }
  }

  async function onConfirm() {
    if (!chosen || sending) return;
    setSending(true);
    setMessage(null);
    try {
      const res = await reserverCreneau({
        start: chosen.start,
        firstName: v.firstName,
        lastName: v.lastName,
        email: v.email,
      });
      if (res.ok) {
        setBooked({ day: chosen.day, time: chosen.time });
        trackBooking();
        go(3);
      } else if (res.error === "pris") {
        setMessage(ERRORS.pris);
        await loadWeek(week?.offset ?? 0);
      } else {
        setMessage(ERRORS.server);
      }
    } catch {
      setMessage(ERRORS.server);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[22px] rounded-[20px] border border-[#dce3e9] bg-white px-5 py-7 shadow-[0_12px_32px_rgb(8_31_46/0.06)] sm:px-10 sm:py-9">
      <Steps step={step} />

      {step === 1 && (
        <form noValidate onSubmit={onSubmit} aria-describedby="demo-mention" className="flex flex-col gap-[22px]">
          <h2 ref={stepHeading} tabIndex={-1} className="sr-only">
            Étape 1 sur 2 · Vos coordonnées
          </h2>
          {/* Champ piège, invisible pour un humain. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="demo-site-web">Site web</label>
            <input ref={honeypot} id="demo-site-web" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <div className="grid gap-[22px] sm:grid-cols-2 sm:gap-4">
            <Field prefix="demo" id="firstName" label="Prénom" error={errors.firstName}>
              {(p) => <input {...p} type="text" autoComplete="given-name" value={v.firstName} onChange={(e) => set("firstName", e.target.value)} />}
            </Field>
            <Field prefix="demo" id="lastName" label="Nom" error={errors.lastName}>
              {(p) => <input {...p} type="text" autoComplete="family-name" value={v.lastName} onChange={(e) => set("lastName", e.target.value)} />}
            </Field>
          </div>
          <Field prefix="demo" id="email" label="E-mail professionnel" error={errors.email}>
            {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} />}
          </Field>
          <div className="grid gap-[22px] sm:grid-cols-2 sm:gap-4">
            <Field prefix="demo" id="company" label="Entreprise" error={errors.company}>
              {(p) => (
                <input {...p} type="text" autoComplete="organization" placeholder="Nom de votre entreprise" value={v.company} onChange={(e) => set("company", e.target.value)} />
              )}
            </Field>
            <Field prefix="demo" id="taille" label="Taille de l'entreprise" error={errors.taille}>
              {(p) => (
                <div className="relative">
                  <select {...p} value={v.taille} onChange={(e) => set("taille", e.target.value as TailleSite)} className={cx(p.className, "appearance-none pr-10")}>
                    <option value="" disabled />
                    {TAILLES_SITE.map((t) => (
                      <option key={t} value={t}>
                        {TAILLES_SITE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                  <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-[60%] text-[16px] font-medium text-muted">
                    ⌄
                  </span>
                </div>
              )}
            </Field>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2.5 flex flex-wrap items-baseline gap-x-2 text-[14px] leading-[1.5]">
              <span className="font-medium text-text">Quel est votre principal défi de recrutement&nbsp;?</span>
              <span className="text-[12.5px] text-faint">Facultatif · plusieurs choix possibles</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {DEFIS.map((d) => {
                const on = v.defis.includes(d);
                return (
                  <label
                    key={d}
                    className={cx(
                      "flex min-h-11 cursor-pointer items-center gap-1.5 rounded-pill border px-3.5 py-[9px] text-[14px] leading-[1.2] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-atlantic sm:min-h-0",
                      on ? "border-atlantic bg-[#e8f4f9] font-medium text-atlantic" : "border-[#dce3e9] bg-white text-text hover:border-atlantic",
                    )}
                  >
                    <input type="checkbox" name="defis" value={d} checked={on} onChange={() => toggleDefi(d)} className="sr-only" />
                    {on && (
                      <span aria-hidden="true" className="text-[13px] leading-none font-semibold">
                        ✓
                      </span>
                    )}
                    {DEFIS_LABELS[d]}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <FormMessage message={message} />
          <button type="submit" disabled={sending} aria-disabled={sending} className="btn btn-primary w-full text-[16px] disabled:opacity-70">
            Choisir un créneau <span aria-hidden="true">&nbsp;→</span>
          </button>
          <p id="demo-mention" className="text-[12.5px] leading-[1.5] text-faint">
            Vos données servent uniquement à organiser la démo.{" "}
            <a href={ROUTES.confidentialite} className="text-atlantic underline underline-offset-2">
              Politique de confidentialité
            </a>
            .
          </p>
        </form>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-[22px]">
          <h2 ref={stepHeading} tabIndex={-1} className="sr-only">
            Étape 2 sur 2 · Votre créneau
          </h2>
          {calendar === "site" ? (
            <SlotPicker
              week={week}
              loading={loadingWeek}
              day={day}
              chosen={chosen}
              onWeek={(o) => loadWeek(o)}
              onDay={(d) => {
                setDay(d);
                setChosen(null);
              }}
              onSlot={setChosen}
            />
          ) : (
            <>
              <p className="text-[20px] leading-[1.3] font-semibold text-text">Choisissez un créneau de 30 minutes</p>
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title="Choisissez un créneau de 30 minutes"
                  className="h-[680px] w-full rounded-[12px] border border-line"
                />
              ) : (
                <FormMessage message={ERRORS.server} />
              )}
            </>
          )}

          <div className="flex items-center justify-between gap-4 rounded-[12px] bg-soft px-4 py-3">
            <div className="min-w-0 leading-[1.3]">
              <p className="truncate text-[14px] font-medium text-text">
                {v.firstName} {v.lastName} · {v.email}
              </p>
              <p className="mt-0.5 text-[12.5px] text-muted">
                {[v.taille && TAILLES_SITE_LABELS[v.taille], v.defis.map((d, i) => (i ? lower(DEFIS_LABELS[d]) : DEFIS_LABELS[d])).join(", ")]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
            <button type="button" onClick={() => go(1)} className="hit shrink-0 text-[14px] leading-[1.5] font-medium text-atlantic underline-offset-2 hover:underline">
              Modifier
            </button>
          </div>

          {calendar === "site" && (
            <>
              <FormMessage message={message} />
              <button
                type="button"
                onClick={onConfirm}
                disabled={!chosen || sending}
                className="btn btn-primary w-full text-center text-[16px] leading-[1.3] whitespace-normal disabled:cursor-not-allowed disabled:opacity-60"
              >
                {chosen ? `Confirmer la démo · ${chosen.day}, ${chosen.time}` : "Confirmer la démo"}
              </button>
              <p className="text-[12.5px] leading-[1.5] text-faint">Vous recevrez une invitation Google Meet par e-mail.</p>
            </>
          )}
        </div>
      )}

      {step === 3 && <Confirmation firstName={v.firstName} booked={booked} heading={stepHeading} />}
    </div>
  );
}

function describe(ms: number) {
  const day = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", weekday: "long", day: "numeric", month: "long" }).format(ms);
  const p = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "numeric", minute: "2-digit" }).formatToParts(ms);
  const h = p.find((x) => x.type === "hour")?.value ?? "";
  const m = p.find((x) => x.type === "minute")?.value ?? "";
  return { day, time: `${Number(h)}:${m}` };
}

function focusFirst(errs: FieldErrors) {
  const order = ["firstName", "lastName", "email", "company", "taille"];
  const first = order.find((k) => errs[k]);
  if (first) window.setTimeout(() => document.getElementById(`demo-${first}`)?.focus(), 0);
}

// ── Étapes ───────────────────────────────────────────────────

function Steps({ step }: { step: 1 | 2 | 3 }) {
  const item = (n: 1 | 2, label: string, short: string) => {
    const done = step > n;
    const current = step === n;
    return (
      <li aria-current={current ? "step" : undefined} className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={cx(
            "flex size-[26px] items-center justify-center rounded-[13px] border text-[12px] leading-none font-semibold",
            done || current ? "border-atlantic bg-atlantic text-white" : "border-[#dce3e9] bg-white text-faint",
          )}
        >
          {done ? "✓" : n}
        </span>
        <span className={cx("text-[14px] leading-[1.5]", current ? "font-semibold text-text" : done ? "font-medium text-text" : "font-medium text-faint")}>
          <span className="sr-only">Étape {n} sur 2 · </span>
          <span className="hidden sm:inline">{label}</span>
          <span className="sm:hidden">{short}</span>
        </span>
      </li>
    );
  };
  return (
    <ol className="flex items-center gap-3" aria-label="Étapes">
      {item(1, "Vos coordonnées", "Coordonnées")}
      <li aria-hidden="true" className={cx("h-[1.5px] w-10", step > 1 ? "bg-atlantic" : "bg-[#dce3e9]")} />
      {item(2, "Votre créneau", "Créneau")}
    </ol>
  );
}

// ── Créneaux ─────────────────────────────────────────────────

function SlotPicker({
  week,
  loading,
  day,
  chosen,
  onWeek,
  onDay,
  onSlot,
}: {
  week: Week | null;
  loading: boolean;
  day: string | null;
  chosen: Chosen | null;
  onWeek: (offset: number) => void;
  onDay: (ymd: string) => void;
  onSlot: (c: Chosen) => void;
}) {
  const titleId = useId();
  const current = week?.days.find((d) => d.ymd === day) ?? null;
  return (
    <div className="flex flex-col gap-[22px]" aria-busy={loading || undefined}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p id={titleId} className="text-[20px] leading-[1.3] font-semibold text-text">
          Choisissez un créneau de 30 minutes
        </p>
        <div className="flex items-center gap-1 text-[14px] leading-[1.2] font-medium text-text">
          <button
            type="button"
            aria-label="Semaine précédente"
            disabled={!week?.canPrev || loading}
            onClick={() => week && onWeek(week.offset - 1)}
            className="hit flex size-8 items-center justify-center text-[18px] text-atlantic disabled:text-[#b4bfc8]"
          >
            ‹
          </button>
          <span aria-live="polite">{week?.label ?? " "}</span>
          <button
            type="button"
            aria-label="Semaine suivante"
            disabled={!week?.canNext || loading}
            onClick={() => week && onWeek(week.offset + 1)}
            className="hit flex size-8 items-center justify-center text-[18px] text-atlantic disabled:text-[#b4bfc8]"
          >
            ›
          </button>
        </div>
      </div>

      <div role="group" aria-labelledby={titleId} className={cx("grid grid-cols-5 gap-1.5 sm:gap-2.5", loading && "opacity-60")}>
        {(week?.days ?? Array.from({ length: 5 }, () => null)).map((d, i) => {
          const on = d?.ymd === day;
          const any = d?.slots.some((s) => s.free);
          return (
            <button
              key={d?.ymd ?? i}
              type="button"
              disabled={!d || !any}
              aria-pressed={on}
              aria-label={d ? d.long : undefined}
              onClick={() => d && onDay(d.ymd)}
              className={cx(
                "flex min-w-0 flex-col items-center gap-0.5 rounded-[12px] border py-3",
                on ? "border-atlantic bg-atlantic" : "border-[#dce3e9] bg-white hover:border-atlantic disabled:hover:border-[#dce3e9]",
                d && !any && "bg-soft",
              )}
            >
              <span className={cx("text-[10.5px] leading-[1.3] font-medium tracking-[0.08em]", on ? "text-sky" : "text-faint")}>{d?.short ?? " "}</span>
              <span className={cx("text-[20px] leading-[1.2] font-semibold", on ? "text-white" : any ? "text-text" : "text-[#b4bfc8]")}>{d?.num ?? " "}</span>
            </button>
          );
        })}
      </div>

      {current && (
        <>
          <p className="text-[14px] leading-[1.5] font-medium text-muted">{capitalize(current.long)} · heure de Paris</p>
          <div role="group" aria-label={`Créneaux du ${current.long}`} className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap">
            {current.slots.map((s) => {
              const on = chosen?.start === s.start;
              return (
                <button
                  key={s.start}
                  type="button"
                  disabled={!s.free}
                  aria-pressed={s.free ? on : undefined}
                  aria-label={s.free ? undefined : `${s.time}, pris`}
                  onClick={() => onSlot({ start: s.start, day: current.long, time: s.time })}
                  className={cx(
                    "rounded-[10px] py-[11px] text-[15px] leading-[1.2] sm:w-[126px]",
                    !s.free && "border border-[#dce3e9] bg-soft font-medium text-[#b4bfc8] line-through",
                    s.free && !on && "border border-[#dce3e9] bg-white font-medium text-text hover:border-atlantic",
                    on && "border-[1.5px] border-atlantic bg-[#e8f4f9] font-semibold text-atlantic",
                  )}
                >
                  {s.time}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ── Confirmation ─────────────────────────────────────────────

function Confirmation({
  firstName,
  booked,
  heading,
}: {
  firstName: string;
  booked: Omit<Chosen, "start"> | null;
  heading: RefObject<HTMLHeadingElement | null>;
}) {
  return (
    <div className="flex flex-col items-start gap-5">
      <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-positive-bg text-[28px] leading-none font-semibold text-positive">
        ✓
      </span>
      <h2 ref={heading} tabIndex={-1} className="text-[28px] leading-[1.2] font-semibold text-text outline-none sm:text-[32px]">
        C&apos;est noté, {firstName}.
      </h2>
      <p className="text-[16px] leading-[1.55] text-muted sm:text-[17px]">
        {booked
          ? `Votre démo est prévue le ${booked.day} à ${booked.time}, avec un membre de l'équipe Hiry. `
          : null}
        Vous allez recevoir une invitation Google Meet par e-mail.
      </p>
      <p className="w-full rounded-[14px] bg-[#e8f4f9] px-[18px] py-4 text-[15px] leading-[1.5] text-text">
        Pour préparer la démo, gardez sous la main un poste que vous cherchez à pourvoir. Nous le prendrons comme exemple.
      </p>
      <p className="text-[14px] leading-[1.5] font-semibold text-text">En attendant</p>
      <ul className="-mt-2 flex flex-wrap gap-2.5">
        {[
          ["Hiry en bref", ROUTES.aPropos],
          ["Comment ça marche", ROUTES.commentCaMarche],
          ["Tarifs", ROUTES.tarifs],
        ].map(([label, href]) => (
          <li key={href}>
            <a href={href} className="flex min-h-11 items-center rounded-pill border border-[#dce3e9] bg-white px-4 text-[14px] leading-[1.2] font-medium text-atlantic hover:border-atlantic sm:min-h-0 sm:py-2.5">
              {label}&nbsp;&nbsp;<span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
