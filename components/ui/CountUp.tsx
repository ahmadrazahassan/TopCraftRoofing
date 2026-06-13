"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface CountUpProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  suffixClassName?: string;
}

/**
 * Counts from 0 up to `end` when scrolled into view. Writes directly to the
 * DOM node on each frame to avoid re-rendering the tree. Honors reduced motion.
 */
export function CountUp({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
  suffixClassName,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduceMotion) {
      node.textContent = end.toFixed(decimals);
      return;
    }
    if (!inView) return;

    const controls = animate(0, end, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        node.textContent = value.toFixed(decimals);
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, end, decimals, duration]);

  return (
    <span className={className}>
      {prefix}
      <span ref={ref}>{(0).toFixed(decimals)}</span>
      {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
    </span>
  );
}
