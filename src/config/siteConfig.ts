import type { Locale } from "@/context/LanguageContext";

export interface OpeningHourSlot {
  days: string;
  hours: string;
  schemaDays: string[];
  opens?: string;
  closes?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ClientTestimonial {
  author: string;
  source: string;
  quote: string;
}

export const siteConfig = {
  companyName: "SUBLIM' PEINTURE",
  legalName: "SAS SUBLIM'PEINTURE",
  tagline: "Peinture, Façades, I.T.E. & Parquets d'Exception",
  subtitle:
    "Entreprise de peinture bâtiment, ravalement de façades, isolation thermique extérieure et pose de parquet en Haute-Savoie.",
  founder: "Ferdi Nayki",
  foundedYear: 2008,
  foundedLabel: "Depuis 2008",
  teamSize: "10 à 19 artisans qualifiés",

  // Coordonnées directes (mobile confirmé sur bâche de chantier + fixe bureau vérifié sur les sites Wix)
  phoneDisplay: "+33 6 89 90 45 46",
  phoneLocal: "06 89 90 45 46",
  telHref: "tel:+33689904546",
  landlineDisplay: "04 50 46 20 99",
  landlineIntlDisplay: "+33 4 50 46 20 99",
  landlineHref: "tel:+33450462099",
  whatsapp: "33689904546",
  email: "contact@sublimpeinture.fr",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.sublimpeinture.fr",

  // Siège & atelier
  address: {
    street: "281 Route de l'Aiglière",
    zone: "ZA Dessus le Fier",
    postalCode: "74370",
    city: "Argonay",
    department: "Haute-Savoie",
    region: "Auvergne-Rhône-Alpes",
    country: "France",
    countryCode: "FR",
    full: "281 Route de l'Aiglière, ZA Dessus le Fier, 74370 Argonay",
    short: "281 Route de l'Aiglière, 74370 Argonay",
    coordinates: {
      lat: 45.9453,
      lng: 6.1369,
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=281+Route+de+l%27Aigli%C3%A8re,+ZA+Dessus+le+Fier,+74370+Argonay,+France",
  },

  // Réseaux sociaux
  social: {
    instagram: "https://www.instagram.com/sublim.peinture/",
    instagramHandle: "@sublim.peinture",
  },

  // Horaires d'ouverture vérifiés sur le site officiel
  hours: {
    summary: "Lundi – Vendredi : 08h00 – 12h00 / 14h00 – 17h00",
    saturday: "Samedi & Dimanche : Fermé",
    sunday: "Dimanche : Fermé",
    schedule: [
      {
        days: "Lundi – Vendredi (matin)",
        hours: "08h00 – 12h00",
        schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "12:00",
      },
      {
        days: "Lundi – Vendredi (après-midi)",
        hours: "14h00 – 17h00",
        schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "14:00",
        closes: "17:00",
      },
      {
        days: "Samedi & Dimanche",
        hours: "Fermé",
        schemaDays: ["Saturday", "Sunday"],
      },
    ] satisfies OpeningHourSlot[],
  },

  // Zones d'intervention
  serviceAreas: [
    "Annecy",
    "Argonay",
    "Meythet",
    "Poisy",
    "Seynod",
    "Chambéry",
    "Aix-les-Bains",
    "Annemasse",
    "Pays de Gex",
  ] as const,

  departments: [
    "Haute-Savoie (74)",
    "Savoie (73)",
    "Ain / Pays de Gex (01)",
  ] as const,

  // Partenaires & fournisseurs techniques vérifiés
  partners: [
    "Seigneurie Gauthier",
    "PRB",
    "Chausson Matériaux",
    "PES Diffusion",
  ] as const,

  // Avis clients Google vérifiés
  testimonials: [
    {
      author: "Asim Tuncer",
      source: "Google Maps",
      quote:
        "Entreprise de peinture qu'il vous faut. À l'écoute complète du client, professionnels dans leur attitude et très justes dans leurs conseils. Ils nous ont délivré un travail de grande qualité à une vitesse incroyable. Je ne peux que les recommander pour tous vos travaux.",
    },
    {
      author: "Zahir C",
      source: "Google Maps",
      quote:
        "Entreprise peinture intérieure extérieure, neuf et rénovation. Très bon accueil, équipe très compétente et sérieuse.",
    },
    {
      author: "Vincent Aurinot",
      source: "Google Maps",
      quote:
        "Travail de qualité, prise de RDV et communication avec l'entreprise impeccable, je recommande.",
    },
  ] satisfies ClientTestimonial[],

  // Mentions légales & garanties vérifiées
  legal: {
    legalForm: "Société par Actions Simplifiée (SAS) au capital de 1 000 €",
    shareCapital: "1 000 €",
    siren: "504 239 245",
    siret: "504 239 245 00047",
    vatNumber: "FR31 504239245",
    rcs: "RCS Annecy",
    ape: "43.34Z — Travaux de peinture et vitrerie",
    insurer: "ARÉAS DOMMAGES",
    cmaCertification:
      "Carte professionnelle — Chambre de Métiers et de l'Artisanat d'Annecy",
    guarantee: "Garantie décennale & RC Professionnelle (ARÉAS DOMMAGES)",
    quotePolicy: "Devis gratuit & déplacement sur site",
  },

  // Navigation principale
  navigation: [
    { label: "Prestations", href: "#prestations" },
    { label: "Réalisations", href: "#realisations" },
    { label: "À propos", href: "#a-propos" },
    { label: "Zone d'intervention", href: "#zone-intervention" },
    { label: "Contact", href: "#devis" },
  ] satisfies NavLinkItem[],
} as const;

export type ServiceArea = (typeof siteConfig.serviceAreas)[number];

const NAVIGATION_EN: NavLinkItem[] = [
  { label: "Services", href: "#prestations" },
  { label: "Projects", href: "#realisations" },
  { label: "About", href: "#a-propos" },
  { label: "Service Area", href: "#zone-intervention" },
  { label: "Contact", href: "#devis" },
];

export function getNavigation(locale: Locale): NavLinkItem[] {
  return locale === "en" ? NAVIGATION_EN : [...siteConfig.navigation];
}

export function getHoursSummary(locale: Locale): string {
  return locale === "en"
    ? "Mon – Fri: 08:00 – 12:00 / 14:00 – 17:00"
    : siteConfig.hours.summary;
}

export function getWeekendHours(locale: Locale): string {
  return locale === "en"
    ? "Sat – Sun: Closed"
    : siteConfig.hours.saturday;
}

export function getGuaranteeLabel(locale: Locale): string {
  return locale === "en"
    ? "10-Year Structural Warranty & Liability Insurance (ARÉAS DOMMAGES)"
    : siteConfig.legal.guarantee;
}
