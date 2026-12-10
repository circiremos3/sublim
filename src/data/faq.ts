import type { Locale } from "@/context/LanguageContext";

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "devis-gratuit-visite",
    category: "Devis & Étude",
    question: "Le devis et la visite technique sur place sont-ils gratuits ?",
    answer:
      "Oui, intégralement et sans engagement. Après un premier échange par téléphone, WhatsApp ou formulaire, nous convenons d'un rendez-vous sur site à Annecy, Argonay ou dans tout notre secteur afin d'évaluer l'état exact des supports, prendre les métrés et vous remettre un devis détaillé et transparent.",
  },
  {
    id: "peintures-professionnelles-finitions",
    category: "Matériaux & Qualité",
    question: "Quelles peintures et finitions utilisez-vous sur vos chantiers ?",
    answer:
      "Nous travaillons exclusivement avec des gammes de peintures professionnelles reconnues : peintures acryliques en phase aqueuse à très faible émission de COV (classement A+), finitions mat profond pour les plafonds, velours ou satiné lessivable pour les pièces de vie, et systèmes siloxanes respirants haute résistance pour les façades exposées au climat alpin.",
  },
  {
    id: "delais-planification",
    category: "Organisation",
    question: "Quels sont vos délais d'intervention et comment se planifie un chantier ?",
    answer:
      "Grâce à notre équipe de 10 à 19 artisans peintres salariés, nous disposons d'une réelle souplesse de planification. Selon la saison et l'ampleur des travaux, le démarrage intervient généralement sous 2 à 5 semaines après validation du devis, avec un calendrier d'exécution clair respecté de la préparation jusqu'à la réception finale.",
  },
  {
    id: "garantie-decennale-assurances",
    category: "Garanties",
    question: "Vos travaux sont-ils couverts par une garantie décennale ?",
    answer:
      "Absolument. Implantée depuis 2008 en Haute-Savoie (SAS SUBLIM'PEINTURE, RCS Annecy), notre entreprise est couverte par une assurance Responsabilité Civile Professionnelle ainsi qu'une garantie décennale (ARÉAS DOMMAGES) couvrant nos prestations éligibles, notamment l'Isolation Thermique par l'Extérieur (I.T.E.) et les systèmes d'imperméabilité de façade. Nos attestations sont fournies avec chaque devis.",
  },
  {
    id: "protection-chantier-nettoyage",
    category: "Soin du chantier",
    question: "Comment protégez-vous mon intérieur et le mobilier durant les travaux ?",
    answer:
      "La propreté du chantier fait partie intégrante de notre exigence. Avant toute application, nous réalisons un bâchage intégral des sols, des menuiseries et du mobilier restant, utilisons du matériel de ponçage avec aspiration intégrée pour limiter les poussières, puis effectuons un nettoyage complet avant la remise des clés.",
  },
  {
    id: "zones-intervention",
    category: "Secteur géographique",
    question: "Dans quelles communes intervenez-vous autour d'Annecy ?",
    answer:
      "Depuis notre siège situé à Argonay (ZA Dessus le Fier), nos équipes interviennent quotidiennement sur l'ensemble du bassin annécien (Annecy, Argonay, Meythet, Poisy, Seynod, Epagny, Veyrier-du-Lac...) et rayonnent plus largement sur la Haute-Savoie (74, dont Annemasse), la Savoie (73 : Aix-les-Bains, Chambéry) ainsi que le Pays de Gex (01).",
  },
];

const FAQ_ITEMS_EN: FaqItem[] = [
  {
    id: "devis-gratuit-visite",
    category: "Quotes & Surveys",
    question: "Are your quotes and on-site technical visits free of charge?",
    answer:
      "Yes, completely free and with zero obligation. Following an initial phone, WhatsApp, or online inquiry, we schedule an on-site visit in Annecy, Argonay, or anywhere across our service area to assess substrates, take accurate measurements, and issue a clear, itemized written estimate.",
  },
  {
    id: "peintures-professionnelles-finitions",
    category: "Materials & Quality",
    question: "Which architectural paints and coating systems do you use?",
    answer:
      "We work exclusively with leading trade-grade brands (including Seigneurie Gauthier and PRB): ultra-low-VOC (A+ rated) water-based acrylics, dead-flat matte ceiling paints, washable velvet or satin finishes for living spaces, and breathable siloxane facade systems engineered for Alpine freeze-thaw cycles.",
  },
  {
    id: "delais-planification",
    category: "Scheduling",
    question: "What are your lead times and how is a project scheduled?",
    answer:
      "Because we employ a dedicated team of 10 to 19 in-house craftsmen, we maintain strong scheduling agility. Depending on the season and project scope, work typically begins within 2 to 5 weeks of quote approval, following a clear schedule respected from masking through final walkthrough.",
  },
  {
    id: "garantie-decennale-assurances",
    category: "Warranties",
    question: "Is your work covered by French 10-year structural warranty?",
    answer:
      "Absolutely. Established in Haute-Savoie since 2008 (SAS SUBLIM'PEINTURE, RCS Annecy), we carry full Professional Liability insurance (RC Pro) and French Decennial Structural Warranty (Garantie Décennale) underwritten by ARÉAS DOMMAGES for eligible works including Exterior Thermal Insulation (EWI) and waterproof facade systems. Certificates accompany every quote.",
  },
  {
    id: "protection-chantier-nettoyage",
    category: "Site Care",
    question: "How do you protect interiors and furnishings during work?",
    answer:
      "Worksite discipline is central to our reputation. Before opening a single tin, we fully mask floors, joinery, fixtures, and remaining furniture, operate vacuum-assisted dust-extraction sanders, and complete a thorough clean-up prior to handover.",
  },
  {
    id: "zones-intervention",
    category: "Coverage Area",
    question: "Which areas around Annecy do your teams cover?",
    answer:
      "From our Argonay headquarters (ZA Dessus le Fier), our crews operate daily across Greater Annecy (Annecy, Argonay, Meythet, Poisy, Seynod, Epagny, Veyrier-du-Lac) and throughout Haute-Savoie (74, including Annemasse), Savoie (73: Aix-les-Bains, Chambéry), and the Pays de Gex (01).",
  },
];

export function getFaqItems(locale: Locale): FaqItem[] {
  return locale === "en" ? FAQ_ITEMS_EN : FAQ_ITEMS;
}
