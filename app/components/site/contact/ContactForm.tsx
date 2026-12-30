"use client";

// Formulaire de contact (refonte/pages/contact.md ; Figma 496:3901,
// mobile 496:4048). Aucun mouvement.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { envoyerMessage } from "@/app/[locale]/contact/actions";
import { Field, FORM_ERRORS, FormMessage, useLeadMeta } from "@/app/components/site/formulaire";
import { cx } from "@/app/components/site/ui";
import { contactSchema, OBJETS, OBJETS_LABELS, type Objet } from "@/lib/leads/contact-schema";
import { toFieldErrors, type FieldErrors } from "@/lib/leads/schema";
import { ROUTES } from "@/lib/site/navigation";

type Values = { firstName: string; lastName: string; email: string; objet: Objet | ""; message: string };
const EMPTY: Values = { firstName: "", lastName: "", email: "", objet: "", message: "" };
const ORDER = ["firstName", "lastName", "email", "objet", "message"] as const;
const MOBILE_16 = "max-lg:text-[16px]";

function focusFirst(errs: FieldErrors) {
  const first = ORDER.find((k) => errs[k]);
  if (first) window.setTimeout(() => document.getElementById(`contact-${first}`)?.focus(), 0);
}

export default function ContactForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ firstName: string; email: string } | null>(null);

  const { startedAt, attribution } = useLeadMeta();
  const honeypot = useRef<HTMLInputElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sent) thanks.current?.focus();
  }, [sent]);

  const set = <K extends keyof Values>(k: K, value: Values[K]) => {
    setV((prev) => ({ ...prev, [k]: value }));
    if (errors[k]) {
      const rest = { ...errors, [k]: undefined };
      setErrors(rest);
      if (!Object.values(rest).some(Boolean)) setMessage(null);
    }
  };

  const invalid = (errs: FieldErrors) => {
    setErrors(errs);
    setMessage(FORM_ERRORS.summary);
    focusFirst(errs);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const input = { ...v, attribution: attribution.current };
    const parsed = contactSchema.safeParse(input);
    if (!parsed.success) return invalid(toFieldErrors(parsed.error));

    const eventId = crypto.randomUUID();
    setSending(true);
    setMessage(null);
    try {
      const res = await envoyerMessage(
        { ...input, eventId },
        { honeypot: honeypot.current?.value, startedAt: startedAt.current },
      );
      if (!res.ok) {
        if (res.error === "invalid") invalid(res.fieldErrors);
        else setMessage(res.error === "rate_limited" ? FORM_ERRORS.rateLimited : FORM_ERRORS.server);
        return;
      }
      // Mesure : uniquement avec le consentement cookies (même event_id que Meta CAPI).
      if (/(?:^|; )cookie-consent=accepted/.test(document.cookie)) {
        window.dataLayer?.push({
          event: "generate_lead",
          event_id: eventId,
          lead_type: "Contact",
          form_name: "contact_site",
        });
      }
      setSent({ firstName: parsed.data.firstName, email: parsed.data.email });
    } catch {
      setMessage(FORM_ERRORS.server);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-w-0 flex-1 rounded-[18px] border border-[#dce3e9] bg-white px-5 py-6 shadow-[0_12px_32px_rgb(8_31_46/0.06)] sm:px-10 sm:py-9 lg:rounded-[20px]">
      {sent ? (
        <div className="flex flex-col items-start gap-5">
          <span aria-hidden="true" className="flex size-16 items-center justify-center rounded-full bg-positive-bg text-[28px] leading-none font-semibold text-positive">
            ✓
          </span>
          <h2 ref={thanks} tabIndex={-1} className="text-[28px] leading-[1.2] font-semibold text-text outline-none [overflow-wrap:anywhere] sm:text-[32px]">
            Merci, {sent.firstName}.
          </h2>
          <p className="text-[16px] leading-[1.55] text-muted [overflow-wrap:anywhere] sm:text-[17px]">
            Votre message est bien arrivé. Nous vous répondons sous 24&nbsp;h ouvrées, à {sent.email}.
          </p>
        </div>
      ) : (
        // method="post" : un envoi avant l'hydratation ne met rien dans l'adresse.
        <form method="post" noValidate onSubmit={onSubmit} aria-labelledby="contact-message-titre" className="flex flex-col gap-5 lg:gap-[22px]">
          <h2 id="contact-message-titre" className="text-[21px] leading-[1.3] font-medium text-text lg:text-[24px]">
            Votre message
          </h2>
          {/* Champ piège, invisible pour un humain. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-site-web">Site web</label>
            <input ref={honeypot} id="contact-site-web" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
            <Field prefix="contact" id="firstName" label="Prénom" error={errors.firstName}>
              {(p) => <input {...p} type="text" autoComplete="given-name" value={v.firstName} onChange={(e) => set("firstName", e.target.value)} className={cx(p.className, MOBILE_16)} />}
            </Field>
            <Field prefix="contact" id="lastName" label="Nom" error={errors.lastName}>
              {(p) => <input {...p} type="text" autoComplete="family-name" value={v.lastName} onChange={(e) => set("lastName", e.target.value)} className={cx(p.className, MOBILE_16)} />}
            </Field>
          </div>
          <Field prefix="contact" id="email" label="E-mail" error={errors.email}>
            {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className={cx(p.className, MOBILE_16)} />}
          </Field>
          <div className="min-w-0">
            <Field prefix="contact" id="objet" label="Objet" error={errors.objet}>
              {(p) => (
                <div className="relative">
                  <select {...p} value={v.objet} onChange={(e) => set("objet", e.target.value as Objet)} className={cx(p.className, MOBILE_16, "appearance-none pr-10")}>
                    <option value="" disabled>
                      Choisissez un objet
                    </option>
                    {OBJETS.map((o) => (
                      <option key={o} value={o}>
                        {OBJETS_LABELS[o]}
                      </option>
                    ))}
                  </select>
                  <span aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 -translate-y-[60%] text-[16px] font-medium text-muted">
                    ⌄
                  </span>
                </div>
              )}
            </Field>
            <div aria-live="polite">
              {v.objet === "entreprise" && (
                <a href={ROUTES.demo} className="mt-1 inline-flex min-h-11 items-center text-[14px] leading-[1.4] font-medium text-atlantic underline underline-offset-2 hover:no-underline">
                  Réserver une démo, c&apos;est plus rapide
                </a>
              )}
            </div>
          </div>
          <Field prefix="contact" id="message" label="Message" error={errors.message}>
            {(p) => (
              <textarea
                {...p}
                placeholder="Dites-nous en quelques lignes ce que vous cherchez."
                value={v.message}
                onChange={(e) => set("message", e.target.value)}
                className={cx(p.className, MOBILE_16, "h-[130px]! resize-y py-[13px] lg:h-[150px]!")}
              />
            )}
          </Field>

          <FormMessage message={message} />
          <button type="submit" aria-disabled={sending} className={cx("btn btn-primary w-full text-[16px]", sending && "opacity-70")}>
            Envoyer le message
          </button>
          <p className="text-[12.5px] leading-[1.5] text-faint">
            Vos données servent uniquement à vous répondre. En savoir plus&nbsp;:{" "}
            <a href={ROUTES.confidentialite} className="text-atlantic underline underline-offset-2">
              politique de confidentialité
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
}
