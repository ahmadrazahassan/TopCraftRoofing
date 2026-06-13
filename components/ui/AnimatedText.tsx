"use client";

import { Fragment } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

interface AnimatedTextProps {
  /** Use "\n" to force line breaks. */
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

// Each word rises and sharpens into focus. Expo-out easing + a short blur give
// the smooth, weighted cascade used on premium marketing sites — and because
// it's per-word (no line mask) it stays clean when headings wrap on mobile.
const wordVariants: Variants = {
  hidden: { y: 36, opacity: 0, filter: "blur(8px)" },
  visible: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * Word-by-word reveal for headings: a staggered rise + blur-in. Falls back to
 * plain static text when the user prefers reduced motion.
 */
export function AnimatedText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  once = true,
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();
  const lines = text.split("\n");

  if (reduceMotion) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </span>
    );
  }

  return (
    <motion.span
      className={className}
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.3 }}
    >
      {lines.map((line, lineIndex) => {
        const words = line.split(" ");
        return (
          <span key={lineIndex} className="block">
            {words.map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                <motion.span
                  variants={wordVariants}
                  className="inline-block will-change-[transform,opacity,filter]"
                >
                  {word}
                </motion.span>
                {wordIndex < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </span>
        );
      })}
    </motion.span>
  );
}
