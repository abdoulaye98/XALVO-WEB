import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Design agency in Mali"
      intro="Xalvo . is a premium creative design house based in Bamako, Mali, building brand identities, social systems, and digital tools for teams across Africa and worldwide."
    />
  );
}

