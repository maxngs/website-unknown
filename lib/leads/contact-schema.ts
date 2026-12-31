// Schéma du formulaire de contact, partagé par le navigateur et le serveur.
import { z } from "zod";
import { attributionSchema, emailField, required } from "./schema";

export const OBJETS = ["entreprise", "emploi", "ecole", "presse", "autre"] as const;
export type Objet = (typeof OBJETS)[number];

/** Libellés de la fiche, affichés et transmis tels quels. */
export const OBJETS_LABELS: Record<Objet, string> = {
  entreprise: "Je représente une entreprise",
  emploi: "Je cherche un emploi",
  ecole: "Je représente une école ou un CFA",
  presse: "Partenariat ou presse",
  autre: "Autre",
};

export const CONTACT_MESSAGE_MAX = 3000;

export const contactSchema = z.object({
  firstName: required(80),
  lastName: required(80),
  email: emailField,
  objet: z.enum(OBJETS, { error: "required" }),
  message: required(CONTACT_MESSAGE_MAX),
  attribution: attributionSchema.default({}),
  eventId: z.string().max(80).optional(),
});
export type ContactRequest = z.output<typeof contactSchema>;
