import { HomePreludeVideo } from "@/components/sections/HomePreludeVideo";
import { Hero } from "@/components/sections/Hero";
import { ServicesShowcaseScroll } from "@/components/services/ServicesShowcaseScroll";
import { TrustedBuildSection } from "@/components/sections/TrustedBuildSection";
import { WhyXalvoSection } from "@/components/sections/WhyXalvoSection";
import { HomeContactSection } from "@/components/sections/HomeContactSection";
import { LatestProjectsShowcaseScroll } from "@/components/sections/LatestProjectsShowcaseScroll";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { getServiceCardItems } from "@/lib/service-cards";
import { setRequestLocale } from "next-intl/server";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const serviceItems = await getServiceCardItems();

  return (
    <div className="relative bg-black x-omit-main-hairline">
      <HomePreludeVideo />
      <Hero />
      <ScrollReveal delay={0.02}>
        <TrustedBuildSection />
      </ScrollReveal>
      <div className="relative left-1/2 right-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-x-clip bg-black">
        <ServicesShowcaseScroll locale={locale} items={serviceItems} />
      </div>
      <div
        id="latest-work"
        className="relative left-1/2 right-1/2 w-screen max-w-[100vw] -translate-x-1/2 scroll-mt-28 overflow-x-clip bg-black"
      >
        <LatestProjectsShowcaseScroll />
      </div>
      <ScrollReveal>
        <WhyXalvoSection />
      </ScrollReveal>
      <HomeContactSection />
    </div>
  );
}

