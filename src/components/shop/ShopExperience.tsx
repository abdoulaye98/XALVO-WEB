"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";

import { ShopHeroVisual } from "@/components/shop/ShopHeroVisual";

const PRODUCTS = [
  { slug: "grid-ritual", bg: "from-slate-600 via-slate-500 to-slate-700", labelKey: "p1Label" as const },
  { slug: "brief-to-board", bg: "from-zinc-500 via-neutral-400 to-zinc-600", labelKey: "p2Label" as const },
  { slug: "launch-season-kit", bg: "from-violet-400 via-indigo-400 to-violet-600", labelKey: "p3Label" as const },
] as const;

export function ShopExperience() {
  const t = useTranslations("shopPage");
  const locale = useLocale();
  const reduce = useReducedMotion() ?? false;

  const base = useMemo(() => `/${locale}`, [locale]);

  return (
    <section className="relative w-full min-h-[calc(100svh-4.5rem)] overflow-x-clip bg-black pb-16 pt-6 text-white md:min-h-[calc(100svh-5rem)] md:pb-24 md:pt-10">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(70vh,640px)] bg-[radial-gradient(ellipse_80%_50%_at_50%_-5%,rgba(255,255,255,0.06),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 to-transparent"
        aria-hidden
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.08), transparent 45%), radial-gradient(circle at 80% 20%, rgba(255,181,71,0.06), transparent 40%)",
        }}
      />

      <motion.div
        className="relative mx-auto flex w-full max-w-[min(100rem,calc(100vw-1.5rem))] flex-col px-4 sm:px-6 lg:px-10 xl:px-14"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative w-full overflow-hidden border border-white/[0.14] bg-black/30">
          <ShopHeroVisual kicker={t("heroKicker")} title={t("heroTitle")} subtitle={t("heroSub")} />
        </div>

        <div id="catalog" className="mt-6 space-y-4 md:mt-8 md:space-y-5">
          <p className="x-type-caption font-medium !tracking-[0.28em]">{t("catalogKicker")}</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:gap-6">
            {PRODUCTS.map((p) => (
              <Link
                key={p.slug}
                href={`${base}/shop/${p.slug}`}
                className="group relative min-h-[clamp(220px,28svh,440px)] overflow-hidden rounded-xl border border-white/[0.14] bg-black shadow-inner transition hover:border-[#d4ff00]/50 xl:min-h-[clamp(260px,32svh,520px)]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${p.bg} opacity-90 transition duration-500 group-hover:opacity-100`} />
                <div className="absolute inset-x-0 bottom-0 translate-y-1 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 opacity-95 transition duration-300 group-hover:translate-y-0 md:p-5">
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-sm font-semibold uppercase tracking-wide text-white drop-shadow-sm md:text-base">
                      {t(p.labelKey)}
                    </span>
                    <span
                      className="mb-0.5 inline-block text-white/0 transition group-hover:text-[#d4ff00]"
                      aria-hidden
                    >
                      ↗
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-xl ring-0 ring-[#d4ff00]/0 transition duration-300 group-hover:ring-2 group-hover:ring-[#d4ff00]/35" />
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
