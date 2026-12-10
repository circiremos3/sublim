import type { Locale } from "@/context/LanguageContext";

export type ServiceIconName =
  | "PaintRoller"
  | "Building2"
  | "ShieldCheck"
  | "Layers"
  | "TreePine"
  | "Sparkles";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  icon: ServiceIconName;
  summary: string;
  description: string;
  technicalScope: string[];
  idealFor: string;
  projectCategory:
    | "Intérieur"
    | "Façade & Extérieur"
    | "Parquet"
    | "I.T.E."
    | "Lasure & Boiseries";
}

export interface WizardServiceOption {
  id: string;
  label: string;
  shortDesc: string;
  icon: ServiceIconName;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "peinture-interieure",
    slug: "peinture-interieure",
    title: "Peinture intérieure",
    shortTitle: "Peinture intérieure",
    badge: "Finitions Haute Précision",
    icon: "PaintRoller",
    summary:
      "Préparation irréprochable des supports et finitions mates, velours ou satinées pour des intérieurs lumineux et durables.",
    description:
      "Chaque mur et plafond fait l'objet d'un travail d'enduit soigné, d'un ponçage aspiré et d'une application de peintures acryliques professionnelles sélectionnées pour leur rendu tendu, leur lessivabilité et leur faible taux de COV.",
    technicalScope: [
      "Ratissage complet, enduits de lissage et reprises de fissures",
      "Peintures professionnelles mat profond, velours ou satiné sans reprise",
      "Mise en peinture des plafonds, murs, escaliers, portes et boiseries",
      "Protection intégrale des sols, menuiseries et mobilier avant intervention",
    ],
    idealFor: "Appartements, villas, chalets, bureaux et commerces",
    projectCategory: "Intérieur",
  },
  {
    id: "peinture-exterieure-facade",
    slug: "peinture-exterieure-facade",
    title: "Peinture extérieure & Ravalement de façade",
    shortTitle: "Façades & Extérieur",
    badge: "Climat Alpin & Durabilité",
    icon: "Building2",
    summary:
      "Protection durable et valorisation architecturale de vos façades face au gel, aux UV et à l'humidité de Haute-Savoie.",
    description:
      "Du diagnostic complet des supports au traitement des microfissures, nous appliquons des revêtements minéraux, siloxanes ou semi-épais imperméabilisants garantissant l'esthétique et la pérennité de votre bâti.",
    technicalScope: [
      "Nettoyage haute pression, démoussage et traitement fongicide préventif",
      "Reprise des fissures, rebouchage et réfection d'enduits altérés",
      "Systèmes siloxanes respirants, pliolites et revêtements d'imperméabilité",
      "Peinture des soubassements, murets, corniches et bandeaux de rive",
    ],
    idealFor: "Maisons individuelles, copropriétés et bâtiments tertiaires",
    projectCategory: "Façade & Extérieur",
  },
  {
    id: "isolation-thermique-exterieure",
    slug: "isolation-thermique-exterieure",
    title: "Isolation Thermique par l'Extérieur (I.T.E.)",
    shortTitle: "Isolation (I.T.E.)",
    badge: "Performance Énergétique",
    icon: "ShieldCheck",
    summary:
      "Supprimez les ponts thermiques, réduisez durablement vos factures d'énergie et offrez une façade neuve à votre bien.",
    description:
      "Solution de référence en rénovation énergétique en région alpine, l'I.T.E. enveloppe votre bâtiment d'un manteau isolant continu sans réduire votre surface habitable, tout en sublimant l'aspect extérieur.",
    technicalScope: [
      "Pose d'isolants haute performance (polystyrène graphité, laine de roche ou fibre de bois)",
      "Fixation calée-chevillée et traitement rigoureux des tableaux et points singuliers",
      "Sous-enduit armé d'une trame en fibre de verre haute résistance",
      "Enduits de finition minéraux ou organiques talochés, ribbés ou grésés",
    ],
    idealFor: "Rénovation thermique de maisons, chalets et résidences",
    projectCategory: "I.T.E.",
  },
  {
    id: "pose-de-parquet",
    slug: "pose-de-parquet",
    title: "Pose de parquet",
    shortTitle: "Pose de parquet",
    badge: "Sols & Finitions Bois",
    icon: "Layers",
    summary:
      "Pose collée ou flottante de parquets nobles, contrecollés ou stratifiés avec alignements millimétrés et acoustique maîtrisée.",
    description:
      "Nous assurons la préparation parfaite de vos supports afin de poser vos sols bois dans les règles de l'art, avec un soin particulier porté aux découpes d'huisseries, plinthes et jonctions entre pièces.",
    technicalScope: [
      "Contrôle de planéité, primaire d'accrochage et ragréage autolissant",
      "Pose de sous-couches acoustiques et pare-vapeur adaptés",
      "Pose flottante ou collée en plein (parquets contrecollés, massifs, stratifiés)",
      "Finitions soignées : plinthes, quarts-de-rond et barres de seuil sur mesure",
    ],
    idealFor: "Pièces de vie, suites parentales, rénovations complètes et bureaux",
    projectCategory: "Parquet",
  },
  {
    id: "lasure-boiseries",
    slug: "lasure-boiseries",
    title: "Lasure & Boiseries",
    shortTitle: "Lasure & Boiseries",
    badge: "Protection Bois Extérieur",
    icon: "TreePine",
    summary:
      "Entretien, rénovation et protection longue durée des boiseries alpines : avant-toits, bardages, volets et menuiseries.",
    description:
      "Exposés au soleil d'altitude et aux intempéries hivernales, les bois extérieurs exigent une préparation rigoureuse et des lasures microporeuses professionnelles préservant le veinage tout en bloquant les UV.",
    technicalScope: [
      "Égrenage, ponçage soigné, dégrisement ou décapage des anciens revêtements",
      "Traitement préventif fongicide, insecticide et hydrofuge en profondeur",
      "Application de lasures haute protection anti-UV ou peintures microporeuses",
      "Intervention sur avant-toits, pignons, bardages, volets, pergolas et balcons",
    ],
    idealFor: "Chalets savoyards, villas avec bardages bois et menuiseries extérieures",
    projectCategory: "Lasure & Boiseries",
  },
];

