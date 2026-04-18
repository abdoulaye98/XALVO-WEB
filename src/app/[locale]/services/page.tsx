import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ServicesIndexClient } from "@/components/services/ServicesIndexClient";
import { getServiceCardItems } from "@/lib/service-cards";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  return {
    title: `${t("title")} | Xalvo .`,
    description: t("indexLead"),
  };
}

export default async function ServicesIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const items = await getServiceCardItems();

  return (
    <div className="relative w-full overflow-x-clip bg-black pb-20 pt-14 text-white md:pb-28 md:pt-20">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[min(70vh,640px)] bg-[radial-gradient(ellipse_80%_50%_at_50%_-5%,rgba(255,255,255,0.06),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/80 to-transparent"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-[min(100rem,calc(100vw-1.5rem))] px-4 sm:px-6 lg:px-10 xl:px-14">
        <ServicesIndexClient locale={locale} items={items} />
      </div>
    </div>
  );
}
