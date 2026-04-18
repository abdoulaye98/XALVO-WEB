"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { motionTokens } from "@/components/ui/motion";
import { LocaleSwitch } from "./LocaleSwitch";

function LogoStar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l2.4 7.4h7.8l-6.3 4.6 2.4 7.4L12 16.8 5.7 21.4l2.4-7.4L1.8 9.4h7.8L12 2z" />
    </svg>
  );
}

export function SiteNav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const reduce = useReducedMotion() ?? false;

  const navItems = [
    { href: `/${locale}/work`, label: t("work") },
    { href: `/${locale}/services`, label: t("services") },
    { href: `/${locale}/shop`, label: t("shop") },
    { href: `/${locale}/about`, label: t("about") },
  ] as const;

  return (
    <motion.header
      className="sticky top-0 z-50 px-3 pt-2 pb-1 md:px-5 md:pt-3 md:pb-1.5"
      initial={reduce ? false : { y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: motionTokens.durationSlow, ease: motionTokens.easeLuxury }}
    >
      <div className="mx-auto max-w-6xl lg:max-w-7xl">
        <div className="x-site-nav-pill grid min-h-[44px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1.5 rounded-full border border-white/[0.16] bg-black px-2 py-1.5 backdrop-blur-md sm:gap-2 sm:px-3 md:min-h-[46px] md:gap-5 md:px-5 md:py-1.5">
          <div className="min-w-0 shrink-0 justify-self-start">
            <Link href={`/${locale}`} className="group inline-flex items-center gap-1.5 pl-0.5 sm:gap-2 md:gap-2.5">
              <LogoStar className="h-4 w-4 text-white md:h-[17px] md:w-[17px]" />
              <span className="text-[13px] font-semibold italic leading-none tracking-tight text-white md:text-[14px]">
                Xalvo .
              </span>
            </Link>
          </div>

          <nav
            className="min-w-0 max-w-full justify-self-stretch overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Primary"
          >
            <ul
              className="mx-auto flex w-max items-center gap-4 px-0.5 py-0.5 text-[9px] font-medium uppercase text-white/88 sm:gap-6 md:gap-10 lg:gap-12 xl:gap-14 xl:text-[10px]"
              style={{ letterSpacing: "0.2em", wordSpacing: "0.32em" }}
            >
              {navItems.map(({ href, label }) => (
                <li key={href} className="shrink-0">
                  <NavLink href={href}>{label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-1.5 sm:gap-2 md:gap-3">
            <LocaleSwitch variant="luxury" />
            <Link
              href="/api/auth/signin"
              className="x-cta-hot inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-transparent px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.12em] text-white transition sm:px-4 sm:text-[9px] md:min-h-0 md:min-w-0 md:px-5 md:py-2.5 md:text-[10px] md:tracking-[0.14em]"
            >
              {t("logIn")}
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="x-nav-link group relative inline-flex min-h-[36px] min-w-[36px] items-center whitespace-nowrap py-1.5 text-white/92 transition hover:text-white md:min-h-0 md:min-w-0 md:py-1"
    >
      <span className="inline-block">{children}</span>
    </Link>
  );
}
