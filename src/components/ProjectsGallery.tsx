"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import {
  getCategoryLabel,
  getProjects,
  type ProjectCategory,
  type ProjectFilterCategory,
} from "@/data/projects";
import { getServiceLabelById } from "@/data/services";
import {
  buildQuickWhatsAppUrl,
  buildServiceWhatsAppUrl,
} from "@/lib/contactLinks";

const CORE_FILTER_TABS: ProjectFilterCategory[] = [
  "Tous",
  "Intérieur",
  "Façade & Extérieur",
  "Parquet",
  "I.T.E.",
];

const CATEGORY_TO_SERVICE_ID: Record<ProjectCategory, string> = {
  Intérieur: "peinture-interieure",
  "Façade & Extérieur": "peinture-exterieure-facade",
  Parquet: "pose-de-parquet",
  "I.T.E.": "isolation-thermique-exterieure",
  "Lasure & Boiseries": "lasure-boiseries",
};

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

export function ProjectsGallery() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).gallery;
  const projects = useMemo(() => getProjects(locale), [locale]);

  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>("Tous");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableTabs = useMemo<ProjectFilterCategory[]>(() => {
    const hasLasure = projects.some(
      (project) => project.category === "Lasure & Boiseries"
    );
    return hasLasure
      ? [...CORE_FILTER_TABS, "Lasure & Boiseries"]
      : CORE_FILTER_TABS;
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Tous: projects.length };
    for (const project of projects) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "Tous") {
      return projects;
    }
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  const activeProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleCategoryChange = (category: ProjectFilterCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const handleSelectSimilarInWizard = (category: ProjectCategory) => {
    const serviceId = CATEGORY_TO_SERVICE_ID[category] ?? category;
    closeLightbox();
    window.dispatchEvent(
      new CustomEvent("sublim:select-service", { detail: serviceId })
    );
    const target = document.getElementById("devis");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const buildSimilarWhatsAppHref = (category: ProjectCategory, title: string) => {
    const serviceId = CATEGORY_TO_SERVICE_ID[category] ?? category;
    const localizedService = getServiceLabelById(serviceId, locale);
    const phrase =
      locale === "en"
        ? `${localizedService} (similar to "${title}")`
        : `${localizedService} (similaire à « ${title} »)`;
    return buildServiceWhatsAppUrl(phrase, locale);
  };

  return (
    <section
      id="realisations"
      className="scroll-mt-24 border-t border-hairline bg-stone-surface/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-emerald"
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

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.tablistAria}
          className="mt-10 flex flex-wrap items-center gap-2 border-y border-hairline py-4"
        >
          {availableTabs.map((category) => {
            const isActive = activeCategory === category;
            const count = categoryCounts[category] ?? 0;
            const displayLabel = getCategoryLabel(category, locale);

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`inline-flex items-center gap-2 border px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                  isActive
                    ? "border-anthracite bg-anthracite text-plaster"
                    : "border-hairline bg-plaster text-anthracite/80 hover:border-bronze hover:text-anthracite"
                }`}
              >
                <span>{displayLabel}</span>
                {projects.length > 0 && (
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-bronze" : "text-muted"
                    }`}
                  >
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const categoryDisplay = getCategoryLabel(project.category, locale);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${t.openProjectAriaPrefix} ${project.title} (${project.location})`}
                    className="group block w-full overflow-hidden border border-hairline bg-plaster text-left transition-all duration-300 hover:border-bronze/75 hover:shadow-[0_14px_38px_rgba(20,22,25,0.08)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-surface">
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${project.location}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Subtle hover veil */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-anthracite/0 transition-colors duration-300 group-hover:bg-anthracite/25"
                      />

                      {/* Category badge */}
                      <span className="absolute left-3.5 top-3.5 border border-hairline/80 bg-plaster/90 px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.16em] text-anthracite backdrop-blur-sm">
                        {categoryDisplay}
                      </span>

                      {/* Expand icon */}
                      <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center border border-plaster/30 bg-anthracite/75 text-plaster opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Editorial caption plate */}
                    <div className="flex flex-col gap-1.5 border-t border-hairline px-5 py-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-sm font-semibold text-anthracite transition-colors group-hover:text-bronze sm:text-[15px]">
                          {project.title}
                        </h3>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-bronze"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin
                            className="h-3 w-3 text-bronze"
                            aria-hidden="true"
                          />
                          {project.location}
                        </span>
                        {project.surface && (
                          <>
                            <span aria-hidden="true" className="text-hairline">
                              •
                            </span>
                            <span>{project.surface}</span>
                          </>
                        )}
                        {project.year && (
                          <>
                            <span aria-hidden="true" className="text-hairline">
                              •
                            </span>
                            <span>{project.year}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 border border-hairline bg-plaster p-10 text-center sm:p-14">
            <p className="font-display-serif text-2xl text-anthracite">
              {projects.length === 0
                ? t.emptySyncTitle
                : `${t.emptyCategoryPrefix}${getCategoryLabel(activeCategory, locale)}${t.emptyCategorySuffix}`}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted">
              {projects.length === 0 ? t.emptySyncBody : t.emptyCategoryBody}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {projects.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("Tous")}
                  className="border border-anthracite bg-anthracite px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-plaster transition-colors hover:border-bronze hover:bg-bronze"
                >
                  {t.showAllBtn}
                </button>
              )}
              <a
                href={buildQuickWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-whatsapp bg-whatsapp px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.askReferencesBtn}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeProject && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${t.lightboxPreviewPrefix} ${activeProject.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#141619]/95 p-3 backdrop-blur-md sm:p-6 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-hairline-dark bg-anthracite text-plaster shadow-2xl"
            >
              {/* Top Lightbox bar */}
              <div className="flex items-center justify-between border-b border-hairline-dark px-4 py-3.5 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="border border-bronze/50 bg-bronze/15 px-2.5 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                    {getCategoryLabel(activeProject.category, locale)}
                  </span>
                  <span className="font-heading text-xs tracking-[0.16em] text-plaster/65">
                    {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label={t.closeLightboxAria}
                  className="inline-flex h-9 w-9 items-center justify-center border border-hairline-dark text-plaster/80 transition-colors hover:border-bronze hover:text-plaster"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Image stage */}
              <div className="relative min-h-[42vh] flex-1 bg-[#0E1012] sm:min-h-[54vh]">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} — ${activeProject.location}`}
                  fill
                  sizes="92vw"
                  priority
                  className="object-contain p-2 sm:p-5"
                />

                {filteredProjects.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label={t.prevProjectAria}
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-hairline-dark bg-anthracite/80 text-plaster backdrop-blur-sm transition-colors hover:border-bronze hover:bg-bronze sm:left-5"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={t.nextProjectAria}
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-hairline-dark bg-anthracite/80 text-plaster backdrop-blur-sm transition-colors hover:border-bronze hover:bg-bronze sm:right-5"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom editorial caption & WhatsApp CTA */}
              <div className="flex flex-col justify-between gap-5 border-t border-hairline-dark bg-anthracite px-5 py-5 sm:px-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-bronze">
                    <span className="inline-flex items-center gap-1.5 font-heading uppercase tracking-[0.14em]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeProject.location}
                    </span>
                    {activeProject.surface && (
                      <span className="text-plaster/55">
                        • {activeProject.surface}
                      </span>
                    )}
                    {activeProject.year && (
                      <span className="text-plaster/55">
                        • {activeProject.year}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display-serif text-2xl font-medium text-plaster sm:text-[1.7rem]">
                    {activeProject.title}
                  </h3>

                  {activeProject.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-plaster/75">
                      {activeProject.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center lg:shrink-0">
                  <a
                    href={buildSimilarWhatsAppHref(
                      activeProject.category,
                      activeProject.title
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-whatsapp bg-whatsapp px-5 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-whatsapp-hover hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{t.similarWhatsAppBtn}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectSimilarInWizard(activeProject.category)
                    }
                    className="inline-flex items-center justify-center gap-2 border border-hairline-dark px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-plaster/90 transition-colors hover:border-bronze hover:text-bronze"
                  >
                    <span>{t.onlineQuoteBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ProjectsGallery;
