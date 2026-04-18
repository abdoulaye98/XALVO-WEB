"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

const SLUGS = [
  "brand-identity-african-startup",
  "website-design-mali-company",
  "plugin-development-saas",
] as const;

const IMAGES = ["/showreel/frame-01.svg", "/showreel/frame-02.svg", "/showreel/frame-03.svg"] as const;

export function LatestProjectsSection() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.latestProjects");
  const locale = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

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
    [t]
  );

  const active = projects[activeIndex] ?? projects[0];

  // digitalpresent.io-style: active project follows which card is in view (not raw section scroll %).
  useEffect(() => {
    if (reduce) return;
    const elements = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const candidates = entries
          .filter((e) => e.isIntersecting && e.intersectionRatio > 0.08)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const winner = candidates[0];
        if (!winner?.target) return;
        const idx = elements.indexOf(winner.target as HTMLElement);
        if (idx !== -1) setActiveIndex(idx);
      },
      {
        root: null,
        threshold: [0, 0.08, 0.15, 0.25, 0.35, 0.5, 0.65, 0.8, 1],
        rootMargin: "-14% 0px -14% 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduce, projects.length]);

  const titleClass =
    locale === "fr"
      ? "text-[clamp(1.35rem,3.6vw,2.25rem)] font-bold leading-[1.1] tracking-tight text-white"
      : "text-[clamp(1.35rem,3.6vw,2.25rem)] font-bold uppercase leading-[1.05] tracking-[0.05em] text-white";

  return (
    <section className="relative bg-transparent">
      {/* Mobile: floating meta */}
      <div className="px-4 py-6 lg:hidden">
        <ProjectRail activeIndex={activeIndex} active={active} locale={locale} t={t} titleClass={titleClass} />
      </div>

      <div className="lg:flex lg:min-h-0">
        {/* Left: tall cards (scroll) — ~62% feel */}
        <div className="flex-1 px-4 py-14 sm:px-6 lg:px-10 lg:py-20 xl:px-14">
          <div className="mx-auto max-w-[920px] space-y-16 lg:space-y-24 xl:space-y-28">
            {projects.map((p, i) => (
              <article
                key={p.slug}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="relative overflow-hidden rounded-[2rem] bg-black shadow-[0_28px_90px_rgba(0,0,0,0.62)] sm:rounded-[2.25rem]"
              >
                <div className="relative aspect-[16/11] w-full sm:aspect-[16/10]">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 62vw"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_42%,transparent_62%,rgba(0,0,0,0.45))]" />

                  <div className="absolute left-0 right-0 top-6 text-center sm:top-8">
                    <div className="text-[11px] font-medium tracking-[0.35em] text-white sm:text-xs">
                      XALVO .
                    </div>
                    <div className="mt-2 text-[10px] tracking-[0.2em] text-white/72 sm:text-[11px]">
                      {t("cardEyebrow")}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right: full-viewport sticky rail — digitalpresent.io pattern */}
        <aside className="relative hidden w-full max-w-[min(420px,38vw)] shrink-0 lg:block">
          <div className="sticky top-0 flex h-[100dvh] flex-col px-8 py-10 xl:px-10">
            <div className="flex items-start justify-end">
              <span className="sr-only">{t("contact")}</span>
            </div>

            <div className="mt-10 min-h-0 flex-1">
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

              <div className="mt-8 text-[11px] tracking-[0.32em] uppercase text-white/76">
                {t("label")}
              </div>
            </div>

            <div className="pb-6 pt-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.slug}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: motionTokens.durationNormal, ease: motionTokens.easeLuxury }}
                  className="space-y-4"
                >
                  <div className="text-[11px] tracking-[0.32em] uppercase text-white/68">
                    {active.location}
                  </div>
                  <h2 className={titleClass}>{locale === "fr" ? active.title : active.titleDisplay}</h2>
                  <p className="max-w-[340px] text-[15px] leading-relaxed text-white/78">
                    {active.tagline}
                  </p>
                  <Link
                    href={`/${locale}/work/${active.slug}`}
                    className="mt-2 inline-flex h-12 min-w-[160px] items-center justify-center rounded-full bg-white/[0.10] px-8 text-[13px] font-medium tracking-wide text-white transition hover:bg-white/[0.17]"
                  >
                    {t("viewProject")}
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function ProjectRail({
  activeIndex,
  active,
  locale,
  t,
  titleClass,
}: {
  activeIndex: number;
  active: {
    slug: string;
    location: string;
    title: string;
    titleDisplay: string;
    tagline: string;
  };
  locale: string;
  t: (key: string) => string;
  titleClass: string;
}) {
  return (
    <motion.div
      className="rounded-2xl bg-white/[0.10] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-md"
      layout
      transition={{ duration: motionTokens.durationNormal, ease: motionTokens.easeLuxury }}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="pt-1 text-[10px] tracking-[0.28em] uppercase text-white/68">{t("label")}</span>
        <span
          className="font-[family-name:var(--font-playfair)] text-5xl leading-none text-white"
          style={{ fontFeatureSettings: '"lnum"' }}
        >
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-5 text-[10px] tracking-[0.28em] uppercase text-white/68">{active.location}</div>
      <h3 className={titleClass}>{locale === "fr" ? active.title : active.titleDisplay}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/82">{active.tagline}</p>
      <Link
        href={`/${locale}/work/${active.slug}`}
        className="mt-6 flex h-11 w-full items-center justify-center rounded-full bg-white/[0.10] text-sm font-medium text-white transition hover:bg-white/[0.17]"
      >
        {t("viewProject")}
      </Link>
    </motion.div>
  );
}
