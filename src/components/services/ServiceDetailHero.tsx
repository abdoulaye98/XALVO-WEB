"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";
import { ServiceAstroidBackdrop } from "./ServiceAstroidBackdrop";

export function ServiceDetailHero({
  title,
  index,
  locale,
  seeMoreHref = "#service-content",
}: {
  title: string;
  index: number;
  locale: string;
  /** Default: in-page anchor to long-form content (digitalpresent-style). */
  seeMoreHref?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("services");
  const num = String(index).padStart(2, "0");
  const regionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    if (reduce) return;
    const el = regionRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouseX.set((e.clientX - r.left) / r.width - 0.5);
      mouseY.set((e.clientY - r.top) / r.height - 0.5);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [reduce, mouseX, mouseY]);

  const seeHref =
    seeMoreHref.startsWith("#") || seeMoreHref.startsWith("http")
      ? seeMoreHref
      : `/${locale}${seeMoreHref.startsWith("/") ? "" : "/"}${seeMoreHref.replace(/^\//, "")}`;

  return (
    <header
      ref={regionRef}
      className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14"
    >
      <ServiceAstroidBackdrop mouseX={reduce ? undefined : mouseX} mouseY={reduce ? undefined : mouseY} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <motion.div
          className="flex items-center justify-between gap-4 text-[10px] tracking-[0.38em] text-white/68 md:px-6"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
        >
          <span className="font-mono">{t("detailEyebrowLeft")}</span>
          <span className="font-mono">
            {t("detailEyebrowRight", { no: num })}
          </span>
        </motion.div>

        <motion.h1
          className="relative mt-10 text-balance text-[clamp(2rem,6vw,4rem)] font-bold leading-[1.05] tracking-tight text-white md:mt-14"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.06,
            duration: motionTokens.durationCinematic,
            ease: motionTokens.easeLuxury,
          }}
        >
          {title}
        </motion.h1>

        <motion.div
          className="mt-10 md:mt-12"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: motionTokens.durationSlow }}
        >
          <Link href={seeHref} className="group relative inline-block pb-1.5 text-sm font-medium tracking-wide text-white/90">
            <span>{t("seeMore")}</span>
            <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-violet-400/70 via-white/55 to-cyan-300/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </Link>
        </motion.div>
      </div>
    </header>
  );
}
