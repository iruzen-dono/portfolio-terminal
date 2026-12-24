"use client";

/* ─────────────────────────────────────────────────────
   Topbar — 52 px sticky bar shared by the overview and
   the terminal: name, Overview | Terminal switch,
   ⌘K / Ctrl+K palette trigger and the white CV button.
   ` (backtick) jumps to the terminal from the overview.
   ───────────────────────────────────────────────────── */

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Download, Search } from "lucide-react";
import SitePalette from "./SitePalette";

export default function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const active: "overview" | "terminal" = pathname?.startsWith("/terminal") ? "terminal" : "overview";
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const t = e.target as HTMLElement | null;
        const typing =
          !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
        if (!typing && active !== "terminal") {
          e.preventDefault();
          router.push("/terminal");
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, router]);

  const tab =
    "relative z-10 inline-flex h-7 items-center justify-center rounded-[5px] px-3 text-[12.5px] transition-colors";
  const tabActive = "text-zinc-50";
  const tabIdle = "text-zinc-400 hover:text-zinc-200";

  return (
    <header className="sticky top-0 z-40 h-[52px] shrink-0 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="text-[14px] font-medium tracking-tight text-zinc-100 transition-colors hover:text-white"
        >
          Jules Zhou
        </Link>

        <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Navigation principale">
          <div className="relative grid grid-cols-2 items-center rounded-md border border-white/[0.08] bg-[#111113] p-[2px]">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[2px] left-[2px] top-[2px] w-[calc(50%-2px)] rounded-[5px] bg-white/[0.08] transition-transform duration-200 ease-out ${
                active === "terminal" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <Link
              href="/"
              aria-current={active === "overview" ? "page" : undefined}
              className={`${tab} ${active === "overview" ? tabActive : tabIdle}`}
            >
              Overview
            </Link>
            <Link
              href="/terminal"
              aria-current={active === "terminal" ? "page" : undefined}
              className={`${tab} ${active === "terminal" ? tabActive : tabIdle}`}
            >
              Terminal
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir la palette d'actions (Ctrl+K)"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-white/[0.08] px-2.5 text-[12px] text-zinc-400 transition-colors hover:border-white/[0.18] hover:text-zinc-200"
          >
            <Search size={14} strokeWidth={1.5} />
            <span className="hidden font-mono text-[11px] sm:inline">⌘K</span>
          </button>

          <a
            href="/resume.pdf"
            download
            title="Télécharger le CV en PDF (1 page)"
            aria-label="Télécharger le CV en PDF"
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-zinc-50 px-3 text-[12px] font-medium text-zinc-950 transition-colors hover:bg-white"
          >
            CV
            <Download size={13} strokeWidth={1.5} />
            <span className="sr-only"> (PDF)</span>
          </a>
        </nav>
      </div>

      <SitePalette open={open} onClose={close} />
    </header>
  );
}
