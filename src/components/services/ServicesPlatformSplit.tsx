"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

const PLATFORM_NAMES = [
  "Webflow",
  "WordPress",
  "Wix",
  "Framer",
  "HubSpot",
  "Squarespace",
  "Shopify",
  "Figma",
] as const;

function StarfieldBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-br from-[#06060a] via-[#0c0a14] to-[#050508]" />
      <div
        className="absolute inset-0 opacity-[0.42] mix-blend-screen"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 18% 24%, rgba(255,255,255,0.95), transparent),
            radial-gradient(1.5px 1.5px at 62% 38%, rgba(255,255,255,0.75), transparent),
            radial-gradient(1px 1px at 44% 72%, rgba(255,255,255,0.55), transparent),
            radial-gradient(1px 1px at 88% 16%, rgba(255,255,255,0.65), transparent),
            radial-gradient(2px 2px at 30% 58%, rgba(200,210,255,0.35), transparent),
            radial-gradient(1px 1px at 76% 84%, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 12% 88%, rgba(255,255,255,0.45), transparent),
            radial-gradient(1px 1px at 52% 12%, rgba(255,255,255,0.7), transparent)
          `,
          backgroundSize: "220px 220px, 280px 280px, 320px 320px, 260px 260px, 340px 340px, 300px 300px, 240px 240px, 290px 290px",
          backgroundPosition: "0 0, 40px 80px, 120px 20px, 200px 140px, 60px 200px, 180px 60px, 90px 160px, 250px 90px",
        }}
      />
      <div className="absolute -left-1/4 top-1/3 h-[min(80%,420px)] w-[min(90%,520px)] rounded-full bg-violet-500/[0.09] blur-[80px]" />
      <div className="absolute -right-1/4 bottom-0 h-[min(70%,360px)] w-[min(85%,480px)] rounded-full bg-cyan-400/[0.07] blur-[90px]" />
    </div>
  );
}

export function ServicesPlatformSplit({
  onOpenWork,
  onOpenPlatform,
}: {
  onOpenWork: () => void;
  onOpenPlatform: (name: string) => void;
}) {
  const t = useTranslations("services");
  const reduce = useReducedMotion() ?? false;

  return (
    <motion.section
      className="mt-20 grid gap-4 md:mt-28 md:gap-5 lg:mt-36 lg:grid-cols-2 lg:items-stretch"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: motionTokens.durationCinematic * 0.8, ease: motionTokens.easeLuxury }}
      aria-labelledby="services-platform-heading"
    >
      <div className="relative flex min-h-[min(22rem,50svh)] flex-col justify-between overflow-hidden rounded-[1.35rem] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/[0.12] md:min-h-[20rem] md:rounded-[1.5rem] md:p-9 lg:min-h-[min(24rem,52svh)]">
        <StarfieldBackdrop />
        <div className="relative z-10">
          <h2
            id="services-platform-heading"
            className="text-balance text-2xl font-semibold leading-[1.12] tracking-tight text-white md:text-[1.65rem] lg:text-[1.85rem]"
          >
            {t("platformTitle")}
          </h2>
          <p className="mt-4 max-w-[28rem] text-[15px] leading-relaxed text-white/72 md:text-base">{t("platformBody")}</p>
        </div>
        <div className="relative z-10 mt-8 md:mt-10">
          <button
            type="button"
            onClick={onOpenWork}
            aria-haspopup="dialog"
            className="inline-flex items-center justify-center rounded-full border border-white/[0.22] bg-white/[0.14] px-7 py-2.5 text-sm font-medium text-white shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md transition hover:border-white/[0.3] hover:bg-white/[0.18]"
          >
            {t("indexCtaWork")}
          </button>
        </div>
      </div>

      <div className="flex min-h-[min(22rem,50svh)] flex-col rounded-[1.35rem] border border-white/[0.16] bg-white/[0.13] p-1 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl md:min-h-[20rem] md:rounded-[1.5rem] lg:h-full lg:min-h-full">
        <div className="grid h-full min-h-[inherit] flex-1 grid-cols-2 grid-rows-4 overflow-hidden rounded-[1.2rem] bg-white/[0.10] sm:grid-cols-4 sm:grid-rows-2">
          {PLATFORM_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onOpenPlatform(name)}
              aria-haspopup="dialog"
              aria-label={name}
              className="flex min-h-[4.25rem] w-full cursor-pointer items-center justify-center border border-white/[0.22] bg-white/[0.10] px-2 text-center text-[13px] font-medium tracking-tight text-white/85 transition-colors hover:border-white/[0.20] hover:bg-white/[0.13] md:min-h-0 md:text-sm"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
