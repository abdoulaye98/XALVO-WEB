"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { locales, type Locale } from "@/i18n/routing";

export function LocaleSwitch({ variant = "default" }: { variant?: "default" | "luxury" }) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function setLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    router.push(segments.join("/"));
  }

  const isLuxury = variant === "luxury";

  return (
    <div
      className={
        isLuxury
          ? "inline-flex items-center gap-0.5 rounded-full border border-white/[0.20] bg-white/[0.10] px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] shadow-[0_6px_24px_rgba(0,0,0,0.35)] backdrop-blur-xl md:gap-1 md:px-2.5 md:text-[10px]"
          : "inline-flex items-center gap-1 rounded-full border border-white/[0.20] bg-white/[0.10] px-2 py-1 text-xs text-white/85 shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl"
      }
      role="group"
      aria-label="Language"
    >
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          className={[
            "rounded-full px-1.5 py-0.5 transition md:px-2",
            isLuxury
              ? l === locale
                ? "text-white"
                : "text-white/62 hover:text-white/82"
              : l === locale
                ? "bg-white/12 text-white"
                : "text-white/78 hover:bg-white/14",
          ].join(" ")}
          aria-current={l === locale ? "true" : "false"}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
