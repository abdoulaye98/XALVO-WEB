"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { ServiceGlyph } from "@/components/services/ServiceGlyph";
import { motionTokens } from "@/components/ui/motion";
import type { ServiceCardItem } from "@/lib/service-cards";

const visualTintBySlug: Record<string, string> = {
  "brand-identity": "from-amber-400/20 via-violet-500/12 to-cyan-500/10",
  "graphic-design": "from-fuchsia-400/18 via-rose-500/10 to-transparent",
  "social-media-design": "from-sky-400/18 via-indigo-500/10 to-transparent",
  "web-design": "from-emerald-400/16 via-teal-500/10 to-transparent",
  "ui-ux-design": "from-violet-400/18 via-purple-500/10 to-transparent",
  "plugin-development": "from-orange-400/18 via-amber-500/10 to-transparent",
};

function blurbKeyForSlug(slug: string): string {
  const map: Record<string, string> = {
    "brand-identity": "brandIdentity",
    "graphic-design": "graphicDesign",
    "social-media-design": "socialMediaDesign",
    "web-design": "webDesign",
    "ui-ux-design": "uiUxDesign",
    "plugin-development": "pluginDevelopment",
  };
  return map[slug] ?? slug;
}

type Props = {
  item: ServiceCardItem | null;
};

export function ServicesInlineDetailPanel({ item }: Props) {
  const t = useTranslations("services");
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!item) return;
    const id = window.requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
    return () => window.cancelAnimationFrame(id);
  }, [item?.slug]);

  const noLabel = item ? String(item.index).padStart(2, "0") : "";

  return (
    <div className="relative mt-16 w-full lg:mt-20">
      <AnimatePresence mode="wait" initial={false}>
        {item ? (
          <motion.section
            ref={panelRef}
            key={item.slug}
            id="service-detail-panel"
            role="region"
            aria-labelledby={`service-detail-title-${item.slug}`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: motionTokens.easeLuxury }}
            className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/[0.04] p-6 shadow-[0_40px_120px_-60px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-8 lg:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_-10%,rgba(255,255,255,0.12),transparent_55%)]"
            />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start lg:gap-12">
              <div className="min-w-0 space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.06]">
                    <ServiceGlyph slug={item.slug} className="h-5 w-5 text-white/90" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/45">
                    {t("detailEyebrowLeft")} · {t("detailEyebrowRight", { no: noLabel })}
                  </p>
                </div>
                <h2
                  id={`service-detail-title-${item.slug}`}
                  className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {item.label}
                </h2>
                <p className="max-w-prose text-sm leading-relaxed text-white/70 sm:text-base">{item.blurb}</p>
                <div className="max-w-prose space-y-4 text-sm leading-relaxed text-white/65 sm:text-[15px]">
                  {t(`detailFull.${blurbKeyForSlug(item.slug)}`)
                    .split(/\n\n+/)
                    .map((para) => para.trim())
                    .filter(Boolean)
                    .map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                </div>
              </div>
              <div className="min-w-0">
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/18 bg-gradient-to-br sm:aspect-[16/10] lg:aspect-[5/4] ${
                    visualTintBySlug[item.slug] ?? "from-white/16 to-transparent"
                  }`}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(600px_circle_at_70%_20%,rgba(255,255,255,0.14),transparent_50%)]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
