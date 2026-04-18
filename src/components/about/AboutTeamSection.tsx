"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const MEMBERS = [1, 2, 3, 4, 5, 6] as const;
const NAME_COLOR = [
  "text-orange-500",
  "text-rose-500",
  "text-emerald-500",
  "text-violet-500",
  "text-amber-500",
  "text-sky-500",
] as const;

export function AboutTeamSection() {
  const t = useTranslations("aboutPage");
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="bg-black text-white" aria-labelledby="about-team-heading">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-24 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,220px)_1fr] lg:gap-16">
          <div>
            <p className="inline-flex max-w-[14rem] rounded-md border border-white/16 bg-white/[0.08] px-3 py-2 font-sans text-[11px] font-medium leading-snug text-white/90 shadow-sm md:text-xs">
              {t("teamLead")}
            </p>
          </div>
          <div>
            <h2 id="about-team-heading" className="sr-only">
              {t("teamSrOnly")}
            </h2>
            <ul className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {MEMBERS.map((n, idx) => (
                <motion.li
                  key={n}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="group"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/14 bg-gradient-to-br from-white/[0.12] to-white/[0.03] shadow-sm transition duration-500 group-hover:border-white/22 group-hover:shadow-md">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/10 to-transparent">
                      <span className="font-display text-4xl font-bold tracking-tight text-white/45 md:text-5xl">
                        {t(`team${n}Initial`)}
                      </span>
                    </div>
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition group-hover:opacity-100"
                      aria-hidden
                    />
                  </div>
                  <p className={`mt-4 text-lg font-bold tracking-tight ${NAME_COLOR[idx]}`}>{t(`team${n}Name`)}</p>
                  <p className="mt-1 text-sm font-medium text-white/72">{t(`team${n}Role`)}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
