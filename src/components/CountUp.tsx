"use client";

/* ─────────────────────────────────────────────────────
   CountUp — counts from 0 to `to` once, when the number
   scrolls into view. SSR renders the final value (so the
   static HTML stays correct); the animation only starts
   once the element is visible. Respects reduced motion.
   ───────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

interface CountUpProps {
  to: number;
  duration?: number;
  className?: string;
}

export default function CountUp({ to, duration = 900, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const started = useRef(false);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (reduce || started.current) return;
    if (!inView) {
      setValue(0);
      return;
    }
    started.current = true;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("fr-FR")}
    </span>
  );
}
