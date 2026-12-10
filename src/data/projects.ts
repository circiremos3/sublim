import type { Locale } from "@/context/LanguageContext";

export type ProjectCategory =
  | "Intérieur"
  | "Façade & Extérieur"
  | "Parquet"
  | "I.T.E."
  | "Lasure & Boiseries";

export const PROJECT_CATEGORIES = [
  "Tous",
  "Intérieur",
  "Façade & Extérieur",
  "Parquet",
  "I.T.E.",
  "Lasure & Boiseries",
] as const;

export type ProjectFilterCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  description: string;
  image: string;
  width: number;
  height: number;
  year?: string;
  surface?: string;
  featured?: boolean;
}

export interface SiteVisualAsset {
  path: string;
  width: number;
  height: number;
  alt: string;
}

export interface BeforeAfterPair {
  before: {
    path: string;
    label: string;
    alt?: string;
  };
  after: {
    path: string;
    label: string;
    alt?: string;
  };
}

/**
 * Logo officiel modernisé SUBLIM' PEINTURE (SVG vectoriel haute précision 224×80).
 * L'archive originale reste conservée dans `/images/scraped/logo.png`.
 */
export const SITE_LOGO: SiteVisualAsset | null = {
  path: "/images/brand/logo-modern.svg",
  width: 224,
  height: 80,
  alt: "Logo SUBLIM' PEINTURE — Annecy",
};

/**
 * Déclinaison sombre du logo modernisé destinée aux fonds Anthracite (#141619).
 */
export const SITE_LOGO_DARK: SiteVisualAsset = {
  path: "/images/brand/logo-modern-dark.svg",
  width: 224,
  height: 80,
  alt: "Logo SUBLIM' PEINTURE — Annecy",
};

/**
 * Visuel Hero : Résidence contemporaine réelle réalisée par SUBLIM' PEINTURE
 * (Résidence Jardin V — Haute-Savoie).
 */
export const HERO_VISUAL: SiteVisualAsset = {
  path: "/images/scraped/facade-1.jpg",
  width: 1920,
  height: 1080,
  alt: "Résidence contemporaine réalisée par SUBLIM' PEINTURE — Ravalement de façade bi-ton blanc minéral et anthracite en Haute-Savoie",
};

const HERO_VISUAL_EN: SiteVisualAsset = {
  ...HERO_VISUAL,
  alt: "Contemporary residence finished by SUBLIM' PEINTURE — Two-tone mineral white and matte anthracite facade restoration in Haute-Savoie",
};

/**
 * Visuel À propos (format portrait 3:4) : Parquet chêne naturel et peinture
 * intérieure mate haute finition.
 */
export const ABOUT_VISUAL: SiteVisualAsset = {
  path: "/images/scraped/parquet-1.jpg",
  width: 1500,
  height: 2000,
  alt: "Finition intérieure haut de gamme et pose de parquet chêne naturel en mezzanine par SUBLIM' PEINTURE",
};

const ABOUT_VISUAL_EN: SiteVisualAsset = {
  ...ABOUT_VISUAL,
  alt: "High-end interior matte painting and wide-plank natural oak parquet mezzanine by SUBLIM' PEINTURE",
};

/**
 * Paire Avant / Après 100 % authentique issue du même programme immobilier
 * (Résidence Jardin V, Haute-Savoie).
 */
export const BEFORE_AFTER_PAIR: BeforeAfterPair = {
  before: {
    path: "/images/scraped/avant-facade.jpg",
    label: "Avant — Béton brut",
    alt: "Façade en béton brut avant intervention et mise en peinture de SUBLIM' PEINTURE — Résidence Jardin V",
  },
  after: {
    path: "/images/scraped/facade-1.jpg",
    label: "Après — Finition bi-ton",
    alt: "Même résidence achevée avec enduit taloché blanc minéral et façade anthracite par SUBLIM' PEINTURE",
  },
};

