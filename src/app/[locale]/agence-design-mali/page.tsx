import { GeoSeoPage } from "@/components/seo/GeoSeoPage";
import { setRequestLocale } from "next-intl/server";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <GeoSeoPage
      locale={locale}
      title="Agence de design au Mali"
      intro="Xalvo . est une maison de design créatif basée à Bamako, Mali : identité de marque, systèmes social media et outils numériques pour l’Afrique et le monde."
    />
  );
}

