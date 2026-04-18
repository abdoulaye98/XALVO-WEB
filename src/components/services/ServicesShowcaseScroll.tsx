"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";
import { ServiceAstroidBackdrop } from "./ServiceAstroidBackdrop";
import type { ServiceCardItem } from "@/lib/service-cards";

/**
 * Full-viewport sticky stage: scroll scrubs NO.01→NO.06, blob + pointer parallax,
 * titles crossfade (digitalpresent.io–style services hero).
 */
export function ServicesShowcaseScroll({
  locale,
  items,
}: {
  locale: string;
  items: ServiceCardItem[];
}) {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("services");
  const tHome = useTranslations("home.servicesStack");
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1.07, 1]);

  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const n = items.length;
    const idx = Math.min(n - 1, Math.max(0, Math.floor(latest * n)));
    setActive(idx);
  });

  const scrollToPanel = useCallback(
    (i: number) => {
      const el = containerRef.current;
      if (!el) return;
      const n = items.length;
      const start = el.getBoundingClientRect().top + window.scrollY;
      const target = start + (i / n) * el.offsetHeight;
      window.scrollTo({ top: target, behavior: "smooth" });
    },
    [items.length],
  );

  useEffect(() => {
    if (reduce) return;
    const stage = stageRef.current;
    if (!stage) return;
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      mouseX.set((e.clientX - r.left) / r.width - 0.5);
      mouseY.set((e.clientY - r.top) / r.height - 0.5);
    };
    stage.addEventListener("pointermove", onMove);
    return () => stage.removeEventListener("pointermove", onMove);
  }, [reduce, mouseX, mouseY]);

  if (reduce) {
    return (
      <section id="services" className="scroll-mt-[var(--header-h,4rem)] bg-black px-4 py-16 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[10px] tracking-[0.4em] text-white/62">{tHome("kicker")}</p>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/76 md:text-lg">{tHome("lead")}</p>
        </div>
        <div className="mx-auto mt-12 max-w-2xl space-y-4">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/${locale}/services/${item.slug}`}
              className="block rounded-2xl bg-white/[0.10] p-6 text-white shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl transition hover:bg-white/[0.13]"
            >
              <div className="font-mono text-[10px] text-white/58">
                {t("detailEyebrowRight", { no: String(item.index).padStart(2, "0") })}
              </div>
              <div className="mt-2 text-lg font-semibold">{item.label}</div>
              <p className="mt-2 text-sm text-white/72">{item.blurb}</p>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  const current = items[active];
  const no = String(current.index).padStart(2, "0");

  return (
    <section
      id="services"
      className="relative w-full scroll-mt-[var(--header-h,4rem)] overflow-x-clip bg-black"
    >
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ height: `${items.length * 100}vh` }}
      >
        <div
          ref={stageRef}
          className="sticky top-0 z-10 flex h-[100svh] w-full flex-col overflow-hidden bg-black"
        >
          <ServiceAstroidBackdrop
            scrollRotate={scrollRotate}
            scrollScale={scrollScale}
            mouseX={mouseX}
            mouseY={mouseY}
          />

          <div className="relative z-20 mx-auto flex h-full w-full max-w-6xl flex-col justify-center px-4 pb-16 pt-20 md:pb-24 md:pt-24">
            <nav
              aria-label={t("title")}
              className="absolute right-4 top-[58%] z-20 flex -translate-y-1/2 flex-col items-end gap-1.5 font-mono text-[9px] tracking-[0.22em] md:right-0 md:top-1/2 md:text-[10px]"
            >
              {items.map((item, i) => {
                const label = String(item.index).padStart(2, "0");
                const on = i === active;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => scrollToPanel(i)}
                    className={`w-[7ch] text-right tabular-nums lining-nums transition-colors duration-300 ${
                      on ? "text-white" : "text-white/72 hover:text-white/88"
                    }`}
                  >
                    NO.{label}
                  </button>
                );
              })}
            </nav>

            <p className="mb-8 text-center font-mono text-[10px] tracking-[0.4em] text-white/58 md:mb-10">
              {tHome("kicker")}
            </p>

            <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.38em] text-white/68">
              <span>{t("detailEyebrowLeft")}</span>
              <motion.span
                key={no}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: motionTokens.durationNormal, ease: motionTokens.easeLuxury }}
                className="hidden tabular-nums lining-nums"
              >
                {t("detailEyebrowRight", { no })}
              </motion.span>
            </div>

            <div className="mt-6 flex justify-center gap-2 md:hidden">
              {items.map((item, i) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => scrollToPanel(i)}
                  aria-label={t("detailEyebrowRight", { no: String(item.index).padStart(2, "0") })}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-white" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>

            <div className="mt-10 min-h-[12rem] md:mt-12 md:min-h-[14rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.slug}
                  initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                  transition={{
                    duration: motionTokens.durationCinematic,
                    ease: motionTokens.easeLuxury,
                  }}
                  className="text-center"
                >
                  <h2 className="text-balance text-[clamp(2rem,7.5vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-white">
                    {current.label}
                  </h2>
                  <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/76 md:text-lg">
                    {current.blurb}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
