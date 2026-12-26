"use client";

/* ─────────────────────────────────────────────────────
   Reveal — a tiny motion wrapper: content rises and
   fades in once, when it scrolls into view (or on mount).
   Respects prefers-reduced-motion.
   ───────────────────────────────────────────────────── */

import { motion } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** true = animate on mount (hero), false = when scrolled into view */
  mount?: boolean;
}

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  mount = false,
}: RevealProps) {
  const reduce = useCalmMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const hidden = { opacity: 0, y };
  const shown = { opacity: 1, y: 0 };
  const transition = { duration: 0.55, delay, ease: EASE };

  if (mount) {
    return (
      <motion.div className={className} initial={hidden} animate={shown} transition={transition}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, margin: "0px 0px -90px 0px" }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
