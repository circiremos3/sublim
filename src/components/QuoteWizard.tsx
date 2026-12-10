"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  ExternalLink,
  Home,
  Landmark,
  Layers,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  PaintRoller,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TreePine,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  getHoursSummary,
  getWeekendHours,
  siteConfig,
} from "@/config/siteConfig";
import { useLanguage, type Locale } from "@/context/LanguageContext";
import {
  buildEmailQuoteDetails,
  buildWhatsAppQuoteText,
  buildWhatsAppQuoteUrl,
  type ClientProfile,
  type ContactApiResponse,
  type ProjectType,
  type QuotePayload,
} from "@/lib/contactLinks";
import {
  getServiceLabelById,
  getWizardServiceOptions,
  resolveServiceOptionId,
  type ServiceIconName,
} from "@/data/services";
import { getTranslations, type SiteTranslations } from "@/data/translations";

const SERVICE_ICONS: Record<ServiceIconName, LucideIcon> = {
  PaintRoller,
  Building2,
  ShieldCheck,
  Layers,
  TreePine,
  Sparkles,
};

const PROFILE_KEYS: { value: ClientProfile; icon: LucideIcon }[] = [
  { value: "Particulier", icon: Home },
  { value: "Entreprise", icon: Building },
  { value: "Collectivité", icon: Landmark },
];

const PROJECT_TYPE_KEYS: { value: ProjectType; icon: LucideIcon }[] = [
  { value: "Rénovation", icon: Wrench },
  { value: "Construction neuve", icon: Compass },
];

const AREA_PRESETS: { label: string; value: number }[] = [
  { label: "~30 m²", value: 30 },
  { label: "~80 m²", value: 80 },
  { label: "~150 m²", value: 150 },
  { label: "300+ m²", value: 300 },
];

type WizardStep = 1 | 2 | 3 | 4;
type ErrorMessageKey = keyof SiteTranslations["quoteWizard"]["errors"];
type LocalizedError = { key: ErrorMessageKey } | { custom: string };

