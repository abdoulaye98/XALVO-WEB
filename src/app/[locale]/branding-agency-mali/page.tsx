import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Branding agency in Mali"
      intro="Brand identity and branding systems by Xalvo ., based in Bamako, Mali, serving brands across Africa and worldwide."
    />
  );
}

