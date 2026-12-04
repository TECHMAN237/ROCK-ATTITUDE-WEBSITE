/**
 * Médias réels de Rock Atitude, extraits des vidéos publiques de la page Facebook.
 * Les images sont les premières images (vignettes) des vidéos : format vertical 9:16.
 * À remplacer par les originaux HD dès que le client les fournit (mêmes noms de fichiers).
 */

export type MediaImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const images = {
  piscineEau: {
    src: "/media/piscine-eau.jpg",
    width: 843,
    height: 1499,
    alt: "Bassin de piscine en mosaïque bleue bordé de margelles en pierre grise",
  },
  giletChantier: {
    src: "/media/gilet-chantier.jpg",
    width: 843,
    height: 1499,
    alt: "Gilet de chantier floqué Rock Atitude portant la signature « Chez vous un site paradisiaque »",
  },
  rochersChantier: {
    src: "/media/rochers-chantier.jpg",
    width: 720,
    height: 1280,
    alt: "Technicien Rock Atitude devant un décor rocheux en cours de réalisation",
  },
  cascadeBassin: {
    src: "/media/cascade-bassin.jpg",
    width: 720,
    height: 1282,
    alt: "Cascade en rochers artificiels se déversant dans un bassin bleu",
  },
  rocherLaterite: {
    src: "/media/rocher-laterite.jpg",
    width: 843,
    height: 1499,
    alt: "Rocher sculpté posé sur la terre rouge de latérite",
  },
} satisfies Record<string, MediaImage>;

export type ReelCategory = "piscines" | "eau-et-rochers" | "chantiers";

export const reelCategories: { id: ReelCategory | "tout"; label: string }[] = [
  { id: "tout", label: "Tout voir" },
  { id: "piscines", label: "Piscines" },
  { id: "eau-et-rochers", label: "Cascades & rochers" },
  { id: "chantiers", label: "Sur le chantier" },
];

export type Reel = {
  id: string;
  title: string;
  /** Légende reprise (ou résumée) de la publication Facebook d'origine. */
  caption: string;
  category: ReelCategory;
  video: string;
  poster?: MediaImage;
  /** Durée en secondes. */
  duration: number;
  /** Poids approximatif en Mo, affiché pour les connexions mobiles. */
  sizeMb: number;
};

export const reels: Reel[] = [
  {
    id: "piscine-privee-odza",
    title: "Piscine privée à Odza",
    caption: "Une piscine privée réalisée du côté d'Odza, à Yaoundé.",
    category: "piscines",
    video: "/media/videos/piscine-privee-odza.mp4",
    poster: images.giletChantier,
    duration: 134,
    sizeMb: 8.2,
  },
  {
    id: "cascade-artificielle",
    title: "Cascades, murs d'eau et jets d'eau",
    caption:
      "Bienvenue dans l'univers de Rock Atitude : cascades artificielles, murs d'eau, jets d'eau, fontaines rocheuses et arbres artificiels.",
    category: "eau-et-rochers",
    video: "/media/videos/cascade-artificielle.mp4",
    poster: images.rocherLaterite,
    duration: 79,
    sizeMb: 6.2,
  },
  {
    id: "entretien-eau-piscine",
    title: "Entretien de l'eau de piscine",
    caption: "L'entretien de l'eau, pour une piscine qui reste belle après la livraison.",
    category: "piscines",
    video: "/media/videos/entretien-eau-piscine.mp4",
    poster: images.piscineEau,
    duration: 9,
    sizeMb: 0.7,
  },
  {
    id: "cascade-bassin",
    title: "Cascade artificielle et son bassin",
    caption: "Une cascade en rochers artificiels, mise en avant lors de notre offre spéciale du 8 mars.",
    category: "eau-et-rochers",
    video: "/media/videos/cascade-bassin.mp4",
    poster: images.cascadeBassin,
    duration: 45,
    sizeMb: 2.9,
  },
  {
    id: "ambiance-chantier",
    title: "Un matin sur le chantier",
    caption: "Petite ambiance sur le chantier, un matin de bonheur.",
    category: "chantiers",
    video: "/media/videos/ambiance-chantier.mp4",
    poster: images.rochersChantier,
    duration: 93,
    sizeMb: 2.3,
  },
  {
    id: "construction-piscine",
    title: "Construction de piscine personnalisée",
    caption: "Construction d'une piscine personnalisée, de la structure aux finitions.",
    category: "piscines",
    video: "/media/videos/construction-piscine.mp4",
    duration: 11,
    sizeMb: 0.9,
  },
];

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
