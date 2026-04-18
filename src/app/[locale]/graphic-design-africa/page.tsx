import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Graphic design in Africa"
      intro="Graphic design systems, campaign assets, and brand visuals designed by Xalvo . in Mali, for teams across Africa and worldwide."
    />
  );
}

