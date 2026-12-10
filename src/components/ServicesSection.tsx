"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Check,
  Layers,
  Mail,
  PaintRoller,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TreePine,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import {
  getServices,
  type ServiceIconName,
} from "@/data/services";
import {
  buildServiceMailtoUrl,
  buildServiceWhatsAppUrl,
} from "@/lib/contactLinks";

const ICON_MAP: Record<ServiceIconName, ComponentType<{ className?: string }>> = {
  PaintRoller,
  Building2,
  ShieldCheck,
  Layers,
  TreePine,
  Sparkles,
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

export function ServicesSection() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).services;
  const services = getServices(locale);

  const handleConfigureQuote = (serviceId: string) => {
    window.dispatchEvent(
      new CustomEvent("sublim:select-service", { detail: serviceId })
    );
    const target = document.getElementById("devis");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="prestations"
      className="scroll-mt-24 bg-plaster py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial section header */}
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

        {/* 5-service balanced architectural grid (2 featured + 3 aligned on lg) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] ?? PaintRoller;
            const indexLabel = String(idx + 1).padStart(2, "0");
            const whatsappHref = buildServiceWhatsAppUrl(service.title, locale);
            const mailtoHref = buildServiceMailtoUrl(service.title, locale);

            const colSpanClass =
              idx < 2
                ? "lg:col-span-3"
                : idx === 4
                  ? "md:col-span-2 lg:col-span-2"
                  : "lg:col-span-2";

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between border border-hairline bg-stone-surface/40 p-7 transition-all duration-300 hover:border-bronze/60 hover:bg-plaster hover:shadow-[0_14px_40px_rgba(20,22,25,0.05)] sm:p-8 ${colSpanClass}`}
              >
                <div>
                  {/* Index + icon + badge */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="font-display-serif text-3xl font-medium leading-none text-bronze">
                        {indexLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-6 w-px bg-hairline"
                      />
                      <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {service.badge}
                      </span>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-hairline bg-plaster text-anthracite transition-colors duration-300 group-hover:border-bronze/50 group-hover:text-bronze">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Title & copy */}
                  <h3 className="mt-6 font-heading text-xl font-semibold leading-snug text-anthracite">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>

                  {/* Technical scope bullets */}
                  <ul className="mt-6 space-y-2.5 border-t border-hairline/80 pt-5">
                    {service.technicalScope.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-anthracite/85"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bronze"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                    {t.idealForLabel}{" "}
                    <span className="normal-case tracking-normal text-anthracite/80">
                      {service.idealFor}
                    </span>
                  </p>
                </div>

                {/* Context-aware direct CTAs */}
                <div className="mt-7 border-t border-hairline pt-5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-brand-emerald/40 bg-brand-emerald-soft px-3.5 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.11em] text-whatsapp-hover transition-colors duration-300 hover:border-brand-emerald hover:bg-brand-emerald hover:text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.whatsappBtn}</span>
                    </a>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center justify-center gap-2 border border-hairline bg-plaster px-3.5 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.11em] text-anthracite transition-colors duration-300 hover:border-anthracite hover:bg-anthracite hover:text-plaster"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.emailBtn}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleConfigureQuote(service.id)}
                    className="mt-2.5 flex w-full items-center justify-between border border-transparent bg-stone-surface/85 px-4 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-[0.13em] text-slate-arch transition-all duration-300 hover:border-bronze/40 hover:bg-plaster hover:text-anthracite"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SlidersHorizontal
                        className="h-3.5 w-3.5 text-bronze"
                        aria-hidden="true"
                      />
                      {t.configureQuoteBtn}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-bronze transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
