"use client";

/* ─────────────────────────────────────────────────────
   DemoScrub — la démo Workless se déroule avec le scroll.
   Desktop + motion autorisé uniquement : un bloc sticky
   occupe l'écran pendant ~3,2 hauteurs de viewport, la
   vidéo suit la progression (currentTime) et la liste
   d'étapes s'allume au fil du défilement.
   Mobile / prefers-reduced-motion → DemoFrame classique.
   ───────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { DemoFrame, SectionLabel } from "./StudyMotion";

export interface DemoScrubProps {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  steps: string[];
}

/** Plain section — the classic DemoFrame (mobile, reduced motion, no support). */
function PlainDemo(props: DemoScrubProps) {
  const { src, alt, caption, width, height } = props;
  return (
    <section aria-labelledby="demo-titre" className="mt-14 print-hide">
      <SectionLabel id="demo-titre">En mouvement</SectionLabel>
      <DemoFrame src={src} alt={alt} caption={caption} width={width} height={height} />
    </section>
  );
}

function ScrubbedDemo({ src, alt, caption, width, height, steps }: DemoScrubProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 150, damping: 32, mass: 0.35 });
  const hintOpacity = useTransform(p, [0, 0.05], [1, 0]);

  useMotionValueEvent(p, "change", (raw) => {
    const v = Math.min(1, Math.max(0, raw));
    const vid = videoRef.current;
    if (vid && Number.isFinite(vid.duration) && vid.duration > 0) {
      const t = Math.min(vid.duration - 0.05, v * vid.duration);
      if (Math.abs(vid.currentTime - t) > 0.02) vid.currentTime = t;
    }
    const i = Math.min(steps.length - 1, Math.floor(v * steps.length));
    setStep((s) => (s === i ? s : i));
  });

  const base = src.replace(/\.gif$/, "");
  const file = src.split("/").pop() ?? src;

  return (
    <section
      ref={wrapRef}
      aria-labelledby="demo-titre"
      className="print-hide relative mt-14"
      style={{ height: `${steps.length * 46 + 60}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center pb-8 pt-16">
        <SectionLabel id="demo-titre">En mouvement</SectionLabel>

        <div className="mt-5 grid grid-cols-[154px_minmax(0,1fr)] items-center gap-x-8">
          {/* Étapes — celle qui correspond à la position du scroll s'allume */}
          <ol className="relative space-y-3 py-1">
            <motion.span
              aria-hidden="true"
              className="absolute left-0 top-0 block h-full w-px origin-top bg-white/15"
              style={{ scaleY: p }}
            />
            {steps.map((s, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <li key={s} className="flex items-baseline gap-2.5 pl-3">
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-colors duration-200 ${
                      active ? "text-zinc-200" : done ? "text-zinc-500" : "text-zinc-600"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className={`text-[13px] leading-snug transition-colors duration-200 ${
                      active ? "font-medium text-zinc-50" : done ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {s}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Fenêtre + vidéo pilotée par le scroll */}
          <figure className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#111113]">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="block h-2 w-2 rounded-full bg-zinc-700" />
                <span className="block h-2 w-2 rounded-full bg-zinc-700" />
                <span className="block h-2 w-2 rounded-full bg-zinc-700" />
              </span>
              <span className="ml-1 truncate font-mono text-[10.5px] text-zinc-400">{file}</span>
              <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-zinc-400" />
                {String(step + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
              </span>
            </div>
            <video
              ref={videoRef}
              className="block h-auto w-full"
              width={width}
              height={height}
              poster={`${base}-poster.webp`}
              muted
              playsInline
              preload="metadata"
              aria-label={alt}
            >
              <source src={`${base}.webm`} type="video/webm" />
              <source src={`${base}.mp4`} type="video/mp4" />
            </video>
          </figure>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          <motion.span
            style={{ opacity: hintOpacity }}
            className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-zinc-500"
          >
            ↕ Défilez — la démo suit le scroll
          </motion.span>
          <span className="hidden" />
        </div>
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-400">{caption}</p>
      </div>
    </section>
  );
}

export default function DemoScrub(props: DemoScrubProps) {
  const calm = useCalmMotion();
  const [scrub, setScrub] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const apply = () => setScrub(mq.matches && !calm);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [calm]);

  if (!scrub) return <PlainDemo {...props} />;
  return <ScrubbedDemo {...props} />;
}
