import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/siteConfig";
import type { Locale } from "@/context/LanguageContext";
import {
  buildEmailQuoteDetails,
  buildWhatsAppQuoteUrl,
  type ClientProfile,
  type ContactApiResponse,
  type ProjectType,
  type QuotePayload,
} from "@/lib/contactLinks";

const VALID_PROFILES: ReadonlySet<ClientProfile> = new Set([
  "Particulier",
  "Entreprise",
  "Collectivité",
]);

const VALID_PROJECT_TYPES: ReadonlySet<ProjectType> = new Set([
  "Rénovation",
  "Construction neuve",
]);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clampString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function resolveLocale(value: unknown): Locale {
  return value === "en" ? "en" : "fr";
}

function validatePayload(
  raw: unknown
):
  | { ok: true; data: QuotePayload }
  | { ok: false; locale: Locale; fieldErrors: Record<string, string> } {
  const fieldErrors: Record<string, string> = {};

  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      locale: "fr",
      fieldErrors: { form: "Données de demande invalides." },
    };
  }

  const body = raw as Record<string, unknown>;
  const locale = resolveLocale(body.locale);
  const isEn = locale === "en";

  const services = Array.isArray(body.services)
    ? body.services
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim().slice(0, 120))
        .filter(Boolean)
    : [];

  if (services.length === 0) {
    fieldErrors.services = isEn
      ? "Please select at least one service."
      : "Veuillez sélectionner au moins une prestation.";
  }

  const profileRaw = clampString(body.profile, 40) as ClientProfile;
  const profile: ClientProfile = VALID_PROFILES.has(profileRaw)
    ? profileRaw
    : "Particulier";
  if (!VALID_PROFILES.has(profileRaw)) {
    fieldErrors.profile = isEn
      ? "Unrecognized client profile."
      : "Profil client non reconnu.";
  }

  const projectTypeRaw = clampString(body.projectType, 40) as ProjectType;
  const projectType: ProjectType = VALID_PROJECT_TYPES.has(projectTypeRaw)
    ? projectTypeRaw
    : "Rénovation";
  if (!VALID_PROJECT_TYPES.has(projectTypeRaw)) {
    fieldErrors.projectType = isEn
      ? "Unrecognized project type."
      : "Type de projet non reconnu.";
  }

  const areaSqmNum =
    typeof body.areaSqm === "number"
      ? body.areaSqm
      : Number(body.areaSqm ?? 0);
  if (!Number.isFinite(areaSqmNum) || areaSqmNum < 0 || areaSqmNum > 100000) {
    fieldErrors.areaSqm = isEn
      ? "Invalid estimated area."
      : "Surface estimée invalide.";
  }

  const zone = clampString(body.zone, 120);
  const cityPostal = clampString(body.cityPostal, 120);
  if (!zone && !cityPostal) {
    fieldErrors.cityPostal = isEn
      ? "Please enter your town or service area."
      : "Veuillez indiquer votre commune ou secteur.";
  }

  const timeline =
    clampString(body.timeline, 120) || (isEn ? "To be discussed" : "À définir");

  const fullName = clampString(body.fullName, 120);
  if (fullName.length < 2) {
    fieldErrors.fullName = isEn
      ? "Please enter your full name."
      : "Veuillez renseigner votre nom et prénom.";
  }

  const phone = clampString(body.phone, 40);
  const digitCount = phone.replace(/\D/g, "").length;
  if (digitCount < 8) {
    fieldErrors.phone = isEn
      ? "Please enter a valid phone number."
      : "Veuillez renseigner un numéro de téléphone valide.";
  }

  const email = clampString(body.email, 160);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = isEn
      ? "Email address format appears invalid."
      : "L'adresse email semble invalide.";
  }

  const notes = clampString(body.notes, 2000);

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, locale, fieldErrors };
  }

  return {
    ok: true,
    data: {
      services,
      profile,
      projectType,
      areaSqm: Math.round(areaSqmNum),
      zone,
      cityPostal,
      timeline,
      fullName,
      phone,
      email: email || undefined,
      notes: notes || undefined,
      locale,
    },
  };
}

