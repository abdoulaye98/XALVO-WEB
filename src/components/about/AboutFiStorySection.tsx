"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const BODY = ["body1", "body2", "body3", "body4"] as const;
const STORY = ["storyLine1", "storyLine2", "storyLine3"] as const;

/** Two-column narrative — FI scroll story frame. */
export function AboutFiStorySection() {
  const t = useTranslations("aboutPage");
  const reduce = useReducedMotion() ?? false;

  return (
    <section className="bg-black text-white" aria-labelledby="about-story-heading">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <h2 id="about-story-heading" className="sr-only">
              {t("storySrOnly")}
            </h2>
            {STORY.map((key, i) => (
              <motion.p
                key={key}
                className="text-[clamp(1.35rem,2.8vw,2rem)] font-bold leading-[1.15] tracking-[-0.03em] text-white"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                {t(key)}
              </motion.p>
            ))}
          </div>
          <div className="min-w-0 border-t border-white/12 pt-10 lg:col-span-5 lg:col-start-8 lg:border-t-0 lg:pt-0">
            <div className="mx-auto max-w-[600px] space-y-6 text-[1.0625rem] leading-[1.65] text-white/78 sm:text-[1.125rem] lg:mx-0">
              {BODY.map((key, i) => (
                <motion.p
                  key={key}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.08 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  {t(key)}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
