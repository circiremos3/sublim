"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getHoursSummary, siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { buildQuickWhatsAppUrl } from "@/lib/contactLinks";
import {
  getHeroVisual,
  getProjects,
  type SiteVisualAsset,
} from "@/data/projects";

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

const META_ICONS = [CheckCircle2, ShieldCheck, MapPin] as const;

export function HeroSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).hero;
  const hoursSummary = getHoursSummary(locale);

  const explicitHero: SiteVisualAsset | null = getHeroVisual(locale);
  const fallbackProject = getProjects(locale)[0];
  const visualAsset: SiteVisualAsset | null =
    explicitHero ??
    (fallbackProject
      ? {
          path: fallbackProject.image,
          width: fallbackProject.width,
          height: fallbackProject.height,
          alt: `${fallbackProject.title} — ${fallbackProject.location}`,
        }
      : null);

  const whatsappUrl = buildQuickWhatsAppUrl(locale);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-plaster pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle architectural vertical hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-7xl border-x border-hairline/55"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Editorial typography column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            {/* Eyebrow badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 border border-hairline bg-stone-surface/75 px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-crimson"
              />
              <span aria-hidden="true" className="h-px w-5 bg-bronze" />
              <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-arch sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            {/* Main H1 */}
            <h1 className="font-display-serif text-[2.6rem] font-medium leading-[1.06] tracking-[-0.02em] text-anthracite sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem]">
              {t.h1Before}
              <span className="italic text-bronze">{t.h1Accent}</span>
              {t.h1After}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg sm:leading-[1.7]">
              {t.subtitle}
            </p>

            {/* Dual CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#devis"
                className="group inline-flex items-center justify-center gap-3 border border-anthracite bg-anthracite px-7 py-4 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-plaster transition-all duration-300 hover:border-bronze hover:bg-bronze sm:w-auto"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-whatsapp bg-whatsapp px-6 py-4 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:border-whatsapp-hover hover:bg-whatsapp-hover sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.secondaryCta}</span>
              </a>
            </div>

            {/* Direct line nudge */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              <a
                href={siteConfig.telHref}
                className="inline-flex items-center gap-2 font-medium text-anthracite transition-colors hover:text-bronze"
              >
                <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                <span>
                  {t.directCallLabel} {siteConfig.phoneDisplay}
                </span>
              </a>
              <span aria-hidden="true" className="hidden text-hairline sm:inline">
                |
              </span>
              <span>{hoursSummary}</span>
            </div>

            {/* Architectural metadata strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-hairline pt-7 sm:grid-cols-3 sm:gap-6">
              {t.metaBadges.map((item, idx) => {
                const Icon = META_ICONS[idx] ?? CheckCircle2;
                return (
                  <div key={item.label} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-hairline bg-stone-surface text-bronze">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-xs font-semibold uppercase tracking-[0.08em] text-anthracite">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Architectural framed visual column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Offset bronze architectural frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3.5 -right-3.5 hidden h-full w-full border border-bronze/40 lg:block"
            />

            <div className="relative aspect-[4/4.6] w-full overflow-hidden border border-hairline bg-anthracite sm:aspect-[16/10] lg:aspect-[4/5]">
              {visualAsset ? (
                <>
                  <Image
                    src={visualAsset.path}
                    alt={visualAsset.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141619]/75 via-[#141619]/15 to-transparent"
                  />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141619] via-[#1E2327] to-[#2C3539] p-10 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 border border-plaster/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-6 left-1/2 w-px bg-plaster/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-plaster/10"
                  />

                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex h-20 w-20 items-center justify-center border border-bronze/60 bg-anthracite/80">
                      <span className="font-display-serif text-3xl tracking-[0.08em] text-plaster">
                        SP
                      </span>
                    </div>
                    <p className="mt-6 font-heading text-xs font-semibold uppercase tracking-[0.28em] text-bronze">
                      {siteConfig.companyName}
                    </p>
                    <p className="mt-2 font-display-serif text-2xl italic text-plaster/90">
                      {t.placeholderSubtitle}
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.16em] text-plaster/60">
                      {t.placeholderLocation}
                    </p>
                  </div>
                </div>
              )}

              {/* Top-left subtle architectural tag */}
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 border border-plaster/20 bg-anthracite/75 px-3 py-1.5 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-crimson"
                />
                <span className="font-heading text-[10px] font-medium uppercase tracking-[0.2em] text-plaster/90">
                  {t.imageTopBadge}
                </span>
              </div>

              {/* Bottom editorial architectural caption plate */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 border-t border-plaster/15 bg-anthracite/85 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">
                    {t.imageCaptionEyebrow}
                  </p>
                  <p className="mt-1 font-display-serif text-lg text-plaster sm:text-xl">
                    {t.imageCaptionTitle}
                  </p>
                </div>
                <span className="hidden shrink-0 border border-bronze/40 px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.16em] text-plaster/85 sm:inline-block">
                  74 • 73 • 01
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
