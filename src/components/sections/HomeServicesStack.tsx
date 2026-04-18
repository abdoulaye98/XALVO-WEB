"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";
import type { ServiceCardItem } from "@/lib/service-cards";

const cardSurface =
  "rounded-[1.75rem] bg-white/[0.10] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.60)] backdrop-blur-xl md:rounded-[2rem] md:p-12 md:px-14";

/**
 * Sticky stacking cards (scroll: each full-viewport segment; next card slides over the last).
 */
export function HomeServicesStack({
  locale,
  items,
}: {
  locale: string;
  items: ServiceCardItem[];
}) {
  const t = useTranslations("home.servicesStack");
  const ts = useTranslations("services");
  const reduce = useReducedMotion() ?? false;

  return (
    <section id="services" className="relative scroll-mt-[var(--header-h,4rem)] bg-transparent">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[8%] mx-auto h-[min(90vw,520px)] w-[min(90vw,520px)] rounded-[45%] bg-[radial-gradient(ellipse_at_40%_35%,rgba(120,80,200,0.14),rgba(34,180,220,0.08)_45%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-6 pt-16 text-center md:pb-10 md:pt-20">
        <p className="font-mono text-[10px] tracking-[0.4em] text-white/62">{t("kicker")}</p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/76 md:text-lg">
          {t("lead")}
        </p>
      </div>

      <div className="relative z-10">
        {items.map((item, stackIndex) => {
          const no = String(item.index).padStart(2, "0");

          return (
            <div key={item.slug}>
              <div className="relative h-[118vh] min-h-[720px] md:h-[125vh]">
                <div
                  className="sticky top-0 flex min-h-svh w-full items-center justify-center px-4 py-10 md:py-14"
                  style={{ zIndex: 10 + stackIndex }}
                >
                  <motion.article
                    className={`relative w-full max-w-5xl ${cardSurface}`}
                    initial={reduce ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
                  >
                    <div className="flex items-start justify-between gap-4 font-mono text-[10px] tracking-[0.38em] text-white/62">
                      <span>{ts("detailEyebrowLeft")}</span>
                      <span>{ts("detailEyebrowRight", { no })}</span>
                    </div>

                    <h2 className="mt-8 text-left text-[clamp(1.85rem,5vw,3.25rem)] font-semibold leading-[1.08] tracking-tight text-white md:mt-10">
                      {item.label}
                    </h2>
                    <p className="mt-5 max-w-2xl text-left text-base leading-relaxed text-white/72 md:text-lg">
                      {item.blurb}
                    </p>

                    <div className="mt-10 md:mt-12">
                      <Link
                        href={`/${locale}/services/${item.slug}`}
                        className="group inline-flex items-center gap-2 text-base font-medium text-white/90 transition hover:text-white"
                      >
                        {item.label}
                        <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    </div>
                  </motion.article>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