const SERVICES_EN: ServiceItem[] = [
  {
    id: "peinture-interieure",
    slug: "peinture-interieure",
    title: "Interior Painting",
    shortTitle: "Interior Painting",
    badge: "High-Precision Finishes",
    icon: "PaintRoller",
    summary:
      "Impeccable substrate preparation and dead-flat matte, velvet, or satin architectural coatings for luminous, lasting interiors.",
    description:
      "Every wall and ceiling receives thorough skim-coating, dust-extracted sanding, and professional low-VOC acrylic paints chosen for seamless uniformity, washability, and enduring depth.",
    technicalScope: [
      "Full skim-coating, fine plaster leveling, and structural crack repair",
      "Pro-grade matte, velvet, and washable satin finishes with zero lap marks",
      "Ceilings, walls, stairwells, interior doors, moldings, and timber trim",
      "Comprehensive floor, joinery, and furniture masking prior to work",
    ],
    idealFor: "Apartments, villas, Alpine chalets, offices, and retail spaces",
    projectCategory: "Intérieur",
  },
  {
    id: "peinture-exterieure-facade",
    slug: "peinture-exterieure-facade",
    title: "Exterior Painting & Facade Restoration",
    shortTitle: "Facades & Exterior",
    badge: "Alpine Climate Durability",
    icon: "Building2",
    summary:
      "Lasting weather protection and architectural renewal for facades exposed to Haute-Savoie frost, mountain UV, and moisture.",
    description:
      "From thorough substrate diagnostics to hairline crack remediation, we apply breathable mineral, siloxane, and elastomeric waterproofing coatings engineered to preserve your building's value.",
    technicalScope: [
      "High-pressure cleaning, moss removal, and preventive fungicidal treatment",
      "Crack stabilization, patching, and degraded render reconstruction",
      "Breathable siloxane, pliolite, and waterproof facade coating systems",
      "Finishing of plinths, garden walls, cornices, and roofline fascia",
    ],
    idealFor: "Private homes, condominiums, and commercial buildings",
    projectCategory: "Façade & Extérieur",
  },
  {
    id: "isolation-thermique-exterieure",
    slug: "isolation-thermique-exterieure",
    title: "Exterior Thermal Insulation (EWI)",
    shortTitle: "Insulation (EWI)",
    badge: "Energy Performance",
    icon: "ShieldCheck",
    summary:
      "Eliminate thermal bridges, lower heating bills year-round, and give your property a crisp, renewed architectural facade.",
    description:
      "The gold standard for Alpine energy renovation, Exterior Wall Insulation wraps your property in a continuous thermal envelope without sacrificing a single square meter of interior living space.",
    technicalScope: [
      "High-performance insulation boards (graphite EPS, rock wool, or wood fiber)",
      "Adhesive and mechanical anchoring with precision reveals and corner detailing",
      "Fiberglass-mesh reinforced base coat for high impact resistance",
      "Mineral or organic decorative top renders (floated, scraped, or fine-grained)",
    ],
    idealFor: "Energy upgrades for houses, chalets, and residential blocks",
    projectCategory: "I.T.E.",
  },
  {
    id: "pose-de-parquet",
    slug: "pose-de-parquet",
    title: "Hardwood & Parquet Flooring",
    shortTitle: "Parquet Flooring",
    badge: "Wood Floors & Joinery",
    icon: "Layers",
    summary:
      "Glue-down or floating installation of solid oak, engineered hardwood, and luxury laminate flooring with millimeter-accurate cuts.",
    description:
      "We prepare subfloors to strict flatness tolerances before laying fine timber flooring with acoustic underlayment and crisp alignment around door frames, staircases, and baseboards.",
    technicalScope: [
      "Subfloor flatness verification, priming, and self-leveling screed",
      "Installation of acoustic insulation and moisture-barrier underlays",
      "Full glue-down or floating installation (engineered, solid wood, laminate)",
      "Bespoke finishing: skirting boards, trims, and flush threshold profiles",
    ],
    idealFor: "Living spaces, master suites, full renovations, and executive offices",
    projectCategory: "Parquet",
  },
  {
    id: "lasure-boiseries",
    slug: "lasure-boiseries",
    title: "Wood Stain & Exterior Timber",
    shortTitle: "Wood Stain & Timber",
    badge: "Exterior Wood Care",
    icon: "TreePine",
    summary:
      "Restoration and long-term UV protection for Alpine exterior woodwork: roof eaves, cladding, shutters, balconies, and decks.",
    description:
      "Exposed to high-altitude sun and winter snowfall, exterior timber demands careful sanding and breathable microporous stains that reveal the natural grain while shielding against weathering.",
    technicalScope: [
      "Fine sanding, brightening, or stripping of weathered previous coatings",
      "Deep preventive fungicidal, insecticidal, and water-repellent treatment",
      "Application of high-UV microporous wood stains or exterior timber paints",
      "Roof soffits, gables, timber cladding, shutters, pergolas, and balconies",
    ],
    idealFor: "Savoyard chalets, timber-clad villas, and exterior joinery",
    projectCategory: "Lasure & Boiseries",
  },
];

