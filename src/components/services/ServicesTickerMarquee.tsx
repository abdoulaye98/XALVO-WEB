"use client";

import { useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";

export function ServicesTickerMarquee() {
  const t = useTranslations("services");
  const reduce = useReducedMotion() ?? false;

  const segment = t("marqueeSegment");
  const line = `${segment} • ${segment} • ${segment} • `;

  return (
    <div className="relative mt-8 pb-4 md:mt-10 md:pb-6">
      <div
        className="relative overflow-hidden rounded-full border border-white/[0.20] bg-white/[0.10] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl md:py-3.5 [mask-image:linear-gradient(to_right,transparent_0%,black_10%,black_90%,transparent_100%)]"
      >
        {reduce ? (
          <p className="px-8 text-center text-sm font-medium text-white/90">{segment}</p>
        ) : (
          <div className="x-services-marquee-track flex w-max" aria-hidden>
            <span className="inline-flex shrink-0 items-center whitespace-nowrap px-6 font-medium tracking-tight text-white/92 md:text-[15px]">
              {line}
            </span>
            <span className="inline-flex shrink-0 items-center whitespace-nowrap px-6 font-medium tracking-tight text-white/92 md:text-[15px]">
              {line}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
