"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { sampleColorAt } from "@/components/ui/cursorSample";

/** Soft outer halo — Jala-style ambient follower */
const SPRING_HALO = { stiffness: 120, damping: 20, mass: 0.55 };
/** Tighter inner dot */
const SPRING_DOT = { stiffness: 380, damping: 28, mass: 0.32 };

const HALO = 52;
const HALO_MD = 64;
const DOT = 4;
const DOT_MD = 5;

/**
 * Custom cursor follower (inspired by premium studio sites): blurred halo + crisp dot,
 * both spring-smoothed. Disabled for touch / reduced-motion.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
  }, []);

  if (!enabled) return null;

  return <CursorGlowLayers />;
}

function CursorGlowLayers() {
  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const [rgb, setRgb] = useState({ r: 245, g: 244, b: 240 });
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef({ x: -1, y: -1 });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const sync = () => document.body.classList.toggle("xalvo-cursor-glow", mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      document.body.classList.remove("xalvo-cursor-glow");
      mq.removeEventListener("change", sync);
    };
  }, []);

  const hx = useSpring(mx, SPRING_HALO);
  const hy = useSpring(my, SPRING_HALO);
  const dx = useSpring(mx, SPRING_DOT);
  const dy = useSpring(my, SPRING_DOT);

  const haloLeft = useTransform(hx, (v) => `${v - HALO}px`);
  const haloTop = useTransform(hy, (v) => `${v - HALO}px`);
  const haloLeftMd = useTransform(hx, (v) => `${v - HALO_MD}px`);
  const haloTopMd = useTransform(hy, (v) => `${v - HALO_MD}px`);

  const dotLeft = useTransform(dx, (v) => `${v - DOT}px`);
  const dotTop = useTransform(dy, (v) => `${v - DOT}px`);
  const dotLeftMd = useTransform(dx, (v) => `${v - DOT_MD}px`);
  const dotTopMd = useTransform(dy, (v) => `${v - DOT_MD}px`);

  useEffect(() => {
    const flush = () => {
      rafRef.current = null;
      const { x, y } = pendingRef.current;
      if (x < 0 || y < 0) return;
      setRgb(sampleColorAt(x, y));
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx.set(e.clientX);
      my.set(e.clientY);
      pendingRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [mx, my]);

  const { r, g, b } = rgb;
  const haloFill = `rgba(${r},${g},${b},0.16)`;
  const dotFill = `rgba(${r},${g},${b},0.88)`;
  const dotRing = `0 0 0 1px rgba(${r},${g},${b},0.35)`;

  return (
    <>
      {/* Mobile / default halo size */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[5000] block h-[104px] w-[104px] rounded-full blur-[14px] transition-[background-color] duration-100 ease-out md:hidden"
        style={{ left: haloLeft, top: haloTop, backgroundColor: haloFill }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[5000] hidden h-[128px] w-[128px] rounded-full blur-[18px] transition-[background-color] duration-100 ease-out md:block"
        style={{ left: haloLeftMd, top: haloTopMd, backgroundColor: haloFill }}
      />

      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[5001] block h-2 w-2 rounded-full transition-[background-color,box-shadow] duration-100 ease-out md:hidden"
        style={{
          left: dotLeft,
          top: dotTop,
          backgroundColor: dotFill,
          boxShadow: dotRing,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[5001] hidden h-2.5 w-2.5 rounded-full transition-[background-color,box-shadow] duration-100 ease-out md:block"
        style={{
          left: dotLeftMd,
          top: dotTopMd,
          backgroundColor: dotFill,
          boxShadow: dotRing,
        }}
      />
    </>
  );
}
