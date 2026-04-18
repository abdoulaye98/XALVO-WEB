"use client";

import { useReducedMotion } from "framer-motion";

/** Place `prelude.webm` / `prelude.mp4` in `/public/home-prelude/`. */
const WEBM = "/home-prelude/prelude.webm";
const MP4 = "/home-prelude/prelude.mp4";

export function HomePreludeVideo() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      aria-hidden
      className="relative w-full overflow-hidden bg-black"
    >
      {reduce ? (
        <div className="aspect-video w-full bg-black" />
      ) : (
        <video
          className="aspect-video w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={WEBM} type="video/webm" />
          <source src={MP4} type="video/mp4" />
        </video>
      )}
    </section>
  );
}
