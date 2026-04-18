"use client";

import { motion, useReducedMotion } from "framer-motion";

function FloatIso({
  className,
  delay,
  children,
}: {
  className?: string;
  delay: number;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion() ?? false;
  return (
    <motion.div
      className={className}
      initial={false}
      animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, 0.8, 0] }}
      transition={{ duration: 5.2 + delay * 0.4, repeat: Infinity, ease: "easeInOut", delay }}
      aria-hidden
    >
      {children}
    </motion.div>
  );
}

/** Original abstract hero — same *energy* as a product grid preview, no third-party screenshots. */
export function ShopHeroVisual({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="relative min-h-[clamp(260px,48svh,720px)] w-full overflow-hidden md:min-h-[min(52svh,760px)]">
      <motion.div
        className="absolute inset-0"
        animate={
          reduce
            ? undefined
            : {
                opacity: [0.88, 1, 0.88],
              }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 90% 80% at 15% 10%, rgba(167, 139, 250, 0.38), transparent 52%)",
            "radial-gradient(ellipse 75% 70% at 85% 25%, rgba(34, 211, 238, 0.28), transparent 50%)",
            "radial-gradient(ellipse 70% 60% at 50% 95%, rgba(255, 181, 71, 0.22), transparent 55%)",
            "linear-gradient(165deg, #000000 0%, #0a0a0a 45%, #000000 100%)",
          ].join(","),
        }}
      />

      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <FloatIso className="absolute -right-[6%] top-[10%] w-[min(38vw,320px)] opacity-[0.88]" delay={0}>
        <svg viewBox="0 0 200 220" className="h-auto w-full" fill="none">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#a78bfa" fillOpacity="0.85" />
          <path d="M0 46 L52 74 L52 132 L0 104Z" fill="#6366f1" fillOpacity="0.55" />
          <path d="M52 74 L104 46 L104 104 L52 132Z" fill="#4c1d95" fillOpacity="0.65" />
        </svg>
      </FloatIso>
      <FloatIso className="absolute -left-[8%] bottom-[6%] w-[min(42vw,340px)] opacity-[0.82]" delay={0.6}>
        <svg viewBox="0 0 220 200" className="h-auto w-full" fill="none">
          <path d="M52 18 L104 46 L52 74 L0 46Z" fill="#fbbf24" fillOpacity="0.8" />
          <path d="M0 46 L52 74 L52 124 L0 96Z" fill="#f97316" fillOpacity="0.5" />
          <path d="M52 74 L104 46 L104 96 L52 124Z" fill="#ea580c" fillOpacity="0.62" />
        </svg>
      </FloatIso>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

      <div className="relative z-[1] flex h-full flex-col items-center justify-center px-6 py-10 text-center md:py-14">
        <p className="font-mono text-[10px] uppercase tracking-[0.38em] text-white/55 md:text-[11px]">{kicker}</p>
        <h2 className="mt-4 max-w-[16ch] text-balance text-[clamp(1.65rem,4.2vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white md:max-w-[20ch]">
          {title}
        </h2>
        <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-white/68 md:text-base">{subtitle}</p>
      </div>
    </div>
  );
}
