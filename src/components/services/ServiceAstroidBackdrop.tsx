"use client";

import { type MotionValue, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { motionTokens } from "@/components/ui/motion";

type Props = {
  scrollRotate?: MotionValue<number>;
  scrollScale?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
};

/**
 * Lavender / cyan mass — ambient loop (detail pages) or scroll + pointer (services showcase).
 */
export function ServiceAstroidBackdrop({ scrollRotate, scrollScale, mouseX, mouseY }: Props) {
  if (scrollRotate) {
    return (
      <ScrollBackdrop
        scrollRotate={scrollRotate}
        scrollScale={scrollScale}
        mouseX={mouseX}
        mouseY={mouseY}
      />
    );
  }
  return <AmbientBackdrop mouseX={mouseX} mouseY={mouseY} />;
}

function ScrollBackdrop({
  scrollRotate,
  scrollScale,
  mouseX,
  mouseY,
}: {
  scrollRotate: MotionValue<number>;
  scrollScale?: MotionValue<number>;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}) {
  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const mx = mouseX ?? fallbackX;
  const my = mouseY ?? fallbackY;
  const tx = useTransform(mx, [-0.5, 0.5], [30, -30]);
  const ty = useTransform(my, [-0.5, 0.5], [24, -24]);
  const txRing = useTransform(tx, (v) => v * -0.62);
  const tyRing = useTransform(ty, (v) => v * -0.62);
  const ringRotate = useTransform(scrollRotate, (r) => 45 + r * -0.35);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute h-[min(95vw,580px)] w-[min(95vw,580px)] rounded-[42%] bg-[radial-gradient(ellipse_at_35%_30%,rgba(196,181,253,0.48),rgba(34,211,238,0.16)_42%,transparent_68%)] opacity-[0.72] mix-blend-screen blur-[1px]"
        style={{ x: tx, y: ty, rotate: scrollRotate, scale: scrollScale }}
      />
      <motion.div
        className="absolute h-[min(72vw,420px)] w-[min(72vw,420px)] rounded-[35%] bg-gradient-to-br from-violet-500/12 via-transparent to-cyan-400/12 opacity-95"
        style={{ x: txRing, y: tyRing, rotate: ringRotate }}
      />
    </div>
  );
}

function AmbientBackdrop({
  mouseX,
  mouseY,
}: {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}) {
  const reduce = useReducedMotion() ?? false;
  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const mx = mouseX ?? fallbackX;
  const my = mouseY ?? fallbackY;
  const tx = useTransform(mx, [-0.5, 0.5], [26, -26]);
  const ty = useTransform(my, [-0.5, 0.5], [20, -20]);
  const txRing = useTransform(tx, (v) => v * -0.62);
  const tyRing = useTransform(ty, (v) => v * -0.62);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute h-[min(95vw,580px)] w-[min(95vw,580px)] rounded-[42%] bg-[radial-gradient(ellipse_at_35%_30%,rgba(196,181,253,0.48),rgba(34,211,238,0.16)_42%,transparent_68%)] opacity-[0.72] mix-blend-screen blur-[1px]"
        style={{ x: tx, y: ty }}
        animate={
          reduce
            ? undefined
            : {
                rotate: [0, 360],
                scale: [1, 1.08, 1],
              }
        }
        transition={
          reduce
            ? undefined
            : {
                rotate: { duration: 140, repeat: Infinity, ease: "linear" },
                scale: { duration: 14, repeat: Infinity, ease: motionTokens.easeLuxury },
              }
        }
      />
      <motion.div
        className="absolute h-[min(72vw,420px)] w-[min(72vw,420px)] rotate-45 rounded-[35%] bg-gradient-to-br from-violet-500/12 via-transparent to-cyan-400/12 opacity-95"
        style={{ x: txRing, y: tyRing }}
        animate={reduce ? undefined : { rotate: [45, 405] }}
        transition={reduce ? undefined : { duration: 160, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
