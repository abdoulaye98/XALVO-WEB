"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { motionTokens } from "@/components/ui/motion";
import { Reveal } from "@/components/ui/Reveal";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

type ReelItem = {
  key: string;
  title: string;
  body: string;
  imageSrc: string;
  // Put any/all formats in /public/showreel — browser will pick what it supports.
  videoSources?: Array<{ src: string; type: string }>;
};

export function ScrollShowreel() {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.showreel");
  const ref = useRef<HTMLElement | null>(null);

  const [isTouch, setIsTouch] = useState(false);
  const [takeoverOn, setTakeoverOn] = useState(false);
  useEffect(() => {
    const touch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    setIsTouch(Boolean(touch));
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Higher-end scroll feel: subtle parallax + staged crossfades between media.
  const mediaY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 18, reduce ? 0 : -18]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [reduce ? 1 : 1.01, 1, reduce ? 1 : 1.01]);

  const items: ReelItem[] = useMemo(
    () => [
      {
        key: "identity",
        title: t("identityTitle"),
        body: t("identityBody"),
        imageSrc: "/showreel/frame-01.svg",
        // Drop your real clips into `public/showreel/` (MP4/WebM/OGV supported).
        videoSources: [
          { src: "/showreel/clip-01.webm", type: "video/webm" },
          { src: "/showreel/clip-01.mp4", type: "video/mp4" },
          { src: "/showreel/clip-01.ogv", type: "video/ogg" },
        ],
      },
      {
        key: "social",
        title: t("socialTitle"),
        body: t("socialBody"),
        imageSrc: "/showreel/frame-02.svg",
        videoSources: [
          { src: "/showreel/clip-02.webm", type: "video/webm" },
          { src: "/showreel/clip-02.mp4", type: "video/mp4" },
          { src: "/showreel/clip-02.ogv", type: "video/ogg" },
        ],
      },
      {
        key: "tools",
        title: t("toolsTitle"),
        body: t("toolsBody"),
        imageSrc: "/showreel/frame-03.svg",
        videoSources: [
          { src: "/showreel/clip-03.webm", type: "video/webm" },
          { src: "/showreel/clip-03.mp4", type: "video/mp4" },
          { src: "/showreel/clip-03.ogv", type: "video/ogg" },
        ],
      },
    ],
    [t]
  );

  // Crossfade windows (3 chapters).
  // 0: [0..0.33], 1: [0.33..0.66], 2: [0.66..1]
  const o0 = useTransform(
    scrollYProgress,
    [0, 0.26, 0.36, 1],
    [1, 1, 0, 0]
  );
  const o1 = useTransform(
    scrollYProgress,
    [0, 0.28, 0.38, 0.61, 0.71, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const o2 = useTransform(
    scrollYProgress,
    [0, 0.63, 0.73, 1],
    [0, 0, 1, 1]
  );

  const a0 = useTransform(scrollYProgress, [0, 0.26, 0.36, 1], [1, 1, 0.55, 0.55]);
  const a1 = useTransform(scrollYProgress, [0, 0.28, 0.38, 0.61, 0.71, 1], [0.55, 0.55, 1, 1, 0.55, 0.55]);
  const a2 = useTransform(scrollYProgress, [0, 0.63, 0.73, 1], [0.55, 0.55, 1, 1]);

  // Best: end takeover (card -> full-screen), then hold.
  const takeover = useTransform(scrollYProgress, [0.66, 0.88], [0, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0.66, 0.88], [1, 0.62]);
  const captionOpacity = useTransform(scrollYProgress, [0.86, 0.9, 0.97], [1, 1, 0]);
  const radius = useTransform(takeover, [0, 1], [24, 0]);

  useEffect(() => {
    if (reduce) {
      setTakeoverOn(false);
      return;
    }
    const unsub = scrollYProgress.on("change", (v) => {
      // Turn on early so the transition feels continuous.
      setTakeoverOn(v >= 0.64 && v <= 0.995);
    });
    return () => unsub();
  }, [reduce, scrollYProgress]);

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-16">
      <Reveal>
        <div className="mb-10">
          <div className="text-xs tracking-[0.26em] uppercase text-white/76">
            {t("eyebrow")}
          </div>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-2xl text-white/85">{t("body")}</p>
        </div>
      </Reveal>

      {/* Flex-style: sticky media that animates between chapters */}
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div className="space-y-10">
          <motion.div
            style={{ opacity: a0 }}
            className="rounded-[var(--x-r-md)] bg-white/[0.10] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="text-lg font-medium text-white">{items[0].title}</div>
              <span className="h-2 w-2 rounded-full bg-[color:var(--x-accent)] opacity-80" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/82">{items[0].body}</p>
          </motion.div>

          <div className="h-[22vh]" />

          <motion.div
            style={{ opacity: a1 }}
            className="rounded-[var(--x-r-md)] bg-white/[0.10] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="text-lg font-medium text-white">{items[1].title}</div>
              <span className="h-2 w-2 rounded-full bg-[color:var(--x-accent)] opacity-80" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/82">{items[1].body}</p>
          </motion.div>

          <div className="h-[22vh]" />

          <motion.div
            style={{ opacity: a2 }}
            className="rounded-[var(--x-r-md)] bg-white/[0.10] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="text-lg font-medium text-white">{items[2].title}</div>
              <span className="h-2 w-2 rounded-full bg-[color:var(--x-accent)] opacity-80" />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/82">{items[2].body}</p>
          </motion.div>
        </div>

        <div className="md:sticky md:top-20">
          {/* Reserve card space in the grid column (prevents layout jumps). */}
          <div className="relative aspect-[16/10]" />

          <motion.div
            className={
              takeoverOn
                ? "fixed left-0 top-0 z-30 h-[100vh] w-[100vw]"
                : "absolute inset-0"
            }
            style={takeoverOn ? undefined : { y: mediaY, scale: mediaScale }}
          >
            <motion.div
              className="group relative h-full w-full overflow-hidden bg-black/40"
              style={{
                borderRadius: takeoverOn ? radius : "var(--x-r-lg)",
                boxShadow: "var(--x-shadow-sm)",
              }}
            >
              <div className="relative h-full w-full">
                <motion.div className="absolute inset-0" style={{ opacity: o0 }}>
                  <MediaFrame
                    title={items[0].title}
                    imageSrc={items[0].imageSrc}
                    videoSources={items[0].videoSources}
                    priority
                    autoplayWhenVisible={!isTouch}
                    playOnHover={!isTouch}
                    enableTapToPlay={isTouch}
                  />
                </motion.div>
                <motion.div className="absolute inset-0" style={{ opacity: o1 }}>
                  <MediaFrame
                    title={items[1].title}
                    imageSrc={items[1].imageSrc}
                    videoSources={items[1].videoSources}
                    priority={false}
                    autoplayWhenVisible={!isTouch}
                    playOnHover={!isTouch}
                    enableTapToPlay={isTouch}
                  />
                </motion.div>
                <motion.div className="absolute inset-0" style={{ opacity: o2 }}>
                  <MediaFrame
                    title={items[2].title}
                    imageSrc={items[2].imageSrc}
                    videoSources={items[2].videoSources}
                    priority={false}
                    autoplayWhenVisible={!isTouch}
                    playOnHover={!isTouch}
                    enableTapToPlay={isTouch}
                  />
                </motion.div>

                <motion.div
                  className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05),rgba(0,0,0,0.55))]"
                  style={{ opacity: overlayOpacity }}
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <motion.div
                    style={{ opacity: captionOpacity }}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.13] px-4 py-2 text-xs tracking-[0.22em] uppercase text-white/85 backdrop-blur"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--x-accent)]" />
                    {t("title")}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="mt-4 text-xs text-white/72">{t("replaceNote")}</div>
        </div>
      </div>

      {/* Extra scroll space for the end takeover hold */}
      <div className="h-[180vh]" />
    </section>
  );
}

