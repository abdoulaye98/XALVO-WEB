import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Creative agency in Bamako"
      intro="Xalvo . is a creative design house in Bamako, Mali, delivering premium brand identity, social design systems, and digital tools."
    />
  );
}

