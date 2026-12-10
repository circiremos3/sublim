"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";

export function TrustMetricsBar() {
  const { locale } = useLanguage();
  const t = getTranslations(locale).trustMetrics;

  return (
    <section
      aria-label={t.sectionAria}
      className="border-y border-hairline bg-stone-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 border-l border-hairline sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((metric, idx) => {
            const indexColorClass =
              idx === 0
                ? "text-brand-crimson"
                : idx === 3
                  ? "text-brand-emerald"
                  : "text-bronze";
            const ruleHoverClass =
              idx === 0
                ? "group-hover:bg-brand-crimson"
                : idx === 3
                  ? "group-hover:bg-brand-emerald"
                  : "group-hover:bg-bronze";

            return (
              <motion.div
                key={metric.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col justify-between border-b border-r border-hairline px-6 py-7 transition-colors duration-300 hover:bg-plaster/70 sm:px-7 sm:py-8 lg:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display-serif text-lg font-medium ${indexColorClass}`}
                  >
                    {metric.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px w-8 bg-hairline transition-all duration-300 group-hover:w-12 ${ruleHoverClass}`}
                  />
                </div>

                <div className="mt-5">
                  <p className="font-display-serif text-2xl font-medium leading-snug text-anthracite xl:text-[1.6rem]">
                    {metric.headline}
                  </p>
                  <p className="mt-2 font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {metric.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TrustMetricsBar;
