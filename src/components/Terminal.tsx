"use client";

/* ─────────────────────────────────────────────────────
   Terminal — the hero component of the portfolio.
   v2.0 « Evolve » — the living session shell:
   - animate-ui GlyphBackground field (pointer trail, click waves)
   - React Bits Aurora + Craftwork DotPattern (light theme) layers
   - session chrome bar (Craftwork TerminalWindow pattern)
   - React Bits ASCIIText banner + DecryptedText reveal + ShinyText meta
   - motion history entries, magnetic chips, rotating placeholder hint
   Features kept: command execution, history (↑↓), Tab autocomplete,
   Ctrl+L clear, scroll-to-bottom, Ctrl+K palette, Ctrl+± font resize,
   auto-execute from URL (?cmd=).
   Mobile: quick-command bar, history nav buttons, viewport-aware keyboard.
   ───────────────────────────────────────────────────── */

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";
import {
  executeCommand,
  AVAILABLE_COMMANDS,
  fuzzySuggest,
} from "@/lib/commands";
import { useSound } from "@/lib/useSound";
import { usePortfolio } from "@/lib/PortfolioContext";
import { trackCommand, trackSession } from "@/lib/analytics";
import type { Lang } from "@/lib/i18n";
import CommandPalette from "./CommandPalette";
import Aurora from "./Aurora";
import TextType from "./TextType";
import DecryptedText from "./DecryptedText";
import ASCIIText from "./ASCIIText";
import Magnet from "./Magnet";
import { DotPattern } from "./DotPattern";
import { ShinyText } from "./ShinyText";
import { GlyphBackground } from "./GlyphBackground";

/* ── Quick commands shown on mobile ──────────────────── */
const QUICK_COMMANDS = [
  "/help", "/about", "/skills", "/projects", "/contact",
  "/experience", "/theme", "/neofetch", "/clear", "/hack",
  "/gui", "/cowsay", "/fortune", "/history",
];

const DESKTOP_COMMANDS = [
  "help", "whoami", "projects", "skills", "experience", "neofetch", "contact", "theme",
];

/* ── Rotating placeholder words ──────────────────────── */
const HINT_WORDS: Record<Lang, string[]> = {
  fr: ["help", "whoami", "projects", "skills", "experience", "contact", "neofetch", "theme"],
  en: ["help", "whoami", "projects", "skills", "experience", "contact", "neofetch", "theme"],
};

/* ── Types ───────────────────────────────────────────── */
interface HistoryEntry {
  id: number;
  command: string;
  path: string;
  output: React.ReactNode;
}

interface TerminalProps {
  onThemeChange: (theme: string) => void;
  onGUISwitch: () => void;
  /** client-side navigation to an internal route (case studies) */
  onOpenPath?: (path: string) => void;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  onReady?: (execute: (cmd: string) => void) => void;
  initialCmd?: string; // auto-execute on mount
  themeName?: string;
}

/* ── Font helpers ────────────────────────────────────── */
const MIN_FONT = 70;
const MAX_FONT = 150;
const FONT_STEP = 5;
const STORAGE_KEY = "portfolio-terminal-fontsize";

/* ── Motion helpers ──────────────────────────────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.065, delayChildren: 0.1 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: EASE },
  },
};

/* ── Session clock (own state → only it re-renders) ──── */
function SessionClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(
        `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")} UTC`,
      );
    };
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{now || "--:-- UTC"}</span>;
}

