"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "./motion";

export function DotLoader({ label = "Loading" }: { label?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className="inline-flex items-center gap-2 text-sm text-white/85">
      <span className="sr-only">{label}</span>
      <span aria-hidden className="inline-flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-[color:var(--x-accent)]"
            initial={{ opacity: 0.35, y: 0 }}
            animate={
              reduce
                ? { opacity: 0.7 }
                : {
                    opacity: [0.35, 1, 0.35],
                    y: [0, -3, 0],
                  }
            }
            transition={
              reduce
                ? { duration: motionTokens.durationNormal }
                : {
                    duration: motionTokens.durationSlow,
                    ease: motionTokens.easeLuxury,
                    repeat: Infinity,
                    delay: i * 0.08,
                  }
            }
          />
        ))}
      </span>
    </div>
  );
}

