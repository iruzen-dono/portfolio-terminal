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
  getWelcomeMessage,
  AVAILABLE_COMMANDS,
  fuzzySuggest,
} from "@/lib/commands";
import { useSound } from "@/lib/useSound";
import { usePortfolio } from "@/lib/PortfolioContext";
import { trackCommand, trackSession } from "@/lib/analytics";
import type { Lang } from "@/lib/i18n";
import CommandPalette from "./CommandPalette";
import { Masthead } from "./Masthead";

/* ── Quick commands shown on mobile ──────────────────── */
const QUICK_COMMANDS = [
  "/help", "/about", "/skills", "/projects", "/contact",
  "/experience", "/theme", "/neofetch", "/clear", "/hack",
  "/gui", "/cowsay", "/fortune", "/history",
];

/* ── Welcome chips: the commands a first visitor should try ── */
const WELCOME_CHIPS = [
  { cmd: "/about", label: "about" },
  { cmd: "/projects", label: "projects" },
  { cmd: "/skills", label: "skills" },
  { cmd: "/hermes qui est Jules ?", label: "hermes" },
  { cmd: "/oracle audit .", label: "oracle" },
  { cmd: "/resume", label: "cv" },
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
  const [lomeTime, setLomeTime] = useState("");

  /* live Lomé (GMT) clock for the title bar */
  useEffect(() => {
    const tick = () =>
      setLomeTime(
        new Date().toLocaleTimeString("fr-FR", {
          timeZone: "Africa/Lome",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { enabled: soundOn, setEnabled: setSoundOn, playKey, playExec } = useSound();
  const { data: portfolioData } = usePortfolio();
  const [isMobile, setIsMobile] = useState(false);
  const [viewportH, setViewportH] = useState("100dvh");

  const maxCounterRef = useRef(0);
  const demoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const demoQueueRef = useRef<string[]>([]);
  const initialCmdDone = useRef(false);

  /* detect mobile & handle visual viewport changes (keyboard open/close) */
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    /* Use visualViewport API to resize when virtual keyboard opens */
    const vv = window.visualViewport;
    const onViewportResize = () => {
      if (vv) {
        setViewportH(`${vv.height}px`);
        setTimeout(() => {
          scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
        }, 50);
      }
    };
    if (vv) {
      vv.addEventListener("resize", onViewportResize);
      vv.addEventListener("scroll", onViewportResize);
      onViewportResize();
    }

    return () => {
      window.removeEventListener("resize", checkMobile);
      if (vv) {
        vv.removeEventListener("resize", onViewportResize);
        vv.removeEventListener("scroll", onViewportResize);
      }
    };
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
      className="terminal-bg scanline relative flex flex-col overflow-hidden"
      style={{ height: viewportH, fontSize: `${fontSize}%` }}
      onClick={focusInput}
    >
      <h1 className="sr-only">
        Jules Zhou — {lang === "fr" ? "développeur full-stack et outils d'agents IA" : "full-stack developer and AI agent tooling"}
      </h1>
      {/* ─ Title bar ─ */}
      <div className="shrink-0 select-none border-b border-[var(--border)] bg-[var(--terminal-bg)]">
        <div className="mx-auto flex w-full max-w-[1120px] items-center gap-3 px-4 py-2 sm:px-8">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#ff5f57] opacity-80" />
            <div className="h-3 w-3 rounded-full bg-[#febc2e] opacity-80" />
            <div className="h-3 w-3 rounded-full bg-[#28c840] opacity-80" />
          </div>
          <div className="flex-1 truncate text-center">
            <span className="text-xs text-[var(--text)] opacity-80">jules@portfolio</span>
            <span className="text-xs text-[var(--text-dim)]">{" : "}{currentPath}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden font-mono text-[10px] text-[var(--text-secondary)] sm:inline">Lomé · {lomeTime}</span>
            <span className="hidden font-mono text-[10px] text-[var(--text-dim)] sm:inline">{fontSize}%</span>
            <div className={`audio-visualizer ${soundOn ? "active" : ""}`}>
              {soundOn && [1,2,3,4,5,6,7,8].map((i) => (
                <span key={i} className="vis-bar" style={{ animationDelay: `${i * 0.05}s` }} />
              ))}
            </div>
            <span className="hidden font-mono text-[10px] text-[var(--text-secondary)] sm:inline">
              {soundOn ? "sound on" : "sound off"}
            </span>
          </div>
        </div>
      </div>

      {/* ─ Terminal body ─ */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label={lang === "fr" ? "Sortie du terminal" : "Terminal output"}
        className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-8"
      >
        <div className="mx-auto w-full max-w-[1120px]">
        {/* Welcome */}
        {showWelcome && (
          <div className="animate-fade-in pb-2">
            <Masthead lang={lang} />

            <div className="mt-5 hidden flex-wrap gap-2 sm:flex">
              {WELCOME_CHIPS.map(({ cmd, label }) => (
                <button
                  key={cmd}
                  type="button"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    runQuickCommand(cmd);
                  }}
                  className="chip rounded-full px-3 py-1 font-mono text-xs"
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs text-[var(--text-secondary)]">
              {lang === "fr"
                ? "Flèches : historique · Tab : autocomplétion · Ctrl+L : effacer · Ctrl+K : palette"
                : "Arrows: history · Tab: autocomplete · Ctrl+L: clear · Ctrl+K: palette"}
            </p>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              {lang === "fr" ? "CV et profil lisible : " : "CV and readable profile: "}
              <a
                href="/profil"
                className="text-[var(--prompt)] underline decoration-dotted underline-offset-2 hover:decoration-solid"
              >
                /profil
              </a>
            </p>
            <div className="mt-5 h-px w-full bg-[var(--border)]" />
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

        {/* Active input line */}
        <div className="flex items-center gap-2">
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
              aria-label={lang === "fr" ? "Commande du terminal" : "Terminal command"}
              className={`terminal-input w-full bg-transparent outline-none text-[var(--text)] font-mono text-sm ${
                input === "" ? "caret-transparent" : "caret-[var(--prompt)]"
              }`}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              enterKeyHint="send"
              autoFocus
            />
            {input === "" && (
              <span
                aria-hidden="true"
                className="blink pointer-events-none absolute left-0 top-1/2 inline-block h-[1.15em] w-[0.55em] -translate-y-1/2 bg-[var(--prompt)] opacity-80"
              />
            )}
          </div>
          {isMobile && (
            <button onPointerDown={(e) => { e.preventDefault(); handleSubmit(); }}
              className="text-[var(--prompt)] px-2 py-0.5 text-sm border border-[var(--border)] rounded active:bg-[var(--prompt)] active:text-[var(--terminal-bg)] transition-colors shrink-0"
              aria-label="Run command">⏎</button>
          )}
        </div>
        </div>
      </div>

      {/* ─ Status bar ─ */}
      {!isMobile && (
        <div className="shrink-0 border-t border-[var(--border)] bg-[var(--terminal-bg)] select-none">
          <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-4 py-1.5 font-mono text-[10px] text-[var(--text-dim)] sm:px-8">
            <span className="text-[var(--text-secondary)]">~/portfolio</span>
            <span>
              {AVAILABLE_COMMANDS.length} {lang === "fr" ? "commandes" : "commands"} · Ctrl+K{" "}
              {lang === "fr" ? "palette" : "palette"}
            </span>
          </div>
        </div>
      )}

      {/* ─ Mobile quick-command bar ─ */}
      {isMobile && (
        <div className="shrink-0 bg-[var(--terminal-bg)] border-t border-[var(--border)] safe-area-bottom">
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
