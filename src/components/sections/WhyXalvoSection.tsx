"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

const ITEM_KEYS = ["item1", "item2", "item3", "item4"] as const;
const MEDIA = [
  "/showreel/frame-01.svg",
  "/showreel/frame-02.svg",
  "/showreel/frame-03.svg",
  "/showreel/frame-01.svg",
];

export function WhyXalvoSection() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.whyXalvo");
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduce) return;
    const next = Math.min(3, Math.max(0, Math.floor(latest * 4)));
    setActiveIndex(next);
  });

  useEffect(() => {
    if (reduce) return;
    const v = scrollYProgress.get();
    setActiveIndex(Math.min(3, Math.max(0, Math.floor(v * 4))));
  }, [reduce, scrollYProgress]);

  const items = useMemo(
    () =>
      ITEM_KEYS.map((key, i) => ({
        key,
        title: t(key),
        media: MEDIA[i] ?? MEDIA[0],
        alt: t(`mediaAlt${i + 1}` as "mediaAlt1"),
      })),
    [t]
  );

  return (
    <section ref={sectionRef} className="relative min-h-[400vh] bg-black">
      <div className="sticky top-0 flex min-h-[100dvh] items-center bg-black py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 md:grid-cols-2 md:gap-16 md:items-center">
          <div>
            <div className="text-xs tracking-[0.26em] uppercase text-white/68">{t("eyebrow")}</div>
            <ul className="mt-8 space-y-0 border-t border-white/16" role="list">
              {items.map((it, i) => {
                const active = reduce ? i === 0 : activeIndex === i;
                return (
                  <li
                    key={it.key}
                    className="py-6 md:py-7"
                  >
                    <motion.span
                      className="block text-2xl font-semibold tracking-tight md:text-3xl"
                      animate={{
                        color: active ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.42)",
                      }}
                      transition={{
                        duration: motionTokens.durationNormal,
                        ease: motionTokens.easeLuxury,
                      }}
                    >
                      {it.title}
                    </motion.span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-md md:max-w-none md:aspect-[3/4]">
            <div className="absolute inset-0 overflow-hidden rounded-[var(--x-r-lg)] bg-white/[0.10] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              {items.map((it, i) => (
                <motion.div
                  key={it.key}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: reduce ? (i === 0 ? 1 : 0) : activeIndex === i ? 1 : 0,
                  }}
                  transition={{
                    duration: motionTokens.durationSlow,
                    ease: motionTokens.easeLuxury,
                  }}
                >
                  <Image
                    src={it.media}
                    alt={it.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 45vw"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.35),transparent_40%)]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
