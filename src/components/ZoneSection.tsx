"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Compass,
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

const EMBED_MAP_URL =
  "https://www.google.com/maps?q=281+Route+de+l%27Aigli%C3%A8re,+74370+Argonay,+France&output=embed";

export function ZoneSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).zone;
  const hoursSummary = getHoursSummary(locale);
  const weekendHours = getWeekendHours(locale);

  return (
    <section
      id="zone-intervention"
      className="scroll-mt-24 border-t border-hairline bg-stone-surface py-20 sm:py-24 lg:py-28"
    >
      <span id="zones" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-hairline pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-crimson"
              />
              <span aria-hidden="true" className="h-px w-6 bg-bronze" />
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display-serif text-3xl font-medium leading-[1.1] text-anthracite sm:text-4xl lg:text-[2.85rem]">
              {t.heading}
            </h2>
            <div
              aria-hidden="true"
              className="brand-signature-bar mt-5 h-[2px] w-12"
            />
          </div>

          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: Territories, cities, HQ & contact card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            {/* Departments & City tags */}
            <div className="border border-hairline bg-plaster p-7 sm:p-8">
              <div className="flex items-center gap-2.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-slate-arch">
                <Compass className="h-4 w-4 text-bronze" aria-hidden="true" />
                <span>{t.departmentsTitle}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {t.departments.map((department) => (
                  <span
                    key={department}
                    className="inline-flex items-center gap-2 border border-anthracite/15 bg-anthracite px-3.5 py-1.5 font-heading text-[11px] font-semibold uppercase tracking-[0.12em] text-plaster"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-bronze"
                    />
                    {department}
                  </span>
                ))}
              </div>

              <div className="mt-7 border-t border-hairline pt-6">
                <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {t.citiesTitle}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {siteConfig.serviceAreas.map((city) => (
                    <a
                      key={city}
                      href="#devis"
                      title={`${t.cityQuoteTitlePrefix} ${city}`}
                      className="inline-flex items-center gap-1.5 border border-hairline bg-stone-surface/70 px-3 py-1.5 text-xs font-medium text-anthracite transition-colors duration-200 hover:border-bronze hover:bg-plaster hover:text-bronze"
                    >
                      <MapPin
                        className="h-3 w-3 text-bronze"
                        aria-hidden="true"
                      />
                      <span>{city}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Headquarters, Hours & Phone card */}
            <div className="overflow-hidden border border-anthracite bg-anthracite text-plaster">
              <div aria-hidden="true" className="brand-signature-bar h-[2px] w-full" />
              <div className="p-7 sm:p-8">
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
                {t.hqEyebrow}
              </p>

              <p className="mt-2.5 font-display-serif text-2xl font-medium text-plaster">
                {siteConfig.companyName}
              </p>

              <address className="mt-3 text-sm not-italic leading-relaxed text-plaster/80">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.zone}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city},{" "}
                {siteConfig.address.country}
              </address>

              <div className="mt-6 space-y-3 border-t border-hairline-dark pt-5 text-sm">
                <a
                  href={siteConfig.telHref}
                  className="flex items-center gap-3 font-medium text-plaster transition-colors hover:text-bronze"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>

                <div className="flex items-start gap-3 text-plaster/75">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed sm:text-[13px]">
                    <p>{hoursSummary}</p>
                    <p className="text-plaster/60">{weekendHours}</p>
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-bronze/60 bg-bronze/10 px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-plaster transition-colors duration-300 hover:border-bronze hover:bg-bronze hover:text-anthracite"
              >
                <span>{t.openMapsBtn}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              </div>
            </div>
          </motion.div>

          {/* Right column: Embedded Google Maps iframe */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col border border-hairline bg-plaster p-2 lg:col-span-7"
          >
            <div className="relative h-full min-h-[380px] w-full flex-1 overflow-hidden bg-stone-surface lg:min-h-[500px]">
              <iframe
                src={EMBED_MAP_URL}
                title={t.mapIframeTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0 grayscale-[18%] transition-[filter] duration-500 hover:grayscale-0 lg:min-h-[500px]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-anthracite">
                <MapPin className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                {siteConfig.address.full}
              </span>
              <span className="font-heading text-[10px] uppercase tracking-[0.16em] text-muted">
                {t.mapAccessTag}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ZoneSection;
