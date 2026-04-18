"use client";

import { motion } from "framer-motion";
import { motionTokens } from "./motion";

export function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
      transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury, delay }}
    >
      {children}
    </motion.div>
  );
}

