"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

const SLUGS = [
  "brand-identity-african-startup",
  "website-design-mali-company",
  "plugin-development-saas",
] as const;

const IMAGES = ["/showreel/frame-01.svg", "/showreel/frame-02.svg", "/showreel/frame-03.svg"] as const;

function LatestBackdrop({ progress }: { progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const reduce = useReducedMotion() ?? false;
  const y = useTransform(progress, [0, 1], [reduce ? 0 : 24, reduce ? 0 : -24]);
  const scale = useTransform(progress, [0, 0.5, 1], [1, 1.06, 1]);
  const rot = useTransform(progress, [0, 1], [0, 18]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-[28%] top-[12%] h-[min(80vw,520px)] w-[min(80vw,520px)] rounded-[46%] bg-[radial-gradient(ellipse_at_35%_30%,rgba(196,181,253,0.42),rgba(34,211,238,0.14)_45%,transparent_70%)] opacity-70 blur-[1px]"
        style={{ y, rotate: rot, scale }}
      />
      <motion.div
        className="absolute -right-[22%] bottom-[10%] h-[min(70vw,460px)] w-[min(70vw,460px)] rounded-[40%] bg-[radial-gradient(ellipse_at_55%_35%,rgba(255,181,71,0.22),rgba(167,139,250,0.12)_48%,transparent_72%)] opacity-75"
        style={{ y, rotate: rot, scale }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(255,255,255,0.05),transparent_50%),linear-gradient(to_bottom,rgba(0,0,0,0.35),rgba(0,0,0,0.88))]" />
    </div>
  );
}

export function LatestProjectsShowcaseScroll() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.latestProjects");
  const locale = useLocale();

  const pk = ["p0", "p1", "p2"] as const;
  const projects = useMemo(
    () =>
      [0, 1, 2].map((i) => ({
        slug: SLUGS[i],
        image: IMAGES[i],
        location: t(`${pk[i]}.location`),
        title: t(`${pk[i]}.title`),
        titleDisplay: t(`${pk[i]}.titleDisplay`),
        tagline: t(`${pk[i]}.tagline`),
        alt: t(`${pk[i]}.alt`),
      })),
    [t],
  );

  const titleClass =
    locale === "fr"
      ? "text-balance text-[clamp(1.55rem,3.8vw,2.35rem)] font-bold leading-[1.08] tracking-tight text-white"
      : "text-balance text-[clamp(1.55rem,3.8vw,2.35rem)] font-bold uppercase leading-[1.04] tracking-[0.05em] text-white";

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [activeIndex, setActiveIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const n = projects.length;
    const idx = Math.min(n - 1, Math.max(0, Math.floor(latest * n)));
    setActiveIndex(idx);
  });

  const active = projects[activeIndex] ?? projects[0];

  return (
    <section id="latest-projects" className="relative w-full scroll-mt-[var(--header-h,4rem)] overflow-x-clip bg-black">
      <div ref={containerRef} className="relative w-full" style={{ height: `${projects.length * 100}vh` }}>
        <div className="sticky top-0 z-10 flex h-[100svh] w-full flex-col overflow-hidden bg-black">
          <LatestBackdrop progress={scrollYProgress} />

          <div className="relative z-20 mx-auto grid h-full w-full max-w-6xl items-center gap-10 px-4 pb-16 pt-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12 lg:pb-20 lg:pt-24">
            {/* Left: media frame */}
            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reduce ? undefined : { opacity: 0, y: -14, filter: "blur(6px)" }}
                  transition={{ duration: motionTokens.durationCinematic, ease: motionTokens.easeLuxury }}
                  className="relative overflow-hidden rounded-[2rem] bg-black shadow-[0_28px_90px_rgba(0,0,0,0.62)] sm:rounded-[2.25rem]"
                >
                  <div className="relative aspect-[16/11] w-full sm:aspect-[16/10]">
                    <Image
                      src={active.image}
                      alt={active.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 62vw"
                      priority={activeIndex === 0}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_42%,transparent_62%,rgba(0,0,0,0.45))]" />

                    <div className="absolute left-0 right-0 top-6 text-center sm:top-8">
                      <div className="text-[11px] font-medium tracking-[0.35em] text-white sm:text-xs">XALVO .</div>
                      <div className="mt-2 text-[10px] tracking-[0.2em] text-white/72 sm:text-[11px]">
                        {t("cardEyebrow")}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: index + copy */}
            <aside className="relative">
              <div className="flex items-start justify-between gap-6">
                <div className="text-[11px] tracking-[0.32em] uppercase text-white/76">{t("label")}</div>
                <nav aria-label={t("label")} className="flex flex-col items-end gap-1.5 font-mono text-[9px] tracking-[0.22em] md:text-[10px]">
                  {projects.map((p, i) => {
                    const label = String(i + 1).padStart(2, "0");
                    const on = i === activeIndex;
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => {
                          const el = containerRef.current;
                          if (!el) return;
                          const n = projects.length;
                          const start = el.getBoundingClientRect().top + window.scrollY;
                          const target = start + (i / n) * el.offsetHeight;
                          window.scrollTo({ top: target, behavior: "smooth" });
                        }}
                        className={`w-[7ch] text-right tabular-nums lining-nums transition-colors duration-300 ${
                          on ? "text-white" : "text-white/72 hover:text-white/88"
                        }`}
                      >
                        NO.{label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-10 min-h-[18rem]">
                <motion.div
                  key={activeIndex}
                  initial={reduce ? false : { opacity: 0.35, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
                  className="font-[family-name:var(--font-playfair)] text-[clamp(4.25rem,11vw,8.5rem)] leading-[0.92] tracking-tight text-white"
                  style={{ fontFeatureSettings: '"lnum", "tnum"' }}
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </motion.div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.slug}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: motionTokens.durationNormal, ease: motionTokens.easeLuxury }}
                    className="mt-8 space-y-4"
                  >
                    <div className="text-[11px] tracking-[0.32em] uppercase text-white/68">{active.location}</div>
                    <h2 className={titleClass}>{locale === "fr" ? active.title : active.titleDisplay}</h2>
                    <p className="max-w-[340px] text-[15px] leading-relaxed text-white/78">{active.tagline}</p>
                    <Link
                      href={`/${locale}/work/${active.slug}`}
                      className="mt-2 inline-flex h-12 min-w-[160px] items-center justify-center rounded-full bg-white/[0.10] px-8 text-[13px] font-medium tracking-wide text-white transition hover:bg-white/[0.17]"
                    >
                      {t("viewProject")}
                    </Link>
                  </motion.div>
                </AnimatePresence>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

