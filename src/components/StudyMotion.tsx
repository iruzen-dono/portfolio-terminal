"use client";

/* ─────────────────────────────────────────────────────
   StudyMotion — the motion layer of the case studies
   (/projects/[slug], dark zinc).
   - StudyProgress : 2 px line at the top, fills with scroll
   - StudyBackdrop : grid + faint hero glow, drift with scroll
   - SectionLabel  : mono uppercase label + hairline that draws in
   - CoverFrame    : the cover image inside a frame, gentle parallax
   - StatGrid      : the four numbers — hairline draws, CountUp counts
   - DemoFrame     : the demo gif in a little window chrome
   - PointList     : numbered "ce qu'il y a dedans" rows, staggered
   - StackChips    : stack chips, staggered in
   - NextStudy     : big link to the other case study (magnetic)
   - NameBand      : scroll-velocity band with the project name
   Everything is off under prefers-reduced-motion.
   ───────────────────────────────────────────────────── */

import { useEffect, useRef, type ReactNode, ViewTransition } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { ArrowUpRight } from "lucide-react";
import CountUp from "./CountUp";
import Magnet from "./Magnet";
import Reveal from "./Reveal";
import ScrollVelocity from "./ScrollVelocity";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ── 1. Top reading line ────────────────────────────── */
export function StudyProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const reduce = useCalmMotion();
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="print-hide pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-zinc-50"
      style={{ scaleX }}
    />
  );
}

/* ── 2. Backdrop: grid + glow ───────────────────────── */
export function StudyBackdrop() {
  const reduce = useCalmMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 160]);
  const gridOpacity = useTransform(scrollY, [0, 800], [1, 0.25]);

  return (
    <div aria-hidden="true" className="print-hide pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden">
      <motion.div
        className="bg-grid absolute inset-x-0 top-0 h-[560px]"
        style={reduce ? undefined : { y, opacity: gridOpacity }}
      />
      <div className="bg-hero-glow absolute inset-x-0 top-0 h-[420px]" />
    </div>
  );
}

/* ── 3. Section label + drawn rule ──────────────────── */
export function SectionLabel({ id, children }: { id?: string; children: ReactNode }) {
  const reduce = useCalmMotion();
  return (
    <div>
      <h2 id={id} className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">
        {children}
      </h2>
      <motion.span
        aria-hidden="true"
        className="mt-3 block h-px w-full bg-white/[0.08]"
        style={{ originX: 0 }}
        initial={reduce ? undefined : { scaleX: 0 }}
        whileInView={reduce ? undefined : { scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE }}
      />
    </div>
  );
}

