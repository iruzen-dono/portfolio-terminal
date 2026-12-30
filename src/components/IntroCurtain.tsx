"use client";

/* ─────────────────────────────────────────────────────
   IntroCurtain — the site's boot animation (every hard load;
   client-side navigations keep the layout, so it never replays).

   The curtain is in the server HTML and visible by default:
   zero flash, and its entrance (wordmark, rule, meta) is pure
   CSS so it runs before hydration. JS only drives the counter,
   the status line and the shutter exit. Hidden by CSS under
   prefers-reduced-motion, and inside <noscript> in layout.tsx.
   Click, key or wheel skips straight to the shutter.
   ───────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useIsMac } from "@/lib/useIsMac";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_SHUTTER: [number, number, number, number] = [0.76, 0, 0.24, 1];
const STATUS = ["montage des vues", "réveil du terminal", "indexation des projets", "prêt"];
const RUN_MS = 1300;
const SHUTTER_MS = 700;

export default function IntroCurtain() {
  const reduce = useReducedMotion();
  const isMac = useIsMac();
  const [pct, setPct] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setGone(true);
      return;
    }

    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    let finished = false;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / RUN_MS);
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      setPct(100);
      body.style.overflow = previousOverflow;
      setExiting(true);
      window.setTimeout(() => setGone(true), SHUTTER_MS + 120);
    };

    const timer = window.setTimeout(finish, RUN_MS);
    const skip = () => {
      window.clearTimeout(timer);
      finish();
    };
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      body.style.overflow = previousOverflow;
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
    };
  }, [reduce]);

  if (gone) return null;

  const step = STATUS[Math.min(STATUS.length - 1, Math.floor((pct / 100) * STATUS.length))];

  return (
    <div className="intro-curtain" aria-hidden="true">
      <motion.div
        className="intro-half intro-half-top"
        animate={{ y: exiting ? "-101%" : "0%" }}
        transition={{ duration: SHUTTER_MS / 1000, ease: EASE_SHUTTER }}
      />
      <motion.div
        className="intro-half intro-half-bottom"
        animate={{ y: exiting ? "101%" : "0%" }}
        transition={{ duration: SHUTTER_MS / 1000, ease: EASE_SHUTTER }}
      />

      <motion.div
        className="intro-stage"
        animate={{ opacity: exiting ? 0 : 1, y: exiting ? -18 : 0 }}
        transition={{ duration: exiting ? 0.28 : 0, ease: EASE_OUT }}
      >
        <span className="intro-meta intro-tl">Jules Zhou — Portfolio</span>
        <span className="intro-meta intro-tr">Lomé, Togo · 2026</span>
        <span className="intro-meta intro-bl">portfolio-terminal</span>
        <span className="intro-meta intro-br">{isMac ? "⌘K" : "Ctrl K"} actions · ` terminal</span>

        <div className="intro-core">
          <span className="intro-title">
            <span className="intro-mask">
              <span>JULES</span>
            </span>
            <span className="intro-mask">
              <span>ZHOU</span>
            </span>
          </span>
          <span className="intro-rule" />
        </div>

        <div className="intro-bar">
          <span className="intro-status">{step}</span>
          <span className="intro-track">
            <span className="intro-fill" style={{ transform: `scaleX(${pct / 100})` }} />
          </span>
          <span className="intro-count">{String(pct).padStart(3, "0")}</span>
        </div>
      </motion.div>
    </div>
  );
}
