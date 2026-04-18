"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export function SiteFooter() {
  const t = useTranslations("global");
  const nav = useTranslations("nav");
  const locale = useLocale();

  return (
    <footer className="x-site-footer bg-black">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="x-site-footer-card rounded-[1.75rem] border-l border-r border-t border-white/[0.10] bg-black p-6 md:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="text-sm font-semibold tracking-tight text-white">Xalvo</div>
            <div className="text-sm text-white/70">{t("basedLine")}</div>
            <div className="text-sm text-white/60">{t("footerLine")}</div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm text-white/70 sm:grid-cols-3 sm:justify-items-end">
            <Link href={`/${locale}/work`} className="hover:text-white sm:text-right">
              {nav("work")}
            </Link>
            <Link href={`/${locale}/services`} className="hover:text-white sm:text-right">
              {nav("services")}
            </Link>
            <Link href={`/${locale}/shop`} className="hover:text-white sm:text-right">
              {nav("shop")}
            </Link>
            <Link href={`/${locale}/about`} className="hover:text-white sm:text-right">
              {nav("about")}
            </Link>
            <Link href={`/${locale}/contact`} className="hover:text-white sm:text-right">
              {nav("contact")}
            </Link>
          </div>
        </div>

        <div className="mt-10 text-xs text-white/45">
          Xalvo is a creative design house based in Bamako, Mali. We provide branding, graphic design,
          and plugin development for startups in Africa and worldwide.
        </div>
        </div>
      </div>
    </footer>
  );
}

