"use client";

/* ─────────────────────────────────────────────────────
   OverviewScroll — the scroll layer of the overview page.
   - ScrollProgress     : thin line at the very top that fills as the page scrolls
   - OverviewAtmosphere : the Aurora cloud + grid — drift, scale and dim with scroll
   - ScrollDrift        : wrapper lifting + fading its content as it leaves the viewport
   - ScrollCue          : tiny "défiler ↓" hint that disappears once you scroll
   - SectionHeading     : numbered label + rule that draws in when the section enters
   - StackList          : stack rows stagger up as they enter the viewport
   - ParcoursList       : timeline whose rail fills with scroll; rows slide in
   - FooterFinale       : contact CTA + giant wordmark (React Bits ScrollReveal) +
                          ScrollVelocity band whose speed follows the scroll
   Everything is turned off under prefers-reduced-motion (content reads statically).
   ───────────────────────────────────────────────────── */

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { useIsMac } from "@/lib/useIsMac";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Aurora from "./Aurora";
import { DotPattern } from "./DotPattern";
import ScrollReveal from "./ScrollReveal";
import ScrollVelocity from "./ScrollVelocity";
import CopyEmail from "./CopyEmail";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ── 1. Top scroll progress ─────────────────────────── */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const reduce = useCalmMotion();
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-zinc-50"
      style={{ scaleX }}
    />
  );
}

/* ── 2. Atmosphere: cloud + grid react to scroll ────── */
export function OverviewAtmosphere() {
  const reduce = useCalmMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 220]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.08]);
  const auroraOpacity = useTransform(scrollY, [0, 240, 1000], [0.85, 0.78, 0.18]);
  const gridOpacity = useTransform(scrollY, [0, 800], [1, 0.25]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden"
    >
      <motion.div
        className="bg-grid absolute inset-x-0 top-0 h-[640px]"
        style={reduce ? undefined : { opacity: gridOpacity }}
      />
      <motion.div
        className="absolute inset-x-0 top-0 h-[420px]"
        style={reduce ? undefined : { y, scale, opacity: auroraOpacity }}
      >
        <Aurora
          colorStops={["#a1a1aa", "#52525b", "#71717a"]}
          amplitude={0.95}
          blend={0.55}
          speed={0.75}
          height={0.46}
          glow={0.6}
          brightness={1.15}
          opacity={0.85}
          mouseInteraction
        />
      </motion.div>
    </div>
  );
}

/* ── 3. Header drift ────────────────────────────────── */
export function ScrollDrift({
  children,
  className = "",
  distance = 90,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalmMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.6, 0.1]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={reduce ? undefined : { y, opacity }}
    >
      {children}
    </motion.div>
  );
}

/* ── 4. Scroll cue ──────────────────────────────────── */
export function ScrollCue({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 140], [1, 0]);
  const reduce = useCalmMotion();
  if (reduce) return null;
  return (
    <motion.span
      aria-hidden="true"
      className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 sm:inline-flex"
      style={{ opacity }}
    >
      {lang === "en" ? "scroll" : "défiler"}
      <motion.span
        className="inline-block"
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        ↓
      </motion.span>
    </motion.span>
  );
}

/* ── 5. Section heading: number + label + drawn rule ── */
export function SectionHeading({
  id,
  n,
  children,
  right,
}: {
  id?: string;
  n: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  const reduce = useCalmMotion();
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <motion.h2
          id={id}
          className="flex scroll-mt-24 items-baseline gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-400"
          initial={reduce ? false : { opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <span className="text-[10px] tabular-nums text-zinc-400">{n}</span>
          <span>{children}</span>
        </motion.h2>
        {right}
      </div>
      <motion.div
        aria-hidden="true"
        className="mt-3 h-px origin-left bg-white/[0.08]"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.9, ease: EASE }}
      />
    </div>
  );
}

/* ── 6. Stack rows ──────────────────────────────────── */
export function StackList({
  rows,
}: {
  rows: { label: string; items: string[] }[];
}) {
  const reduce = useCalmMotion();
  return (
    <dl className="mt-4">
      {rows.map((row, i) => (
        <motion.div
          key={row.label}
          className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-zinc-800/60 py-4 sm:grid-cols-[190px_1fr]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
        >
          <dt className="text-[13px] text-zinc-400">{row.label}</dt>
          <dd className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            {row.items.map((item, k) => (
              <Fragment key={item}>
                {k > 0 && (
                  <span aria-hidden="true" className="text-zinc-500">
                    ·
                  </span>
                )}
                <span className="font-mono text-[12px] text-zinc-300">{item}</span>
              </Fragment>
            ))}
          </dd>
        </motion.div>
      ))}
    </dl>
  );
}

/* ── 7. Parcours timeline ───────────────────────────── */
interface ParcoursItem {
  role: string;
  company: string;
  period: string;
  summary?: string;
  highlights?: string[];
}

