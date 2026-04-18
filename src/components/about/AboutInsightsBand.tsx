import Link from "next/link";
import { getTranslations } from "next-intl/server";

const CARDS = [1, 2, 3] as const;

export async function AboutInsightsBand({ locale }: { locale: string }) {
  const t = await getTranslations("aboutPage");

  const hrefs = [`/${locale}/work`, `/${locale}/services`, `/${locale}/contact`] as const;

  return (
    <section className="bg-black pb-28 pt-16 text-white md:pb-32 md:pt-20" aria-labelledby="about-insights-heading">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-20">
        <p className="x-type-caption font-medium !tracking-[0.32em] sm:text-[11px]">{t("insightsKicker")}</p>
        <h2 id="about-insights-heading" className="mt-4 text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-tight text-white">
          {t("insightsTitle")}
        </h2>

        <ul className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
          {CARDS.map((i, idx) => (
            <li key={i}>
              <Link
                href={hrefs[idx]}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/14 bg-white/[0.05] p-6 transition hover:border-white/22 hover:bg-white/[0.09] hover:shadow-md md:p-7"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-white group-hover:underline-offset-4 md:text-xl">
                    {t(`insight${i}Title`)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/74 md:text-[15px]">{t(`insight${i}Body`)}</p>
                </div>
                <span className="mt-6 inline-flex text-xs font-semibold uppercase tracking-[0.14em] text-white/62 transition group-hover:text-white/88">
                  {t(`insight${i}Cta`)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
