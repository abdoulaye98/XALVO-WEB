import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";
import { locales, type Locale } from "@/i18n/routing";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { CursorGlow } from "@/components/ui/CursorGlow";
import Script from "next/script";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) {
    // next-intl will handle redirects in middleware; this is a safety net.
    setRequestLocale("en");
  } else {
    setRequestLocale(locale);
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <div className="min-h-full flex flex-col">
        <CursorGlow />
        <Script
          id="xalvo-jsonld-local"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness"],
              name: "Xalvo .",
              url: "https://xalvo.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bamako",
                addressCountry: "ML",
              },
              areaServed: ["Africa", "Worldwide"],
              sameAs: [],
              knowsAbout: [
                "Brand identity",
                "Graphic design",
                "Social media design",
                "Web design",
                "UI/UX design",
                "Plugin development",
              ],
            }),
          }}
        />
        <SiteNav />
        <main className="x-site-main flex-1">{children}</main>
        <SiteFooter />
      </div>
    </NextIntlClientProvider>
  );
}

