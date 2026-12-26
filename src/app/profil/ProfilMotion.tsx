"use client";

/* ─────────────────────────────────────────────────────
   ProfilMotion — the motion layer of the paper CV (/profil).
   - SheetProgress : 2 px accent line at the very top, fills with scroll
   - IndexRail     : xl-only margin index (01 Projets … 04 Formation), follows reading
   - RuleDraw      : hairline under a section title that draws in from the left
   - AccentBar     : the teal bar of the "Recherche de stage" callout, draws down
   - Figure        : one counter cell (CountUp when the value is a number)
   - SkillRow      : one dt/dd row of the skills list, rises on scroll
   All of it is off under prefers-reduced-motion; print CSS forces everything visible.
   ───────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import CountUp from "@/components/CountUp";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const ACCENT = "#14524b";

/* ── 1. Top reading line ────────────────────────────── */
export function SheetProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const reduce = useCalmMotion();
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left print:hidden"
      style={{ scaleX, backgroundColor: ACCENT }}
    />
  );
}

/* ── 2. Margin index (xl) ───────────────────────────── */
export function IndexRail({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const visible: Record<string, boolean> = {};
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible[entry.target.id] = entry.isIntersecting;
        /* deepest visible section wins when two share the reading band */
        setActive([...items].reverse().find((it) => visible[it.id])?.id ?? null);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    for (const it of items) {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    }
    const onScroll = () => setShown(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav
      aria-label="Sections du profil"
      className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-300 xl:flex print:hidden"
      style={{ opacity: shown ? 1 : 0, pointerEvents: shown ? "auto" : "none" }}
    >
      {items.map((it, i) => {
        const isActive = active === it.id;
        return (
          <a
            key={it.id}
            href={`#${it.id}`}
            aria-current={isActive ? "location" : undefined}
            className="group flex items-center gap-2.5"
          >
            <span
              aria-hidden="true"
              className={`block h-px transition-all duration-300 ${
                isActive ? "w-5" : "w-2.5 group-hover:w-4"
              }`}
              style={{ backgroundColor: isActive ? ACCENT : "#c9c9c9" }}
            />
            <span
              className="font-mono text-[10px] tabular-nums transition-colors duration-200"
              style={{ color: isActive ? ACCENT : "#a8a8a8" }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={`text-[11px] uppercase tracking-[0.14em] transition-all duration-200 ${
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
              }`}
              style={{ color: isActive ? "#121212" : "#4a4a4a" }}
            >
              {it.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

/* ── 3. Rule that draws in ──────────────────────────── */
export function RuleDraw({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useCalmMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={className}
      style={{ display: "block", originX: 0 }}
      initial={reduce ? undefined : { scaleX: 0 }}
      whileInView={reduce ? undefined : { scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    />
  );
}

/* ── 4. Accent bar of the callout ───────────────────── */
export function AccentBar() {
  const reduce = useCalmMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 block h-full w-[3px]"
      style={{ backgroundColor: ACCENT, originY: 0 }}
      initial={reduce ? undefined : { scaleY: 0 }}
      whileInView={reduce ? undefined : { scaleY: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.65, ease: EASE }}
    />
  );
}

/* ── 5. Counter cell ────────────────────────────────── */
export function Figure({
  value,
  label,
  className = "",
  valueClassName = "",
  labelClassName = "",
  delay = 0,
}: {
  value: string;
  label: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
  delay?: number;
}) {
  const reduce = useCalmMotion();
  const numeric = /^\d+$/.test(value);
  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y: 14 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      <div className={valueClassName}>{numeric ? <CountUp to={Number(value)} /> : value}</div>
      <div className={labelClassName}>{label}</div>
    </motion.div>
  );
}

/* ── 6. Skills row ──────────────────────────────────── */
export function SkillRow({
  term,
  desc,
  className = "",
  delay = 0,
}: {
  term: string;
  desc: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useCalmMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y: 10 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -30px 0px" }}
      transition={{ duration: 0.45, delay, ease: EASE }}
    >
      <dt>{term}</dt>
      <dd>{desc}</dd>
    </motion.div>
  );
}
