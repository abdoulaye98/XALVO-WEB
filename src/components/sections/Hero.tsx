"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { motionTokens } from "@/components/ui/motion";

export function Hero() {
  const tHome = useTranslations("home");
  const tGlobal = useTranslations("global");
  const locale = useLocale();
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black">
      {!reduce ? (
        <div aria-hidden className="absolute inset-0">
          <video
            className="h-full w-full object-cover opacity-[0.68]"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/showreel/frame-01.svg"
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_22%_18%,rgba(255,92,38,0.11),transparent_52%),radial-gradient(ellipse_70%_50%_at_78%_22%,rgba(45,212,191,0.09),transparent_50%),linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.88)_55%,rgba(0,0,0,0.97))]" />
        </div>
      ) : (
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,rgba(255,92,38,0.1),transparent_55%),radial-gradient(ellipse_at_75%_30%,rgba(45,212,191,0.08),transparent_52%),linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,1))]" />
        </div>
      )}

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-24 pt-[max(5.25rem,10vh)] md:px-6 md:pb-28 md:pt-[max(6rem,12vh)] lg:px-8 lg:pb-32">
        <div className="mb-7 font-mono text-xs uppercase leading-relaxed tracking-[0.24em] text-white/48 md:mb-8 md:tracking-[0.26em]">
          {tGlobal("basedLine")}
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: 0.02 },
            },
          }}
        >
          <div className="max-w-[52rem]">
            <motion.h1
              className="text-balance text-[clamp(2.4rem,5.6vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white"
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
            >
              <span className="block">{tHome("heroHeadlineLine1")}</span>
              <span className="mt-1.5 block md:mt-2">
                <span>{tHome("heroHeadlineLine2")}</span>{" "}
                <span className="x-hero-accent-word">{tHome("heroHeadlineAccent")}</span>
              </span>
            </motion.h1>

            <motion.p
              className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-white/72 md:mt-8 md:text-lg md:leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
            >
              {tHome("heroSub")}
            </motion.p>

            <motion.div
              className="mt-9 sm:mt-10"
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
            >
              <Link
                href={`/${locale}/contact`}
                className="x-cta-hot inline-flex h-[3.15rem] shrink-0 items-center justify-center rounded-full px-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition md:h-[3.25rem] md:px-10 md:text-[12px]"
              >
                {tHome("ctaPrimary")}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
