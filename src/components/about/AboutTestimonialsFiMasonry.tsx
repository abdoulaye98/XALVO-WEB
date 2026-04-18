"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";

const IDS = [1, 2, 3, 4, 5, 6] as const;

function IsoTile({ delay }: { delay: number }) {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div
      className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-white/14 bg-black p-6"
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="opacity-90"
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
          <path d="M36 10 L58 24 L36 38 L14 24Z" fill="white" fillOpacity="0.9" />
          <path d="M14 28 L36 42 L36 62 L14 48Z" fill="white" fillOpacity="0.45" />
          <path d="M36 42 L58 28 L58 48 L36 62Z" fill="white" fillOpacity="0.65" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

function QuoteCard({ id, delay }: { id: (typeof IDS)[number]; delay: number }) {
  const t = useTranslations("aboutPage");
  const reduce = useReducedMotion() ?? false;
  const accent = ["text-violet-400", "text-teal-400", "text-orange-400", "text-rose-400", "text-indigo-400", "text-emerald-400"][
    (id - 1) % 6
  ];
  return (
    <motion.article
      className="flex min-h-[220px] flex-col justify-between rounded-2xl border border-white/14 bg-white/[0.06] p-6 text-white shadow-sm md:min-h-[240px] md:p-8"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <blockquote className="font-serif text-[1.05rem] leading-relaxed text-white/90 md:text-[1.12rem]">
        &ldquo;{t(`t${id}Quote`)}&rdquo;
      </blockquote>
      <footer className="mt-6 border-t border-white/12 pt-4">
        <p className={`text-base font-semibold ${accent}`}>{t(`t${id}Name`)}</p>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-white/65">{t(`t${id}Role`)}</p>
      </footer>
    </motion.article>
  );
}

export function AboutTestimonialsFiMasonry() {
  const t = useTranslations("aboutPage");
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? IDS : ([1, 2, 3, 4] as const);

  return (
    <section className="bg-black text-white" aria-labelledby="about-t-fi-heading">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-24 lg:px-12 xl:px-16 2xl:px-20">
        <div className="max-w-xl">
          <p className="inline-flex rounded-md border border-white/20 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-white/60">
            {t("testimonialsFiKicker")}
          </p>
          <h2 id="about-t-fi-heading" className="mt-5 text-[clamp(1.75rem,3.8vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {t("testimonialsFiTitle")}
          </h2>
        </div>

        <div className="mt-14 grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <IsoTile delay={0} />
          <QuoteCard id={1} delay={0.04} />
          <QuoteCard id={2} delay={0.08} />
          <QuoteCard id={3} delay={0.1} />
          <QuoteCard id={4} delay={0.12} />
          {expanded ? (
            <>
              <QuoteCard id={5} delay={0.06} />
              <QuoteCard id={6} delay={0.08} />
            </>
          ) : null}
          <IsoTile delay={expanded ? 0.1 : 0.06} />
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[16rem] text-2xl font-semibold leading-snug tracking-tight text-white/95 md:max-w-[20rem] md:text-3xl">
            {t("testimonialsFiLoadPrompt")}
          </p>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white text-2xl font-light text-neutral-950 transition hover:bg-neutral-100"
            aria-label={expanded ? t("testimonialsShowLess") : t("testimonialsFiPlusAria")}
          >
            {expanded ? "−" : "+"}
          </button>
        </div>
      </div>
    </section>
  );
}
