"use client";

/* ─────────────────────────────────────────────────────
   Terminal – the hero component of the portfolio.
   Features: command execution, history (↑↓), Tab
   autocomplete, Ctrl+L clear, scroll-to-bottom,
   Ctrl+K command palette, Ctrl+± font resize,
   auto-execute from URL (?cmd=).
   Mobile: quick-command bar, history nav buttons,
   viewport-aware keyboard handling.
   ───────────────────────────────────────────────────── */

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type KeyboardEvent,
} from "react";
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

/* ── Quick commands shown on mobile ──────────────────── */
const QUICK_COMMANDS = [
  "/help", "/about", "/skills", "/projects", "/contact",
  "/experience", "/theme", "/neofetch", "/clear", "/hack",
  "/gui", "/cowsay", "/fortune", "/history",
];

const DESKTOP_COMMANDS = [
  "help", "whoami", "projects", "skills", "experience", "neofetch", "contact", "theme",
];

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

/* ── Component ───────────────────────────────────────── */
export default function Terminal({
  onThemeChange,
  onGUISwitch,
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

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { enabled: soundOn, setEnabled: setSoundOn, playKey, playExec } = useSound();
  const { data: portfolioData } = usePortfolio();
  const [isMobile, setIsMobile] = useState(false);

  const maxCounterRef = useRef(0);
  const demoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const demoQueueRef = useRef<string[]>([]);
  const initialCmdDone = useRef(false);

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
    [currentPath, commandHistory, onThemeChange, onGUISwitch, playExec, setSoundOn, portfolioData, lang, onLangChange]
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

  /* ── Render ────────────────────────────────────────── */
  return (
    <div
      className="terminal-ambient relative flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-[var(--terminal-bg)] font-mono sm:rounded-2xl sm:border sm:border-white/10"
      style={{ fontSize: `${fontSize}%` }}
      onClick={focusInput}
    >
      <h1 className="sr-only">
        Jules Zhou — {lang === "fr" ? "développeur full-stack et outils d'agents IA" : "full-stack developer and AI agent tooling"}
      </h1>

      {/* Decorative scene — sculpted relief, matte spheres, masked dot grid */}
      <div aria-hidden="true" className="terminal-scene">
        <div className="terminal-aurora">
          <Aurora
            colorStops={
              themeName === "terminal"
                ? ["#22c55e", "#003b00", "#00cc33"]
                : ["#a1a1aa", "#52525b", "#71717a"]
            }
            amplitude={0.85}
            blend={0.55}
            speed={0.6}
            height={0.5}
            glow={0.5}
            brightness={themeName === "terminal" ? 0.9 : 1.05}
            opacity={themeName === "terminal" ? 0.4 : 0.5}
            mouseInteraction
          />
        </div>
        <div className="terminal-dots" />
        <svg
          className="terminal-relief"
          viewBox="0 0 1200 760"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="tr-g1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--relief-a)" }} />
              <stop offset="1" style={{ stopColor: "var(--relief-b)" }} />
            </linearGradient>
            <linearGradient id="tr-g2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--relief-c)" }} />
              <stop offset="1" style={{ stopColor: "var(--relief-d)" }} />
            </linearGradient>
            <linearGradient id="tr-g3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style={{ stopColor: "var(--relief-e)" }} />
              <stop offset="1" style={{ stopColor: "var(--relief-f)" }} />
            </linearGradient>
          </defs>

          <path
            d="M0 760 L0 470 C 180 430 330 390 520 338 C 700 290 860 212 1000 142 C 1080 102 1150 72 1200 56 L1200 760 Z"
            fill="url(#tr-g1)"
          />
          <path
            d="M0 470 C 180 430 330 390 520 338 C 700 290 860 212 1000 142 C 1080 102 1150 72 1200 56"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="1"
          />

          <path
            d="M0 760 L0 570 C 200 532 380 482 560 438 C 760 390 900 344 1040 294 C 1120 266 1170 244 1200 230 L1200 760 Z"
            fill="url(#tr-g2)"
          />
          <path
            d="M0 570 C 200 532 380 482 560 438 C 760 390 900 344 1040 294 C 1120 266 1170 244 1200 230"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />

          <path
            d="M0 760 L0 668 C 240 628 430 588 620 548 C 800 508 960 478 1200 438 L1200 760 Z"
            fill="url(#tr-g3)"
          />
          <path
            d="M0 668 C 240 628 430 588 620 548 C 800 508 960 478 1200 438"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        </svg>
        <span className="ts-s1" />
        <span className="ts-s2" />
        <span className="ts-s3" />
      </div>

      {/* ─ Terminal body ─ */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label={lang === "fr" ? "Sortie du terminal" : "Terminal output"}
        className="terminal-scroll flex-1 overflow-y-auto p-3 sm:p-6 min-h-0"
      >
        {/* Welcome — compact header (no ASCII banner) */}
        {showWelcome && (
          <div className="animate-fade-in mb-6">
            <p className="font-mono text-[11.5px] text-[var(--text-dim)]">
              <span className="font-medium text-[var(--text)]">Jules Zhou</span> — Terminal Shell
              v1.2.0
              <span className="ml-2">· {currentPath}</span>
            </p>
            <p className="mt-2.5 text-[15px] leading-snug text-[var(--text)]">
              <TextType
                as="span"
                text={
                  lang === "fr"
                    ? "Bienvenue dans mon terminal interactif."
                    : "Welcome to my interactive terminal."
                }
                typingSpeed={38}
                initialDelay={180}
                showCursor
                cursorStyle="block"
                cursorColor="var(--prompt)"
                loop={false}
                startOnVisible={false}
                className="font-mono"
              />
            </p>
            <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
              {lang === "fr" ? "Tapez " : "Type "}
              <span className="font-mono text-[var(--prompt)]">help</span>
              {lang === "fr" ? " pour les commandes" : " for commands"}
              <span className="mx-2 text-[var(--text-dim)]" aria-hidden="true">
                ·
              </span>
              <kbd className="term-kbd">`</kbd>
              <span className="ml-1.5">Overview</span>
            </p>
            <p className="mt-1.5 text-[12px] text-[var(--text-dim)]">
              {lang === "fr" ? "Vue d'ensemble : " : "Overview: "}
              <a
                href="/"
                className="font-mono text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
              >
                /
              </a>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              {lang === "fr" ? "CV lisible : " : "Readable CV: "}
              <a
                href="/profil"
                className="font-mono text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text)] hover:underline"
              >
                /profil
              </a>
            </p>
          </div>
        )}

        {/* Output history */}
        {history.map((entry) => (
          <div key={entry.id} className="mb-3">
            {entry.command !== "" && (
              <div className="flex items-center gap-2">
                <Prompt path={entry.path} />
                <span className="text-[var(--text)] text-sm">{entry.command}</span>
              </div>
            )}
            {entry.output && <div className="mt-1 output-fade-in">{entry.output}</div>}
          </div>
        ))}

      </div>

      {/* ─ Input bar (pinned bottom) ─ */}
      <div className="shrink-0 border-t border-[var(--border)] px-3 pb-3 pt-2.5 sm:px-6 sm:pb-4 sm:pt-3">
        {!isMobile && (
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            {DESKTOP_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                onPointerDown={(e) => { e.preventDefault(); runQuickCommand(cmd); }}
                className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                {cmd}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 transition-colors focus-within:border-[var(--border-strong)]">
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
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); playKey(); }}
            onKeyDown={handleKeyDown}
            aria-label={lang === "fr" ? "Commande du terminal" : "Terminal command"}
            placeholder={lang === "fr" ? (isMobile ? "commande…" : "tapez une commande… (help)") : (isMobile ? "command…" : "type a command… (help)")}
            className="flex-1 bg-transparent outline-none text-[var(--text)] caret-[var(--prompt)] font-mono text-sm min-w-0 placeholder:text-[var(--text-dim)]"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            enterKeyHint="send"
            autoFocus
          />
          {isMobile && (
            <button onPointerDown={(e) => { e.preventDefault(); handleSubmit(); }}
              className="text-[var(--prompt)] px-2 py-0.5 text-sm border border-[var(--border)] rounded active:bg-[var(--prompt)] active:text-[var(--terminal-bg)] transition-colors shrink-0"
              aria-label="Run command">⏎</button>
          )}
        </div>
      </div>

      {/* ─ Mobile quick-command bar ─ */}
      {isMobile && (
        <div className="shrink-0 border-t border-[var(--border)] safe-area-bottom">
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

      {/* ─ Command Palette overlay ─ */}
      <CommandPalette
        open={paletteOpen}
        onClose={closePalette}
        onSelect={handlePaletteSelect}
      />
    </div>
  );
}
