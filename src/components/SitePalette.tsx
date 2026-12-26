"use client";

/* ─────────────────────────────────────────────────────
   SitePalette — ⌘K / Ctrl+K overlay for the profile view:
   navigation, projects anchors, CV, GitHub, email.
   Keyboard: ↑↓ navigate, ↵ open, esc close.
   ───────────────────────────────────────────────────── */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Download,
  FileText,
  FolderGit2,
  LayoutGrid,
  Mail,
  Search,
  SquareTerminal,
} from "lucide-react";
import { GithubMark } from "./icons";

type IconComponent = React.ComponentType<{
  size?: number;
  strokeWidth?: number;
  className?: string;
}>;

interface PaletteItem {
  id: string;
  label: string;
  sub?: string;
  group: string;
  icon: IconComponent;
  action: () => void;
  keywords?: string;
}

interface SitePaletteProps {
  open: boolean;
  onClose: () => void;
}

export default function SitePalette({ open, onClose }: SitePaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => () => router.push(href);
    const ext = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    return [
      {
        id: "terminal",
        label: "Ouvrir le terminal",
        sub: "/terminal",
        group: "Navigation",
        icon: SquareTerminal,
        action: go("/terminal"),
        keywords: "terminal console shell cli",
      },
      {
        id: "overview",
        label: "Vue d'ensemble",
        sub: "/",
        group: "Navigation",
        icon: LayoutGrid,
        action: go("/"),
        keywords: "accueil home profil overview",
      },
      {
        id: "profil",
        label: "Profil lisible — CV web",
        sub: "/profil",
        group: "Navigation",
        icon: FileText,
        action: go("/profil"),
        keywords: "cv profil resume",
      },
      {
        id: "cv",
        label: "Télécharger le CV (PDF)",
        sub: "/resume.pdf",
        group: "Navigation",
        icon: Download,
        action: () => {
          window.location.href = "/resume.pdf";
        },
        keywords: "cv pdf resume download",
      },
      {
        id: "workless",
        label: "Workless",
        sub: "projet",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#workless"),
        keywords: "workflow automatisation laravel",
      },
      {
        id: "oracle",
        label: "hermes-project-oracle",
        sub: "projet",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#oracle"),
        keywords: "project oracle python ci agents agnostic",
      },
      {
        id: "xearn",
        label: "XEARN",
        sub: "projet",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#xearn"),
        keywords: "monorepo payment mobile money",
      },
      {
        id: "oss",
        label: "Open Source",
        sub: "contributions",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#open-source"),
        keywords: "oss pr contributions github",
      },
      {
        id: "workless-case",
        label: "Workless — étude de cas",
        sub: "/projects/workless",
        group: "Projets",
        icon: FileText,
        action: go("/projects/workless"),
        keywords: "workless case study etude",
      },
      {
        id: "xearn-case",
        label: "XEARN — étude de cas",
        sub: "/projects/xearn",
        group: "Projets",
        icon: FileText,
        action: go("/projects/xearn"),
        keywords: "xearn case study etude",
      },
      {
        id: "deckhand-case",
        label: "Deckhand — étude de cas",
        sub: "/projects/deckhand",
        group: "Projets",
        icon: FileText,
        action: go("/projects/deckhand"),
        keywords: "deckhand case study etude slides",
      },
      {
        id: "oracle-case",
        label: "Project Oracle — étude de cas",
        sub: "/projects/project-oracle",
        group: "Projets",
        icon: FileText,
        action: go("/projects/project-oracle"),
        keywords: "oracle case study etude agents md lint",
      },
      {
        id: "github",
        label: "GitHub — iruzen-dono",
        sub: "github.com",
        group: "Liens",
        icon: GithubMark,
        action: ext("https://github.com/iruzen-dono"),
        keywords: "github code repos",
      },
      {
        id: "mail",
        label: "juleszhou01@gmail.com",
        sub: "email",
        group: "Liens",
        icon: Mail,
        action: () => {
          window.location.href = "mailto:juleszhou01@gmail.com";
        },
        keywords: "email mail contact",
      },
      {
        id: "help",
        label: "Terminal — commande help",
        sub: "?cmd=help",
        group: "Liens",
        icon: ArrowUpRight,
        action: go("/terminal?cmd=help"),
        keywords: "terminal help commandes",
      },
    ];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((it) =>
      `${it.label} ${it.sub ?? ""} ${it.keywords ?? ""} ${it.group}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  /* lock page scroll while the palette is open */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const el = listRef.current?.children[selected] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const run = useCallback(
    (item: PaletteItem | undefined) => {
      if (!item) return;
      onClose();
      item.action();
    },
    [onClose]
  );

  if (!open) return null;

  const groupsInOrder: string[] = [];
  filtered.forEach((it) => {
    if (!groupsInOrder.includes(it.group)) groupsInOrder.push(it.group);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-overlay-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Actions du site"
        className="relative w-full max-w-[540px] overflow-hidden rounded-xl animate-pop-in border border-white/[0.10] bg-[#111113] shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-4">
          <Search size={15} strokeWidth={1.5} className="shrink-0 text-zinc-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelected((i) => Math.min(i + 1, filtered.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelected((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                run(filtered[selected]);
              }
            }}
            placeholder="Aller à… ou filtrer"
            aria-label="Rechercher une action"
            className="h-12 flex-1 bg-transparent text-[13.5px] text-zinc-100 outline-none placeholder:text-zinc-600"
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            ESC
          </kbd>
        </div>

        <div ref={listRef} className="max-h-[46vh] overflow-y-auto p-1.5" role="listbox">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-[12.5px] text-zinc-500">
              Aucun résultat.
            </p>
          ) : (
            groupsInOrder.map((group) => (
              <div key={group}>
                <p className="px-3 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                  {group}
                </p>
                {filtered
                  .map((it, i) => ({ it, i }))
                  .filter(({ it }) => it.group === group)
                  .map(({ it, i }) => {
                    const Icon = it.icon;
                    const active = i === selected;
                    return (
                      <button
                        key={it.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onMouseEnter={() => setSelected(i)}
                        onClick={() => run(it)}
                        className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-[13px] transition-colors ${
                          active
                            ? "bg-white/[0.08] text-zinc-50"
                            : "text-zinc-300 hover:bg-white/[0.04]"
                        }`}
                      >
                        <Icon size={15} strokeWidth={1.5} className="shrink-0 text-zinc-500" />
                        <span className="flex-1 truncate">{it.label}</span>
                        {it.sub && (
                          <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                            {it.sub}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-white/[0.08] px-4 py-2.5 font-mono text-[10.5px] text-zinc-500">
          <span>↑↓ naviguer</span>
          <span>↵ ouvrir</span>
          <span>esc fermer</span>
        </div>
      </div>
    </div>
  );
}