type SubmissionResult =
  | {
      kind: "whatsapp";
      submittedLocale: Locale;
    }
  | {
      kind: "email_sent";
      submittedLocale: Locale;
      apiWhatsappUrl?: string;
    }
  | {
      kind: "email_mailto";
      submittedLocale: Locale;
      apiMailtoUrl?: string;
      apiSubject?: string;
      apiBody?: string;
      apiWhatsappUrl?: string;
      fallbackReason?: string;
    };

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === "undefined") return false;
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function triggerMailtoSafely(mailtoUrl: string): void {
  if (typeof document === "undefined") return;
  const link = document.createElement("a");
  link.href = mailtoUrl;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function formatAreaLabel(areaSqm: number): string {
  return areaSqm >= 500 ? "500+ m²" : `${areaSqm} m²`;
}

export function QuoteWizard() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).quoteWizard;
  const serviceOptions = useMemo(
    () => getWizardServiceOptions(locale),
    [locale]
  );

  const [step, setStep] = useState<WizardStep>(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  // Étape 1 — identifiants canoniques pour préserver la sélection lors d'un changement FR ↔ EN
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [preselectedBannerId, setPreselectedBannerId] = useState<string | null>(
    null
  );

  // Étape 2 — clés canoniques
  const [profile, setProfile] = useState<ClientProfile>("Particulier");
  const [projectType, setProjectType] = useState<ProjectType>("Rénovation");
  const [areaSqm, setAreaSqm] = useState<number>(80);

  // Étape 3 — clés canoniques
  const [zone, setZone] = useState<string>("Annecy & Agglomération");
  const [cityPostal, setCityPostal] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("Dans 1 à 3 mois");

  // Étape 4
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  // Validation & états
  const [stepError, setStepError] = useState<LocalizedError | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, LocalizedError | undefined>
  >({});
  const [isSubmittingEmail, setIsSubmittingEmail] = useState<boolean>(false);
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const resolveErrorText = useCallback(
    (err: LocalizedError | null | undefined): string | null => {
      if (!err) return null;
      return "key" in err ? t.errors[err.key] : err.custom;
    },
    [t.errors]
  );

  // Écoute l'événement personnalisé "sublim:select-service" (accepte un id, un titre FR ou un titre EN)
  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const raw =
        typeof customEvent.detail === "string"
          ? customEvent.detail.trim()
          : "";
      if (!raw) return;

      const resolvedId = resolveServiceOptionId(raw) ?? raw;

      setSelectedServiceIds((prev) =>
        prev.includes(resolvedId) ? prev : [...prev, resolvedId]
      );
      setSubmission(null);
      setStep(1);
      setDirection(-1);
      setStepError(null);
      setPreselectedBannerId(resolvedId);
    };

    window.addEventListener("sublim:select-service", onSelectService);
    return () => {
      window.removeEventListener("sublim:select-service", onSelectService);
    };
  }, []);

  const selectedServiceLabels = useMemo(
    () => selectedServiceIds.map((id) => getServiceLabelById(id, locale)),
    [selectedServiceIds, locale]
  );

  const preselectedBannerLabel = useMemo(
    () =>
      preselectedBannerId
        ? getServiceLabelById(preselectedBannerId, locale)
        : null,
    [preselectedBannerId, locale]
  );

  const currentPayload = useMemo<QuotePayload>(
    () => ({
      services: selectedServiceLabels,
      profile,
      projectType,
      areaSqm,
      zone,
      cityPostal: cityPostal.trim(),
      timeline,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      notes: notes.trim() || undefined,
      locale,
    }),
    [
      selectedServiceLabels,
      profile,
      projectType,
      areaSqm,
      zone,
      cityPostal,
      timeline,
      fullName,
      phone,
      email,
      notes,
      locale,
    ]
  );

  const liveEmailDetails = useMemo(
    () => buildEmailQuoteDetails(currentPayload, locale),
    [currentPayload, locale]
  );

  const liveWhatsAppUrl = useMemo(
    () => buildWhatsAppQuoteUrl(currentPayload, locale),
    [currentPayload, locale]
  );

  const liveWhatsAppText = useMemo(
    () => buildWhatsAppQuoteText(currentPayload, locale),
    [currentPayload, locale]
  );

  const activeZoneLabel = useMemo(
    () => t.zones.find((item) => item.value === zone)?.label ?? zone,
    [t.zones, zone]
  );

  const activeTimelineLabel = useMemo(
    () =>
      t.timelines.find((item) => item.value === timeline)?.label ?? timeline,
    [t.timelines, timeline]
  );

  const toggleService = useCallback((serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((item) => item !== serviceId)
        : [...prev, serviceId]
    );
    setStepError(null);
    setPreselectedBannerId(null);
  }, []);

  const goToStep = useCallback(
    (target: WizardStep) => {
      setDirection(target >= step ? 1 : -1);
      setStep(target);
      setStepError(null);
    },
    [step]
  );

  const handleNext = useCallback(() => {
    if (step === 1 && selectedServiceIds.length === 0) {
      setStepError({ key: "selectService" });
      return;
    }

    if (step === 3 && !zone.trim() && !cityPostal.trim()) {
      setStepError({ key: "selectLocation" });
      return;
    }

    setStepError(null);
    if (step < 4) {
      setDirection(1);
      setStep((prev) => (prev + 1) as WizardStep);
    }
  }, [step, selectedServiceIds.length, zone, cityPostal]);

  const handleBack = useCallback(() => {
    setStepError(null);
    if (step > 1) {
      setDirection(-1);
      setStep((prev) => (prev - 1) as WizardStep);
    }
  }, [step]);

  const validateFinalStep = useCallback((): boolean => {
    const errors: Record<string, LocalizedError> = {};

    if (selectedServiceIds.length === 0) {
      errors.services = { key: "selectServiceShort" };
    }

    if (fullName.trim().length < 2) {
      errors.fullName = { key: "fullNameRequired" };
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 8) {
      errors.phone = { key: "phoneRequired" };
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = { key: "emailInvalid" };
    }

    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setStepError({ key: "completeRequired" });
      return false;
    }

    setStepError(null);
    return true;
  }, [selectedServiceIds.length, fullName, phone, email]);

  const handleWhatsAppSubmit = useCallback(() => {
    if (!validateFinalStep()) return;

    const whatsappUrl = buildWhatsAppQuoteUrl(currentPayload, locale);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setCopied(false);
    setSubmission({
      kind: "whatsapp",
      submittedLocale: locale,
    });
  }, [validateFinalStep, currentPayload, locale]);

  const handleEmailSubmit = useCallback(async () => {
    if (!validateFinalStep()) return;

    setIsSubmittingEmail(true);
    setStepError(null);
    setCopied(false);

    const localEmail = buildEmailQuoteDetails(currentPayload, locale);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentPayload),
      });

      const data = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;

      if (!response.ok || !data) {
        if (data && !data.ok) {
          const mappedErrors: Record<string, LocalizedError> = {};
          if (data.fieldErrors) {
            for (const [key, msg] of Object.entries(data.fieldErrors)) {
              mappedErrors[key] = { custom: msg };
            }
          }
          setFieldErrors(mappedErrors);
          setStepError(
            data.error ? { custom: data.error } : { key: "verifyFields" }
          );
          setIsSubmittingEmail(false);
          return;
        }

        triggerMailtoSafely(localEmail.mailtoUrl);
        setSubmission({
          kind: "email_mailto",
          submittedLocale: locale,
          fallbackReason: "network_fallback",
        });
        setIsSubmittingEmail(false);
        return;
      }

      if (!data.ok) {
        const mappedErrors: Record<string, LocalizedError> = {};
        if (data.fieldErrors) {
          for (const [key, msg] of Object.entries(data.fieldErrors)) {
            mappedErrors[key] = { custom: msg };
          }
        }
        setFieldErrors(mappedErrors);
        setStepError(
          data.error ? { custom: data.error } : { key: "verifyFields" }
        );
        setIsSubmittingEmail(false);
        return;
      }

      if (data.mode === "sent") {
        setSubmission({
          kind: "email_sent",
          submittedLocale: locale,
          apiWhatsappUrl: data.whatsappUrl,
        });
      } else {
        const resolvedMailto = data.mailtoUrl || localEmail.mailtoUrl;
        triggerMailtoSafely(resolvedMailto);

        setSubmission({
          kind: "email_mailto",
          submittedLocale: locale,
          apiMailtoUrl: resolvedMailto,
          apiSubject: data.subject,
          apiBody: data.body,
          apiWhatsappUrl: data.whatsappUrl,
          fallbackReason: data.fallbackReason,
        });
      }
    } catch {
      triggerMailtoSafely(localEmail.mailtoUrl);
      setSubmission({
        kind: "email_mailto",
        submittedLocale: locale,
        fallbackReason: "network_fallback",
      });
    } finally {
      setIsSubmittingEmail(false);
    }
  }, [validateFinalStep, currentPayload, locale]);

  const handleCopy = useCallback(async (text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  }, []);

  const handleReset = useCallback(() => {
    setSubmission(null);
    setStep(1);
    setDirection(-1);
    setStepError(null);
    setFieldErrors({});
    setCopied(false);
  }, []);

  // Liens & contenus de confirmation synchronisés avec la langue active
  const confirmationLinks = useMemo(() => {
    const defaultEmailText = `${t.confirmation.subjectPrefix} ${liveEmailDetails.subject}\n\n${liveEmailDetails.body}`;
    if (!submission) {
      return {
        whatsappUrl: liveWhatsAppUrl,
        whatsappText: liveWhatsAppText,
        mailtoUrl: liveEmailDetails.mailtoUrl,
        emailText: defaultEmailText,
      };
    }

    const sameLocale = submission.submittedLocale === locale;

    if (submission.kind === "email_mailto" && sameLocale) {
      const subject = submission.apiSubject || liveEmailDetails.subject;
      const body = submission.apiBody || liveEmailDetails.body;
      return {
        whatsappUrl: submission.apiWhatsappUrl || liveWhatsAppUrl,
        whatsappText: liveWhatsAppText,
        mailtoUrl: submission.apiMailtoUrl || liveEmailDetails.mailtoUrl,
        emailText: `${t.confirmation.subjectPrefix} ${subject}\n\n${body}`,
      };
    }

    if (submission.kind === "email_sent" && sameLocale) {
      return {
        whatsappUrl: submission.apiWhatsappUrl || liveWhatsAppUrl,
        whatsappText: liveWhatsAppText,
        mailtoUrl: liveEmailDetails.mailtoUrl,
        emailText: defaultEmailText,
      };
    }

    return {
      whatsappUrl: liveWhatsAppUrl,
      whatsappText: liveWhatsAppText,
      mailtoUrl: liveEmailDetails.mailtoUrl,
      emailText: defaultEmailText,
    };
  }, [
    submission,
    locale,
    liveWhatsAppUrl,
    liveWhatsAppText,
    liveEmailDetails,
    t.confirmation.subjectPrefix,
  ]);

  const sliderProgressPercent = ((areaSqm - 10) / (500 - 10)) * 100;
  const hoursSummary = getHoursSummary(locale);
  const weekendHours = getWeekendHours(locale);

  const stepErrorText = resolveErrorText(stepError);
  const fullNameErrorText = resolveErrorText(fieldErrors.fullName);
  const phoneErrorText = resolveErrorText(fieldErrors.phone);
  const emailErrorText = resolveErrorText(fieldErrors.email);

  return (
    <section
      id="devis"
      className="relative scroll-mt-24 border-t border-hairline bg-stone-surface/75 py-20 sm:py-28"
    >
      {/* Ancre secondaire #contact compatible avec les liens directs */}
      <span
        id="contact"
        className="pointer-events-none absolute -top-24 left-0"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* En-tête éditorial */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-anthracite sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {t.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Grille principale : colonne assurance + carte wizard */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Colonne latérale d'assurance (desktop à gauche) */}
          <aside className="order-2 space-y-6 lg:order-1 lg:col-span-4">
            <div className="border border-hairline bg-plaster p-6 sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                {t.asideEyebrow}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-anthracite">
                {t.asideHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {t.asideBody}
              </p>

              <ul className="mt-6 space-y-3.5 border-t border-hairline pt-5 text-sm text-anthracite">
                {t.asideBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-brand-emerald/35 bg-brand-emerald-soft text-brand-emerald">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Contact direct rapide */}
              <div className="mt-6 space-y-3 border-t border-hairline pt-5">
                <a
                  href={siteConfig.telHref}
                  className="group flex items-center justify-between border border-hairline bg-stone-surface/60 px-4 py-3 text-sm transition-colors hover:border-bronze"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-bronze" />
                    <span className="font-medium text-anthracite">
                      {siteConfig.phoneDisplay}
                    </span>
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-muted transition-colors group-hover:text-bronze">
                    {t.asideCallLabel}
                  </span>
                </a>

                <div className="flex items-start gap-3 px-1 text-xs text-muted">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" />
                  <div>
                    <p>{hoursSummary}</p>
                    <p className="mt-0.5">{weekendHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 px-1 text-xs text-muted">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze" />
                  <p>{siteConfig.address.full}</p>
                </div>
              </div>
            </div>
          </aside>

          {/* Carte interactive du Wizard */}
          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="overflow-hidden border border-hairline bg-plaster shadow-[0_24px_64px_-32px_rgba(20,22,25,0.12)]">
              <div
                aria-hidden="true"
                className="brand-signature-bar h-[2px] w-full"
              />
              {/* Barre de progression architecturale */}
              <div className="border-b border-hairline px-5 py-5 sm:px-8 sm:py-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                      {submission
                        ? t.summaryReadyEyebrow
                        : `${t.stepOfPrefix} ${step} ${t.stepOfConnector} 4`}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-semibold text-anthracite sm:text-xl">
                      {submission
                        ? t.summaryReadyHeading
                        : t.steps[step - 1].title}
                    </h3>
                  </div>

                  {/* Indicateurs d'étapes cliquables */}
                  {!submission && (
                    <nav
                      aria-label={t.progressAria}
                      className="flex items-center gap-1.5 sm:gap-2"
                    >
                      {t.steps.map((item) => {
                        const isActive = step === item.number;
                        const isCompleted = step > item.number;
                        const canJump = item.number < step;
                        return (
                          <button
                            key={item.number}
                            type="button"
                            disabled={!canJump}
                            onClick={() => canJump && goToStep(item.number)}
                            aria-current={isActive ? "step" : undefined}
                            className={`flex items-center gap-1.5 border px-2.5 py-1 text-xs transition-colors ${
                              isActive
                                ? "border-bronze bg-anthracite text-plaster"
                                : isCompleted
                                  ? "cursor-pointer border-bronze/40 bg-stone-surface text-anthracite hover:border-bronze"
                                  : "cursor-default border-hairline bg-transparent text-muted/70"
                            }`}
                          >
                            <span className="font-mono text-[11px]">
                              {isCompleted ? (
                                <Check className="h-3 w-3 text-bronze" />
                              ) : (
                                `0${item.number}`
                              )}
                            </span>
                            <span className="hidden sm:inline">
                              {item.short}
                            </span>
                          </button>
                        );
                      })}
                    </nav>
                  )}
                </div>

                {/* Ligne de progression 2px */}
                <div className="mt-4 h-[2px] w-full overflow-hidden bg-hairline">
                  <motion.div
                    className="h-full bg-bronze"
                    initial={false}
                    animate={{
                      width: submission ? "100%" : `${(step / 4) * 100}%`,
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>

              {/* Corps du Wizard */}
              <div className="p-5 sm:p-8">
                <AnimatePresence mode="wait" initial={false}>
                  {submission ? (
                    <motion.div
                      key={`confirmation-${submission.kind}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      data-testid="quote-confirmation"
                      className="space-y-6"
                    >
                      {/* Bandeau de confirmation */}
                      <div className="border border-bronze/40 bg-stone-surface/70 p-5 sm:p-6">
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center ${
                              submission.kind === "whatsapp"
                                ? "bg-whatsapp text-white"
                                : "bg-anthracite text-bronze"
                            }`}
                          >
                            <CheckCircle2 className="h-5 w-5" />
                          </div>

                          <div className="min-w-0 flex-1">
                            {submission.kind === "whatsapp" && (
                              <>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-whatsapp">
                                  {t.confirmation.whatsappEyebrow}
                                </p>
                                <h4 className="mt-1 font-serif text-2xl font-medium text-anthracite">
                                  {t.confirmation.whatsappTitle}
                                </h4>
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                  {t.confirmation.whatsappBodyPrefix}{" "}
                                  {siteConfig.companyName}.
                                </p>
                              </>
                            )}

                            {submission.kind === "email_sent" && (
                              <>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
                                  {t.confirmation.emailSentEyebrow}
                                </p>
                                <h4 className="mt-1 font-serif text-2xl font-medium text-anthracite">
                                  {t.confirmation.emailSentTitlePrefix}{" "}
                                  {siteConfig.email}
                                </h4>
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                  {t.confirmation.emailSentBodyThanks}{" "}
                                  {fullName.trim()}.{" "}
                                  {t.confirmation.emailSentBodyMiddle}{" "}
                                  <span className="font-medium text-anthracite">
                                    {phone.trim()}
                                  </span>
                                  .
                                </p>
                              </>
                            )}

                            {submission.kind === "email_mailto" && (
                              <>
                                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
                                  {t.confirmation.emailMailtoEyebrow}
                                </p>
                                <h4 className="mt-1 font-serif text-2xl font-medium text-anthracite">
                                  {t.confirmation.emailMailtoTitlePrefix}{" "}
                                  {siteConfig.email}{" "}
                                  {t.confirmation.emailMailtoTitleSuffix}
                                </h4>
                                <p className="mt-2 text-sm leading-relaxed text-muted">
                                  {t.confirmation.emailMailtoBody}
                                </p>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Actions principales selon le canal */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {submission.kind === "whatsapp" && (
                          <>
                            <a
                              href={confirmationLinks.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-testid="quote-whatsapp-link"
                              className="inline-flex items-center justify-center gap-2.5 bg-whatsapp px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                            >
                              <MessageCircle className="h-4 w-4" />
                              <span>{t.confirmation.openWhatsAppBtn}</span>
                              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                            </a>

                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(confirmationLinks.whatsappText)
                              }
                              className="inline-flex items-center justify-center gap-2.5 border border-hairline bg-plaster px-5 py-3.5 text-sm font-medium text-anthracite transition-colors hover:border-bronze"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-4 w-4 text-whatsapp" />
                                  <span>{t.confirmation.copiedBtn}</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 text-bronze" />
                                  <span>{t.confirmation.copySummaryBtn}</span>
                                </>
                              )}
                            </button>
                          </>
                        )}

                        {submission.kind === "email_mailto" && (
                          <>
                            <a
                              href={confirmationLinks.mailtoUrl}
                              data-testid="quote-mailto-link"
                              className="inline-flex items-center justify-center gap-2.5 bg-anthracite px-5 py-3.5 text-sm font-semibold text-plaster transition-colors hover:bg-slate-arch"
                            >
                              <Mail className="h-4 w-4 text-bronze" />
                              <span>{t.confirmation.openMailClientBtn}</span>
                              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                            </a>

                            <button
                              type="button"
                              onClick={() =>
                                handleCopy(confirmationLinks.emailText)
                              }
                              className="inline-flex items-center justify-center gap-2.5 border border-hairline bg-plaster px-5 py-3.5 text-sm font-medium text-anthracite transition-colors hover:border-bronze"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-4 w-4 text-whatsapp" />
                                  <span>{t.confirmation.copiedBtn}</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 text-bronze" />
                                  <span>{t.confirmation.copyMessageBtn}</span>
                                </>
                              )}
                            </button>
                          </>
                        )}

                        {submission.kind === "email_sent" && (
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(confirmationLinks.emailText)
                            }
                            className="inline-flex items-center justify-center gap-2.5 border border-hairline bg-plaster px-5 py-3.5 text-sm font-medium text-anthracite transition-colors hover:border-bronze sm:col-span-2"
                          >
                            {copied ? (
                              <>
                                <Check className="h-4 w-4 text-whatsapp" />
                                <span>{t.confirmation.summaryCopiedBtn}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4 text-bronze" />
                                <span>{t.confirmation.copyMessageBtn}</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Relance cross-canal */}
                      <div className="border-t border-hairline pt-5">
                        {submission.kind === "whatsapp" ? (
                          <div className="flex flex-col items-start justify-between gap-4 border border-hairline bg-stone-surface/40 p-4 sm:flex-row sm:items-center">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                                {t.confirmation.crossEmailEyebrow}
                              </p>
                              <p className="mt-1 text-sm text-anthracite">
                                {t.confirmation.crossEmailPrompt}
                              </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                              <button
                                type="button"
                                onClick={handleEmailSubmit}
                                disabled={isSubmittingEmail}
                                className="inline-flex items-center gap-2 bg-anthracite px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-plaster transition-colors hover:bg-slate-arch disabled:opacity-60"
                              >
                                {isSubmittingEmail ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin text-bronze" />
                                ) : (
                                  <Mail className="h-3.5 w-3.5 text-bronze" />
                                )}
                                <span>{t.confirmation.crossEmailBtn}</span>
                              </button>
                              <a
                                href={confirmationLinks.mailtoUrl}
                                data-testid="quote-mailto-link"
                                className="text-xs text-muted underline decoration-bronze/60 underline-offset-4 transition-colors hover:text-anthracite"
                              >
                                {t.confirmation.directEmailLink}
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-start justify-between gap-4 border border-whatsapp/30 bg-whatsapp/[0.05] p-4 sm:flex-row sm:items-center">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-whatsapp">
                                {t.confirmation.crossWhatsAppEyebrow}
                              </p>
                              <p className="mt-1 text-sm text-anthracite">
                                {t.confirmation.crossWhatsAppPrompt}
                              </p>
                            </div>
                            <a
                              href={confirmationLinks.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-testid="quote-whatsapp-link"
                              className="inline-flex shrink-0 items-center gap-2 bg-whatsapp px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-whatsapp-hover"
                            >
                              <MessageCircle className="h-4 w-4" />
                              <span>{t.confirmation.crossWhatsAppBtn}</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Modifier ou recommencer */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setSubmission(null);
                            setStep(4);
                          }}
                          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-anthracite"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          <span>{t.confirmation.editInfoBtn}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-bronze"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>{t.confirmation.newRequestBtn}</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`step-${step}`}
                      initial={{ opacity: 0, x: direction * 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -20 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {/* ÉTAPE 1 — PRESTATIONS */}
                      {step === 1 && (
                        <div data-testid="quote-step-1" className="space-y-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm text-muted">
                              {t.step1Prompt}
                            </p>
                            {selectedServiceIds.length > 0 && (
                              <span className="border border-bronze/40 bg-stone-surface px-2.5 py-0.5 text-xs font-medium text-anthracite">
                                {selectedServiceIds.length}{" "}
                                {selectedServiceIds.length > 1
                                  ? t.selectedPlural
                                  : t.selectedSingular}
                              </span>
                            )}
                          </div>

                          {preselectedBannerLabel && (
                            <div className="flex items-center gap-2.5 border border-bronze/40 bg-stone-surface/70 px-4 py-2.5 text-xs text-anthracite">
                              <Check className="h-3.5 w-3.5 shrink-0 text-bronze" />
                              <span>
                                {t.preselectedPrefix}{" "}
                                <strong className="font-semibold">
                                  {preselectedBannerLabel}
                                </strong>
                                . {t.preselectedSuffix}
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {serviceOptions.map((option) => {
                              const Icon = SERVICE_ICONS[option.icon];
                              const isSelected = selectedServiceIds.includes(
                                option.id
                              );
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => toggleService(option.id)}
                                  data-testid={`service-option-${option.id}`}
                                  className={`group relative flex items-start gap-3.5 border p-4 text-left transition-all ${
                                    isSelected
                                      ? "border-bronze bg-stone-surface/70 ring-1 ring-bronze/30"
                                      : "border-hairline bg-plaster hover:border-bronze/60 hover:bg-stone-surface/35"
                                  }`}
                                >
                                  <div
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                                      isSelected
                                        ? "border-bronze bg-anthracite text-bronze"
                                        : "border-hairline bg-stone-surface/60 text-slate-arch group-hover:border-bronze/50"
                                    }`}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </div>

                                  <div className="min-w-0 flex-1 pr-6">
                                    <p className="font-heading text-sm font-semibold leading-snug text-anthracite">
                                      {option.label}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted">
                                      {option.shortDesc}
                                    </p>
                                  </div>

                                  {/* Indicateur de sélection */}
                                  <span
                                    aria-hidden="true"
                                    className={`absolute right-3.5 top-3.5 flex h-5 w-5 items-center justify-center border transition-colors ${
                                      isSelected
                                        ? "border-bronze bg-bronze text-white"
                                        : "border-hairline bg-plaster"
                                    }`}
                                  >
                                    {isSelected && (
                                      <Check className="h-3 w-3 stroke-[2.5]" />
                                    )}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* ÉTAPE 2 — DÉTAILS DU PROJET */}
                      {step === 2 && (
                        <div data-testid="quote-step-2" className="space-y-7">
                          {/* Profil */}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-anthracite">
                              {t.profileLabel}
                            </p>
                            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                              {PROFILE_KEYS.map((item) => {
                                const Icon = item.icon;
                                const copy = t.profiles[item.value];
                                const active = profile === item.value;
                                return (
                                  <button
                                    key={item.value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setProfile(item.value)}
                                    className={`flex flex-col border p-4 text-left transition-all ${
                                      active
                                        ? "border-bronze bg-stone-surface/75 ring-1 ring-bronze/30"
                                        : "border-hairline bg-plaster hover:border-bronze/60"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between">
                                      <Icon
                                        className={`h-4 w-4 ${
                                          active
                                            ? "text-bronze"
                                            : "text-slate-arch"
                                        }`}
                                      />
                                      <span
                                        className={`h-2 w-2 rounded-full ${
                                          active
                                            ? "bg-bronze"
                                            : "bg-hairline"
                                        }`}
                                      />
                                    </div>
                                    <span className="mt-3 font-heading text-sm font-semibold text-anthracite">
                                      {copy.label}
                                    </span>
                                    <span className="mt-1 text-xs leading-relaxed text-muted">
                                      {copy.desc}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Type de projet */}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-anthracite">
                              {t.projectTypeLabel}
                            </p>
                            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {PROJECT_TYPE_KEYS.map((item) => {
                                const Icon = item.icon;
                                const copy = t.projectTypes[item.value];
                                const active = projectType === item.value;
                                return (
                                  <button
                                    key={item.value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setProjectType(item.value)}
                                    className={`flex items-start gap-3.5 border p-4 text-left transition-all ${
                                      active
                                        ? "border-bronze bg-stone-surface/75 ring-1 ring-bronze/30"
                                        : "border-hairline bg-plaster hover:border-bronze/60"
                                    }`}
                                  >
                                    <div
                                      className={`flex h-9 w-9 shrink-0 items-center justify-center border ${
                                        active
                                          ? "border-bronze bg-anthracite text-bronze"
                                          : "border-hairline bg-stone-surface/60 text-slate-arch"
                                      }`}
                                    >
                                      <Icon className="h-4 w-4" />
                                    </div>
                                    <div>
                                      <p className="font-heading text-sm font-semibold text-anthracite">
                                        {copy.label}
                                      </p>
                                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                                        {copy.desc}
                                      </p>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Surface estimée */}
                          <div className="border border-hairline bg-stone-surface/45 p-5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div>
                                <label
                                  htmlFor="quote-area-slider"
                                  className="text-xs font-semibold uppercase tracking-[0.16em] text-anthracite"
                                >
                                  {t.areaLabel}
                                </label>
                                <p className="mt-0.5 text-xs text-muted">
                                  {t.areaHint}
                                </p>
                              </div>
                              <output
                                htmlFor="quote-area-slider"
                                data-testid="quote-area-value"
                                className="font-serif text-3xl font-medium tabular-nums text-anthracite"
                              >
                                {formatAreaLabel(areaSqm)}
                              </output>
                            </div>

                            <div className="mt-5">
                              <input
                                id="quote-area-slider"
                                type="range"
                                min={10}
                                max={500}
                                step={5}
                                value={areaSqm}
                                onChange={(e) =>
                                  setAreaSqm(Number(e.target.value))
                                }
                                aria-label={t.areaSliderAria}
                                style={{
                                  background: `linear-gradient(to right, #C4922E 0%, #C4922E ${sliderProgressPercent}%, #E5E0D8 ${sliderProgressPercent}%, #E5E0D8 100%)`,
                                }}
                                className="h-1.5 w-full cursor-pointer appearance-none rounded-none accent-bronze [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-bronze [&::-moz-range-thumb]:bg-anthracite [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-bronze [&::-webkit-slider-thumb]:bg-anthracite [&::-webkit-slider-thumb]:shadow-sm"
                              />
                              <div className="mt-2 flex justify-between text-[11px] text-muted">
                                <span>{t.areaMin}</span>
                                <span>{t.areaMid}</span>
                                <span>{t.areaMax}</span>
                              </div>
                            </div>

                            {/* Raccourcis de surface */}
                            <div className="mt-4 flex flex-wrap gap-2">
                              {AREA_PRESETS.map((preset) => {
                                const isActive =
                                  preset.value === 300
                                    ? areaSqm >= 300
                                    : areaSqm === preset.value;
                                return (
                                  <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => setAreaSqm(preset.value)}
                                    className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                                      isActive
                                        ? "border-bronze bg-anthracite text-plaster"
                                        : "border-hairline bg-plaster text-anthracite hover:border-bronze"
                                    }`}
                                  >
                                    {preset.label}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ÉTAPE 3 — LOCALISATION & CALENDRIER */}
                      {step === 3 && (
                        <div data-testid="quote-step-3" className="space-y-7">
                          {/* Secteur */}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-anthracite">
                              {t.zoneLabel}
                            </p>
                            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                              {t.zones.map((item) => {
                                const active = zone === item.value;
                                return (
                                  <button
                                    key={item.value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => {
                                      setZone(item.value);
                                      setStepError(null);
                                    }}
                                    className={`flex items-start gap-3 border p-4 text-left transition-all ${
                                      active
                                        ? "border-bronze bg-stone-surface/75 ring-1 ring-bronze/30"
                                        : "border-hairline bg-plaster hover:border-bronze/60"
                                    }`}
                                  >
                                    <MapPin
                                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                                        active
                                          ? "text-bronze"
                                          : "text-slate-arch"
                                      }`}
                                    />
                                    <div>
                                      <p className="font-heading text-sm font-semibold text-anthracite">
                                        {item.label}
                                      </p>
                                      <p className="mt-0.5 text-xs leading-relaxed text-muted">
                                        {item.desc}
                                      </p>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Code postal / Ville */}
                          <div>
                            <label
                              htmlFor="quote-city-postal"
                              className="block text-xs font-semibold uppercase tracking-[0.16em] text-anthracite"
                            >
                              {t.cityPostalLabel}
                            </label>
                            <input
                              id="quote-city-postal"
                              type="text"
                              value={cityPostal}
                              onChange={(e) => {
                                setCityPostal(e.target.value);
                                setStepError(null);
                              }}
                              placeholder={t.cityPostalPlaceholder}
                              autoComplete="postal-code"
                              data-testid="quote-city"
                              className="mt-2.5 w-full border border-hairline bg-plaster px-4 py-3 text-sm text-anthracite placeholder:text-muted/65 transition-colors focus:border-bronze focus:outline-none"
                            />
                          </div>

                          {/* Calendrier */}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-anthracite">
                              {t.timelineLabel}
                            </p>
                            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                              {t.timelines.map((item) => {
                                const active = timeline === item.value;
                                return (
                                  <button
                                    key={item.value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setTimeline(item.value)}
                                    className={`flex flex-col border p-4 text-left transition-all ${
                                      active
                                        ? "border-bronze bg-stone-surface/75 ring-1 ring-bronze/30"
                                        : "border-hairline bg-plaster hover:border-bronze/60"
                                    }`}
                                  >
                                    <Calendar
                                      className={`h-4 w-4 ${
                                        active
                                          ? "text-bronze"
                                          : "text-slate-arch"
                                      }`}
                                    />
                                    <span className="mt-3 font-heading text-sm font-semibold text-anthracite">
                                      {item.label}
                                    </span>
                                    <span className="mt-1 text-xs leading-relaxed text-muted">
                                      {item.desc}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ÉTAPE 4 — COORDONNÉES & ENVOI */}
                      {step === 4 && (
                        <div data-testid="quote-step-4" className="space-y-6">
                          {/* Récapitulatif compact en temps réel */}
                          <div className="border border-hairline bg-stone-surface/55 p-4 sm:p-5">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
                                {t.summaryCardTitle}
                              </p>
                              <button
                                type="button"
                                onClick={() => goToStep(1)}
                                className="text-xs text-muted underline decoration-hairline underline-offset-4 transition-colors hover:text-anthracite hover:decoration-bronze"
                              >
                                {t.editBtn}
                              </button>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {selectedServiceLabels.map((service) => (
                                <span
                                  key={service}
                                  className="border border-bronze/35 bg-plaster px-2.5 py-1 text-xs font-medium text-anthracite"
                                >
                                  {service}
                                </span>
                              ))}
                            </div>

                            <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-hairline pt-3 text-xs sm:grid-cols-4">
                              <div>
                                <dt className="text-muted">
                                  {t.summaryProfile}
                                </dt>
                                <dd className="mt-0.5 font-medium text-anthracite">
                                  {t.profiles[profile].label}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-muted">
                                  {t.summaryProject}
                                </dt>
                                <dd className="mt-0.5 font-medium text-anthracite">
                                  {t.projectTypes[projectType].label} ·{" "}
                                  {formatAreaLabel(areaSqm)}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-muted">
                                  {t.summaryLocation}
                                </dt>
                                <dd className="mt-0.5 font-medium text-anthracite">
                                  {cityPostal.trim() || activeZoneLabel}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-muted">
                                  {t.summaryTimeline}
                                </dt>
                                <dd className="mt-0.5 font-medium text-anthracite">
                                  {activeTimelineLabel}
                                </dd>
                              </div>
                            </dl>
                          </div>

                          {/* Champs coordonnées */}
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="quote-fullname"
                                className="block text-xs font-semibold uppercase tracking-[0.14em] text-anthracite"
                              >
                                {t.fullNameLabel}{" "}
                                <span className="text-brand-crimson">*</span>
                              </label>
                              <input
                                id="quote-fullname"
                                type="text"
                                required
                                autoComplete="name"
                                value={fullName}
                                onChange={(e) => {
                                  setFullName(e.target.value);
                                  if (fieldErrors.fullName) {
                                    setFieldErrors((prev) => ({
                                      ...prev,
                                      fullName: undefined,
                                    }));
                                  }
                                }}
                                placeholder={t.fullNamePlaceholder}
                                data-testid="quote-fullname"
                                aria-invalid={Boolean(fullNameErrorText)}
                                className={`mt-2 w-full border bg-plaster px-4 py-3 text-sm text-anthracite placeholder:text-muted/65 transition-colors focus:border-bronze focus:outline-none ${
                                  fullNameErrorText
                                    ? "border-brand-crimson/75"
                                    : "border-hairline"
                                }`}
                              />
                              {fullNameErrorText && (
                                <p className="mt-1.5 text-xs text-brand-crimson">
                                  {fullNameErrorText}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="quote-phone"
                                className="block text-xs font-semibold uppercase tracking-[0.14em] text-anthracite"
                              >
                                {t.phoneLabel}{" "}
                                <span className="text-brand-crimson">*</span>
                              </label>
                              <input
                                id="quote-phone"
                                type="tel"
                                required
                                autoComplete="tel"
                                value={phone}
                                onChange={(e) => {
                                  setPhone(e.target.value);
                                  if (fieldErrors.phone) {
                                    setFieldErrors((prev) => ({
                                      ...prev,
                                      phone: undefined,
                                    }));
                                  }
                                }}
                                placeholder={t.phonePlaceholder}
                                data-testid="quote-phone"
                                aria-invalid={Boolean(phoneErrorText)}
                                className={`mt-2 w-full border bg-plaster px-4 py-3 text-sm text-anthracite placeholder:text-muted/65 transition-colors focus:border-bronze focus:outline-none ${
                                  phoneErrorText
                                    ? "border-brand-crimson/75"
                                    : "border-hairline"
                                }`}
                              />
                              {phoneErrorText && (
                                <p className="mt-1.5 text-xs text-brand-crimson">
                                  {phoneErrorText}
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="quote-email"
                              className="block text-xs font-semibold uppercase tracking-[0.14em] text-anthracite"
                            >
                              {t.emailLabel}{" "}
                              <span className="font-normal normal-case tracking-normal text-muted">
                                {t.optionalLabel}
                              </span>
                            </label>
                            <input
                              id="quote-email"
                              type="email"
                              autoComplete="email"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (fieldErrors.email) {
                                  setFieldErrors((prev) => ({
                                    ...prev,
                                    email: undefined,
                                  }));
                                }
                              }}
                              placeholder={t.emailPlaceholder}
                              data-testid="quote-email"
                              aria-invalid={Boolean(emailErrorText)}
                              className={`mt-2 w-full border bg-plaster px-4 py-3 text-sm text-anthracite placeholder:text-muted/65 transition-colors focus:border-bronze focus:outline-none ${
                                emailErrorText
                                  ? "border-brand-crimson/75"
                                  : "border-hairline"
                              }`}
                            />
                            {emailErrorText && (
                              <p className="mt-1.5 text-xs text-brand-crimson">
                                {emailErrorText}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="quote-notes"
                              className="block text-xs font-semibold uppercase tracking-[0.14em] text-anthracite"
                            >
                              {t.notesLabel}{" "}
                              <span className="font-normal normal-case tracking-normal text-muted">
                                {t.optionalLabel}
                              </span>
                            </label>
                            <textarea
                              id="quote-notes"
                              rows={3}
                              value={notes}
                              onChange={(e) => setNotes(e.target.value)}
                              placeholder={t.notesPlaceholder}
                              data-testid="quote-notes"
                              className="mt-2 w-full resize-y border border-hairline bg-plaster px-4 py-3 text-sm text-anthracite placeholder:text-muted/65 transition-colors focus:border-bronze focus:outline-none"
                            />
                          </div>

                          {/* Deux boutons d'action intelligents */}
                          <div className="space-y-3 pt-1">
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              <button
                                type="button"
                                onClick={handleWhatsAppSubmit}
                                data-testid="quote-whatsapp-btn"
                                className="group inline-flex items-center justify-center gap-2.5 bg-whatsapp px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                              >
                                <MessageCircle className="h-4 w-4 shrink-0" />
                                <span>{t.whatsappSubmitBtn}</span>
                              </button>

                              <button
                                type="button"
                                onClick={handleEmailSubmit}
                                disabled={isSubmittingEmail}
                                data-testid="quote-email-btn"
                                className="group inline-flex items-center justify-center gap-2.5 border border-anthracite bg-anthracite px-5 py-4 text-sm font-semibold text-plaster transition-colors hover:bg-slate-arch disabled:cursor-not-allowed disabled:opacity-70"
                              >
                                {isSubmittingEmail ? (
                                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-bronze" />
                                ) : (
                                  <Mail className="h-4 w-4 shrink-0 text-bronze" />
                                )}
                                <span>
                                  {isSubmittingEmail
                                    ? t.emailSubmittingBtn
                                    : t.emailSubmitBtn}
                                </span>
                              </button>
                            </div>

                            {/* Lien secondaire direct mailto: inspectable en temps réel */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted">
                              <span>{t.privacyNote}</span>
                              <a
                                href={liveEmailDetails.mailtoUrl}
                                data-testid="quote-mailto-link"
                                className="inline-flex items-center gap-1.5 text-anthracite underline decoration-bronze/70 underline-offset-4 transition-colors hover:text-bronze"
                              >
                                <span>{t.directMailtoLink}</span>
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Message d'erreur de validation */}
                      {stepErrorText && (
                        <div
                          role="alert"
                          className="mt-5 border border-brand-crimson/35 border-l-2 border-l-brand-crimson bg-brand-crimson-soft px-4 py-3 text-xs font-medium text-brand-crimson"
                        >
                          {stepErrorText}
                        </div>
                      )}

                      {/* Barre de navigation Précédent / Suivant */}
                      <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
                        {step > 1 ? (
                          <button
                            type="button"
                            onClick={handleBack}
                            data-testid="quote-prev"
                            className="inline-flex items-center gap-2 border border-hairline px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-anthracite transition-colors hover:border-bronze"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            <span>{t.prevBtn}</span>
                          </button>
                        ) : (
                          <span className="text-xs text-muted">
                            {t.step1FooterHint}
                          </span>
                        )}

                        {step < 4 && (
                          <button
                            type="button"
                            onClick={handleNext}
                            data-testid="quote-next"
                            className="inline-flex items-center gap-2.5 bg-anthracite px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-plaster transition-colors hover:bg-slate-arch"
                          >
                            <span>{t.nextBtn}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-bronze" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default QuoteWizard;
