"use client";

/* ─────────────────────────────────────────────────────
   SpotlightCard — a card that shows a very faint
   monochrome halo following the cursor (Vercel/Linear
   style tactile depth) and rises into view once.
   Styling comes from .card and .spotlight in globals.css.
   ───────────────────────────────────────────────────── */

import { motion } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface SpotlightCardProps {
  id?: string;
  className?: string;
  children: ReactNode;
  /** stagger delay (seconds) for the scroll-in animation */
  delay?: number;
}

export default function SpotlightCard({
  id,
  className = "",
  children,
  delay = 0,
}: SpotlightCardProps) {
  const reduce = useCalmMotion();

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  if (reduce) {
    return (
      <article id={id} onMouseMove={handleMove} className={`spotlight card ${className}`}>
        {children}
      </article>
    );
  }

  return (
    <motion.article
      id={id}
      onMouseMove={handleMove}
      className={`spotlight card ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.article>
  );
}