/* ── Rotating placeholder (types a command, erases, next) ── */
function RotatingHint({ words, className }: { words: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState("");
  const reduce = useCalmMotion();

  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const word = words[index % words.length];
    let i = 0;

    const erase = () => {
      if (cancelled) return;
      i -= 1;
      setShown(word.slice(0, Math.max(0, i)));
      if (i > 0) timer = setTimeout(erase, 24);
      else setIndex((n) => n + 1);
    };

    const type = () => {
      if (cancelled) return;
      i += 1;
      setShown(word.slice(0, i));
      if (i < word.length) timer = setTimeout(type, 44 + Math.random() * 52);
      else timer = setTimeout(erase, 1400);
    };

    timer = setTimeout(type, 140);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [index, words, reduce]);

  if (reduce) return <span className={className}>{words[0]}</span>;
  return (
    <span className={className} aria-hidden="true">
      {shown}
      <span className="terminal-caret" />
    </span>
  );
}

/* ── Component ───────────────────────────────────────── */
export default function Terminal({
  onThemeChange,
  onGUISwitch,
  onOpenPath,
  lang,
  onLangChange,
  onReady,
  initialCmd,
  themeName = "dark",
}: TerminalProps) {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [input, setInput] = useState("");
  const [currentPath, setCurrentPath] = useState("~");
  const [counter, setCounter] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);
  const [fontSize, setFontSize] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return Math.min(MAX_FONT, Math.max(MIN_FONT, parseInt(saved, 10)));
    }
    return 100; // percent
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);
  const [flash, setFlash] = useState<number | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { enabled: soundOn, setEnabled: setSoundOn, playKey, playExec } = useSound();
  const { data: portfolioData } = usePortfolio();
  const [isMobile, setIsMobile] = useState(false);
  const reduce = useCalmMotion();

  const maxCounterRef = useRef(0);
  const demoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const demoQueueRef = useRef<string[]>([]);
  const initialCmdDone = useRef(false);
  const prevTheme = useRef(themeName);

  /* pointer parallax — the Aurora layer drifts a little behind the glyph field */
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const driftX = useSpring(pointerX, { stiffness: 55, damping: 18, mass: 0.6 });
  const driftY = useSpring(pointerY, { stiffness: 55, damping: 18, mass: 0.6 });
  const auroraX = useTransform(driftX, [-0.5, 0.5], ["-2.2%", "2.2%"]);
  const auroraY = useTransform(driftY, [-0.5, 0.5], ["-1.6%", "1.6%"]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduce) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
      pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [pointerX, pointerY, reduce],
  );

  /* theme switch → brief light flash across the panel */
  useEffect(() => {
    if (prevTheme.current === themeName) return;
    prevTheme.current = themeName;
    setFlash(Date.now());
    const t = setTimeout(() => setFlash(null), 520);
    return () => clearTimeout(t);
  }, [themeName]);

  /* detect mobile (arrow helpers + quick command bar) */
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  /* auto-scroll on new output */
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, showWelcome]);

  /* focus on mount + track session */
  useEffect(() => {
    inputRef.current?.focus();
    trackSession();
    return () => {
      if (demoRef.current) clearTimeout(demoRef.current);
    };
  }, []);

  /* Expose execute function to parent (clickable commands) */
  useEffect(() => {
    if (onReady) {
      onReady(runCommand);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Auto-execute initial command from URL ?cmd= */
  useEffect(() => {
    if (initialCmd && !initialCmdDone.current) {
      initialCmdDone.current = true;
      /* slight delay so terminal and welcome render first */
      const timer = setTimeout(() => {
        runCommand(initialCmd);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [initialCmd]); // eslint-disable-line react-hooks/exhaustive-deps

  /* persist font size */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(fontSize));
  }, [fontSize]);

  const focusInput = useCallback((e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest("a")) return;
    if (target.closest("[role='button']")) return;
    inputRef.current?.focus();
  }, []);

  /* ── Core execution logic ──────────────────────────── */
  const runCommand = useCallback(
    (trimmed: string) => {
      if (trimmed) trackCommand(trimmed);
      const result = executeCommand(trimmed, currentPath, commandHistory, portfolioData, lang);

      if (result.soundToggle !== undefined) setSoundOn(result.soundToggle);
      if (result.newLang) onLangChange(result.newLang as Lang);
      playExec();

      if (result.clear) {
        if (demoRef.current) clearTimeout(demoRef.current);
        demoQueueRef.current = [];
        setHistory([]);
        setShowWelcome(false);
        setInput("");
        return;
      }

      if (result.newTheme) onThemeChange(result.newTheme);
      if (result.showGUI) { onGUISwitch(); return; }
      if (result.openPath) { onOpenPath?.(result.openPath); return; }
      if (result.newPath) setCurrentPath(result.newPath);

      const id = maxCounterRef.current++;
      const entry: HistoryEntry = { id, command: trimmed, path: currentPath, output: result.output };
      setHistory((h) => [...h, entry]);

      if (trimmed) setCommandHistory((h) => [...h, trimmed]);
      setHistoryIndex(-1);
      setInput("");

      if (result.demoMode && result.demoMode.length > 0) {
        demoQueueRef.current = [...result.demoMode];
        const processNext = () => {
          if (demoQueueRef.current.length === 0) return;
          const next = demoQueueRef.current.shift()!;
          demoRef.current = setTimeout(() => runCommand(next), 1500);
        };
        processNext();
      }
    },
    [currentPath, commandHistory, onThemeChange, onGUISwitch, onOpenPath, playExec, setSoundOn, portfolioData, lang, onLangChange]
  );

  /* ── Mobile: navigate history ──────────────────────── */
  const historyUp = useCallback(() => {
    if (commandHistory.length === 0) return;
    const idx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
    setHistoryIndex(idx);
    setInput(commandHistory[idx]);
    inputRef.current?.focus();
  }, [commandHistory, historyIndex]);

  const historyDown = useCallback(() => {
    if (historyIndex === -1) return;
    const idx = historyIndex + 1;
    if (idx >= commandHistory.length) { setHistoryIndex(-1); setInput(""); }
    else { setHistoryIndex(idx); setInput(commandHistory[idx]); }
    inputRef.current?.focus();
  }, [commandHistory, historyIndex]);

  /* ── Mobile: run quick command ─────────────────────── */
  const runQuickCommand = useCallback((cmd: string) => {
    setInput(cmd);
    trackCommand(cmd);
    runCommand(cmd);
  }, [runCommand]);

  /* ── Execute command from input ────────────────────── */
  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    runCommand(trimmed);
  }, [input, runCommand]);

  /* ── Font zoom helpers ─────────────────────────────── */
  const zoomIn = useCallback(() => {
    setFontSize((f) => Math.min(MAX_FONT, f + FONT_STEP));
  }, []);

  const zoomOut = useCallback(() => {
    setFontSize((f) => Math.max(MIN_FONT, f - FONT_STEP));
  }, []);

  /* ── Command palette ──────────────────────────────── */
  const openPalette = useCallback(() => {
    setPaletteOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    inputRef.current?.focus();
  }, []);

  const handlePaletteSelect = useCallback((cmd: string) => {
    setPaletteOpen(false);
    runCommand(cmd);
  }, [runCommand]);

  /* ── Keyboard handler ──────────────────────────────── */
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") { handleSubmit(); return; }

      /* Ctrl+K → command palette */
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setPaletteOpen((o) => !o);
        return;
      }

      /* Ctrl+= / Ctrl++ → zoom in */
      if ((e.key === "=" || e.key === "+") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        zoomIn();
        return;
      }

      /* Ctrl+- / Ctrl+_ → zoom out */
      if ((e.key === "-" || e.key === "_") && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        zoomOut();
        return;
      }

      /* ↑ previous command */
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length === 0) return;
        const idx = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(idx);
        setInput(commandHistory[idx]);
        return;
      }

      /* ↓ next command */
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex === -1) return;
        const idx = historyIndex + 1;
        if (idx >= commandHistory.length) { setHistoryIndex(-1); setInput(""); }
        else { setHistoryIndex(idx); setInput(commandHistory[idx]); }
        return;
      }

      /* Tab autocomplete — complete to the best prefix match, list only when there is none */
      if (e.key === "Tab") {
        e.preventDefault();
        if (!input) return;
        const typed = input.toLowerCase().replace(/^\//, "");
        const matches = fuzzySuggest(input, 8);
        if (matches.length === 0) return;
        const first = matches[0].replace(/^\//, "");
        if (first.startsWith(typed)) {
          setInput(matches[0]);
          return;
        }
        if (matches.length > 0) {
          const entry: HistoryEntry = {
            id: counter,
            command: "",
            path: currentPath,
            output: (
              <div className="flex flex-wrap gap-2 text-sm font-mono">
                {matches.map((m) => (
                  <span key={m} className={m === matches[0] ? "text-[var(--prompt)]" : "text-[var(--text-dim)]"}>
                    {m === matches[0] ? `→ ${m}` : m}
                  </span>
                ))}
                {!AVAILABLE_COMMANDS.includes(input.toLowerCase()) && (
                  <span className="text-[var(--text-dim)] opacity-50 text-xs w-full mt-1">Did you mean one of these?</span>
                )}
              </div>
            ),
          };
          setHistory((h) => [...h, entry]);
          setCounter((c) => c + 1);
        }
        return;
      }

      /* Ctrl+L → clear */
      if (e.key === "l" && e.ctrlKey) {
        e.preventDefault();
        setHistory([]);
        setShowWelcome(false);
      }
    },
    [handleSubmit, commandHistory, historyIndex, input, counter, currentPath, zoomIn, zoomOut]
  );

  /* ── Prompt element ────────────────────────────────── */
  const Prompt = ({ path }: { path: string }) => (
    <span className="text-[var(--prompt)] shrink-0 text-sm">
      <span className="hidden sm:inline">jules</span>
      <span className="hidden sm:inline text-[var(--text)] opacity-50">@</span>
      <span className="hidden sm:inline">portfolio</span>
      <span className="hidden sm:inline text-[var(--text)] opacity-50">:</span>
      <span className="text-[var(--accent)]">{path}</span>
      <span className="text-[var(--text)] opacity-50">$</span>
    </span>
  );

  /* ── Theme-aware colors for the canvas layers ──────── */
  const isTerminal = themeName === "terminal";
  const isLight = themeName === "light";
  const glyphInk = isTerminal ? "#22c55e" : isLight ? "#a1a1aa" : "#8a8a93";
  const glyphAccent = isTerminal ? "#00ff41" : isLight ? "#18181b" : "#fafafa";
  /* ASCIIText blends `abs(tint − text)`: light themes invert (`vec3(alpha) − color`),
     the terminal theme takes the complement of the green it should end up as. */
  const asciiColors = isTerminal
    ? ["#ff00be", "#dd3aa1", "#791053"]
    : isLight
      ? ["#18181b", "#3f3f46", "#71717a"]
      : ["#fafafa", "#d4d4d8", "#a1a1aa"];

  const tagline =
    lang === "fr"
      ? "Jules Zhou — développeur full-stack & outils d'agents IA"
      : "Jules Zhou — full-stack developer & AI agent tooling";
  const commandCount = AVAILABLE_COMMANDS.length;

  /* ── Render ────────────────────────────────────────── */
  return (
    <GlyphBackground
      glowColor={glyphInk}
      shapeColor={glyphAccent}
      fontSize={isMobile ? 12 : 15}
      interactive={!isLight}
      paused={isLight}
      className="terminal-ambient relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-[var(--terminal-bg)] font-mono sm:rounded-2xl sm:border sm:border-white/10"
      style={{ fontSize: `${fontSize}%` }}
      onClick={focusInput}
      onPointerMove={handlePointerMove}
    >
      <h1 className="sr-only">
        Jules Zhou — {lang === "fr" ? "développeur full-stack et outils d'agents IA" : "full-stack developer and AI agent tooling"}
      </h1>

      {/* ─ Scene layers: Aurora (drifts with the pointer), light-theme dot field, scan band ─ */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="terminal-aurora"
          style={reduce ? undefined : { x: auroraX, y: auroraY }}
        >
          <Aurora
            colorStops={
              isTerminal
                ? ["#22c55e", "#003b00", "#00cc33"]
                : ["#a1a1aa", "#52525b", "#71717a"]
            }
            amplitude={0.85}
            blend={0.55}
            speed={0.6}
            height={0.5}
            glow={0.5}
            brightness={isTerminal ? 0.9 : 1.05}
            opacity={isTerminal ? 0.4 : 0.5}
            mouseInteraction
          />
        </motion.div>
        <div className="terminal-dots-light">
          <DotPattern width={20} height={20} cr={1} glow />
        </div>
        <div className="terminal-scan" />
      </div>

      {/* ─ Session chrome — terminal window header (Craftwork "Terminal Window" pattern) ─ */}
      <div className="relative z-10 flex h-9 shrink-0 items-center gap-3 border-b border-[var(--border)] px-3 text-[11px] text-[var(--text-dim)] sm:px-5">
        <span aria-hidden="true" className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full border border-[var(--border-strong)]" />
          <span className="size-2.5 rounded-full border border-[var(--border-strong)]" />
          <span className="size-2.5 rounded-full bg-[var(--border-strong)]" />
        </span>
        <span className="pointer-events-none absolute inset-x-16 truncate text-center sm:inset-x-32">
          jules@portfolio — zsh
        </span>
        <span className="ml-auto hidden items-center gap-2 sm:flex">
          <span>utf-8</span>
          <span aria-hidden="true">·</span>
          <span>80×24</span>
          <span aria-hidden="true">·</span>
          <SessionClock />
        </span>
      </div>

      {/* ─ Terminal body ─ */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label={lang === "fr" ? "Sortie du terminal" : "Terminal output"}
        className="terminal-scroll relative z-10 flex-1 overflow-y-auto p-3 sm:p-6 min-h-0"
      >
        {/* Welcome — hero block */}
        {showWelcome && (
          <motion.div
            className="mb-7"
            variants={heroContainer}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            {/* meta line */}
            <motion.p variants={heroItem} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[var(--text-dim)]">
              <span className="text-[var(--text-secondary)]">~/welcome</span>
              <span aria-hidden="true">·</span>
              <ShinyText duration={3.2} repeatDelay={1.4} className="text-[11px] font-medium tracking-wide">
                TERMINAL SHELL v2.0
              </ShinyText>
              <span aria-hidden="true">·</span>
              <span>{commandCount} {lang === "fr" ? "commandes" : "commands"}</span>
            </motion.p>

            {/* ASCII banner — React Bits ASCIIText (tilt, hover scramble, click ripples) */}
            <motion.div variants={heroItem} className="relative mt-3 h-[120px] w-full sm:h-[168px]">
              <ASCIIText
                text={isMobile ? "JULES" : "JULES ZHOU"}
                asciiFontSize={7}
                textScale={isMobile ? 1.45 : 1.28}
                colors={asciiColors}
                textColor="#fafafa"
                theme={isLight ? "light" : "dark"}
                chroma={0}
                hueShift={0}
                waves={1}
                waveSpeed={0.75}
                tilt={0.8}
                blocks={0.9}
                scramble={0.55}
                clickRipple
                intro
                idle
                interactive
              />
            </motion.div>

            {/* whoami-style reveal */}
            <motion.div variants={heroItem} className="mt-4 flex items-start gap-2 text-[13px] sm:text-sm">
              <span className="shrink-0 text-[var(--prompt)]">❯</span>
              <span className="shrink-0 text-[var(--text-dim)]">whoami</span>
            </motion.div>
            <motion.div variants={heroItem} className="mt-1 pl-5">
              <DecryptedText
                text={tagline}
                animateOn="view"
                sequential
                revealDirection="start"
                speed={36}
                maxIterations={12}
                effect="scramble"
                className="text-[14.5px] leading-snug text-[var(--text)] sm:text-[16px]"
                encryptedClassName="opacity-55"
              />
            </motion.div>

            {/* typed welcome */}
            <motion.p variants={heroItem} className="mt-3.5 pl-5 text-[13.5px] leading-snug text-[var(--text-secondary)]">
              <TextType
                as="span"
                text={
                  lang === "fr"
                    ? "Bienvenue dans mon terminal interactif."
                    : "Welcome to my interactive terminal."
                }
                typingSpeed={34}
                initialDelay={420}
                showCursor
                cursorStyle="block"
                cursorColor="var(--prompt)"
                loop={false}
                startOnVisible={false}
                className="font-mono"
              />
            </motion.p>

            {/* help + links */}
            <motion.p variants={heroItem} className="mt-3 text-[13px] text-[var(--text-secondary)]">
              {lang === "fr" ? "Tapez " : "Type "}
              <span className="font-mono text-[var(--prompt)]">help</span>
              {lang === "fr" ? " pour les commandes" : " for commands"}
              <span className="mx-2 text-[var(--text-dim)]" aria-hidden="true">·</span>
              <kbd className="term-kbd">`</kbd>
              <span className="ml-1.5">Overview</span>
            </motion.p>
            <motion.p variants={heroItem} className="mt-1.5 text-[12px] text-[var(--text-dim)]">
              {lang === "fr" ? "Vue d'ensemble : " : "Overview: "}
              <Link
                href="/"
                className="font-mono text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
              >
                /
              </Link>
              <span className="mx-1.5" aria-hidden="true">·</span>
              {lang === "fr" ? "CV lisible : " : "Readable CV: "}
              <Link
                href="/profil"
                className="font-mono text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
              >
                /profil
              </Link>
            </motion.p>

            {/* status badges */}
            <motion.div variants={heroItem} className="mt-4 flex flex-wrap items-center gap-2">
              <span className="term-badge">
                <span aria-hidden="true" className="term-badge-dot" />
                {lang === "fr" ? "Disponible · stage L3 / freelance" : "Available · internship / freelance"}
              </span>
              <span className="term-badge">Lomé, Togo</span>
              <span className="term-badge">
                {lang === "fr" ? `${commandCount} commandes` : `${commandCount} commands`}
              </span>
            </motion.div>
          </motion.div>
        )}

        {/* Output history */}
        <AnimatePresence initial={false}>
          {history.map((entry) => (
            <motion.div
              key={entry.id}
              initial={reduce ? false : { opacity: 0, y: 16, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.14 } }}
              transition={{ duration: 0.34, ease: EASE }}
              className="mb-3"
            >
              {entry.command !== "" && (
                <div className="flex items-center gap-2">
                  <Prompt path={entry.path} />
                  <span className="text-[var(--text)] text-sm">{entry.command}</span>
                </div>
              )}
              {entry.output && <div className="mt-1 output-fade-in">{entry.output}</div>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ─ Input bar (pinned bottom) ─ */}
      <div className="relative z-10 shrink-0 border-t border-[var(--border)] px-3 pb-3 pt-2.5 sm:px-6 sm:pb-4 sm:pt-3">
        {!isMobile && (
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            {DESKTOP_COMMANDS.map((cmd) => (
              <Magnet key={cmd} magnetStrength={0.28} maxOffset={7} padding={18} disabled={Boolean(reduce)}>
                <motion.button
                  type="button"
                  onPointerDown={(e) => { e.preventDefault(); runQuickCommand(cmd); }}
                  onMouseEnter={() => setHoveredChip(cmd)}
                  onMouseLeave={() => setHoveredChip((c) => (c === cmd ? null : c))}
                  whileTap={reduce ? undefined : { scale: 0.94 }}
                  className="relative overflow-hidden rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  {hoveredChip === cmd && (
                    <motion.span
                      layoutId="chip-pill"
                      className="absolute inset-0 rounded-full bg-[var(--surface-hover)]"
                      transition={{ type: "spring", stiffness: 520, damping: 42 }}
                    />
                  )}
                  <span className="relative">{cmd}</span>
                </motion.button>
              </Magnet>
            ))}
          </div>
        )}
        <div className="relative flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 transition-colors focus-within:border-[var(--border-strong)]">
          <Prompt path={currentPath} />
          {isMobile && (
            <div className="flex gap-1 shrink-0">
              <button onPointerDown={(e) => { e.preventDefault(); historyUp(); }}
                className="text-[var(--text)] opacity-40 active:opacity-100 px-1.5 py-0.5 text-xs border border-[var(--border)] rounded"
                aria-label="Previous command">▲</button>
              <button onPointerDown={(e) => { e.preventDefault(); historyDown(); }}
                className="text-[var(--text)] opacity-40 active:opacity-100 px-1.5 py-0.5 text-xs border border-[var(--border)] rounded"
                aria-label="Next command">▼</button>
            </div>
          )}
          <div className="relative min-w-0 flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => { setInput(e.target.value); playKey(); }}
              onKeyDown={handleKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              aria-label={lang === "fr" ? "Commande du terminal" : "Terminal command"}
              placeholder=""
              className="w-full bg-transparent outline-none text-[var(--text)] caret-[var(--prompt)] font-mono text-sm min-w-0"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              enterKeyHint="send"
              autoFocus
            />
            {input === "" && (
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-1.5 whitespace-nowrap text-sm text-[var(--text-dim)]">
                {!isMobile && (
                  <span className="hidden opacity-70 sm:inline">
                    {lang === "fr" ? "essayez" : "try"}
                  </span>
                )}
                <RotatingHint
                  words={HINT_WORDS[lang]}
                  className="font-mono text-[var(--text-secondary)]"
                />
              </span>
            )}
          </div>
          {isMobile && (
            <button onPointerDown={(e) => { e.preventDefault(); handleSubmit(); }}
              className="text-[var(--prompt)] px-2 py-0.5 text-sm border border-[var(--border)] rounded active:bg-[var(--prompt)] active:text-[var(--terminal-bg)] transition-colors shrink-0"
              aria-label="Run command">⏎</button>
          )}
          {/* focus beam — a 1px line that grows along the input's bottom edge */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px left-3 right-3 h-px origin-left bg-[var(--prompt)]"
              initial={false}
              animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 0.55 : 0 }}
              transition={{ duration: 0.38, ease: EASE }}
            />
          )}
        </div>
      </div>

      {/* ─ Mobile quick-command bar ─ */}
      {isMobile && (
        <div className="relative z-10 shrink-0 border-t border-[var(--border)] safe-area-bottom">
          <div className="flex gap-2 px-3 py-2 overflow-x-auto scrollbar-hide">
            {QUICK_COMMANDS.map((cmd) => (
              <button key={cmd}
                onPointerDown={(e) => { e.preventDefault(); runQuickCommand(cmd); }}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-[var(--border)] text-[var(--text)] opacity-70 active:opacity-100 active:border-[var(--accent)] active:text-[var(--accent)] transition-all whitespace-nowrap">
                {cmd}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ─ Theme switch flash ─ */}
      <AnimatePresence>
        {flash !== null && !reduce && (
          <motion.div
            key={flash}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[var(--text)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.07, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, times: [0, 0.25, 1] }}
          />
        )}
      </AnimatePresence>

      {/* ─ Command Palette overlay ─ */}
      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onSelect={handlePaletteSelect}
      />
    </GlyphBackground>
  );
}
