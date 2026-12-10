"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Clock,
  Paintbrush,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import {
  getAboutVisual,
  getProjects,
  type SiteVisualAsset,
} from "@/data/projects";

const PILLAR_ICONS = [Paintbrush, Sparkles, Clock, ShieldCheck] as const;

export function AboutSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).about;

  const explicitAbout: SiteVisualAsset | null = getAboutVisual(locale);
  const localizedProjects = getProjects(locale);
  const featuredProject =
    localizedProjects.find((p) => p.featured && p.category === "Intérieur") ??
    localizedProjects.find((p) => p.category === "Intérieur") ??
    localizedProjects.find((p) => p.featured) ??
    localizedProjects[0];

  const visualAsset: SiteVisualAsset | null =
    explicitAbout ??
    (featuredProject
      ? {
          path: featuredProject.image,
          width: featuredProject.width,
          height: featuredProject.height,
          alt: `${featuredProject.title} — ${siteConfig.companyName}`,
        }
      : null);

  return (
    <section
      id="a-propos"
      className="scroll-mt-24 border-t border-hairline bg-plaster py-20 sm:py-24 lg:py-28"
    >
      <span id="savoir-faire" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-3.5 -top-3.5 hidden h-full w-full border border-bronze/35 lg:block"
            />

            <div className="relative aspect-[4/5] w-full overflow-hidden border border-hairline bg-anthracite">
              {visualAsset ? (
                <>
                  <Image
                    src={visualAsset.path}
                    alt={visualAsset.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141619]/75 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141619] via-[#20262A] to-[#2C3539] p-10 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-6 border border-plaster/12"
                  />
                  <Award
                    className="h-10 w-10 text-bronze"
                    aria-hidden="true"
                  />
                  <p className="mt-5 font-display-serif text-3xl text-plaster">
                    {t.placeholderSince}
                  </p>
                  <p className="mt-2 font-heading text-xs uppercase tracking-[0.22em] text-plaster/65">
                    {t.placeholderLocation}
                  </p>
                </div>
              )}

              {/* Bottom founder signature plate */}
              <div className="absolute bottom-0 left-0 right-0 border-t border-plaster/15 bg-anthracite/90 px-6 py-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
                      {t.founderCaptionPrefix} {siteConfig.foundedYear}{" "}
                      {t.founderCaptionBy} {siteConfig.founder}
                    </p>
                    <p className="mt-1 font-display-serif text-xl text-plaster">
                      {siteConfig.legalName} — Argonay
                    </p>
                  </div>
                  <div className="hidden shrink-0 border border-bronze/40 px-3 py-1.5 text-center sm:block">
                    <span className="block font-display-serif text-lg leading-none text-bronze">
                      18+
                    </span>
                    <span className="font-heading text-[9px] uppercase tracking-[0.16em] text-plaster/75">
                      {t.yearsUnit}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right editorial narrative + 4 craftsmanship pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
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
              {t.headingBefore}
              <span className="italic text-bronze">{t.headingAccent}</span>
              {t.headingAfter}
            </h2>

            <div
              aria-hidden="true"
              className="brand-signature-bar mt-5 h-[2px] w-12"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base sm:leading-[1.75]">
              <p>
                {t.paragraph1Prefix}
                <strong className="font-semibold text-anthracite">
                  {siteConfig.foundedYear}
                </strong>
                {t.paragraph1Middle}
                <strong className="font-semibold text-anthracite">
                  {siteConfig.founder}
                </strong>
                {t.paragraph1Suffix}
              </p>
              <p>
                {t.paragraph2Prefix}
                <strong className="font-semibold text-anthracite">
                  {t.paragraph2Highlight}
                </strong>
                {t.paragraph2Suffix}
              </p>
            </div>

            {/* 4 Craftsmanship Pillars */}
            <div className="mt-9 grid grid-cols-1 border-l border-t border-hairline sm:grid-cols-2">
              {t.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] ?? Paintbrush;
                return (
                  <div
                    key={pillar.index}
                    className="group border-b border-r border-hairline bg-stone-surface/35 p-6 transition-colors duration-300 hover:bg-stone-surface/75"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display-serif text-xl font-medium ${
                          idx === 3 ? "text-brand-emerald" : "text-bronze"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <Icon
                        className="h-4 w-4 text-slate-arch transition-colors group-hover:text-bronze"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3.5 font-heading text-sm font-semibold uppercase tracking-[0.08em] text-anthracite">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
