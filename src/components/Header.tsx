"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe, Menu, Phone, X } from "lucide-react";
import { getNavigation, siteConfig } from "@/config/siteConfig";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { buildQuickWhatsAppUrl } from "@/lib/contactLinks";
import { SITE_LOGO, type SiteVisualAsset } from "@/data/projects";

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

export function Header() {
  const { locale, setLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = getTranslations(locale).header;
  const navLinks = getNavigation(locale);
  const logoAsset: SiteVisualAsset | null = SITE_LOGO;
  const whatsappUrl = buildQuickWhatsAppUrl(locale);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-hairline bg-[#FAF9F6]/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_30px_rgba(20,22,25,0.06)]" : ""
      }`}
    >
      <div aria-hidden="true" className="brand-signature-bar h-[2px] w-full" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-anthracite focus:px-4 focus:py-2 focus:text-xs focus:font-heading focus:uppercase focus:tracking-widest focus:text-plaster"
      >
        {t.skipToMain}
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-5 xl:px-8">
        {/* Brand mark */}
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none"
          aria-label={t.backToTopAria}
        >
          {logoAsset ? (
            <>
              <span className="sr-only">{siteConfig.companyName}</span>
              <div className="relative flex items-center">
                <Image
                  src={logoAsset.path}
                  alt={logoAsset.alt || siteConfig.companyName}
                  width={logoAsset.width}
                  height={logoAsset.height}
                  priority
                  className="h-9 w-auto max-w-[136px] object-contain sm:h-11 sm:max-w-[168px] lg:h-10 lg:max-w-[140px] xl:h-12 xl:max-w-[180px]"
                />
              </div>
              <span
                aria-hidden="true"
                className="hidden h-7 w-px bg-hairline xl:block"
              />
              <div className="hidden flex-col leading-tight xl:flex">
                <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-anthracite/85">
                  {t.tagline.split("•")[0]?.trim() || "Annecy"}
                </span>
                <span className="mt-0.5 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  {t.tagline.split("•")[1]?.trim() || t.tagline}
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-anthracite bg-anthracite text-plaster transition-colors duration-300 group-hover:border-bronze group-hover:bg-slate-arch sm:h-10 sm:w-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[3px] border border-bronze/45"
                />
                <span className="font-display-serif text-base font-semibold tracking-[0.06em] text-plaster sm:text-lg">
                  SP
                </span>
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-heading text-[12px] font-semibold uppercase tracking-[0.14em] text-anthracite transition-colors group-hover:text-bronze sm:text-sm sm:tracking-[0.18em]">
                  {siteConfig.companyName}
                </span>
                <span className="truncate text-[9px] font-medium uppercase tracking-[0.16em] text-bronze sm:text-[10px] sm:tracking-[0.22em]">
                  {t.tagline}
                </span>
              </div>
            </>
          )}
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label={t.navAria}
          className="hidden items-center gap-3.5 lg:flex xl:gap-7"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative whitespace-nowrap py-2 font-heading text-[11px] font-medium uppercase tracking-[0.08em] text-anthracite/85 transition-colors hover:text-anthracite xl:text-xs xl:tracking-[0.14em]"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bronze transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Right actions: Language switcher + WhatsApp + CTA + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:gap-2.5">
          {/* Desktop / Tablet Quiet Luxury FR | EN Switcher */}
          <div
            role="group"
            aria-label={t.languageToggleAria}
            className="hidden items-center border border-hairline bg-stone-surface/80 p-0.5 sm:inline-flex"
          >
            <Globe
              className="ml-2 mr-1.5 hidden h-3.5 w-3.5 text-bronze xl:block"
              aria-hidden="true"
            />
            <button
              type="button"
              data-testid="lang-toggle-fr"
              aria-pressed={locale === "fr"}
              aria-label={t.switchToFr}
              onClick={() => setLocale("fr")}
              className={`px-1.5 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 xl:px-2 xl:text-[11px] xl:tracking-[0.14em] ${
                locale === "fr"
                  ? "bg-anthracite text-plaster"
                  : "text-anthracite/70 hover:text-anthracite"
              }`}
            >
              FR
            </button>
            <span aria-hidden="true" className="h-3.5 w-px bg-hairline" />
            <button
              type="button"
              data-testid="lang-toggle-en"
              aria-pressed={locale === "en"}
              aria-label={t.switchToEn}
              onClick={() => setLocale("en")}
              className={`px-1.5 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 xl:px-2 xl:text-[11px] xl:tracking-[0.14em] ${
                locale === "en"
                  ? "bg-anthracite text-plaster"
                  : "text-anthracite/70 hover:text-anthracite"
              }`}
            >
              EN
            </button>
          </div>

          {/* Compact Mobile Header FR | EN Switcher (visible < sm) */}
          <div
            role="group"
            aria-label={t.languageToggleAria}
            className="inline-flex items-center border border-hairline bg-stone-surface/85 p-0.5 sm:hidden"
          >
            <button
              type="button"
              data-testid="mobile-lang-toggle-fr"
              aria-pressed={locale === "fr"}
              aria-label={t.switchToFr}
              onClick={() => setLocale("fr")}
              className={`px-1.5 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 ${
                locale === "fr"
                  ? "bg-anthracite text-plaster"
                  : "text-anthracite/70 hover:text-anthracite"
              }`}
            >
              FR
            </button>
            <span aria-hidden="true" className="h-3 w-px bg-hairline" />
            <button
              type="button"
              data-testid="mobile-lang-toggle-en"
              aria-pressed={locale === "en"}
              aria-label={t.switchToEn}
              onClick={() => setLocale("en")}
              className={`px-1.5 py-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 ${
                locale === "en"
                  ? "bg-anthracite text-plaster"
                  : "text-anthracite/70 hover:text-anthracite"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsappAria}
            title={t.whatsappTitle}
            className="inline-flex h-9 w-9 items-center justify-center border border-brand-emerald/35 bg-brand-emerald-soft text-brand-emerald transition-all duration-300 hover:border-brand-emerald hover:bg-brand-emerald hover:text-white xl:h-10 xl:w-10"
          >
            <WhatsAppIcon className="h-4 w-4 xl:h-[18px] xl:w-[18px]" />
          </a>

          <a
            href="#devis"
            className="hidden items-center gap-1.5 whitespace-nowrap border border-anthracite bg-anthracite px-3 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.1em] text-plaster transition-colors duration-300 hover:border-bronze hover:bg-bronze sm:inline-flex xl:gap-2 xl:px-5 xl:text-xs xl:tracking-[0.14em]"
          >
            <span>{t.freeQuote}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.closeMenuAria : t.openMenuAria}
            className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-plaster text-anthracite transition-colors hover:border-anthracite sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hairline bg-plaster lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
              {logoAsset && (
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-hairline pb-4">
                  <Image
                    src={logoAsset.path}
                    alt={logoAsset.alt || siteConfig.companyName}
                    width={logoAsset.width}
                    height={logoAsset.height}
                    className="h-9 w-auto max-w-[144px] object-contain"
                  />
                  <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                    {t.tagline}
                  </span>
                </div>
              )}

              <nav
                aria-label={t.mobileNavAria}
                className="flex flex-col divide-y divide-hairline border-b border-hairline"
              >
                {navLinks.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3.5 font-heading text-sm font-medium uppercase tracking-[0.14em] text-anthracite transition-colors hover:text-bronze"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-display-serif text-base text-bronze">
                        0{idx + 1}
                      </span>
                      {item.label}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-muted"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </nav>

              {/* Drawer Language Switcher */}
              <div className="mt-5 flex items-center justify-between border border-hairline bg-stone-surface/70 px-4 py-2.5">
                <span className="inline-flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                  <Globe className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  {locale === "en" ? "Language" : "Langue"}
                </span>
                <div
                  role="group"
                  aria-label={t.languageToggleAria}
                  className="inline-flex items-center border border-hairline bg-plaster p-0.5"
                >
                  <button
                    type="button"
                    data-testid="drawer-lang-toggle-fr"
                    aria-pressed={locale === "fr"}
                    aria-label={t.switchToFr}
                    onClick={() => setLocale("fr")}
                    className={`px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      locale === "fr"
                        ? "bg-anthracite text-plaster"
                        : "text-anthracite/70 hover:text-anthracite"
                    }`}
                  >
                    FR
                  </button>
                  <button
                    type="button"
                    data-testid="drawer-lang-toggle-en"
                    aria-pressed={locale === "en"}
                    aria-label={t.switchToEn}
                    onClick={() => setLocale("en")}
                    className={`px-3 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                      locale === "en"
                        ? "bg-anthracite text-plaster"
                        : "text-anthracite/70 hover:text-anthracite"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href="#devis"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 bg-anthracite px-5 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.15em] text-plaster transition-colors hover:bg-bronze"
                >
                  <span>{t.freeQuoteExpress}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 bg-whatsapp px-4 py-3 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.whatsappShort}</span>
                  </a>
                  <a
                    href={siteConfig.telHref}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 border border-hairline bg-stone-surface px-4 py-3 font-heading text-xs font-semibold tracking-[0.06em] text-anthracite transition-colors hover:border-anthracite"
                  >
                    <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                    <span>{siteConfig.phoneLocal}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
