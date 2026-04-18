"use client";

import { useTranslations } from "next-intl";

/**
 * Full-viewport intro: bold sans + Playfair italic (root layout provides --font-playfair).
 */
export function WorkIntroHero() {
  const t = useTranslations("workPage");

  return (
    <section
      aria-label={t("introAria")}
      className="relative flex min-h-svh w-full flex-col items-center justify-center bg-black px-4"
    >
      <h1 className="text-center text-white">
        <span className="font-[family-name:var(--font-playfair)] text-[clamp(2.35rem,8.5vw,5rem)] font-medium italic leading-[1.05] tracking-tight">
          {t("introSerif")}
        </span>
      </h1>
    </section>
  );
}
