"use client";

/* ─────────────────────────────────────────────────────
   TerminalView — client shell for /terminal: keeps the
   existing Terminal logic (commands, history, Tab,
   Ctrl+L/K, quick bar) under the shared Topbar.
   ───────────────────────────────────────────────────── */

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Topbar from "./Topbar";
import Terminal from "./Terminal";
import ClickSpark from "./ClickSpark";
import { PortfolioProvider } from "@/lib/PortfolioContext";
import type { PortfolioData } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { useIsMac } from "@/lib/useIsMac";

interface TerminalViewProps {
  portfolioData: PortfolioData;
  initialCmd?: string;
  initialLang?: Lang;
  initialTheme?: string;
}

export default function TerminalView({
  portfolioData,
  initialCmd,
  initialLang = "fr",
  initialTheme = "dark",
}: TerminalViewProps) {
  const router = useRouter();
  const isMac = useIsMac();
  const [theme, setTheme] = useState(initialTheme);
  const [lang, setLang] = useState<Lang>(initialLang);
  const [height, setHeight] = useState("100dvh");
  const executeRef = useRef<((cmd: string) => void) | null>(null);

  const executeCommand = useCallback((cmd: string) => {
    executeRef.current?.(cmd);
  }, []);

  const handleReady = useCallback((execute: (cmd: string) => void) => {
    executeRef.current = execute;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  /* Mobile: follow the visual viewport so the prompt stays above the keyboard. */
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const apply = () => {
      setHeight(window.innerWidth < 640 ? `${vv.height}px` : "100dvh");
    };
    vv.addEventListener("resize", apply);
    vv.addEventListener("scroll", apply);
    window.addEventListener("resize", apply);
    apply();
    return () => {
      vv.removeEventListener("resize", apply);
      vv.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, []);

  return (
    <PortfolioProvider data={portfolioData} executeCommand={executeCommand}>
      <div
        data-theme={theme}
        style={{ height }}
        className="flex flex-col overflow-hidden bg-[#09090b] text-zinc-100"
      >
        <Topbar />
        <div id="contenu" tabIndex={-1} className="mx-auto flex min-h-0 w-full max-w-[1080px] flex-1 flex-col px-0 outline-none sm:px-6 sm:pb-4 sm:pt-4">
          <ClickSpark
            sparkColor="#d4d4d8"
            sparkSize={10}
            sparkRadius={16}
            sparkCount={8}
            duration={420}
            glow={0.35}
            className="flex min-h-0 flex-1 flex-col"
          >
          <Terminal
            onThemeChange={setTheme}
            onGUISwitch={() => router.push("/")}
            onOpenPath={(path) => router.push(path)}
            lang={lang}
            onLangChange={setLang}
            onReady={handleReady}
            initialCmd={initialCmd}
            themeName={theme}
          />

          <div className="hidden shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-3 font-mono text-[11px] text-[var(--text-dim)] sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="term-kbd">↑↓</kbd> history
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="term-kbd">Tab</kbd> auto-complete
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="term-kbd">Ctrl+L</kbd> clear
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="term-kbd">{isMac ? "⌘K" : "Ctrl K"}</kbd> actions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="term-kbd">`</kbd> overview
            </span>
          </div>
          </ClickSpark>
        </div>
      </div>
    </PortfolioProvider>
  );
}