function buildQuietLuxuryHtmlEmail(
  payload: QuotePayload,
  whatsappUrl: string
): string {
  const isEn = payload.locale === "en";

  const servicesHtml = payload.services
    .map(
      (service) =>
        `<span style="display:inline-block;padding:5px 12px;margin:0 6px 6px 0;background:#F2EFE9;border:1px solid #E5E0D8;color:#141619;font-size:12px;letter-spacing:0.03em;">${escapeHtml(
          service
        )}</span>`
    )
    .join("");

  const location =
    payload.cityPostal && payload.zone
      ? `${payload.cityPostal} (${payload.zone})`
      : payload.cityPostal || payload.zone;

  const areaDisplay =
    payload.areaSqm > 0
      ? payload.areaSqm >= 500
        ? "500+ m²"
        : `${payload.areaSqm} m²`
      : isEn
        ? "To be measured on site"
        : "À estimer sur place";

  const telDigits = payload.phone.replace(/[^\d+]/g, "");

  return `<!DOCTYPE html>
<html lang="${isEn ? "en" : "fr"}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${isEn ? "New Quote Request" : "Nouvelle demande de devis"} — ${escapeHtml(
    siteConfig.companyName
  )}</title>
</head>
<body style="margin:0;padding:24px;background-color:#F2EFE9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141619;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background-color:#FAF9F6;border:1px solid #E5E0D8;">
    <tr>
      <td style="background-color:#141619;padding:28px 32px;border-bottom:3px solid #B68D40;">
        <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#B68D40;">${
          isEn ? "New Quote Request (EN)" : "Nouvelle demande de devis"
        }</p>
        <h1 style="margin:0;font-size:22px;font-weight:600;letter-spacing:0.04em;color:#FAF9F6;">${escapeHtml(
          siteConfig.companyName
        )}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <p style="margin:0 0 18px 0;font-size:14px;line-height:1.6;color:#2C3539;">
          ${
            isEn
              ? `A new quote request was submitted via the website by <strong>${escapeHtml(
                  payload.fullName
                )}</strong>.`
              : `Une nouvelle demande de devis a été transmise depuis le site internet par <strong>${escapeHtml(
                  payload.fullName
                )}</strong>.`
          }
        </p>

        <div style="margin-bottom:22px;">
          <p style="margin:0 0 8px 0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#B68D40;font-weight:600;">${
            isEn ? "Selected Services" : "Prestations sélectionnées"
          }</p>
          <div>${servicesHtml}</div>
        </div>

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border-top:1px solid #E5E0D8;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;width:38%;">${
              isEn ? "Client profile" : "Profil client"
            }</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">${escapeHtml(
              payload.profile
            )}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;">${
              isEn ? "Project type" : "Type de projet"
            }</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">${escapeHtml(
              payload.projectType
            )}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;">${
              isEn ? "Estimated area" : "Surface estimée"
            }</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">${escapeHtml(
              areaDisplay
            )}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;">${
              isEn ? "Location" : "Secteur / Commune"
            }</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">${escapeHtml(
              location
            )}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;">${
              isEn ? "Desired timeline" : "Délai souhaité"
            }</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">${escapeHtml(
              payload.timeline
            )}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;">${
              isEn ? "Phone" : "Téléphone"
            }</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">
              <a href="tel:${escapeHtml(
                telDigits
              )}" style="color:#141619;text-decoration:none;">${escapeHtml(
                payload.phone
              )}</a>
            </td>
          </tr>
          ${
            payload.email
              ? `<tr>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#5C6268;">Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;font-weight:600;color:#141619;">
              <a href="mailto:${escapeHtml(
                payload.email
              )}" style="color:#B68D40;text-decoration:none;">${escapeHtml(
                  payload.email
                )}</a>
            </td>
          </tr>`
              : ""
          }
        </table>

        ${
          payload.notes
            ? `<div style="margin-top:22px;padding:16px 18px;background:#F2EFE9;border-left:3px solid #B68D40;">
          <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#5C6268;">${
            isEn ? "Client Notes" : "Précisions du client"
          }</p>
          <p style="margin:0;font-size:13px;line-height:1.65;color:#141619;white-space:pre-line;">${escapeHtml(
            payload.notes
          )}</p>
        </div>`
            : ""
        }

        <div style="margin-top:26px;">
          <a href="tel:${escapeHtml(
            telDigits
          )}" style="display:inline-block;padding:11px 18px;background-color:#141619;color:#FAF9F6;text-decoration:none;font-size:13px;font-weight:600;margin-right:10px;">${
            isEn ? "Call Client" : "Appeler le client"
          }</a>
          <a href="${escapeHtml(
            whatsappUrl
          )}" style="display:inline-block;padding:11px 18px;background-color:#1D9A54;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;">${
            isEn ? "Open WhatsApp Summary" : "Ouvrir le résumé WhatsApp"
          }</a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px;background-color:#F2EFE9;border-top:1px solid #E5E0D8;font-size:11px;color:#5C6268;">
        ${escapeHtml(siteConfig.legalName)} — ${escapeHtml(
    siteConfig.address.full
  )} — ${escapeHtml(siteConfig.legal.rcs)}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ContactApiResponse>> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps de requête JSON invalide." },
      { status: 400 }
    );
  }

  const validation = validatePayload(rawBody);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error:
          validation.locale === "en"
            ? "Please verify the highlighted fields in your request."
            : "Certains champs de votre demande nécessitent une vérification.",
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 }
    );
  }

  const payload = validation.data;
  const { subject, body, mailtoUrl } = buildEmailQuoteDetails(
    payload,
    payload.locale
  );
  const whatsappUrl = buildWhatsAppQuoteUrl(payload, payload.locale);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: true,
        mode: "mailto_fallback",
        mailtoUrl,
        subject,
        body,
        whatsappUrl,
      },
      { status: 200 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    `${siteConfig.companyName} <onboarding@resend.dev>`;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email || undefined,
        subject,
        text: body,
        html: buildQuietLuxuryHtmlEmail(payload, whatsappUrl),
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text().catch(() => "");
      console.error(
        "[api/contact] Resend error:",
        resendResponse.status,
        errorText
      );
      return NextResponse.json(
        {
          ok: true,
          mode: "mailto_fallback",
          mailtoUrl,
          subject,
          body,
          whatsappUrl,
          fallbackReason: "email_provider_unavailable",
        },
        { status: 200 }
      );
    }

    const resendData = (await resendResponse.json().catch(() => ({}))) as {
      id?: string;
    };

    return NextResponse.json(
      {
        ok: true,
        mode: "sent",
        id: resendData.id,
        whatsappUrl,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[api/contact] Network error calling Resend:", error);
    return NextResponse.json(
      {
        ok: true,
        mode: "mailto_fallback",
        mailtoUrl,
        subject,
        body,
        whatsappUrl,
        fallbackReason: "email_provider_unavailable",
      },
      { status: 200 }
    );
  }
}
