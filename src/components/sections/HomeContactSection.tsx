"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { motionTokens } from "@/components/ui/motion";
import { CONTACT_HELP_TOPICS, isContactHelpTopic } from "@/lib/contact-form";

type FormStatus = "idle" | "loading" | "success" | "error";
type PanelView = "hero" | "contact";

/** Tight stack: eyebrow, headline, buttons read as one block */
const contactHeroStackGap = "gap-3 sm:gap-4 md:gap-5";

function ContactCtaArchFull({ reduce, phrase }: { reduce: boolean; phrase: string }) {
  const uid = useId().replace(/:/g, "");
  const pathId = `contact-ring-full-${uid}`;
  const normalized = phrase.trim().replace(/\s+/g, " ");
  // NBSP between words inside the phrase. Between copies: ZWNJ + NBSP so SVG never collapses
  // the gap (avoids “touch” + “Get” reading as “GetGe” on the path).
  const atomic = normalized.replace(/ /g, "\u00A0");
  const segment = `${atomic}\u200C\u00A0`;
  // No textLength/lengthAdjust — those stretch gaps.
  // Enough repeats to wrap the ring tightly without giant holes.
  const loop = Array.from({ length: 42 }, () => segment).join("");

  const cx = 1200;
  const cy = 1200;
  const r = 1100;
  // Full circle path (we clip to top window). Rotation is seamless: no "reset pause".
  const d = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.02} ${cy - r}`;

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {/* Masked arc window: always visible, never bleeds into header */}
      <div className="absolute inset-0 z-[1] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_4%,black_78%,transparent_100%)]">
        <svg
          className="absolute left-1/2 top-0 h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-[0%]"
          viewBox="0 0 2400 2400"
          preserveAspectRatio="xMidYMid meet"
        >
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              from={`0 ${cx} ${cy}`}
              to={reduce ? `0 ${cx} ${cy}` : `360 ${cx} ${cy}`}
              dur={reduce ? "1s" : "22s"}
              repeatCount="indefinite"
            />
            <defs>
              <path id={pathId} d={d} fill="none" />
            </defs>
            <text
              xmlSpace="preserve"
              fill="currentColor"
              className="fill-white/[0.58]"
              style={{
                fontSize: 200,
                fontWeight: 900,
                letterSpacing: "0.01em",
                fontVariantLigatures: "none",
                fontFeatureSettings: '"liga" 0, "clig" 0, "dlig" 0, "calt" 0',
              }}
            >
              <textPath href={`#${pathId}`} startOffset="0%" textAnchor="start">
                {loop}
              </textPath>
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/** Static headline for dark hero */
function ContactCtaHeadline({ reduce }: { reduce: boolean }) {
  const t = useTranslations("home.contactSection");
  const locale = useLocale();

  return (
    <h2
      id="home-contact-cta-heading"
      className="mx-auto flex max-w-[min(100%,52rem)] flex-col items-center gap-2 text-balance text-center text-white sm:gap-2.5"
    >
      <motion.span
        className="block text-[clamp(1.6rem,5vw,3.65rem)] font-medium leading-[1.1] tracking-[-0.02em]"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : { delay: 0.05, duration: 0.95, ease: motionTokens.easeLuxury }
        }
      >
        {t("ctaHeadlineLine1")}
      </motion.span>
      <motion.span
        className="relative block"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : { delay: 0.12, duration: 1.05, ease: motionTokens.easeLuxury }
        }
      >
        <span
          className="inline-block max-w-full text-[clamp(2rem,8.5vw,5.85rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
          lang={locale === "fr" ? "fr" : "en"}
        >
          {t("ctaHeadlineLine2")}
        </span>
      </motion.span>
    </h2>
  );
}

