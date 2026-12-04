/**
 * Données officielles de Rock atitude SARL.
 *
 * Toutes les informations ci-dessous proviennent de la page Facebook publique
 * https://www.facebook.com/rockatitudeofficiel (bio, couverture, légendes des vidéos),
 * relevée le 04/12/2026. Ne rien ajouter qui ne soit confirmé par le client.
 * Voir docs/analyse-et-concept.md pour le détail des sources et la liste des éléments manquants.
 */

/**
 * URL publique : NEXT_PUBLIC_SITE_URL si elle est définie (nom de domaine),
 * sinon l'adresse de production fournie automatiquement par Vercel.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(
  /\/$/,
  "",
);

export const site = {
  /** Nom commercial tel qu'il apparaît sur le logo. */
  name: "Rock Atitude",
  /** Raison sociale (légende vidéo « Entretien d'eau de piscine »). */
  legalName: "Rock atitude SARL",
  url: siteUrl,
  locale: "fr_FR",

  /** Signature imprimée sur les gilets de chantier. */
  tagline: "Chez vous, un site paradisiaque",
  /** Légende vidéo « CASCADE ARTIFICIELLE ». */
  positioning:
    "Votre spécialiste en aménagements paysagers, aquatiques et reproduction artificielle de la nature au Cameroun.",
  /** Bio Facebook. */
  bio: "Spécialisée dans l'architecture paysagère et la reproduction artificielle de la nature.",
  /** Visuel promotionnel. */
  promise: "Donnez vie à vos rêves d'espaces uniques !",
  /** Légende vidéo « CASCADE ARTIFICIELLE ». */
  closing: "Ensemble, donnons vie à vos projets et transformons votre environnement en un véritable havre de paix.",
  /** Description SEO (synthèse des formulations officielles). */
  description:
    "Rock Atitude, spécialiste en aménagements paysagers, aquatiques et reproduction artificielle de la nature au Cameroun : piscines sur mesure, cascades artificielles, murs d'eau, jets d'eau, rochers et arbres artificiels. Bureaux à Yaoundé et Douala.",

  /** Numéro cité sur la couverture et dans toutes les légendes vidéo (téléphone + WhatsApp). */
  phone: {
    display: "658 20 13 67",
    international: "+237 658 20 13 67",
    href: "tel:+237658201367",
  },
  whatsapp: {
    /** Format international sans « + » pour wa.me (les posts écrivent wa.me/658201367, sans indicatif). */
    number: "237658201367",
    display: "+237 658 20 13 67",
  },
  email: "rockatitude0@gmail.com",

  /** « Chez Rock Attitude SARL, nous travaillons sur tout le territoire camerounais. » */
  serviceArea: "Tout le territoire camerounais",
  offices: [
    {
      id: "yaounde",
      city: "Yaoundé",
      place: "Rond-point Longkak",
      // Adresse citée dans les vidéos de l'entreprise (la fiche Facebook indique « Carrefour Etoudi »).
      mapsQuery: "Rond-point Longkak, Yaoundé, Cameroun",
    },
    {
      id: "douala",
      city: "Douala",
      place: "Carrefour Santa Barbara, Bonamoussadi",
      mapsQuery: "Carrefour Santa Barbara, Bonamoussadi, Douala, Cameroun",
    },
  ],

  social: {
    facebook: "https://www.facebook.com/rockatitudeofficiel",
    // Renseigner l'URL du compte Instagram pour afficher le lien sur le site.
    instagram: null as string | null,
  },

  /** Signature de l'agence dans le pied de page (mettre à null pour la retirer). */
  credit: "Tekmen Revolution" as string | null,
} as const;

export type Office = (typeof site.offices)[number];

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mapsLink(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const navigation = [
  { label: "Savoir-faire", href: "/#savoir-faire" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Vrai ou faux ?", href: "/#vrai-ou-faux" },
  { label: "Contact", href: "/contact" },
] as const;