const BEFORE_AFTER_PAIR_EN: BeforeAfterPair = {
  before: {
    path: "/images/scraped/avant-facade.jpg",
    label: "Before — Bare Concrete",
    alt: "Bare structural concrete facade prior to coating and rendering by SUBLIM' PEINTURE — Résidence Jardin V",
  },
  after: {
    path: "/images/scraped/facade-1.jpg",
    label: "After — Two-Tone Finish",
    alt: "Same residence completed with mineral white floated render and matte anthracite facade by SUBLIM' PEINTURE",
  },
};

const CATEGORY_LABELS: Record<Locale, Record<ProjectFilterCategory, string>> = {
  fr: {
    Tous: "Tous",
    Intérieur: "Intérieur",
    "Façade & Extérieur": "Façade & Extérieur",
    Parquet: "Parquet",
    "I.T.E.": "I.T.E.",
    "Lasure & Boiseries": "Lasure & Boiseries",
  },
  en: {
    Tous: "All",
    Intérieur: "Interior",
    "Façade & Extérieur": "Facade & Exterior",
    Parquet: "Parquet Flooring",
    "I.T.E.": "Exterior Insulation (EWI)",
    "Lasure & Boiseries": "Wood Stain & Timber",
  },
};

/**
 * 19 réalisations authentiques de SUBLIM' PEINTURE issues de `public/images/manifest.json`
 * couvrant les 5 corps d'expertise (Intérieur, Façade & Extérieur, I.T.E., Parquet, Lasure & Boiseries).
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "facade-jardin-v",
    title: "Résidence Jardin V — Ravalement bi-ton",
    category: "Façade & Extérieur",
    location: "Bassin annécien, Haute-Savoie (74)",
    description:
      "Enduit monocouche taloché blanc minéral et contraste anthracite mat sur une résidence contemporaine à terrasses panoramiques.",
    image: "/images/scraped/facade-1.jpg",
    width: 1920,
    height: 1080,
    featured: true,
  },
  {
    id: "interieur-piece-de-vie",
    title: "Pièce de vie & cuisine contemporaine",
    category: "Intérieur",
    location: "Annecy, Haute-Savoie (74)",
    description:
      "Préparation complète des supports, peinture acrylique mate veloutée sur murs et plafonds, mise en valeur des volumes et boiseries.",
    image: "/images/scraped/interieur-1.jpg",
    width: 2000,
    height: 1500,
    featured: true,
  },
  {
    id: "parquet-mezzanine-chene",
    title: "Parquet chêne naturel & mezzanine",
    category: "Parquet",
    location: "Annecy, Haute-Savoie (74)",
    description:
      "Pose soignée de parquet en chêne naturel lames larges, raccordement sur garde-corps verre/métal et peinture mate blanche des murs.",
    image: "/images/scraped/parquet-1.jpg",
    width: 1500,
    height: 2000,
    featured: true,
  },
  {
    id: "lasure-terrasse-bardage",
    title: "Bardage claire-voie & terrasse bois",
    category: "Lasure & Boiseries",
    location: "Bassin annécien, Haute-Savoie (74)",
    description:
      "Traitement et lasure haute durabilité sur bardage bois à claire-voie, sous-faces et menuiseries extérieures exposées au climat alpin.",
    image: "/images/scraped/lasure-1.jpg",
    width: 2000,
    height: 1500,
    featured: true,
  },
  {
    id: "ite-collectif-bi-ton",
    title: "Isolation Thermique par l'Extérieur — Collectif",
    category: "I.T.E.",
    location: "Haute-Savoie (74)",
    description:
      "Mise en œuvre complète d'un système I.T.E. avec trame armée et finition enduit minéral multi-tons (ocre doux, pierre claire et gris ardoise).",
    image: "/images/scraped/ite-1.jpg",
    width: 2000,
    height: 1500,
    featured: true,
  },
  {
    id: "interieur-escalier-ronsard",
    title: "Résidence Le Ronsard — Cage d'escalier",
    category: "Intérieur",
    location: "Annecy, Haute-Savoie (74)",
    description:
      "Enduisage de précision et peinture mate haute résistance conçue pour les lumières rasantes dans les parties communes résidentielles.",
    image: "/images/scraped/interieur-3.jpg",
    width: 2000,
    height: 1500,
    featured: true,
  },
  {
    id: "facade-residence-bois-platre",
    title: "Programme résidentiel — Enduit & bois",
    category: "Façade & Extérieur",
    location: "Grand Annecy, Haute-Savoie (74)",
    description:
      "Ravalement minéral gris clair et finition protectrice des habillages bois sur un ensemble immobilier paysager.",
    image: "/images/scraped/facade-2.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "facade-allee-residentielle",
    title: "Résidence contemporaine — Façades & balcons",
    category: "Façade & Extérieur",
    location: "Meythet / Annecy, Haute-Savoie (74)",
    description:
      "Revêtement de façade durable haute tenue aux UV et intempéries, harmonisé avec les garde-corps bois et aluminium.",
    image: "/images/scraped/facade-3.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "facade-villa-faura",
    title: "Villa contemporaine — Enduit minéral",
    category: "Façade & Extérieur",
    location: "Argonay / Haute-Savoie (74)",
    description:
      "Enduit extérieur ton pierre chaude avec découpe nette autour des bandeaux et menuiseries anthracite d'une maison individuelle.",
    image: "/images/scraped/facade-4.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "facade-cote-nature-rumilly",
    title: "Résidence Côté Nature — Enduit gratté",
    category: "Façade & Extérieur",
    location: "Rumilly, Haute-Savoie (74)",
    description:
      "Application d'enduit monocouche gratté bi-ton terre cuite et sable clair sur logements collectifs neufs.",
    image: "/images/scraped/facade-5.jpg",
    width: 2000,
    height: 1630,
    featured: false,
  },
  {
    id: "interieur-salon-anthracite",
    title: "Salon lumineux & mur d'accent noir mat",
    category: "Intérieur",
    location: "Bassin annécien, Haute-Savoie (74)",
    description:
      "Peinture décorative profonde noir mat sans reprise, contrastée par des plafonds blanc pur et poutres bois lasurées.",
    image: "/images/scraped/interieur-2.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "interieur-bureaux-seynod",
    title: "Espace d'accueil & bureaux professionnels",
    category: "Intérieur",
    location: "Seynod, 74600 Annecy",
    description:
      "Mise en peinture de locaux tertiaires avec finition soignée sur cloisons, poteaux et mur d'accueil texturé.",
    image: "/images/scraped/interieur-4.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "interieur-gymnase-saint-jeoire",
    title: "Gymnase municipal — Peinture grande hauteur",
    category: "Intérieur",
    location: "Saint-Jeoire, Haute-Savoie (74)",
    description:
      "Chantier de collectivité : peinture technique grande hauteur sur parois et charpente métallique au-dessus du bardage acoustique.",
    image: "/images/scraped/interieur-5.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "interieur-papier-peint-jardin-v",
    title: "Circulation résidentielle & papier peint décoratif",
    category: "Intérieur",
    location: "Haute-Savoie (74)",
    description:
      "Pose de revêtement mural texturé haute résistance, raccords invisibles et laquage satiné des portes palières.",
    image: "/images/scraped/interieur-6.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "interieur-stucco-villa-bellevue",
    title: "Villa Bellevue — Stucco vénitien artisanal",
    category: "Intérieur",
    location: "Haute-Savoie (74)",
    description:
      "Enduit décoratif minéral appliqué à la spatule en plusieurs passes pour un effet marbré chaleureux et lumineux.",
    image: "/images/scraped/interieur-7.jpg",
    width: 1500,
    height: 2000,
    featured: false,
  },
  {
    id: "ite-rpe-collectif",
    title: "I.T.E. finition R.P.E. — Programme collectif",
    category: "I.T.E.",
    location: "Haute-Savoie (74)",
    description:
      "Isolation thermique extérieure performante avec revêtement plastique épais (R.P.E.) bicolore pour un confort thermique durable.",
    image: "/images/scraped/ite-2.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "ite-application-artisanale",
    title: "Application façade & protection soignée",
    category: "I.T.E.",
    location: "Haute-Savoie (74)",
    description:
      "Savoir-faire sur chantier par les artisans SUBLIM' PEINTURE : masquage rigoureux des boiseries et application uniforme en hauteur.",
    image: "/images/scraped/ite-3.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
  {
    id: "parquet-escalier-chene-ardoise",
    title: "Escalier chêne massif & mur ardoise",
    category: "Parquet",
    location: "Haute-Savoie (74)",
    description:
      "Harmonie architecturale entre marches en chêne massif, parement ardoise et peinture intérieure mate de haute finition.",
    image: "/images/scraped/parquet-2.jpg",
    width: 1500,
    height: 2000,
    featured: false,
  },
  {
    id: "lasure-chalet-contemporain",
    title: "Chalet contemporain — Lasure & ravalement",
    category: "Lasure & Boiseries",
    location: "Haute-Savoie (74)",
    description:
      "Protection par lasure satinée des bardages, balcons et avant-toits en bois associée à un ravalement minéral clair.",
    image: "/images/scraped/lasure-2.jpg",
    width: 2000,
    height: 1500,
    featured: false,
  },
];

const PROJECTS_EN_OVERRIDES: Record<
  string,
  { title: string; location: string; description: string }
> = {
  "facade-jardin-v": {
    title: "Résidence Jardin V — Two-Tone Facade",
    location: "Annecy Basin, Haute-Savoie (74)",
    description:
      "Floated mineral white monocouche render paired with matte anthracite accents on a contemporary terraced residence.",
  },
  "interieur-piece-de-vie": {
    title: "Contemporary Living Area & Kitchen",
    location: "Annecy, Haute-Savoie (74)",
    description:
      "Full substrate preparation and velvet-matte architectural acrylic finishes across walls, ceilings, and interior joinery.",
  },
  "parquet-mezzanine-chene": {
    title: "Natural Oak Parquet & Mezzanine",
    location: "Annecy, Haute-Savoie (74)",
    description:
      "Wide-plank natural oak parquet installation with precision cuts along glass-and-steel balustrades and crisp matte white walls.",
  },
  "lasure-terrasse-bardage": {
    title: "Open-Joint Timber Cladding & Deck",
    location: "Annecy Basin, Haute-Savoie (74)",
    description:
      "Deep preservation treatment and high-durability UV wood stain on slatted timber cladding, soffits, and exterior joinery.",
  },
  "ite-collectif-bi-ton": {
    title: "Exterior Thermal Insulation — Multi-Unit",
    location: "Haute-Savoie (74)",
    description:
      "Complete EWI thermal envelope with reinforced mesh and multi-tone mineral render (soft ochre, warm stone, and slate gray).",
  },
  "interieur-escalier-ronsard": {
    title: "Résidence Le Ronsard — Stairwell",
    location: "Annecy, Haute-Savoie (74)",
    description:
      "High-precision skim coating and scuff-resistant matte paint engineered for raking natural light in shared residential circulation.",
  },
  "facade-residence-bois-platre": {
    title: "Residential Development — Render & Timber",
    location: "Greater Annecy, Haute-Savoie (74)",
    description:
      "Light mineral gray facade restoration coordinated with protective timber staining across a landscaped residential complex.",
  },
  "facade-allee-residentielle": {
    title: "Contemporary Residence — Facades & Balconies",
    location: "Meythet / Annecy, Haute-Savoie (74)",
    description:
      "UV- and weather-resistant exterior coating harmonized with architectural timber and powder-coated aluminum railings.",
  },
  "facade-villa-faura": {
    title: "Contemporary Villa — Mineral Render",
    location: "Argonay / Haute-Savoie (74)",
    description:
      "Warm stone-toned exterior mineral render with crisp cut-ins framing anthracite architectural fascia and window joinery.",
  },
  "facade-cote-nature-rumilly": {
    title: "Résidence Côté Nature — Scraped Render",
    location: "Rumilly, Haute-Savoie (74)",
    description:
      "Two-tone terracotta and pale sand scraped monocouche render applied across new multi-family residential buildings.",
  },
  "interieur-salon-anthracite": {
    title: "Sunlit Lounge & Matte Black Accent Wall",
    location: "Annecy Basin, Haute-Savoie (74)",
    description:
      "Deep, seamless matte black feature wall contrasted with pure white ceilings and hand-stained structural timber beams.",
  },
  "interieur-bureaux-seynod": {
    title: "Corporate Reception & Executive Offices",
    location: "Seynod, 74600 Annecy",
    description:
      "Commercial office painting featuring refined finishes across partitions, structural columns, and a textured reception backdrop.",
  },
  "interieur-gymnase-saint-jeoire": {
    title: "Municipal Sports Hall — High-Bay Painting",
    location: "Saint-Jeoire, Haute-Savoie (74)",
    description:
      "Public-sector project: high-altitude technical coatings applied across upper walls and steel roof trusses above acoustic timber.",
  },
  "interieur-papier-peint-jardin-v": {
    title: "Residential Hallway & Designer Wallcovering",
    location: "Haute-Savoie (74)",
    description:
      "Heavy-duty textured wallcovering with invisible seams paired with satin-lacquered apartment entrance doors.",
  },
  "interieur-stucco-villa-bellevue": {
    title: "Villa Bellevue — Artisanal Venetian Stucco",
    location: "Haute-Savoie (74)",
    description:
      "Hand-troweled mineral decorative plaster built up in fine layers for a warm, luminous marble-like sheen.",
  },
  "ite-rpe-collectif": {
    title: "EWI with Textured Coating — Multi-Unit",
    location: "Haute-Savoie (74)",
    description:
      "High-efficiency exterior wall insulation finished with a two-tone thick organic facade coating for year-round thermal comfort.",
  },
  "ite-application-artisanale": {
    title: "Facade Application & Careful Masking",
    location: "Haute-Savoie (74)",
    description:
      "On-site craftsmanship by SUBLIM' PEINTURE artisans: meticulous protection of timber eaves and uniform coat application at height.",
  },
  "parquet-escalier-chene-ardoise": {
    title: "Solid Oak Staircase & Slate Feature Wall",
    location: "Haute-Savoie (74)",
    description:
      "Architectural harmony uniting solid oak treads, natural slate cladding, and fine-grade matte interior paintwork.",
  },
  "lasure-chalet-contemporain": {
    title: "Contemporary Chalet — Wood Stain & Facade",
    location: "Haute-Savoie (74)",
    description:
      "Satin protective wood stain across exterior cladding, balconies, and eaves paired with a pale mineral facade render.",
  },
};

const PROJECTS_EN: ProjectItem[] = PROJECTS.map((project) => {
  const override = PROJECTS_EN_OVERRIDES[project.id];
  return override ? { ...project, ...override } : project;
});

export function getProjects(locale: Locale): ProjectItem[] {
  return locale === "en" ? PROJECTS_EN : PROJECTS;
}

export function getHeroVisual(locale: Locale): SiteVisualAsset {
  return locale === "en" ? HERO_VISUAL_EN : HERO_VISUAL;
}

export function getAboutVisual(locale: Locale): SiteVisualAsset {
  return locale === "en" ? ABOUT_VISUAL_EN : ABOUT_VISUAL;
}

export function getBeforeAfterPair(locale: Locale): BeforeAfterPair {
  return locale === "en" ? BEFORE_AFTER_PAIR_EN : BEFORE_AFTER_PAIR;
}

export function getCategoryLabel(
  category: ProjectFilterCategory,
  locale: Locale
): string {
  return CATEGORY_LABELS[locale]?.[category] ?? category;
}
