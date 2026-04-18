"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

import { AboutValueCardIcon } from "@/components/about/AboutValueCardIcon";

const ROWS = [1, 2, 3, 4, 5] as const;

export function AboutValuesFiSection() {
  const t = useTranslations("aboutPage");
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="bg-black text-white" aria-labelledby="about-values-fi-heading">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-24 lg:px-12 xl:px-16 2xl:px-20">
        <p className="x-type-caption font-medium !tracking-[0.32em] sm:text-[11px]">{t("valuesKicker")}</p>
        <h2
          id="about-values-fi-heading"
          className="mt-4 max-w-[18ch] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
        >
          {t("valuesTitle")}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <ul className="flex min-w-0 flex-col gap-5">
            {ROWS.map((n, idx) => (
              <motion.li
                key={n}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex gap-5 rounded-[1.35rem] border border-white/12 bg-white/[0.05] p-6 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)] md:gap-6 md:p-8"
              >
                <AboutValueCardIcon variant={n} />
                <div className="min-w-0 flex-1">
                  <span className="inline-flex rounded border border-white/25 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-white/80">
                    {String(n).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight md:text-2xl">{t(`value0${n}Title`)}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/75 md:text-base">{t(`value0${n}Body`)}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="relative hidden min-h-[28rem] lg:block">
            <div className="sticky top-28 flex h-[min(78vh,760px)] flex-col overflow-hidden rounded-[1.35rem] border border-white/14 bg-white/[0.06] shadow-inner">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-90"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(30,27,75,0.5) 0%, rgba(67,56,202,0.3) 40%, rgba(251,191,36,0.22) 100%), url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10" />
              <div className="relative z-[1] mt-auto p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/70">{t("valuesPanelKicker")}</p>
                <p className="mt-2 max-w-[14rem] text-lg font-semibold leading-snug text-white drop-shadow-sm">{t("valuesPanelTitle")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
