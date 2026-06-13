"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface HeroVideoProps {
  src: string;
  className?: string;
}

/**
 * Full-bleed autoplaying background video with a subtle scroll parallax.
 * Muted + playsInline so it autoplays on mobile; the slight upward scale keeps
 * the frame filled while the parallax translate runs.
 */
export function HeroVideo({ src, className = "" }: HeroVideoProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div
      ref={ref}
      className={`relative left-1/2 h-[70vh] w-screen -translate-x-1/2 overflow-hidden ${className}`}
    >
      <motion.video
        style={reduceMotion ? undefined : { y }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Top Craft Roofing crew installing a new roof"
        className="absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover"
      >
        <source src={src} type="video/mp4" />
      </motion.video>
      {/* Subtle dark veil for text/scroll legibility — flat color, no gradient */}
      <div className="absolute inset-0 bg-dark/10" aria-hidden="true" />
    </div>
  );
}
