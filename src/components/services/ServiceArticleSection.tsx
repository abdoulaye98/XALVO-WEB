"use client";

import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "@/components/ui/motion";

export function ServiceArticleSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.section
      className="space-y-3"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-14% 0px -14% 0px" }}
      transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
    >
      <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
      <div className="space-y-3">{children}</div>
    </motion.section>
  );
}
