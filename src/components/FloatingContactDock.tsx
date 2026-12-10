"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from "lucide-react";
import { getHoursSummary, siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import {
  buildQuickMailtoUrl,
  buildQuickWhatsAppUrl,
} from "@/lib/contactLinks";

export function FloatingContactDock() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).dock;
  const hoursSummary = getHoursSummary(locale);

  const [isOpen, setIsOpen] = useState(false);
  const desktopContainerRef = useRef<HTMLDivElement | null>(null);

  const quickWhatsAppUrl = useMemo(
    () => buildQuickWhatsAppUrl(locale),
    [locale]
  );
  const quickMailtoUrl = useMemo(() => buildQuickMailtoUrl(locale), [locale]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        desktopContainerRef.current &&
        !desktopContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Desktop — Dock flottant architectural en bas à droite */}
      <div
        ref={desktopContainerRef}
        className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex"
        data-testid="floating-contact-desktop"
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="floating-contact-panel"
              role="region"
              aria-label={t.panelAria}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 30,
                mass: 0.8,
              }}
              className="w-[310px] origin-bottom-right overflow-hidden border border-bronze/40 bg-plaster/95 shadow-[0_24px_60px_-20px_rgba(20,22,25,0.32)] backdrop-blur-md"
            >
              <div
                aria-hidden="true"
                className="brand-signature-bar h-[2px] w-full"
              />
              <div className="p-4">
              {/* En-tête */}
              <div className="flex items-start justify-between border-b border-hairline pb-3">
                <div>
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">
                    <span className="h-1.5 w-1.5 rounded-full bg-whatsapp" />
                    <span>{t.quickResponseTag}</span>
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-anthracite">
                    {siteConfig.companyName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {hoursSummary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={t.closeAria}
                  className="flex h-7 w-7 items-center justify-center border border-hairline text-muted transition-colors hover:border-bronze hover:text-anthracite"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* 3 actions rapides */}
              <div className="mt-3 space-y-2">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="dock-whatsapp-link"
                  className="group flex items-center justify-between border border-whatsapp/30 bg-whatsapp/[0.06] px-3.5 py-3 transition-colors hover:border-whatsapp hover:bg-whatsapp hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center bg-whatsapp text-white">
                      <MessageCircle className="h-4 w-4" />
                      <span
                        aria-hidden="true"
                        className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-plaster bg-whatsapp"
                      />
                    </span>
                    <div>
                      <p className="font-heading text-xs font-semibold text-anthracite group-hover:text-white">
                        {t.whatsappTitle}
                      </p>
                      <p className="text-[11px] text-muted group-hover:text-white/85">
                        {t.whatsappSub}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-whatsapp transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </a>

                <a
                  href={quickMailtoUrl}
                  data-testid="dock-email-link"
                  className="group flex items-center justify-between border border-hairline bg-plaster px-3.5 py-3 transition-colors hover:border-bronze hover:bg-stone-surface/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-stone-surface text-bronze transition-colors group-hover:border-bronze group-hover:bg-anthracite">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-heading text-xs font-semibold text-anthracite">
                        {t.emailTitle}
                      </p>
                      <p className="text-[11px] text-muted">
                        {siteConfig.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze" />
                </a>

                <a
                  href={siteConfig.telHref}
                  data-testid="dock-phone-link"
                  className="group flex items-center justify-between border border-hairline bg-plaster px-3.5 py-3 transition-colors hover:border-bronze hover:bg-stone-surface/70"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-stone-surface text-anthracite transition-colors group-hover:border-bronze group-hover:bg-anthracite group-hover:text-plaster">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-heading text-xs font-semibold text-anthracite">
                        {t.callTitle}
                      </p>
                      <p className="text-[11px] font-medium tabular-nums text-muted">
                        {siteConfig.phoneLocal}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze" />
                </a>
              </div>

              {/* Raccourci vers le formulaire */}
              <div className="mt-3 border-t border-hairline pt-2.5 text-center">
                <a
                  href="#devis"
                  onClick={() => setIsOpen(false)}
                  className="text-[11px] font-medium uppercase tracking-[0.14em] text-bronze transition-colors hover:text-anthracite"
                >
                  {t.onlineQuoteShortcut}
                </a>
              </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bouton pilule principal */}
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="floating-contact-panel"
          data-testid="floating-contact-toggle"
          className="group inline-flex items-center gap-3 border border-bronze/50 bg-anthracite px-4 py-3 text-plaster shadow-[0_16px_40px_-14px_rgba(20,22,25,0.5)] transition-colors hover:border-bronze hover:bg-slate-arch"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-whatsapp" />
          </span>

          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em]">
            {isOpen ? (
              <>
                <span>{t.closeBtn}</span>
                <X className="h-3.5 w-3.5 text-bronze" />
              </>
            ) : (
              <>
                <MessageCircle className="h-3.5 w-3.5 text-whatsapp" />
                <span>{t.quickContactBtn}</span>
              </>
            )}
          </span>
        </motion.button>
      </div>

      {/* Mobile — Barre d'action ergonomique fixe en bas d'écran */}
      <nav
        aria-label={t.mobileNavAria}
        data-testid="floating-contact-mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-plaster/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_28px_-14px_rgba(20,22,25,0.2)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-3 divide-x divide-hairline">
          <a
            href={siteConfig.telHref}
            className="flex min-h-[58px] flex-col items-center justify-center gap-1 px-2 py-2 text-anthracite transition-colors active:bg-stone-surface"
          >
            <Phone className="h-4 w-4 text-bronze" />
            <span className="text-[11px] font-semibold tracking-wide">
              {t.mobileCall}
            </span>
          </a>

          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[58px] flex-col items-center justify-center gap-1 bg-whatsapp px-2 py-2 text-white transition-colors hover:bg-whatsapp-hover active:bg-whatsapp-hover"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="text-[11px] font-semibold tracking-wide">
              {t.mobileWhatsApp}
            </span>
          </a>

          <a
            href={quickMailtoUrl}
            className="flex min-h-[58px] flex-col items-center justify-center gap-1 px-2 py-2 text-anthracite transition-colors active:bg-stone-surface"
          >
            <Mail className="h-4 w-4 text-bronze" />
            <span className="text-[11px] font-semibold tracking-wide">
              {t.mobileEmail}
            </span>
          </a>
        </div>
      </nav>
    </>
  );
}

export default FloatingContactDock;
