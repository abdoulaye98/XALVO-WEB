"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";

export type ServicesOverlayState =
  | { kind: "contact" }
  | { kind: "work" }
  | { kind: "platform"; name: string };

function overlayMotionKey(o: ServicesOverlayState): string {
  if (o.kind === "platform") return `plt-${o.name}`;
  return o.kind;
}

export function ServicesGlassOverlay({
  overlay,
  locale,
  onClose,
}: {
  overlay: ServicesOverlayState | null;
  locale: string;
  onClose: () => void;
}) {
  const t = useTranslations("services");
  const tNav = useTranslations("nav");
  const reduce = useReducedMotion() ?? false;
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (overlay) {
      document.body.style.overflow = "hidden";
      const id = window.setTimeout(() => closeRef.current?.focus(), reduce ? 0 : 50);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
    return undefined;
  }, [overlay, reduce]);

  useEffect(() => {
    if (!overlay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay, onClose]);

  if (!mounted) return null;

  const panelClass =
    "relative z-10 max-h-[min(90vh,640px)] w-full max-w-lg overflow-y-auto rounded-[1.5rem] border border-white/[0.16] bg-white/[0.09] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl md:max-w-xl md:rounded-[1.75rem] md:p-8";

  const gradientClass =
    "pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.14] via-transparent to-[color:color-mix(in_srgb,var(--x-accent)_8%,transparent)] opacity-90";

  const closeBtnClass =
    "absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.08] text-white shadow-[0_8px_28px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-white/[0.22] hover:bg-white/[0.14] md:right-4 md:top-4";

  const primaryBtnClass =
    "inline-flex h-12 flex-1 items-center justify-center rounded-full border border-white/[0.35] bg-white/[0.18] px-6 text-sm font-semibold text-white shadow-[0_10px_36px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:border-white/[0.45] hover:bg-white/[0.24] sm:min-w-[10rem] sm:flex-none";

  const secondaryBtnClass =
    "inline-flex h-12 flex-1 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.05] px-6 text-sm font-medium text-white/80 backdrop-blur-xl transition hover:border-white/[0.18] hover:bg-white/[0.09] sm:min-w-[8rem] sm:flex-none";

  const node = (
    <AnimatePresence mode="wait">
      {overlay ? (
        <motion.div
          key={overlayMotionKey(overlay)}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          role="presentation"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.22 }}
        >
          <motion.button
            type="button"
            aria-label={t("modalClose")}
            className="absolute inset-0 cursor-pointer bg-black/75 backdrop-blur-md"
            onClick={onClose}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={panelClass}
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: motionTokens.easeLuxury }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={gradientClass} aria-hidden />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className={closeBtnClass}
              aria-label={t("modalClose")}
            >
              <span className="text-lg leading-none" aria-hidden>
                ×
              </span>
            </button>

            <div className="relative pt-2">
              {overlay.kind === "contact" ? (
                <>
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/40">{t("indexKicker")}</p>
                  <h2 id={titleId} className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                    {tNav("startProject")}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/65 md:text-base">{t("contactModalBody")}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link href={`/${locale}/contact`} onClick={onClose} className={primaryBtnClass}>
                      {t("modalGoContact")}
                    </Link>
                    <button type="button" onClick={onClose} className={secondaryBtnClass}>
                      {t("modalClose")}
                    </button>
                  </div>
                </>
              ) : null}

              {overlay.kind === "work" ? (
                <>
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/40">{t("indexKicker")}</p>
                  <h2 id={titleId} className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                    {t("indexCtaWork")}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/65 md:text-base">{t("workModalBody")}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link href={`/${locale}/work`} onClick={onClose} className={primaryBtnClass}>
                      {t("modalGoWork")}
                    </Link>
                    <button type="button" onClick={onClose} className={secondaryBtnClass}>
                      {t("modalClose")}
                    </button>
                  </div>
                </>
              ) : null}

              {overlay.kind === "platform" ? (
                <>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.14] bg-white/[0.07] text-lg font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md md:h-16 md:w-16 md:rounded-[1.1rem]">
                    {overlay.name.slice(0, 1)}
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/40">{t("platformModalKicker")}</p>
                  <h2 id={titleId} className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                    {overlay.name}
                  </h2>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/65 md:text-base">
                    {t("platformModalBody", { name: overlay.name })}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <button type="button" onClick={onClose} className={secondaryBtnClass}>
                      {t("modalClose")}
                    </button>
                  </div>
                </>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return createPortal(node, document.body);
}
