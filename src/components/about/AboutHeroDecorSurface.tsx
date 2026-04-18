"use client";

import type { MotionValue } from "framer-motion";
import { motion, useTransform } from "framer-motion";

import { motionTokens } from "@/components/ui/motion";
import { IsoClusterBottomLeft, IsoClusterTopRight } from "@/components/about/AboutIsoSvg";

type Props = {
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  reduceMotion: boolean;
};

export function AboutHeroDecorSurface({ sx, sy, reduceMotion }: Props) {
  const trX = useTransform(sx, (v) => v * 1.35);
  const trY = useTransform(sy, (v) => v * 0.75);
  const blX = useTransform(sx, (v) => v * -1.1);
  const blY = useTransform(sy, (v) => v * -0.85);

  const floatTr = reduceMotion
    ? {}
    : {
        y: [0, -11, 0],
        rotate: [0, 0.6, 0],
      };
  const floatBl = reduceMotion
    ? {}
    : {
        y: [0, 9, 0],
        rotate: [0, -0.5, 0],
      };

  const drift = {
    duration: reduceMotion ? 0 : 5.2,
    repeat: reduceMotion ? 0 : Infinity,
    repeatType: "mirror" as const,
    ease: motionTokens.easeLuxury,
  };
  const driftSlow = {
    ...drift,
    duration: reduceMotion ? 0 : 6.8,
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden" aria-hidden>
      <motion.div
        className="absolute -right-[8%] top-[6%] w-[min(52vw,440px)] max-w-none sm:-right-[4%] md:top-[8%] md:w-[min(44vw,400px)] lg:-right-[2%] lg:w-[380px]"
        style={{ x: trX, y: trY }}
      >
        <motion.div animate={floatTr} transition={drift}>
          <IsoClusterTopRight className="h-auto w-full opacity-[0.92]" />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute -left-[10%] bottom-[2%] w-[min(56vw,460px)] sm:-left-[6%] md:bottom-[6%] md:w-[min(48vw,420px)] lg:-left-[4%] lg:w-[400px]"
        style={{ x: blX, y: blY }}
      >
        <motion.div animate={floatBl} transition={driftSlow}>
          <IsoClusterBottomLeft className="h-auto w-full opacity-[0.9]" />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_42%,rgba(253,252,248,0.97),transparent_72%)]" />
    </div>
  );
}
