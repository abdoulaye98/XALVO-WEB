"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import { AboutHeroDecorSurface } from "@/components/about/AboutHeroDecorSurface";

/** Full-viewport centered hero — FI “Who we are” intro frame + parallax isometric decor. */
export function AboutFiIntroHero() {
  const t = useTranslations("aboutPage");
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 28, damping: 20, mass: 0.45 });
  const sy = useSpring(my, { stiffness: 28, damping: 20, mass: 0.45 });

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduce || !sectionRef.current) return;
      const r = sectionRef.current.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 28);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 22);
    },
    [mx, my, reduce],
  );

  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  const [gifVisible, setGifVisible] = useState(false);
  useEffect(() => {
    const probe = new Image();
    probe.onload = () => setGifVisible(true);
    probe.onerror = () => setGifVisible(false);
    probe.src = "/about-hero-iso.gif";
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden bg-black text-white"
      aria-labelledby="about-intro-heading"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <AboutHeroDecorSurface sx={sx} sy={sy} reduceMotion={reduce} />
      {gifVisible ? (
        <motion.img
          src="/about-hero-iso.gif"
          alt=""
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover object-[50%_40%] opacity-[0.07]"
          initial={false}
          animate={reduce ? undefined : { opacity: [0.055, 0.095, 0.055] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      <div className="relative z-10 mx-auto flex max-w-[920px] flex-col items-center px-5 pb-16 pt-[clamp(6rem,14vh,9rem)] text-center sm:px-8">
        <motion.span
          className="inline-flex rounded-full border border-[color:color-mix(in_srgb,var(--x-accent)_58%,transparent)] bg-gradient-to-br from-white/[0.2] via-[color:color-mix(in_srgb,var(--x-accent)_18%,transparent)] to-white/[0.06] px-3 py-1.5 font-sans text-[11px] font-semibold tracking-[0.12em] text-white shadow-[0_0_36px_rgba(255,198,102,0.28),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md sm:px-3.5 sm:text-xs"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {t("eyebrow")}
        </motion.span>
        <motion.h1
          id="about-intro-heading"
          className="mt-8 text-balance text-[clamp(2.1rem,5.8vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          {t("headlineCenter")}
        </motion.h1>
        <motion.p
          className="mt-6 max-w-[36rem] text-balance text-base font-medium leading-relaxed text-white/86 sm:text-lg md:text-xl"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          {t("taglineCenter")}
        </motion.p>
      </div>
    </section>
  );
}
