import { siteConfig } from "@/config/siteConfig";
import type { Locale } from "@/context/LanguageContext";
import { getServiceLabelById } from "@/data/services";

export type ClientProfile = "Particulier" | "Entreprise" | "Collectivité";
export type ProjectType = "Rénovation" | "Construction neuve";

export interface QuotePayload {
  services: string[];
  profile: ClientProfile;
  projectType: ProjectType;
  areaSqm: number;
  zone: string;
  cityPostal: string;
  timeline: string;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
  locale?: Locale;
}

export interface EmailQuoteDetails {
  subject: string;
  body: string;
  mailtoUrl: string;
}

export type ContactApiResponse =
  | {
      ok: true;
      mode: "sent";
      id?: string;
      whatsappUrl: string;
    }
  | {
      ok: true;
      mode: "mailto_fallback";
      mailtoUrl: string;
      subject: string;
      body: string;
      whatsappUrl: string;
      fallbackReason?: string;
    }
  | {
      ok: false;
      error: string;
      fieldErrors?: Record<string, string>;
    };

const PROFILE_EN_MAP: Record<ClientProfile, string> = {
  Particulier: "Private Client",
  Entreprise: "Business",
  Collectivité: "Public Sector",
};

const PROJECT_TYPE_EN_MAP: Record<ProjectType, string> = {
  Rénovation: "Renovation",
  "Construction neuve": "New Build",
};

const ZONE_EN_MAP: Record<string, string> = {
  "Annecy & Agglomération": "Annecy & Lake Basin",
  "Haute-Savoie (74)": "Haute-Savoie (74)",
  "Savoie (73)": "Savoie (73)",
  "Pays de Gex (01)": "Pays de Gex (01)",
};

const TIMELINE_EN_MAP: Record<string, string> = {
  "Urgent (< 1 mois)": "Urgent (< 1 month)",
  "Dans 1 à 3 mois": "Within 1 to 3 months",
  "Projet à planifier": "Planning ahead",
  "À définir": "To be discussed",
};

/**
 * Formate la préposition française "de" / "d'" devant le nom d'une prestation.
 */
function formatFrenchDe(phrase: string): string {
  const trimmed = phrase.trim();
  if (!trimmed) return "de travaux";
  const startsWithVowel = /^[aàâäeéèêëiîïoôöuùûüyh]/i.test(trimmed);
  return startsWithVowel ? `d'${trimmed}` : `de ${trimmed}`;
}

function formatLocation(zone: string, cityPostal: string, locale: Locale): string {
  const rawZone = zone.trim();
  const cleanZone =
    locale === "en" ? ZONE_EN_MAP[rawZone] ?? rawZone : rawZone;
  const cleanCity = cityPostal.trim();
  if (
    cleanCity &&
    cleanZone &&
    !cleanCity.toLowerCase().includes(cleanZone.toLowerCase())
  ) {
    return `${cleanCity} (${cleanZone})`;
  }
  return (
    cleanCity ||
    cleanZone ||
    (locale === "en" ? "Annecy region" : "Région d'Annecy")
  );
}

function formatArea(areaSqm: number, locale: Locale): string {
  if (!Number.isFinite(areaSqm) || areaSqm <= 0) {
    return locale === "en" ? "To be measured on site" : "À estimer sur place";
  }
  const rounded = Math.round(areaSqm);
  const label = rounded >= 500 ? "500+ m²" : `${rounded} m²`;
  return locale === "en" ? `Approx. ${label}` : `Env. ${label}`;
}

function formatServicesList(services: string[], locale: Locale): string {
  if (services.length === 0) {
    return locale === "en"
      ? "Painting / renovation project"
      : "Projet de peinture / rénovation";
  }
  return services
    .map((item) => getServiceLabelById(item, locale))
    .join(", ");
}

function formatTimeline(timeline: string, locale: Locale): string {
  const clean = timeline.trim();
  if (!clean) {
    return locale === "en" ? "To be discussed" : "À définir";
  }
  return locale === "en" ? TIMELINE_EN_MAP[clean] ?? clean : clean;
}

/**
 * Construit le texte structuré destiné à WhatsApp (également réutilisable pour le bouton Copier).
 */
