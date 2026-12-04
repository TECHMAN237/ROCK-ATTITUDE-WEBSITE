import { images, type MediaImage } from "./media";

/**
 * Les quatre métiers de Rock Atitude, un par dalle du logo.
 * Formulations reprises de la bio, de la couverture et des légendes vidéo Facebook ;
 * les citations entre guillemets sont textuelles.
 */

export type Offering = { title: string; text: string };

export type Service = {
  slug: string;
  /** Index de la dalle du logo associée (0 à 3). */
  tile: 0 | 1 | 2 | 3;
  name: string;
  title: string;
  summary: string;
  intro: string;
  quote?: { text: string; source: string };
  offerings: Offering[];
  image: MediaImage;
  reelIds: string[];
  seo: { title: string; description: string; keywords: string[] };
  /** Message pré-rempli pour WhatsApp. */
  whatsappMessage: string;
};

export const services: Service[] = [
  {
    slug: "amenagement-paysager",
    tile: 0,
    name: "Aménagement paysager",
    title: "Aménagement paysager",
    summary: "Architecture paysagère et aménagement de vos espaces, à l'extérieur comme à l'intérieur.",
    intro:
      "C'est notre métier d'origine : Rock Atitude est une entreprise d'architecture paysagère. Nous imaginons et réalisons vos espaces en y réunissant l'eau, la roche et le végétal, pour transformer votre environnement en un véritable havre de paix.",
    quote: { text: "Donnez vie à vos rêves d'espaces uniques !", source: "Rock Atitude" },
    offerings: [
      { title: "Architecture paysagère", text: "La conception de vos espaces paysagers, pensée pour votre terrain." },
      { title: "Aménagement extérieur", text: "Jardins, abords de piscine, décors d'eau et de roche réunis en un seul projet." },
      { title: "Aménagement intérieur", text: "Fontaines et décors naturels jusque dans vos intérieurs." },
    ],
    image: images.rochersChantier,
    reelIds: ["ambiance-chantier", "cascade-artificielle"],
    seo: {
      title: "Aménagement paysager au Cameroun",
      description:
        "Rock Atitude, entreprise d'architecture paysagère à Yaoundé et Douala : aménagement extérieur et intérieur, décors d'eau et de roche, partout au Cameroun.",
      keywords: ["paysagiste Cameroun", "paysagiste Yaoundé", "aménagement extérieur", "architecture paysagère", "paysagiste Afrique centrale"],
    },
    whatsappMessage: "Bonjour Rock Atitude, je souhaite un devis pour un aménagement paysager.",
  },
  {
    slug: "cascades-jeux-d-eau",
    tile: 1,
    name: "Cascades & jeux d'eau",
    title: "Cascades artificielles, murs d'eau et fontaines",
    summary: "Cascades artificielles, murs d'eau, jets d'eau et fontaines rocheuses.",
    intro:
      "Nos aménagements aquatiques ajoutent une touche d'élégance et de sérénité à vos espaces extérieurs. Chaque projet est conçu pour créer une atmosphère apaisante et inspirante.",
    quote: {
      text: "Une cascade artificielle qui murmure doucement, un mur d'eau qui capte la lumière de manière magique.",
      source: "Rock Atitude",
    },
    offerings: [
      { title: "Cascade artificielle", text: "Une cascade qui murmure doucement, avec son bassin." },
      { title: "Mur d'eau", text: "Une lame d'eau qui capte la lumière." },
      { title: "Jet d'eau", text: "Un jet d'eau majestueux qui danse au rythme du vent." },
      { title: "Fontaine de jardin rocheuse", text: "Elle s'intègre harmonieusement à votre paysage et apporte une note de fraîcheur." },
    ],
    image: images.cascadeBassin,
    reelIds: ["cascade-bassin", "cascade-artificielle"],
    seo: {
      title: "Cascade artificielle, mur d'eau et fontaine au Cameroun",
      description:
        "Cascades artificielles, murs d'eau, jets d'eau et fontaines de jardin rocheuses à Yaoundé, Douala et partout au Cameroun, par Rock Atitude.",
      keywords: ["cascade artificielle Cameroun", "mur d'eau", "jet d'eau", "fontaine de jardin", "cascade Yaoundé"],
    },
    whatsappMessage: "Bonjour Rock Atitude, je souhaite un devis pour une cascade ou un jeu d'eau.",
  },
  {
    slug: "reproduction-artificielle-nature",
    tile: 2,
    name: "Rochers & arbres artificiels",
    title: "Reproduction artificielle de la nature",
    summary: "Rochers, décors rocheux et arbres artificiels : la nature reproduite, sans ses contraintes.",
    intro:
      "C'est la signature de Rock Atitude : reproduire la nature. Rochers, reliefs et arbres sont façonnés pour se fondre dans votre paysage, au point qu'on les croit nés là.",
    quote: {
      text: "Pour un peu de verdure sans les contraintes d'entretien, nos arbres artificiels allient esthétique et durabilité.",
      source: "Rock Atitude",
    },
    offerings: [
      { title: "Rochers et décors rocheux", text: "Des reliefs façonnés pour habiller cascades, bassins et jardins." },
      { title: "Arbres artificiels", text: "De la verdure sans contraintes d'entretien, alliant esthétique et durabilité." },
      { title: "Intégration au paysage", text: "Chaque décor est pensé pour se fondre dans son environnement." },
    ],
    image: images.rocherLaterite,
    reelIds: ["cascade-artificielle", "ambiance-chantier"],
    seo: {
      title: "Rochers et arbres artificiels au Cameroun",
      description:
        "Reproduction artificielle de la nature : rochers, décors rocheux et arbres artificiels réalisés par Rock Atitude à Yaoundé, Douala et partout au Cameroun.",
      keywords: ["rochers artificiels", "faux rochers Cameroun", "arbres artificiels", "décor rocheux", "reproduction artificielle de la nature"],
    },
    whatsappMessage: "Bonjour Rock Atitude, je souhaite un devis pour des rochers ou arbres artificiels.",
  },
  {
    slug: "piscines",
    tile: 3,
    name: "Piscines",
    title: "Piscines sur mesure",
    summary: "Construction de piscine personnalisée, réfection et entretien de l'eau.",
    intro:
      "Une piscine pensée pour votre terrain et vos envies, puis une eau suivie dans la durée : Rock Atitude construit, rénove et entretient les piscines privées.",
    offerings: [
      { title: "Construction de piscine personnalisée", text: "Une piscine dessinée pour votre espace, de la structure aux finitions." },
      { title: "Réfection de piscine", text: "Pour tous vos besoins de réalisation ou de réfection de piscine." },
      { title: "Entretien de l'eau", text: "Le suivi de l'eau de votre piscine après la livraison." },
    ],
    image: images.piscineEau,
    reelIds: ["piscine-privee-odza", "construction-piscine", "entretien-eau-piscine"],
    seo: {
      title: "Construction et entretien de piscine à Yaoundé et Douala",
      description:
        "Construction de piscine personnalisée, réfection et entretien de l'eau de piscine à Yaoundé, Douala et partout au Cameroun, par Rock Atitude.",
      keywords: ["piscine Yaoundé", "construction piscine Cameroun", "pisciniste Cameroun", "entretien piscine Yaoundé", "piscine Douala"],
    },
    whatsappMessage: "Bonjour Rock Atitude, je souhaite un devis pour une piscine.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Étapes de collaboration, fondées sur les informations publiées par l'entreprise. */
export const steps = [
  {
    title: "Vous nous contactez",
    text: "Sur WhatsApp, par téléphone au 658 20 13 67 ou avec le formulaire du site.",
  },
  {
    title: "Nous établissons le devis",
    text: "Pour toute demande d'information ou de devis, décrivez votre projet : nous revenons vers vous.",
  },
  {
    title: "Nous réalisons",
    text: "Nos équipes interviennent sur tout le territoire camerounais, depuis Yaoundé et Douala.",
  },
  {
    title: "Nous entretenons",
    text: "Pour les piscines, nous assurons aussi l'entretien de l'eau après la livraison.",
  },
] as const;

/** Quiz « Vrai ou faux ? » : décors présentés par l'entreprise comme reproductions artificielles (à confirmer par le client). */
export const quiz = [
  {
    id: "rocher",
    image: images.rocherLaterite,
    question: "Ce rocher posé sur la latérite est-il naturel ?",
    reveal: "Faux. C'est une reproduction artificielle réalisée par nos équipes.",
  },
  {
    id: "cascade",
    image: images.cascadeBassin,
    question: "Ces rochers et ces troncs viennent-ils de la forêt ?",
    reveal: "Faux. Rochers et troncs ont été reproduits autour de la cascade.",
  },
  {
    id: "chantier",
    image: images.rochersChantier,
    question: "Cette paroi a-t-elle été taillée dans la montagne ?",
    reveal: "Faux. Ce décor rocheux est en cours de réalisation sur le chantier.",
  },
] as const;
