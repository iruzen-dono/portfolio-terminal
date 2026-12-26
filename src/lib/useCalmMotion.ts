"use client";

/* ─────────────────────────────────────────────────────
   useCalmMotion — SSR-safe prefers-reduced-motion.
   motion's useReducedMotion() returns null on the server and
   true on the client: any markup that branches on it (initial
   props, early returns, conditional styles) mismatches during
   hydration under reduced motion. This hook stays false until
   after mount, then flips — server HTML and first client
   render always agree.
   ───────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useCalmMotion(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && reduce === true;
}
