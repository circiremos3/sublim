"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, FileText, Lock, ShieldCheck, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LegalModal({ isOpen, onClose }: LegalModalProps) {
  const { locale } = useLanguage();
  const t = getTranslations(locale).legalModal;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#141619]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden border border-hairline bg-plaster text-anthracite shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline bg-stone-surface px-6 py-5 sm:px-8">
              <div>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
                  {t.eyebrow}
                </p>
                <h2
                  id="legal-modal-title"
                  className="mt-1 font-display-serif text-2xl font-medium text-anthracite sm:text-3xl"
                >
                  {t.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeAria}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-plaster text-anthracite transition-colors hover:border-anthracite hover:bg-anthracite hover:text-plaster"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable LCEN / GDPR Content */}
            <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-muted sm:px-8 sm:py-7">
              <div className="space-y-7">
                {/* 1. Publisher */}
                <section aria-labelledby="legal-editeur">
                  <div className="flex items-center gap-2.5 text-anthracite">
                    <Building2
                      className="h-4 w-4 text-bronze"
                      aria-hidden="true"
                    />
                    <h3
                      id="legal-editeur"
                      className="font-heading text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      {t.section1Title}
                    </h3>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 border border-hairline bg-stone-surface/50 p-4 text-[13px] sm:grid-cols-2">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-muted">
                        {t.companyNameLabel}
                      </span>
                      <strong className="font-semibold text-anthracite">
                        {siteConfig.legalName}
                      </strong>
                      <span className="block text-xs text-muted">
                        {t.legalFormValue}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-muted">
                        {t.founderLabel}
                      </span>
                      <strong className="font-semibold text-anthracite">
                        {siteConfig.founder}
                      </strong>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-muted">
                        {t.hqLabel}
                      </span>
                      <strong className="font-semibold text-anthracite">
                        {siteConfig.address.full}, {siteConfig.address.country}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-muted">
                        {t.registrationLabel}
                      </span>
                      <span className="block font-medium text-anthracite">
                        SIREN : {siteConfig.legal.siren}
                      </span>
                      <span className="block font-medium text-anthracite">
                        SIRET : {siteConfig.legal.siret}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-muted">
                        {t.registryActivityLabel}
                      </span>
                      <span className="block font-medium text-anthracite">
                        {siteConfig.legal.rcs}
                      </span>
                      <span className="block font-medium text-anthracite">
                        Code APE : 43.34Z
                      </span>
                      <span className="block text-xs text-muted">
                        {t.vatLabel} : {siteConfig.legal.vatNumber}
                      </span>
                    </div>
                    <div className="border-t border-hairline pt-3 sm:col-span-2">
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-muted">
                        {t.directContactLabel}
                      </span>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-anthracite">
                        <span>
                          {t.phoneLabel}{" "}
                          <a
                            href={siteConfig.telHref}
                            className="font-medium underline decoration-bronze/60 underline-offset-2 hover:text-bronze"
                          >
                            {siteConfig.phoneDisplay}
                          </a>
                        </span>
                        <span aria-hidden="true" className="text-hairline">
                          •
                        </span>
                        <span>
                          {t.landlineLabel}{" "}
                          <a
                            href={siteConfig.landlineHref}
                            className="font-medium underline decoration-bronze/60 underline-offset-2 hover:text-bronze"
                          >
                            {siteConfig.landlineDisplay}
                          </a>
                        </span>
                        <span aria-hidden="true" className="text-hairline">
                          •
                        </span>
                        <span>
                          {t.emailLabel}{" "}
                          <a
                            href={`mailto:${siteConfig.email}`}
                            className="font-medium underline decoration-bronze/60 underline-offset-2 hover:text-bronze"
                          >
                            {siteConfig.email}
                          </a>
                        </span>
                      </p>
                    </div>
                  </div>
                </section>

                {/* 2. Insurance & Decennial Warranty */}
                <section aria-labelledby="legal-assurances">
                  <div className="flex items-center gap-2.5 text-anthracite">
                    <ShieldCheck
                      className="h-4 w-4 text-bronze"
                      aria-hidden="true"
                    />
                    <h3
                      id="legal-assurances"
                      className="font-heading text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      {t.section2Title}
                    </h3>
                  </div>
                  <p className="mt-2.5">{t.section2Body}</p>
                </section>

                {/* 3. Intellectual Property */}
                <section aria-labelledby="legal-ip">
                  <div className="flex items-center gap-2.5 text-anthracite">
                    <FileText
                      className="h-4 w-4 text-bronze"
                      aria-hidden="true"
                    />
                    <h3
                      id="legal-ip"
                      className="font-heading text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      {t.section3Title}
                    </h3>
                  </div>
                  <p className="mt-2.5">{t.section3Body}</p>
                </section>

                {/* 4. GDPR */}
                <section aria-labelledby="legal-rgpd">
                  <div className="flex items-center gap-2.5 text-anthracite">
                    <Lock
                      className="h-4 w-4 text-bronze"
                      aria-hidden="true"
                    />
                    <h3
                      id="legal-rgpd"
                      className="font-heading text-xs font-semibold uppercase tracking-[0.16em]"
                    >
                      {t.section4Title}
                    </h3>
                  </div>
                  <p className="mt-2.5">{t.section4Body1}</p>
                  <p className="mt-2">
                    {t.section4Body2Prefix}{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-medium text-anthracite underline decoration-bronze/60 underline-offset-2 hover:text-bronze"
                    >
                      {siteConfig.email}
                    </a>
                    .
                  </p>
                </section>

                {/* 5. Hosting */}
                <section aria-labelledby="legal-hebergement">
                  <h3
                    id="legal-hebergement"
                    className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-anthracite"
                  >
                    {t.section5Title}
                  </h3>
                  <p className="mt-2">{t.section5Body}</p>
                </section>
              </div>
            </div>

            {/* Footer button */}
            <div className="flex items-center justify-end border-t border-hairline bg-stone-surface px-6 py-4 sm:px-8">
              <button
                type="button"
                onClick={onClose}
                className="border border-anthracite bg-anthracite px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-plaster transition-colors hover:border-bronze hover:bg-bronze"
              >
                {t.closeBtn}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LegalModal;