export function HomeContactSection() {
  const t = useTranslations("home.contactSection");
  /**
   * Default true until mount so SSR + first client paint match (no spin / no motion deltas).
   * After hydrate, sync real prefers-reduced-motion — avoids hydration errors from useReducedMotion / whileInView.
   */
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [panel, setPanel] = useState<PanelView>("hero");
  const [helpTopicsError, setHelpTopicsError] = useState<string | null>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const tServices = useTranslations("services");

  const goHero = useCallback(() => setPanel("hero"), []);

  useEffect(() => {
    if (panel === "hero") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") goHero();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, goHero]);

  useEffect(() => {
    if (panel !== "contact") return;
    const id = window.requestAnimationFrame(() => firstFieldRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [panel]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const rawTopics = fd.getAll("helpTopics");
    const helpTopics = rawTopics.filter(isContactHelpTopic);

    if (helpTopics.length === 0) {
      setHelpTopicsError(t("helpTopicsError"));
      setStatus("idle");
      return;
    }
    setHelpTopicsError(null);

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, helpTopics }),
      });
      if (!res.ok) throw new Error("bad_status");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const panelTransition = {
    duration: motionTokens.durationSlow,
    ease: motionTokens.easeLuxury,
  };

  return (
    <section
      id="contact"
      aria-labelledby={panel === "hero" ? "home-contact-cta-heading" : undefined}
      aria-label={panel === "contact" ? t("formRegionLabel") : undefined}
      className="relative scroll-mt-[var(--header-h,4rem)] bg-black text-white"
    >
      <div
        className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-black"
      >
        {panel === "hero" ? (
          <>
            <div className="pointer-events-none absolute inset-0 bg-black" aria-hidden />
            <ContactCtaArchFull reduce={reduce} phrase={t("archMarqueePhrase")} />
            <div
              className="pointer-events-none absolute -left-[25%] top-[8%] h-[min(85vw,480px)] w-[min(85vw,480px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.10),transparent_65%)] blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-[20%] bottom-[12%] h-[min(75vw,420px)] w-[min(75vw,420px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.08),transparent_62%)] blur-3xl"
              aria-hidden
            />
          </>
        ) : (
          <div className="pointer-events-none absolute inset-0 bg-black" aria-hidden />
        )}

        <div
          className={`relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 pb-10 pt-[max(1rem,var(--header-h,4.5rem))] md:pb-14 md:pt-[max(1.25rem,var(--header-h,5rem))] ${
            panel === "hero" ? "text-center text-white" : "text-left text-white"
          }`}
        >
          <AnimatePresence mode="wait">
            {panel === "hero" ? (
              <motion.div
                key="hero"
                className={`flex w-full max-w-6xl flex-col items-center ${contactHeroStackGap}`}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={reduce ? { duration: 0 } : panelTransition}
              >
                <motion.p
                  className="font-mono text-[10px] tracking-[0.45em] text-white/68"
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { duration: 1, ease: motionTokens.easeLuxury }
                  }
                >
                  {t("ctaEyebrow")}
                </motion.p>
                <ContactCtaHeadline reduce={reduce} />

                <motion.div
                  className="flex w-full max-w-md flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center sm:justify-center"
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { delay: 0.18, duration: 1.05, ease: motionTokens.easeLuxury }
                  }
                >
                  <button
                    type="button"
                    onClick={() => setPanel("contact")}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-white/[0.45] bg-white/[0.92] px-8 text-sm font-semibold text-neutral-950 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:bg-white"
                  >
                    {t("btnStartProject")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanel("contact")}
                    className="inline-flex h-12 items-center justify-center rounded-full bg-white/[0.10] px-8 text-sm font-semibold text-white transition hover:bg-white/[0.17]"
                  >
                    {t("btnContact")}
                  </button>
                </motion.div>
              </motion.div>
            ) : null}

            {panel === "contact" ? (
              <motion.div
                key="contact"
                id="contact-form-panel"
                role="region"
                aria-label={t("formRegionLabel")}
                className="w-full max-w-lg"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                transition={reduce ? { duration: 0 } : panelTransition}
              >
                <div className="mb-8 flex justify-between gap-4 sm:items-center">
                  <button
                    ref={backBtnRef}
                    type="button"
                    onClick={goHero}
                    className="shrink-0 rounded-full border border-white/[0.22] bg-white/[0.13] px-4 py-2 text-xs font-medium text-white/88 shadow-[0_8px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl transition hover:bg-white/[0.17] hover:text-white"
                  >
                    {t("backToCta")}
                  </button>
                </div>

                <h3 className="mt-2 text-base font-medium tracking-tight text-white">
                  {t("contactInfoHeading")}
                </h3>

                <form className="mt-6 space-y-8" onSubmit={onSubmit} noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="sr-only">{t("labelName")}</span>
                      <input
                        ref={firstFieldRef}
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t("placeholderName")}
                        className="w-full rounded-xl border border-white/[0.22] bg-white/[0.10] px-4 py-3.5 text-sm text-white placeholder:text-white/62 outline-none backdrop-blur-xl transition focus:border-white/25 focus:ring-2 focus:ring-white/15"
                      />
                    </label>
                    <label className="block">
                      <span className="sr-only">{t("labelEmail")}</span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={t("placeholderEmail")}
                        className="w-full rounded-xl border border-white/[0.22] bg-white/[0.10] px-4 py-3.5 text-sm text-white placeholder:text-white/62 outline-none backdrop-blur-xl transition focus:border-white/25 focus:ring-2 focus:ring-white/15"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="sr-only">{t("labelMessage")}</span>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      minLength={10}
                      placeholder={t("placeholderMessage")}
                      className="w-full resize-y rounded-xl border border-white/[0.22] bg-white/[0.10] px-4 py-3.5 text-sm text-white placeholder:text-white/62 outline-none backdrop-blur-xl transition focus:border-white/25 focus:ring-2 focus:ring-white/15"
                    />
                  </label>

                  <fieldset>
                    <legend className="flex items-baseline gap-1 text-sm font-medium text-white">
                      {t("labelHelp")}
                      <span className="text-red-500" aria-hidden>
                        *
                      </span>
                      <span className="sr-only">{t("requiredStar")}</span>
                    </legend>
                    <div className="mt-3 space-y-3">
                      {CONTACT_HELP_TOPICS.map((value) => (
                        <label
                          key={value}
                          className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.22] bg-white/[0.10] px-3 py-2.5 text-sm text-white/90 shadow-[0_8px_28px_rgba(0,0,0,0.2)] backdrop-blur-md transition hover:border-white/[0.20] hover:bg-white/[0.17]"
                        >
                          <input
                            type="checkbox"
                            name="helpTopics"
                            value={value}
                            className="h-4 w-4 shrink-0 rounded border border-white/20 bg-white/[0.13] text-white accent-white backdrop-blur-sm focus:ring-2 focus:ring-white/25"
                          />
                          {tServices(value)}
                        </label>
                      ))}
                    </div>
                    {helpTopicsError ? (
                      <p className="mt-2 text-sm text-red-400" role="alert">
                        {helpTopicsError}
                      </p>
                    ) : null}
                  </fieldset>

                  {status === "success" ? (
                    <p className="text-sm text-emerald-400" role="status">
                      {t("success")}
                    </p>
                  ) : null}
                  {status === "error" ? (
                    <p className="text-sm text-red-400" role="alert">
                      {t("error")}
                    </p>
                  ) : null}

                  <div className="space-y-4 pt-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="flex h-14 w-full items-center justify-center rounded-full border border-white/[0.45] bg-white/[0.88] text-sm font-semibold text-neutral-950 shadow-[0_12px_48px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "loading" ? t("sending") : t("submit")}
                    </button>
                    <p className="text-center text-xs text-white/62">{t("privacyHint")}</p>
                  </div>
                </form>
              </motion.div>
            ) : null}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
