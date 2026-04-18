"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

export function ExpertiseSplitScroll() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.expertiseSplit");
  const ref = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });

  const mediaOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const mediaX = useTransform(scrollYProgress, [0, 0.35], [reduce ? 0 : 26, 0]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.75], [reduce ? 1 : 1.03, 1]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 10, reduce ? 0 : -10]);

  // Mask reveal (clip-path) — feels premium and avoids layout shift.
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    [
      "inset(0% 18% 0% 0% round 24px)",
      "inset(0% 0% 0% 0% round 24px)",
      "inset(0% 0% 0% 0% round 24px)",
    ]
  );

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="text-xs tracking-[0.26em] uppercase text-white/76">{t("eyebrow")}</div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-xl text-white/85">{t("body")}</p>
        </div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, x: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
          className="relative"
        >
          <motion.div
            className="relative overflow-hidden rounded-[var(--x-r-lg)] bg-black/40"
            style={{
              opacity: mediaOpacity,
              x: mediaX,
              y: mediaY,
              scale: mediaScale,
              clipPath: reduce ? undefined : clipPath,
              boxShadow: "var(--x-shadow-sm)",
            }}
          >
            <div className="relative aspect-[16/10]">
              {/* Plug in your own media later (video or image). */}
              <Image
                src="/showreel/frame-02.svg"
                alt={t("mediaAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(124,58,237,0.18),transparent_55%),linear-gradient(to_bottom,rgba(0,0,0,0.0),rgba(0,0,0,0.55))]" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