export const WIZARD_SERVICE_OPTIONS: WizardServiceOption[] = [
  ...SERVICES.map((service) => ({
    id: service.id,
    label: service.title,
    shortDesc: service.badge,
    icon: service.icon,
  })),
  {
    id: "renovation-complete",
    label: "Rénovation complète",
    shortDesc: "Accompagnement global murs, sols & façades",
    icon: "Sparkles",
  },
];

const WIZARD_SERVICE_OPTIONS_EN: WizardServiceOption[] = [
  ...SERVICES_EN.map((service) => ({
    id: service.id,
    label: service.title,
    shortDesc: service.badge,
    icon: service.icon,
  })),
  {
    id: "renovation-complete",
    label: "Full Renovation",
    shortDesc: "Turnkey coordination for walls, floors & facades",
    icon: "Sparkles",
  },
];

export function getServices(locale: Locale): ServiceItem[] {
  return locale === "en" ? SERVICES_EN : SERVICES;
}

export function getWizardServiceOptions(locale: Locale): WizardServiceOption[] {
  return locale === "en" ? WIZARD_SERVICE_OPTIONS_EN : WIZARD_SERVICE_OPTIONS;
}

/**
 * Résout un identifiant ou libellé de prestation (FR ou EN) vers le libellé dans la langue cible.
 */
export function resolveServiceOptionId(idOrLabel: string): string | null {
  const normalized = idOrLabel.trim().toLowerCase();
  if (!normalized) return null;

  const allOptions = [...WIZARD_SERVICE_OPTIONS, ...WIZARD_SERVICE_OPTIONS_EN];
  const exact = allOptions.find(
    (opt) =>
      opt.id.toLowerCase() === normalized ||
      opt.label.toLowerCase() === normalized
  );
  if (exact) return exact.id;

  const partial = allOptions.find(
    (opt) =>
      opt.label.toLowerCase().includes(normalized) ||
      normalized.includes(opt.label.toLowerCase())
  );
  return partial ? partial.id : null;
}

export function getServiceLabelById(idOrLabel: string, locale: Locale): string {
  const matchedId = resolveServiceOptionId(idOrLabel);
  if (!matchedId) return idOrLabel;
  const list = getWizardServiceOptions(locale);
  return list.find((opt) => opt.id === matchedId)?.label ?? idOrLabel;
}
