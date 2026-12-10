"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  getHoursSummary,
  getWeekendHours,
  siteConfig,
} from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { getServices } from "@/data/services";
import { SITE_LOGO, type SiteVisualAsset } from "@/data/projects";
import {
  buildQuickMailtoUrl,
  buildQuickWhatsAppUrl,
} from "@/lib/contactLinks";
import { LegalModal } from "@/components/LegalModal";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path d="M9.5 9.5c.2 1.2 1.2 2.8 2.4 3.6.7.5 1.4.8 2 .9.3 0 .7-.2.9-.5l.4-.6c.2-.3.5-.4.8-.2l1.2.6c.3.1.4.5.3.8-.3.9-1.1 1.5-2 1.6-1.4.1-3.2-.7-4.8-2.2-1.5-1.5-2.3-3.2-2.2-4.6.1-.9.7-1.7 1.6-2 .3-.1.7 0 .8.3l.6 1.2c.1.3 0 .6-.2.8l-.6.4c-.3.2-.5.5-.2.9Z" />
    </svg>
  );
}

export function Footer() {
  const { locale } = useLanguage();
  const [legalOpen, setLegalOpen] = useState(false);

  const t = getTranslations(locale).footer;
  const services = getServices(locale);
  const hoursSummary = getHoursSummary(locale);
  const weekendHours = getWeekendHours(locale);

  const logoAsset: SiteVisualAsset | null = SITE_LOGO;
  const whatsappUrl = buildQuickWhatsAppUrl(locale);
  const mailtoUrl = buildQuickMailtoUrl(locale);

  const handleSelectServiceFromFooter = (serviceId: string) => {
    window.dispatchEvent(
      new CustomEvent("sublim:select-service", { detail: serviceId })
    );
  };

  return (
    <>
      <footer className="border-t border-hairline-dark bg-anthracite pb-28 pt-16 text-plaster sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <a
                href="#top"
                className="group inline-flex flex-col items-start focus-visible:outline-none"
                aria-label={t.backToTopAria}
              >
                {logoAsset ? (
                  <>
                    <div className="inline-flex items-center border border-bronze/35 bg-[#FAF9F6] px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-colors duration-300 group-hover:border-bronze">
                      <Image
                        src={logoAsset.path}
                        alt={logoAsset.alt || siteConfig.companyName}
                        width={logoAsset.width}
                        height={logoAsset.height}
                        className="h-10 w-auto max-w-[170px] object-contain"
                      />
                    </div>
                    <span className="mt-3 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
                      {siteConfig.companyName} • {t.tagline}
                    </span>
                  </>
                ) : (
                  <div className="inline-flex items-center gap-3.5">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center border border-bronze/65 bg-slate-arch/60 text-plaster">
                      <span className="font-display-serif text-lg font-semibold tracking-[0.06em]">
                        SP
                      </span>
                    </div>
                    <div>
                      <span className="block font-heading text-sm font-semibold uppercase tracking-[0.18em] text-plaster transition-colors group-hover:text-bronze">
                        {siteConfig.companyName}
                      </span>
                      <span className="block text-[10px] uppercase tracking-[0.22em] text-bronze">
                        {t.tagline}
                      </span>
                    </div>
                  </div>
                )}
              </a>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-plaster/70">
                {t.description}
              </p>

              {/* Instagram link */}
              <div className="mt-6">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-hairline-dark bg-plaster/5 px-4 py-2.5 text-xs font-medium text-plaster/90 transition-colors duration-300 hover:border-bronze hover:text-bronze"
                >
                  <InstagramIcon className="h-4 w-4 text-bronze" />
                  <span>{siteConfig.social.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                {t.navHeading}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {t.footerNav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-plaster/75 transition-colors hover:text-bronze"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prestations */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                {t.servicesHeading}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#devis"
                      onClick={() =>
                        handleSelectServiceFromFooter(service.id)
                      }
                      className="text-plaster/75 transition-colors hover:text-bronze"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                {t.contactHeading}
              </h3>

              <ul className="mt-5 space-y-3.5 text-sm">
                <li>
                  <a
                    href={siteConfig.telHref}
                    className="inline-flex items-center gap-3 font-medium text-plaster transition-colors hover:text-bronze"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-bronze"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-3 text-plaster/85 transition-colors hover:text-bronze"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-bronze"
                      aria-hidden="true"
                    />
                    <span className="break-all">{siteConfig.email}</span>
                  </a>
                </li>

                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 font-medium text-[#3AD17E] transition-colors hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                    <span>{t.whatsappDirect}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                </li>

                <li className="flex items-start gap-3 pt-1 text-plaster/70">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  <span className="text-xs leading-relaxed">
                    {siteConfig.address.street}, {siteConfig.address.zone}
                    <br />
                    {siteConfig.address.postalCode} {siteConfig.address.city}
                  </span>
                </li>

                <li className="flex items-start gap-3 text-plaster/70">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  <span className="text-xs leading-relaxed">
                    {hoursSummary}
                    <br />
                    {weekendHours}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline-dark pt-7 text-xs text-plaster/60 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{t.copyright}</span>
              <span aria-hidden="true" className="hidden text-plaster/25 sm:inline">
                |
              </span>
              <span className="text-plaster/45">
                {siteConfig.legalName} • SIREN {siteConfig.legal.siren} •{" "}
                {siteConfig.legal.rcs}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-plaster/80 underline decoration-bronze/60 underline-offset-4 transition-colors hover:text-bronze"
            >
              {t.legalNoticeBtn}
            </button>
          </div>
        </div>
      </footer>

      <LegalModal isOpen={legalOpen} onClose={() => setLegalOpen(false)} />
    </>
  );
}

export default Footer;
