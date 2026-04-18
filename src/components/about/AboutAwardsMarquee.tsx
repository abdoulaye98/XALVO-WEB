"use client";

import { useTranslations } from "next-intl";

const LOGO_KEYS = [
  "logo01",
  "logo02",
  "logo03",
  "logo04",
  "logo05",
  "logo06",
  "logo07",
  "logo08",
  "logo09",
  "logo10",
  "logo11",
  "logo12",
] as const;

export function AboutAwardsMarquee() {
  const t = useTranslations("aboutPage");
  const items = LOGO_KEYS.map((k) => t(k));

  return (
    <section className="relative overflow-hidden bg-black py-14 md:py-16" aria-label={t("awardsAria")}>
      <div className="relative w-full overflow-hidden pt-2">
        <div className="x-about-awards-track flex w-max gap-16 pr-16 md:gap-24 md:pr-24">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center gap-16 md:gap-24" aria-hidden={dup === 1}>
              {items.map((label, i) => (
                <li
                  key={`${dup}-${i}`}
                  className="whitespace-nowrap font-sans text-lg font-semibold tracking-tight text-white/72 md:text-xl"
                >
                  {label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