function MediaFrame({
  title,
  imageSrc,
  videoSources,
  priority,
  autoplayWhenVisible,
  playOnHover,
  enableTapToPlay,
}: {
  title: string;
  imageSrc: string;
  videoSources?: Array<{ src: string; type: string }>;
  priority: boolean;
  autoplayWhenVisible: boolean;
  playOnHover: boolean;
  enableTapToPlay: boolean;
}) {
  const reduce = useReducedMotion() ?? false;
  const t = useTranslations("home.showreel");
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoOk, setVideoOk] = useState(Boolean(videoSources?.length));
  const [userStarted, setUserStarted] = useState(false);

  useEffect(() => {
    if (!autoplayWhenVisible || reduce) return;
    if (!videoOk || !videoRef.current) return;

    const el = videoRef.current;
    const obs = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (!e) return;
        if (e.isIntersecting) {
          void el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [autoplayWhenVisible, reduce, videoOk]);

  function play() {
    if (!videoRef.current) return;
    setUserStarted(true);
    void videoRef.current.play().catch(() => {});
  }

  function pause() {
    if (!videoRef.current) return;
    if (enableTapToPlay && userStarted) return;
    videoRef.current.pause();
  }

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={playOnHover && !reduce ? play : undefined}
      onMouseLeave={playOnHover && !reduce ? pause : undefined}
      onClick={enableTapToPlay ? play : undefined}
      role={enableTapToPlay ? "button" : undefined}
      tabIndex={enableTapToPlay ? 0 : undefined}
      onKeyDown={
        enableTapToPlay
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") play();
            }
          : undefined
      }
    >
      {videoOk && videoSources?.length && !reduce ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          muted
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          onError={() => setVideoOk(false)}
          poster={imageSrc}
        >
          {videoSources.map((s) => (
            <source key={s.src} src={s.src} type={s.type} />
          ))}
        </video>
      ) : (
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={priority}
        />
      )}

      {enableTapToPlay && !userStarted ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.13] px-4 py-2 text-xs tracking-[0.22em] uppercase text-white/88 shadow-[0_18px_60px_rgba(0,0,0,0.55)] backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[color:var(--x-accent)]" />
            {t("tapToPlay")}
          </div>
        </div>
      ) : null}
    </div>
  );
}

