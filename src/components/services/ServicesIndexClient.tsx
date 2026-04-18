"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";
import type { ServiceCardItem } from "@/lib/service-cards";
import { ServiceGlyph } from "@/components/services/ServiceGlyph";
import { ServicesGlassOverlay, type ServicesOverlayState } from "@/components/services/ServicesGlassOverlay";
import { ServicesInlineDetailPanel } from "@/components/services/ServicesInlineDetailPanel";
import { ServicesPlatformSplit } from "@/components/services/ServicesPlatformSplit";
import { ServicesTickerMarquee } from "@/components/services/ServicesTickerMarquee";

export type { ServiceCardItem };

const cardSurface =
  "group/card relative flex aspect-square w-full max-w-full flex-col overflow-hidden rounded-2xl border border-white/[0.22] bg-white/[0.10] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_22px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] " +
  "hover:-translate-y-1 hover:border-white/[0.22] hover:bg-white/[0.13] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_28px_90px_rgba(0,0,0,0.55)] md:rounded-[1.5rem] lg:rounded-[1.65rem]";

function ServiceVisuvateCard({
  item,
  cardHint,
  selected,
  detailPanelVisible,
  onSelect,
}: {
  item: ServiceCardItem;
  cardHint: string;
  selected: boolean;
  detailPanelVisible: boolean;
  onSelect: (item: ServiceCardItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-pressed={selected}
      aria-controls={detailPanelVisible ? "service-detail-panel" : undefined}
      aria-label={`${item.label}. ${cardHint}`}
      className={`${cardSurface} cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35${
        selected
          ? " -translate-y-0.5 border-white/[0.24] bg-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_26px_85px_rgba(0,0,0,0.58)] ring-2 ring-white/25"
          : ""
      }`}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.09] via-transparent to-transparent opacity-80" aria-hidden />

      <div className="relative flex h-full min-h-0 w-full flex-col items-center justify-center gap-3 px-4 py-5 text-center sm:gap-4 sm:px-5 sm:py-6 md:gap-5 md:px-6 md:py-8 lg:px-8 lg:py-10">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.20] bg-white/[0.10] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-colors duration-300 group-hover/card:border-white/[0.22] group-hover/card:bg-white/[0.14] sm:h-14 sm:w-14 md:h-[3.75rem] md:w-[3.75rem] md:rounded-[1.05rem]">
          <ServiceGlyph slug={item.slug} className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10" />
        </div>

        <div className="min-w-0 max-w-[95%]">
          <h2 className="text-balance text-sm font-medium leading-snug tracking-tight text-white sm:text-[0.95rem] md:text-base lg:text-lg">
            {item.label}
          </h2>
          <p className="mt-2 line-clamp-2 text-[10px] leading-relaxed text-white/76 sm:text-[11px] md:mt-2.5 md:text-xs md:text-white/72">
            {item.blurb}
          </p>
        </div>
      </div>
    </button>
  );
}

/** /services index — glass quick views for every interactive block on the page. */
export function ServicesIndexClient({
  locale,
  items,
}: {
  locale: string;
  items: ServiceCardItem[];
}) {
  const t = useTranslations("services");
  const tNav = useTranslations("nav");
  const reduce = useReducedMotion() ?? false;
  const [overlay, setOverlay] = useState<ServicesOverlayState | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const open = (next: ServicesOverlayState) => setOverlay(next);
  const close = () => setOverlay(null);

  const selectService = (item: ServiceCardItem) => {
    setSelectedSlug((prev) => (prev === item.slug ? prev : item.slug));
  };

  const selectedItem = items.find((i) => i.slug === selectedSlug) ?? null;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.06 },
    },
  };

  const itemVar = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: motionTokens.durationCinematic * 0.75, ease: motionTokens.easeLuxury },
    },
  };

  const gridClass =
    "mt-14 grid list-none grid-cols-2 gap-4 sm:gap-5 md:mt-20 md:grid-cols-3 md:gap-6 lg:mt-24 lg:gap-8 xl:gap-10";

  return (
    <div className="relative w-full text-white">
      <motion.header
        className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-14"
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: motionTokens.durationCinematic * 0.7, ease: motionTokens.easeLuxury }}
      >
        <div className="max-w-[36rem] text-left lg:max-w-[42rem]">
          <p className="font-mono text-[10px] tracking-[0.38em] text-white/68">{t("indexKicker")}</p>
          <h1 className="mt-4 text-balance text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-white">
            <span className="sr-only">{t("title")}. </span>
            {t("indexHeadline")}
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85 md:text-base">{t("indexSubhead")}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/76 md:text-[15px]">{t("indexLead")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:justify-end">
          <button
            type="button"
            onClick={() => open({ kind: "contact" })}
            aria-haspopup="dialog"
            className="inline-flex h-12 min-w-[10.5rem] items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-neutral-950 shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition hover:bg-white/95"
          >
            {tNav("startProject")}
          </button>
          <button
            type="button"
            onClick={() => open({ kind: "work" })}
            aria-haspopup="dialog"
            className="inline-flex h-12 min-w-[10.5rem] items-center justify-center rounded-full border border-white/[0.22] bg-white/[0.13] px-8 text-sm font-semibold text-white shadow-[0_10px_36px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-white/[0.26] hover:bg-white/[0.17]"
          >
            {t("indexCtaWork")}
          </button>
        </div>
      </motion.header>

      {reduce ? (
        <ul className={gridClass}>
          {items.map((item) => (
            <li key={item.slug} className="min-w-0 [contain:inline-size]">
              <ServiceVisuvateCard
                item={item}
                cardHint={t("indexCardHint")}
                selected={selectedSlug === item.slug}
                detailPanelVisible={selectedSlug !== null}
                onSelect={selectService}
              />
            </li>
          ))}
        </ul>
      ) : (
        <motion.ul
          className={gridClass}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-70px 0px" }}
        >
          {items.map((item) => (
            <motion.li key={item.slug} variants={itemVar} className="min-w-0 [contain:inline-size]">
              <ServiceVisuvateCard
                item={item}
                cardHint={t("indexCardHint")}
                selected={selectedSlug === item.slug}
                detailPanelVisible={selectedSlug !== null}
                onSelect={selectService}
              />
            </motion.li>
          ))}
        </motion.ul>
      )}

      <ServicesInlineDetailPanel item={selectedItem} />

      <ServicesPlatformSplit onOpenWork={() => open({ kind: "work" })} onOpenPlatform={(name) => open({ kind: "platform", name })} />
      <ServicesTickerMarquee />

      <ServicesGlassOverlay overlay={overlay} locale={locale} onClose={close} />
    </div>
  );
}
