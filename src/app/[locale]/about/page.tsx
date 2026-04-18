import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";

import { AboutAwardsMarquee } from "@/components/about/AboutAwardsMarquee";
import { AboutFiIntroHero } from "@/components/about/AboutFiIntroHero";
import { AboutFiStorySection } from "@/components/about/AboutFiStorySection";
import { AboutInsightsBand } from "@/components/about/AboutInsightsBand";
import { AboutTeamSection } from "@/components/about/AboutTeamSection";
import { AboutTestimonialsFiMasonry } from "@/components/about/AboutTestimonialsFiMasonry";
import { AboutTrustedGrid } from "@/components/about/AboutTrustedGrid";
import { AboutValuesFiSection } from "@/components/about/AboutValuesFiSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen bg-black text-white">
      <AboutFiIntroHero />
      <AboutFiStorySection />
      <AboutAwardsMarquee />
      <AboutValuesFiSection />
      <AboutTrustedGrid />
      <AboutTeamSection />
      <AboutTestimonialsFiMasonry />
      <AboutInsightsBand locale={locale} />
    </div>
  );
}
