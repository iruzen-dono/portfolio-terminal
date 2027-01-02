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
import { Search } from "lucide-react";
import SitePalette from "./SitePalette";
import { useIsMac } from "@/lib/useIsMac";
import StarBorder from "./StarBorder";

export function alternateHref(pathname: string | null, lang: "fr" | "en"): string {
  const p = pathname ?? "/";
  if (lang === "fr") {
    // FR → EN
    if (p === "/") return "/en";
    if (p.startsWith("/projects/")) return `/en${p}`;
    if (p.startsWith("/journal")) return "/en/journal";
    if (p.startsWith("/preuves")) return "/en/proofs";
    if (p.startsWith("/profil/en")) return "/profil";
    if (p.startsWith("/profil")) return "/profil/en";
    if (p.startsWith("/terminal")) return "/terminal?lang=en";
    return "/en";
  }
  // EN → FR
  if (p === "/en") return "/";
  if (p.startsWith("/en/projects/")) return p.slice(3);
  if (p.startsWith("/en/journal")) return "/journal";
  if (p.startsWith("/en/proofs")) return "/preuves";
  if (p.startsWith("/profil/en")) return "/profil";
  if (p.startsWith("/profil")) return "/profil/en";
  if (p.startsWith("/terminal")) return "/terminal";
  return "/";
}

export default function Topbar({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const pathname = usePathname();
  const router = useRouter();
  const active: "overview" | "terminal" = pathname?.startsWith("/terminal") ? "terminal" : "overview";
  const en = lang === "en";
  const homeHref = en ? "/en" : "/";
  const terminalHref = en ? "/terminal?lang=en" : "/terminal";
  const cvHref = en ? "/resume-en.pdf" : "/resume.pdf";
  const altHref = alternateHref(pathname, lang);
  const [open, setOpen] = useState(false);
  const isMac = useIsMac();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      /* « / » ouvre la palette (Windows : Ctrl+K peut être pris par Chrome) */
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const t = e.target as HTMLElement | null;
        const typing =
          !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
        if (!typing) {
          e.preventDefault();
          setOpen(true);
        }
      }
      if (e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const t = e.target as HTMLElement | null;
        const typing =
          !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
        if (!typing && active !== "terminal") {
          e.preventDefault();
          router.push(terminalHref);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, router, terminalHref]);

  const tab =
    "relative z-10 inline-flex h-7 items-center justify-center rounded-full px-2.5 text-[12px] transition-colors sm:px-3 sm:text-[12.5px]";
  const tabActive = "text-zinc-50";
  const tabIdle = "text-zinc-400 hover:text-zinc-200";

  return (
    <header className="sticky top-0 z-40 h-[52px] shrink-0 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1080px] items-center justify-between gap-2 px-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:px-6">
        <Link
          href={homeHref}
          className="group flex min-w-0 flex-col justify-center justify-self-start leading-none"
        >
          <span className="text-[13.5px] font-semibold tracking-tight text-zinc-50 transition-colors group-hover:text-white">
            Jules Zhou
          </span>
          <span className="mt-1 hidden items-center gap-1.5 text-[10.5px] leading-none text-zinc-400 sm:inline-flex">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#22c55e]"
            />
            <span className="hidden sm:inline">{en ? "Available" : "Disponible"}</span>
          </span>
        </Link>

        <nav
          className="flex items-center gap-1.5 justify-self-center sm:gap-2"
          aria-label={en ? "Main navigation" : "Navigation principale"}
        >
          <div className="relative grid grid-cols-2 items-center rounded-full border border-white/[0.08] bg-[#111113] p-[2px]">
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[2px] left-[2px] top-[2px] w-[calc(50%-2px)] rounded-full bg-white/[0.08] transition-transform duration-200 ease-out ${
                active === "terminal" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <Link
              href={homeHref}
              aria-current={active === "overview" ? "page" : undefined}
              className={`${tab} ${active === "overview" ? tabActive : tabIdle}`}
            >
              Overview
            </Link>
            <Link
              href={terminalHref}
              aria-current={active === "terminal" ? "page" : undefined}
              className={`${tab} ${active === "terminal" ? tabActive : tabIdle}`}
            >
              Terminal
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${en ? "Open the action palette" : "Ouvrir la palette d\u2019actions"} (${isMac ? "\u2318K" : "Ctrl+K"} ${en ? "or" : "ou"} /)`}
            aria-keyshortcuts="Control+K Meta+K /"
            className="inline-flex h-8 items-center gap-2 rounded-full border border-white/[0.08] px-2.5 text-[12px] text-zinc-400 transition-colors hover:border-white/[0.18] hover:text-zinc-200"
          >
            <Search size={14} strokeWidth={1.5} />
            <span className="hidden font-mono text-[11px] sm:inline">{isMac ? "⌘K" : "Ctrl K"}</span>
          </button>
        </nav>

        <span className="flex items-center justify-self-end gap-2">
        <Link
          href={altHref}
          lang={en ? "fr" : "en"}
          hrefLang={en ? "fr" : "en"}
          className="inline-flex h-8 items-center rounded-full border border-white/[0.08] px-2.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/[0.18] hover:text-zinc-200"
          aria-label={en ? "Version française" : "English version"}
        >
          {en ? "FR" : "EN"}
        </Link>
        <StarBorder
          as="a"
          href={cvHref}
          download
          title={en ? "Download the CV as PDF (1 page)" : "Télécharger le CV en PDF (1 page)"}
          aria-label={en ? "Download the CV as PDF" : "Télécharger le CV en PDF"}
          className="justify-self-end !h-8 !px-3 !py-0 !text-[12px] !font-medium sm:!px-3.5"
          theme="light"
          color="#18181b"
          trailColor="#18181b"
          backgroundColor="#fafafa"
          textColor="#09090b"
          borderColor="rgba(0,0,0,0.14)"
          duration={3.2}
          thickness={1}
          radius={999}
          trailLength={0.22}
          glow={0.35}
        >
          CV<span className="hidden sm:inline">&nbsp;(PDF)</span>
        </StarBorder>
        </span>
      </div>

      <SitePalette open={open} onClose={close} lang={lang} />
    </header>
  );
}
