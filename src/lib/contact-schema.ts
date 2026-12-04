/** Validation partagée entre le formulaire (navigateur) et la route API (serveur). */

export type ContactPayload = {
  nom: string;
  telephone: string;
  email: string;
  ville: string;
  prestation: string;
  message: string;
  consentement: boolean;
  /** Piège à robots : doit rester vide. */
  site_web: string;
  /** Horodatage d'ouverture du formulaire (ms), pour écarter les envois instantanés. */
  ouvert_a: number;
};

export type FieldErrors = Partial<Record<"nom" | "telephone" | "email" | "message" | "consentement", string>>;

export const LIMITS = { nom: 80, telephone: 25, email: 120, ville: 80, prestation: 80, message: 2000 } as const;

const PHONE = /^[+()\d\s.-]{8,25}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: Partial<ContactPayload>): FieldErrors {
  const errors: FieldErrors = {};
  const nom = (input.nom ?? "").trim();
  const tel = (input.telephone ?? "").trim();
  const email = (input.email ?? "").trim();
  const message = (input.message ?? "").trim();

  if (nom.length < 2) errors.nom = "Indiquez votre nom.";
  else if (nom.length > LIMITS.nom) errors.nom = "Ce nom est trop long.";

  if (!PHONE.test(tel) || tel.replace(/\D/g, "").length < 8) errors.telephone = "Indiquez un numéro de téléphone valide (8 chiffres minimum).";

  if (email && (!EMAIL.test(email) || email.length > LIMITS.email)) errors.email = "Cette adresse e-mail ne semble pas valide.";

  if (message.length < 10) errors.message = "Décrivez votre projet en quelques mots (10 caractères minimum).";
  else if (message.length > LIMITS.message) errors.message = `Votre message dépasse ${LIMITS.message} caractères.`;

  if (!input.consentement) errors.consentement = "Votre accord est nécessaire pour que nous puissions vous recontacter.";

  return errors;
}

/** Résumé texte de la demande (e-mail et message WhatsApp de secours). */
export function summarize(p: Pick<ContactPayload, "nom" | "telephone" | "email" | "ville" | "prestation" | "message">) {
  const header = [
    `Nom : ${p.nom}`,
    `Téléphone : ${p.telephone}`,
    p.email ? `E-mail : ${p.email}` : "",
    p.ville ? `Ville : ${p.ville}` : "",
    p.prestation ? `Prestation : ${p.prestation}` : "",
  ].filter(Boolean);
  return `${header.join("\n")}\n\n${p.message}`;
}
