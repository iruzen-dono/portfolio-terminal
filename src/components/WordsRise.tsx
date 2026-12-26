"use client";

/* ─────────────────────────────────────────────────────
   WordsRise — splits a string into words that rise out
   of a mask one after another. Mount by default (hero),
   `inView` waits for the element to scroll into view.
   Respects prefers-reduced-motion (renders flat text).
   ───────────────────────────────────────────────────── */

import { motion } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface WordsRiseProps {
  text: string;
  className?: string;
  /** seconds before the first word */
  delay?: number;
  /** seconds between words */
  stagger?: number;
  /** animate when scrolled into view instead of on mount */
  inView?: boolean;
}

export default function WordsRise({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  inView = false,
}: WordsRiseProps) {
  const reduce = useCalmMotion();
  const words = text.split(" ");

  if (reduce) return <span className={className}>{text}</span>;

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "112%" }}
            {...(inView
              ? {
                  whileInView: { y: "0%" },
                  viewport: { once: true, margin: "0px 0px -12% 0px" },
                }
              : { animate: { y: "0%" } })}
            transition={{ duration: 0.72, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
