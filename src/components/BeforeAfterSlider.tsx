"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getBeforeAfterPair, type BeforeAfterPair } from "@/data/projects";
import { getTranslations } from "@/data/translations";

export interface BeforeAfterSliderProps {
  pair?: BeforeAfterPair | null;
}

function clampPosition(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export function BeforeAfterSlider({ pair }: BeforeAfterSliderProps) {
  const { locale } = useLanguage();
  const t = getTranslations(locale).beforeAfter;
  const activePair = pair !== undefined ? pair : getBeforeAfterPair(locale);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const nextPercent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clampPosition(nextPercent));
  }, []);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
      updateFromClientX(event.clientX);
    },
    [updateFromClientX]
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      updateFromClientX(event.clientX);
    },
    [isDragging, updateFromClientX]
  );

  const handlePointerEnd = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      setIsDragging(false);
    },
    []
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const step = event.shiftKey ? 10 : 3;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPosition((prev) => clampPosition(prev - step));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setPosition((prev) => clampPosition(prev + step));
      } else if (event.key === "Home") {
        event.preventDefault();
        setPosition(0);
      } else if (event.key === "End") {
        event.preventDefault();
        setPosition(100);
      }
    },
    []
  );

  const beforeLabel = activePair?.before.label || t.beforeDefault;
  const afterLabel = activePair?.after.label || t.afterDefault;

  return (
    <section
      id="avant-apres"
      className="relative scroll-mt-24 border-t border-hairline bg-plaster py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* En-tête éditorial */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-bronze">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-brand-crimson"
            />
            <span>{t.eyebrow}</span>
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-anthracite sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {t.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Cadre architectural du comparateur */}
        <div className="mx-auto mt-12 max-w-5xl">
          <div className="border border-hairline bg-stone-surface p-2 shadow-[0_24px_64px_-34px_rgba(20,22,25,0.16)] sm:p-3">
            {activePair ? (
              <div
                ref={containerRef}
                role="slider"
                tabIndex={0}
                aria-label={t.sliderAria}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                aria-valuetext={`${Math.round(position)}% ${t.valueTextBefore}, ${Math.round(100 - position)}% ${t.valueTextAfter}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
                onKeyDown={handleKeyDown}
                data-testid="before-after-stage"
                className="group relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden bg-anthracite touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze sm:aspect-[16/9]"
              >
                {/* Couche inférieure : APRÈS */}
                <div className="absolute inset-0">
                  <Image
                    src={activePair.after.path}
                    alt={
                      activePair.after.alt ||
                      `${afterLabel} — SUBLIM' PEINTURE`
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="pointer-events-none select-none object-cover"
                    draggable={false}
                    priority={false}
                  />
                </div>

                {/* Couche supérieure : AVANT (clip-path 60fps sans recalcul de layout) */}
                <div
                  className="absolute inset-0 will-change-[clip-path]"
                  style={{
                    clipPath: `inset(0 ${100 - position}% 0 0)`,
                  }}
                >
                  <Image
                    src={activePair.before.path}
                    alt={
                      activePair.before.alt ||
                      `${beforeLabel} — SUBLIM' PEINTURE`
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className="pointer-events-none select-none object-cover"
                    draggable={false}
                    priority={false}
                  />
                </div>

                {/* Légère vignette périphérique pour la lisibilité des badges */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-anthracite/45 to-transparent"
                />

                {/* Badge éditorial AVANT */}
                <div
                  className={`pointer-events-none absolute left-3 top-3 border border-plaster/25 bg-anthracite/80 px-3 py-1.5 backdrop-blur-sm transition-opacity duration-200 sm:left-5 sm:top-5 ${
                    position < 12 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-plaster">
                    {beforeLabel}
                  </span>
                </div>

                {/* Badge éditorial APRÈS */}
                <div
                  className={`pointer-events-none absolute right-3 top-3 flex items-center gap-2 border border-bronze/60 bg-anthracite/85 px-3 py-1.5 backdrop-blur-sm transition-opacity duration-200 sm:right-5 sm:top-5 ${
                    position > 88 ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand-emerald"
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-plaster">
                    {afterLabel}
                  </span>
                </div>

                {/* Ligne de séparation verticale 1px + poignée circulaire */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 -translate-x-1/2"
                  style={{ left: `${position}%` }}
                >
                  <div className="h-full w-[1.5px] bg-gradient-to-b from-plaster/90 via-bronze to-plaster/90 shadow-[0_0_14px_rgba(20,22,25,0.55)]" />

                  <div
                    className={`absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bronze bg-anthracite/90 text-plaster shadow-[0_8px_24px_rgba(20,22,25,0.45)] backdrop-blur-sm transition-transform duration-150 sm:h-12 sm:w-12 ${
                      isDragging
                        ? "scale-110 border-plaster"
                        : "group-hover:scale-105"
                    }`}
                  >
                    <ChevronsLeftRight className="h-4 w-4 text-bronze sm:h-5 sm:w-5" />
                  </div>
                </div>
              </div>
            ) : (
              /* Placeholder architectural élégant en attendant les visuels de chantier */
              <div
                data-testid="before-after-placeholder"
                className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden border border-hairline bg-plaster px-6 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid grid-cols-2"
                >
                  <div className="border-r border-bronze/40 bg-stone-surface/75" />
                  <div className="bg-plaster" />
                </div>

                <div className="relative z-10 max-w-md border border-hairline bg-plaster/95 px-6 py-7 backdrop-blur-sm">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center border border-bronze/50 bg-stone-surface text-bronze">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                    {t.placeholderEyebrow}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-medium text-anthracite">
                    {t.placeholderTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {t.placeholderBody}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Barre de contrôle accessible (curseur clavier + raccourcis tactiles) */}
          {activePair && (
            <div className="mt-5 space-y-3 border-t border-hairline pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span className="font-medium text-anthracite">
                  {t.locationCaption}
                </span>
                <span>{t.dragHint}</span>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPosition(100)}
                    className={`border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      position >= 90
                        ? "border-bronze bg-anthracite text-plaster"
                        : "border-hairline bg-plaster text-muted hover:border-bronze hover:text-anthracite"
                    }`}
                  >
                    {beforeLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosition(50)}
                    className={`border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      position > 35 && position < 65
                        ? "border-bronze bg-anthracite text-plaster"
                        : "border-hairline bg-plaster text-muted hover:border-bronze hover:text-anthracite"
                    }`}
                  >
                    50 / 50
                  </button>
                  <button
                    type="button"
                    onClick={() => setPosition(0)}
                    className={`border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      position <= 10
                        ? "border-bronze bg-anthracite text-plaster"
                        : "border-hairline bg-plaster text-muted hover:border-bronze hover:text-anthracite"
                    }`}
                  >
                    {afterLabel}
                  </button>
                </div>

                <div className="flex w-full max-w-xs items-center gap-3">
                  <label
                    htmlFor="before-after-range"
                    className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-muted"
                  >
                    {t.cursorLabel}
                  </label>
                  <input
                    id="before-after-range"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={Math.round(position)}
                    onChange={(e) => setPosition(Number(e.target.value))}
                    aria-label={t.rangeAria}
                    data-testid="before-after-range"
                    className="h-1 w-full cursor-pointer appearance-none bg-hairline accent-bronze [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-bronze [&::-moz-range-thumb]:bg-anthracite [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-bronze [&::-webkit-slider-thumb]:bg-anthracite"
                  />
                  <span className="w-9 text-right font-mono text-[11px] tabular-nums text-muted">
                    {Math.round(position)}%
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default BeforeAfterSlider;
