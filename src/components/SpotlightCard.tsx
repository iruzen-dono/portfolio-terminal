"use client";

/* ─────────────────────────────────────────────────────
   SpotlightCard — a card that shows a very faint
   monochrome halo following the cursor (Vercel/Linear
   style tactile depth). Styling comes from .card and
   .spotlight in globals.css.
   ───────────────────────────────────────────────────── */

import { useRef, type ReactNode } from "react";

interface SpotlightCardProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function SpotlightCard({ id, className = "", children }: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article ref={ref} id={id} onMouseMove={handleMove} className={`spotlight card ${className}`}>
      {children}
    </article>
  );
}