export function buildWhatsAppQuoteText(
  payload: QuotePayload,
  locale?: Locale
): string {
  const lang: Locale = locale ?? payload.locale ?? "fr";
  const servicesList = formatServicesList(payload.services, lang);
  const location = formatLocation(payload.zone, payload.cityPostal, lang);
  const area = formatArea(payload.areaSqm, lang);
  const timeline = formatTimeline(payload.timeline, lang);

  if (lang === "en") {
    const profileLabel = PROFILE_EN_MAP[payload.profile] ?? payload.profile;
    const projectTypeLabel =
      PROJECT_TYPE_EN_MAP[payload.projectType] ?? payload.projectType;

    const lines: string[] = [
      `Hello ${siteConfig.companyName},`,
      "",
      "I would like to request a free quote for the following project:",
      "",
      `🎨 Service(s): ${servicesList}`,
      `🏛️ Client profile: ${profileLabel}`,
      `🏗️ Project type: ${projectTypeLabel}`,
      `📐 Estimated area: ${area}`,
      `📍 Location: ${location}`,
      `🗓️ Desired timeline: ${timeline}`,
      "",
      "👤 Contact details:",
      `• Name: ${payload.fullName.trim()}`,
      `• Phone: ${payload.phone.trim()}`,
    ];

    if (payload.email && payload.email.trim()) {
      lines.push(`• Email: ${payload.email.trim()}`);
    }

    if (payload.notes && payload.notes.trim()) {
      lines.push("", `📝 Project notes: ${payload.notes.trim()}`);
    }

    lines.push("", "Thank you in advance for your reply.");

    return lines.join("\n");
  }

  const lines: string[] = [
    `Bonjour ${siteConfig.companyName},`,
    "",
    "Je souhaite obtenir un devis gratuit pour le projet suivant :",
    "",
    `🎨 Prestation(s) : ${servicesList}`,
    `🏛️ Profil : ${payload.profile}`,
    `🏗️ Nature : ${payload.projectType}`,
    `📐 Surface estimée : ${area}`,
    `📍 Localisation : ${location}`,
    `🗓️ Délai souhaité : ${timeline}`,
    "",
    "👤 Coordonnées :",
    `• Nom : ${payload.fullName.trim()}`,
    `• Téléphone : ${payload.phone.trim()}`,
  ];

  if (payload.email && payload.email.trim()) {
    lines.push(`• Email : ${payload.email.trim()}`);
  }

  if (payload.notes && payload.notes.trim()) {
    lines.push("", `📝 Précisions : ${payload.notes.trim()}`);
  }

  lines.push("", "Merci d'avance pour votre retour.");

  return lines.join("\n");
}

/**
 * Génère le lien WhatsApp officiel pré-rempli pour une demande de devis complète.
 */
export function buildWhatsAppQuoteUrl(
  payload: QuotePayload,
  locale?: Locale
): string {
  const text = buildWhatsAppQuoteText(payload, locale);
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Génère l'objet, le corps lisible et le lien mailto: encodé pour une demande de devis.
 */
export function buildEmailQuoteDetails(
  payload: QuotePayload,
  locale?: Locale
): EmailQuoteDetails {
  const lang: Locale = locale ?? payload.locale ?? "fr";
  const servicesLabel = formatServicesList(payload.services, lang);
  const locationLabel = formatLocation(payload.zone, payload.cityPostal, lang);
  const areaLabel = formatArea(payload.areaSqm, lang);
  const timelineLabel = formatTimeline(payload.timeline, lang);

  if (lang === "en") {
    const profileLabel = PROFILE_EN_MAP[payload.profile] ?? payload.profile;
    const projectTypeLabel =
      PROJECT_TYPE_EN_MAP[payload.projectType] ?? payload.projectType;

    const subject = `Quote Request - ${servicesLabel} - ${locationLabel}`;

    const bodyLines: string[] = [
      `Hello ${siteConfig.companyName} team,`,
      "",
      "I would like to request a free quote and arrange an on-site technical visit if needed for my project:",
      "",
      "--- PROJECT SUMMARY ---",
      `Desired service(s): ${servicesLabel}`,
      `Client profile: ${profileLabel}`,
      `Project type: ${projectTypeLabel}`,
      `Estimated area: ${areaLabel}`,
      `Area / Town: ${locationLabel}`,
      `Desired timeline: ${timelineLabel}`,
      "",
      "--- MY CONTACT DETAILS ---",
      `Full name: ${payload.fullName.trim()}`,
      `Phone: ${payload.phone.trim()}`,
    ];

    if (payload.email && payload.email.trim()) {
      bodyLines.push(`Email: ${payload.email.trim()}`);
    }

    if (payload.notes && payload.notes.trim()) {
      bodyLines.push("", "--- ADDITIONAL NOTES ---", payload.notes.trim());
    }

    bodyLines.push(
      "",
      "Looking forward to hearing from you,",
      "Kind regards,",
      payload.fullName.trim()
    );

    const body = bodyLines.join("\n");
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { subject, body, mailtoUrl };
  }

  const subject = `Demande de devis - ${servicesLabel} - ${locationLabel}`;

  const bodyLines: string[] = [
    `Bonjour l'équipe ${siteConfig.companyName},`,
    "",
    "Je souhaite recevoir un devis gratuit et convenir si nécessaire d'une visite technique sur site pour mon projet :",
    "",
    "--- RÉCAPITULATIF DU PROJET ---",
    `Prestation(s) souhaitée(s) : ${servicesLabel}`,
    `Profil client : ${payload.profile}`,
    `Type de projet : ${payload.projectType}`,
    `Surface estimée : ${areaLabel}`,
    `Secteur / Ville : ${locationLabel}`,
    `Échéance souhaitée : ${timelineLabel}`,
    "",
    "--- MES COORDONNÉES ---",
    `Nom & Prénom : ${payload.fullName.trim()}`,
    `Téléphone : ${payload.phone.trim()}`,
  ];

  if (payload.email && payload.email.trim()) {
    bodyLines.push(`Email : ${payload.email.trim()}`);
  }

  if (payload.notes && payload.notes.trim()) {
    bodyLines.push("", "--- PRÉCISIONS COMPLÉMENTAIRES ---", payload.notes.trim());
  }

  bodyLines.push(
    "",
    "Dans l'attente de votre retour,",
    "Cordialement,",
    payload.fullName.trim()
  );

  const body = bodyLines.join("\n");
  const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoUrl };
}

