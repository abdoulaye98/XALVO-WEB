"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

export function TrustedBuildSection() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.trusted");
  const [idx, setIdx] = useState(0);

  const logos = useMemo(
    () => [
      "Legrello",
      "THE NETWORK",
      "Clarity",
      "Lummi",
      "Folio",
      "AstroPay",
      "swim",
      "Bloom",
    ],
    []
  );

  const words = useMemo(() => [t("word1"), t("word2"), t("word3")], [t]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % 3);
    }, 1200);
    return () => window.clearInterval(id);
  }, [reduce]);

  const slide =
    reduce
      ? undefined
      : {
          x: ["0%", "-50%"],
          transition: {
            duration: 18,
            // Linear easing (typed tuple for Framer Motion)
            ease: [0, 0, 1, 1] as const,
            repeat: Infinity,
          },
        };

  return (
    <section className="bg-black px-4 py-12">
      <div className="mx-auto max-w-6xl rounded-[1.75rem] border border-white/[0.22] bg-white/[0.13] px-6 py-10 text-center shadow-[0_28px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl md:px-10 md:py-12">
        <div className="text-xs tracking-[0.28em] uppercase text-white/76">{t("trustedBy")}</div>

        <div className="mt-6 overflow-hidden">
          <motion.div className="flex w-[200%] items-center gap-10 md:gap-14" animate={slide}>
            {[...logos, ...logos].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="select-none whitespace-nowrap text-sm font-medium tracking-wide text-white/82 transition-colors hover:text-white/85"
              >
                {name}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.h2
          initial={reduce ? undefined : { opacity: 0, y: 10 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
          transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
          className="mt-10 text-4xl font-semibold tracking-tight text-white md:text-6xl"
        >
          {t("quietly")}{" "}
          <span className="relative inline-block">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={words[idx]}
                initial={reduce ? undefined : { opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }}
                transition={{ duration: 0.38, ease: motionTokens.easeLuxury }}
                className="inline-block"
              >
                <span
                  className="text-transparent"
                  style={{
                    WebkitTextStroke: "2px rgba(255,255,255,0.35)",
                    textShadow:
                      "0 0 0 rgba(0,0,0,0), 0 0 22px rgba(124,58,237,0.20), 0 0 28px rgba(34,211,238,0.18)",
                  }}
                >
                  {words[idx]}
                </span>
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 text-transparent"
                  style={{
                    WebkitTextStroke: "6px rgba(124,58,237,0.22)",
                    filter: "blur(0.2px)",
                  }}
                >
                  {words[idx]}
                </span>
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h2>

        <p className="mx-auto mt-5 max-w-2xl text-white/85">{t("body")}</p>
      </div>
    </section>
  );
}

