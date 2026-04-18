import { getTranslations } from "next-intl/server";

const LOGOS = [
  "logo01",
  "logo02",
  "logo03",
  "logo04",
  "logo05",
  "logo06",
  "logo07",
  "logo08",
] as const;

export async function AboutTrustedGrid() {
  const t = await getTranslations("aboutPage");

  return (
    <section className="bg-black text-white" aria-labelledby="about-trusted-heading">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:px-12 xl:px-16 2xl:px-20">
        <p className="inline-flex rounded-md border border-white/16 bg-white/[0.08] px-3 py-1.5 font-sans text-[11px] font-medium text-white/88 shadow-sm md:text-xs">
          {t("trustedKicker")}
        </p>
        <h2 id="about-trusted-heading" className="sr-only">
          {t("trustedTitle")}
        </h2>
        <ul className="mt-10 grid grid-cols-2 border-l border-r border-t border-white/14 sm:grid-cols-4">
          {LOGOS.map((key) => (
            <li
              key={key}
              className="flex min-h-[5.5rem] items-center justify-center border-r border-white/12 px-4 py-6 text-center text-sm font-semibold tracking-tight text-white/82 sm:min-h-[6.25rem] sm:text-base"
            >
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
