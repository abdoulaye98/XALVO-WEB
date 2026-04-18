import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Agence de design graphique en Afrique"
      intro="Design graphique, campagnes et systèmes visuels par Xalvo . (Bamako, Mali), pour les équipes en Afrique et dans le monde."
    />
  );
}