/**
 * Lien WhatsApp pré-rempli pour une prestation précise (cartes Services & Lightbox).
 */
export function buildServiceWhatsAppUrl(
  serviceName: string,
  locale: Locale = "fr"
): string {
  const cleanService = serviceName.trim();
  const text =
    locale === "en"
      ? `Hello ${siteConfig.companyName}, I would like to request a free quote for a ${cleanService} project in the Annecy / Haute-Savoie region.`
      : `Bonjour ${siteConfig.companyName}, je souhaite obtenir un devis gratuit pour un projet ${formatFrenchDe(
          cleanService
        )} dans la région d'Annecy.`;
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Lien mailto: pré-rempli pour une prestation précise (cartes Services).
 */
export function buildServiceMailtoUrl(
  serviceName: string,
  locale: Locale = "fr"
): string {
  const cleanService = serviceName.trim();

  if (locale === "en") {
    const subject = `Quote Request - ${cleanService} - Annecy Region`;
    const body = [
      `Hello ${siteConfig.companyName},`,
      "",
      `I would like to request a free quote for a ${cleanService} project in the Annecy / Haute-Savoie region.`,
      "",
      "Property town / postal code: ",
      "Approximate area: ",
      "Desired timeline: ",
      "Phone number: ",
      "",
      "Kind regards,",
    ].join("\n");

    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const subject = `Demande de devis - ${cleanService} - Région d'Annecy`;
  const body = [
    `Bonjour ${siteConfig.companyName},`,
    "",
    `Je souhaite obtenir un devis gratuit pour un projet ${formatFrenchDe(
      cleanService
    )} dans la région d'Annecy / Haute-Savoie.`,
    "",
    "Commune du chantier : ",
    "Surface approximative : ",
    "Délai souhaité : ",
    "Téléphone : ",
    "",
    "Cordialement,",
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Lien WhatsApp rapide pour le header, le footer et le dock flottant.
 */
export function buildQuickWhatsAppUrl(locale: Locale = "fr"): string {
  const text =
    locale === "en"
      ? `Hello ${siteConfig.companyName}, I would like to discuss a painting or renovation project in the Annecy region and request a free quote.`
      : `Bonjour ${siteConfig.companyName}, je souhaite échanger au sujet d'un projet de peinture ou rénovation et obtenir un devis gratuit.`;
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Lien mailto: rapide pour le header, le footer et le dock flottant.
 */
export function buildQuickMailtoUrl(locale: Locale = "fr"): string {
  if (locale === "en") {
    const subject = `Free Quote Request - ${siteConfig.companyName}`;
    const body = [
      `Hello ${siteConfig.companyName},`,
      "",
      "I would like to share details about my painting, facade, exterior insulation, or parquet flooring project and arrange a free quote.",
      "",
      "Name: ",
      "Phone: ",
      "Property location: ",
      "Project scope: ",
      "",
      "Kind regards,",
    ].join("\n");

    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const subject = `Demande de devis gratuit - ${siteConfig.companyName}`;
  const body = [
    `Bonjour ${siteConfig.companyName},`,
    "",
    "Je souhaite vous présenter mon projet de peinture, façade, I.T.E. ou pose de parquet et convenir d'un rendez-vous pour un devis gratuit.",
    "",
    "Nom : ",
    "Téléphone : ",
    "Commune du chantier : ",
    "Nature des travaux : ",
    "",
    "Cordialement,",
  ].join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
