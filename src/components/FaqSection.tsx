"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { FAQ_ITEMS, getFaqItems } from "@/data/faq";
import { buildQuickWhatsAppUrl } from "@/lib/contactLinks";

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

export function FaqSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).faq;
  const faqItems = getFaqItems(locale);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const whatsappUrl = buildQuickWhatsAppUrl(locale);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-hairline bg-plaster py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-28">
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-bronze" />
                <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">
                  {t.eyebrow}
                </span>
              </div>

              <h2 className="font-display-serif text-3xl font-medium leading-[1.1] text-anthracite sm:text-4xl">
                {t.heading}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                {t.subtitle}
              </p>

              {/* Direct prompt box */}
              <div className="mt-8 border border-hairline bg-stone-surface/75 p-6">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-anthracite">
                  {t.ctaTitle}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {t.ctaBody}
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href="#devis"
                    className="inline-flex items-center justify-center gap-2 border border-anthracite bg-anthracite px-4 py-3 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-plaster transition-colors hover:border-bronze hover:bg-bronze"
                  >
                    <span>{t.ctaQuoteBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-whatsapp bg-whatsapp px-4 py-3 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-whatsapp-hover hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.ctaWhatsAppBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Quiet Luxury Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-8"
          >
            <div className="divide-y divide-hairline border-y border-hairline">
              {faqItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const indexLabel = String(idx + 1).padStart(2, "0");
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id} className="bg-plaster">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex w-full items-start justify-between gap-4 py-6 text-left transition-colors sm:py-7"
                      >
                        <div className="flex items-start gap-4 sm:gap-6">
                          <span
                            className={`mt-0.5 font-display-serif text-xl font-medium transition-colors ${
                              isOpen
                                ? "text-bronze"
                                : "text-muted/70 group-hover:text-bronze"
                            }`}
                          >
                            {indexLabel}
                          </span>
                          <div>
                            <span className="block font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze">
                              {item.category}
                            </span>
                            <span className="mt-1.5 block font-heading text-base font-semibold leading-snug text-anthracite transition-colors group-hover:text-bronze sm:text-lg">
                              {item.question}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300 ${
                            isOpen
                              ? "border-bronze bg-bronze text-plaster"
                              : "border-hairline bg-stone-surface/50 text-anthracite group-hover:border-bronze"
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-7 pl-9 pr-4 text-sm leading-relaxed text-muted sm:pl-12 sm:pr-10 sm:text-[15px] sm:leading-[1.75]">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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

export default FaqSection;
