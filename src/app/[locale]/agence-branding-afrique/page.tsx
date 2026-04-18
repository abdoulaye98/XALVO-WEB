import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Agence de branding en Afrique"
      intro="Branding premium et systèmes d’identité par Xalvo ., basé à Bamako, Mali, au service des marques en Afrique et à l’international."
    />
  );
}