export function ParcoursList({ items, lang = "fr" }: { items: ParcoursItem[]; lang?: "fr" | "en" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useCalmMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative mt-4 pl-6">
      <span
        aria-hidden="true"
        className="absolute bottom-1 left-[3px] top-1 w-px bg-white/[0.08]"
      />
      <motion.span
        aria-hidden="true"
        className="absolute bottom-1 left-[3px] top-1 w-px origin-top bg-zinc-400/80"
        style={reduce ? { transform: "scaleY(1)" } : { scaleY: rail }}
      />
      <ol>
        {items.map((item, i) => {
          const ongoing = /pr[ée]sent|en cours|present|current/i.test(item.period);
          return (
            <motion.li
              key={`${item.role}-${item.period}`}
              className="relative border-b border-zinc-800/60 pb-6 pt-5 first:pt-2"
              initial={reduce ? false : { opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[27px] top-[27px] h-1.5 w-1.5 rounded-full ring-4 ring-[#09090b] ${
                  ongoing ? "bg-zinc-100" : "bg-zinc-500"
                }`}
              />
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                  {item.period}
                </span>
                {ongoing && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-2 py-[3px] font-mono text-[9.5px] uppercase tracking-[0.14em] text-zinc-300">
                    <span
                      aria-hidden="true"
                      className="inline-block h-1 w-1 animate-pulse rounded-full bg-zinc-200 motion-reduce:animate-none"
                    />
                    {lang === "en" ? "current" : "en cours"}
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 text-[15px] font-medium tracking-tight text-zinc-50">
                {item.role}
              </h3>
              <p className="mt-0.5 text-[12.5px] text-zinc-400">{item.company}</p>
              {item.summary && (
                <p className="mt-2 max-w-[620px] text-[13px] leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              )}
              {item.highlights && item.highlights.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-white/[0.1] bg-[#111113] px-2.5 py-1 font-mono text-[10.5px] text-zinc-300 transition-colors duration-200 hover:border-white/[0.24] hover:text-zinc-50"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── 8. Footer finale: CTA + wordmark + velocity band ─ */
export function FooterFinale({
  name,
  email,
  lang = "fr",
}: {
  name: string;
  email: string;
  lang?: "fr" | "en";
}) {
  const reduce = useCalmMotion();
  const isMac = useIsMac();
  const en = lang === "en";
  const profilHref = en ? "/profil/en" : "/profil";

  return (
    <section
      aria-labelledby="contact-titre"
      className="relative mt-24 overflow-hidden border-t border-white/[0.08] pt-14"
    >
      {/* background dot field (Craftwork DotPattern, glow pulses) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_35%,#000_15%,transparent_80%)] [-webkit-mask-image:radial-gradient(ellipse_75%_75%_at_50%_35%,#000_15%,transparent_80%)]"
      >
        <DotPattern width={22} height={22} cr={1} glow />
      </div>

      <div className="relative">
        <motion.p
          id="contact-titre"
          className="scroll-mt-24 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-400"
          initial={reduce ? false : { opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          Contact
        </motion.p>
        <motion.h3
          className="mt-5 max-w-[19ch] text-[30px] font-semibold leading-[1.05] tracking-tight text-zinc-50 sm:text-[44px]"
          initial={reduce ? false : { opacity: 0, y: 22, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          {en ? "A project, an internship, an idea to ship?" : "Un projet, un stage, une idée à mettre en ligne\u00a0?"}
        </motion.h3>
        <motion.p
          className="mt-4 max-w-[56ch] text-[14px] leading-relaxed text-zinc-400"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
        >
          {en
            ? "Quick reply, in French or English. Based in Lomé, Togo — available for an L3 internship or freelance work."
            : "Réponse rapide, en français ou en anglais. Basé à Lomé, Togo — disponible pour un stage L3 ou des missions freelance."}
        </motion.p>

        <motion.div
          className="mt-7 flex flex-wrap items-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
        >
          <a
            href={`mailto:${email}`}
            className="group/cta inline-flex h-10 items-center gap-2 rounded-full bg-zinc-50 px-5 text-[13px] font-medium text-zinc-950 transition-colors hover:bg-white"
          >
            {en ? "Send an email" : "Écrire un email"}
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              className="transition-transform duration-150 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
            />
          </a>
          <CopyEmail email={email} lang={lang} />
          <Link
            href={profilHref}
            className="inline-flex h-10 items-center rounded-full border border-white/[0.14] px-5 text-[13px] text-zinc-200 transition-colors hover:border-white/[0.3] hover:text-white"
          >
            {en ? "Readable CV" : "CV lisible"}
          </Link>
          <a
            href="https://github.com/iruzen-dono"
            target="_blank"
            rel="noopener noreferrer"
            className="group/gh inline-flex h-10 items-center gap-1.5 rounded-full px-2 text-[13px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            GitHub
            <ArrowUpRight
              size={13}
              strokeWidth={1.5}
              className="transition-transform duration-150 group-hover/gh:-translate-y-0.5 group-hover/gh:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>

      {/* giant wordmark — React Bits ScrollReveal (gsap ScrollTrigger, scrubbed) */}
      <div className="relative mt-16 select-none">
        <ScrollReveal
          splitBy="words"
          effect="rise"
          mode="scrub"
          baseOpacity={0.14}
          enableBlur
          blurStrength={7}
          stagger={0.06}
          smoothing={0.4}
          wordAnimationEnd="bottom center"
          textClassName="!font-sans !text-[clamp(46px,11.5vw,150px)] !font-semibold !leading-[0.9] !tracking-[-0.045em] !text-zinc-100"
          containerClassName="!my-0"
        >
          {name.toUpperCase()}
        </ScrollReveal>
      </div>

      {/* scroll-velocity band — React Bits ScrollVelocity (motion useVelocity) */}
      <div className="relative mt-12 border-y border-white/[0.07] py-4">
        <ScrollVelocity
          texts={
            en
              ? ["AVAILABLE FOR AN L3 INTERNSHIP", "FREELANCE WORK", "OPEN SOURCE"]
              : ["DISPONIBLE POUR UN STAGE L3", "MISSIONS FREELANCE", "OPEN SOURCE"]
          }
          velocity={42}
          skewWithVelocity={5}
          scaleWithVelocity={0.035}
          velocityMapping={{ input: [0, 1000], output: [0, 4] }}
          outlineAlternate
          fadeEdges
          pauseOnHover
          parallaxClassName="py-[5px]"
          gap={26}
          separator="·"
          numCopies={5}
          className="font-mono uppercase tracking-[-0.01em]"
          fontSize="clamp(20px, 3.4vw, 42px)"
          fontWeight={600}
          color="rgb(228 228 231 / 0.82)"
        />
      </div>

      {/* meta bar */}
      <div className="relative mt-8 flex flex-col gap-2 pb-2 text-[12px] text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <span>
          © 2026 {name} — Lomé, Togo
        </span>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a href={`mailto:${email}`} className="transition-colors hover:text-zinc-200">
            {email}
          </a>
          <a
            href="https://github.com/iruzen-dono"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-200"
          >
            GitHub
          </a>
          <Link href={profilHref} className="transition-colors hover:text-zinc-200">
            {en ? "Readable profile" : "Profil lisible"}
          </Link>
          <Link href="/journal" className="transition-colors hover:text-zinc-200">
            Journal
          </Link>
          <Link href={en ? "/en/proofs" : "/preuves"} className="transition-colors hover:text-zinc-200">
            {en ? "Proofs" : "Preuves"}
          </Link>
          {en ? null : (
            <Link href="/craft" className="transition-colors hover:text-zinc-200">
              Craft
            </Link>
          )}
          <span className="hidden items-center gap-1.5 font-mono text-[11px] text-zinc-400 sm:inline-flex">
            <kbd className="rounded border border-zinc-800 bg-[#111113] px-1.5 py-0.5 text-[10.5px]">
              {isMac ? "⌘K" : "Ctrl K"}
            </kbd>
            {en ? "actions" : "actions"}
            <kbd className="rounded border border-zinc-800 bg-[#111113] px-1.5 py-0.5 text-[10.5px]">
              `
            </kbd>
            terminal
          </span>
          <a href="#top" className="transition-colors hover:text-zinc-200">
            {en ? "Back to top ↑" : "Retour en haut ↑"}
          </a>
        </span>
      </div>
    </section>
  );
}

/* ── 9. Section spy rail (xl) ───────────────────────── */
const SPY_SECTIONS = [
  { id: "projets-titre", label: "Projets" },
  { id: "stack-titre", label: "Stack" },
  { id: "parcours-titre", label: "Parcours" },
  { id: "contact-titre", label: "Contact" },
];

export function SectionSpy({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const spySections =
    lang === "en"
      ? [
          { id: "projets-titre", label: "Projects" },
          { id: "stack-titre", label: "Stack" },
          { id: "parcours-titre", label: "Background" },
          { id: "contact-titre", label: "Contact" },
        ]
      : SPY_SECTIONS;
  const [active, setActive] = useState<string | null>(null);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const visible: Record<string, boolean> = {};
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("data-spy");
          if (id) visible[id] = entry.isIntersecting;
        }
        setActive(spySections.find((s) => visible[s.id])?.id ?? null);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    /* watch the whole <section> around each heading, so the rail stays lit while reading */
    for (const s of spySections) {
      const el = document.getElementById(s.id);
      const target = (el?.closest("section") ?? el) as HTMLElement | null;
      if (target) {
        target.setAttribute("data-spy", s.id);
        observer.observe(target);
      }
    }
    const onScroll = () => setPastHero(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return (
    <nav
      aria-label={lang === "en" ? "Page sections" : "Sections de la page"}
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 transition-opacity duration-300 xl:flex"
      style={{ opacity: pastHero ? 1 : 0, pointerEvents: pastHero ? "auto" : "none" }}
    >
      {spySections.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={isActive ? "location" : undefined}
            className="group flex items-center gap-2.5"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-200 ${
                isActive ? "text-zinc-300" : "text-zinc-500 opacity-0 group-hover:opacity-100"
              }`}
            >
              {s.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-px transition-all duration-300 ${
                isActive ? "w-6 bg-zinc-100" : "w-3.5 bg-zinc-600 group-hover:bg-zinc-400"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
