"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "./motion";
import { useTranslations } from "next-intl";

export function DotScrollIndicator() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home");

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2">
      <div className="flex flex-col items-center gap-2">
        <motion.div
          className="h-7 w-4 rounded-full bg-white/[0.10] shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
        >
          <motion.div
            className="mx-auto mt-1.5 h-1.5 w-1.5 rounded-full bg-[color:var(--x-accent)]"
            animate={
              reduce
                ? { opacity: 0.8 }
                : { y: [0, 10, 0], opacity: [0.6, 1, 0.6] }
            }
            transition={
              reduce
                ? { duration: motionTokens.durationNormal }
                : {
                    duration: motionTokens.durationCinematic,
                    ease: motionTokens.easeLuxury,
                    repeat: Infinity,
                  }
            }
          />
        </motion.div>
        <span className="text-[11px] tracking-[0.24em] uppercase text-white/76">
          {t("scroll")}
        </span>
      </div>
    </div>
  );
}