/* ── 4. Cover frame with parallax ───────────────────── */
export function CoverFrame({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalmMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.2%", "3.2%"]);

  return (
    <motion.figure
      ref={ref}
      className="card spotlight relative mt-8 overflow-hidden rounded-lg"
      initial={reduce ? undefined : { opacity: 0, y: 18 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        fetchPriority="high"
        className="block h-auto w-full will-change-transform"
        style={reduce ? undefined : { y, scale: 1.07 }}
      />
    </motion.figure>
  );
}

/* ── 5. Stats ───────────────────────────────────────── */
function StatValue({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  if (!m) return <>{value}</>;
  return (
    <>
      <CountUp to={Number(m[1])} />
      {m[2]}
    </>
  );
}

export function StatGrid({ stats }: { stats: { value: string; label: string }[] }) {
  const reduce = useCalmMotion();
  return (
    <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="relative flex flex-col pl-4"
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px bg-white/[0.12]"
            style={{ originY: 0 }}
            initial={reduce ? undefined : { scaleY: 0 }}
            whileInView={reduce ? undefined : { scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
          />
          <dt className="order-2 mt-1.5 text-[11.5px] text-zinc-400">{stat.label}</dt>
          <dd className="order-1 text-[26px] font-semibold leading-none tracking-tight tabular-nums text-zinc-50">
            <StatValue value={stat.value} />
          </dd>
        </motion.div>
      ))}
    </dl>
  );
}

/* ── 6. Demo frame ──────────────────────────────────── */
export function DemoFrame({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  const file = src.split("/").pop() ?? src;
  const base = src.replace(/\.gif$/, "");
  const videoRef = useRef<HTMLVideoElement>(null);
  const calm = useCalmMotion();

  /* Autoplay by default; under prefers-reduced-motion the visitor presses play. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (calm) {
      v.pause();
      v.controls = true;
    }
  }, [calm]);

  return (
    <Reveal y={18}>
      <figure className="mt-4 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111113]">
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="block h-2 w-2 rounded-full bg-zinc-700" />
            <span className="block h-2 w-2 rounded-full bg-zinc-700" />
            <span className="block h-2 w-2 rounded-full bg-zinc-700" />
          </span>
          <span className="ml-1 truncate font-mono text-[10.5px] text-zinc-400">{file}</span>
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            <span aria-hidden="true" className="block h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-400" />
            rec
          </span>
        </div>
        {/* webm/mp4 (≈3× lighter than the gif), poster while it loads, gif fallback */}
        <video
          ref={videoRef}
          className="block h-auto w-full"
          width={width}
          height={height}
          poster={`${base}-poster.webp`}
          autoPlay={!calm}
          controls={calm}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
        >
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
          <img src={src} alt={alt} width={width} height={height} className="block h-auto w-full" />
        </video>
      </figure>
      <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-400">
        {caption}
      </figcaption>
    </Reveal>
  );
}

/* ── 7. Numbered points ─────────────────────────────── */
export function PointList({ points }: { points: { title: string; body: string }[] }) {
  const reduce = useCalmMotion();
  return (
    <ul className="mt-4 border-t border-white/[0.08]">
      {points.map((point, i) => (
        <motion.li
          key={point.title}
          className="group relative grid grid-cols-[26px_1fr] gap-3 border-b border-zinc-800/60 py-4 pl-3"
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -40px 0px" }}
          transition={{ duration: 0.45, delay: i * 0.05, ease: EASE }}
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-px origin-top scale-y-0 bg-zinc-200 transition-transform duration-300 group-hover:scale-y-100"
          />
          <span className="pt-0.5 font-mono text-[11px] tabular-nums text-zinc-400 transition-colors group-hover:text-zinc-200">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-[13.5px] text-zinc-200 transition-colors group-hover:text-zinc-50">{point.title}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{point.body}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}

/* ── 8. Stack chips ─────────────────────────────────── */
export function StackChips({ items }: { items: string[] }) {
  const reduce = useCalmMotion();
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item, i) => (
        <motion.li
          key={item}
          className="rounded-full border border-white/[0.1] bg-[#111113] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors duration-200 hover:border-white/[0.24] hover:text-zinc-50"
          initial={reduce ? undefined : { opacity: 0, y: 8 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: i * 0.045, ease: EASE }}
        >
          {item}
        </motion.li>
      ))}
    </ul>
  );
}

/* ── 9. Next study ──────────────────────────────────── */
export function NextStudy({
  slug,
  name,
  kicker,
  label = "Projet suivant",
  lang = "fr",
}: {
  slug: string;
  name: string;
  kicker: string;
  label?: string;
  lang?: "fr" | "en";
}) {
  const base = lang === "en" ? "/en/projects" : "/projects";
  const vtName = `study-title-${slug}${lang === "en" ? "-en" : ""}`;
  return (
    <Magnet
      padding={70}
      magnetStrength={1.5}
      maxOffset={12}
      wrapperClassName="mt-16 block print-hide"
      innerClassName="block"
      style={{ display: "block" }}
    >
      <Link
        href={`${base}/${slug}`}
        className="group flex items-center justify-between gap-6 rounded-lg border border-white/[0.08] bg-[#111113] px-5 py-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b]"
      >
        <span className="min-w-0">
          <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-400">
            {label}
          </span>
          <span className="mt-1.5 block text-[22px] font-semibold tracking-tight text-zinc-50">
            <ViewTransition name={vtName}>{name}</ViewTransition>
          </span>
          <span className="mt-1 block truncate text-[12.5px] text-zinc-400">{kicker}</span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-zinc-300 transition-all duration-300 group-hover:translate-x-1 group-hover:border-white/30 group-hover:text-white"
        >
          <ArrowUpRight size={16} strokeWidth={1.5} />
        </span>
      </Link>
    </Magnet>
  );
}

/* ── 10. Name band ──────────────────────────────────── */
export function NameBand({ name }: { name: string }) {
  const reduce = useCalmMotion();
  if (reduce) return null;
  const word = name.toUpperCase();
  return (
    <div aria-hidden="true" className="print-hide relative mt-14 border-y border-white/[0.07] py-4">
      <ScrollVelocity
        texts={[word, word]}
        velocity={38}
        skewWithVelocity={4}
        scaleWithVelocity={0.03}
        velocityMapping={{ input: [0, 1000], output: [0, 4] }}
        outlineAlternate
        fadeEdges
        pauseOnHover
        parallaxClassName="py-[5px]"
        gap={26}
        separator="·"
        numCopies={5}
        className="font-mono uppercase tracking-[-0.01em]"
        fontSize="clamp(22px, 4.2vw, 52px)"
        fontWeight={600}
        color="rgb(228 228 231 / 0.82)"
      />
    </div>
  );
}
