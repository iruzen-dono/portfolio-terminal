"use client";

/* ─────────────────────────────────────────────────────
   SitePalette v2 — ⌘K / Ctrl+K overlay for the profile view.
   Left: navigation, projects, actions, links.
   Right: preview of the highlighted item (description,
   meta lines, target). Actions: copy e-mail / page link.
   Keyboard: ↑↓ navigate, ↵ open, esc close.
   ───────────────────────────────────────────────────── */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Copy,
  Download,
  FileText,
  FolderGit2,
  LayoutGrid,
  Link2,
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
  preview?: { body?: string; lines?: string[] };
  /** keep the dialog open after the action (e.g. copy → show the toast) */
  keepOpen?: boolean;
}

interface SitePaletteProps {
  open: boolean;
  onClose: () => void;
  lang?: "fr" | "en";
}

/* English copy for the palette (labels, previews, targets). Keys are item ids. */
const PALETTE_EN: Record<
  string,
  { label?: string; sub?: string; body?: string; lines?: string[]; href?: string; group?: string }
> = {
  terminal: {
    label: "Open the terminal",
    href: "/terminal?lang=en",
    body: "Interactive portfolio terminal — prompt, history, theme, language.",
    lines: ["51 commands", "theme dark / light / terminal"],
  },
  overview: { label: "Overview", href: "/en", body: "The structured view: projects, stack, background, contact." },
  profil: {
    label: "Readable profile — web CV",
    href: "/profil/en",
    sub: "/profil/en",
    body: "Web CV on light paper — one page, printable.",
  },
  journal: { label: "Journal", href: "/en/journal", body: "The public log: Workless releases, site rebuilds, studies — dated." },
  preuves: {
    label: "Proofs",
    href: "/en/proofs",
    body: "What is measured: PRs, PyPI downloads, CI counters — each with its date.",
  },
  cv: { label: "Download the CV (PDF)", sub: "/resume-en.pdf", body: "One page, PDF." },
  workless: {
    sub: "project",
    body: "Self-hosted workflow engine — every run keeps the trace of the step where it stopped.",
    lines: ["Laravel 13 · Next.js 16 · PostgreSQL", "Main project"],
  },
  oracle: {
    sub: "project",
    body: "Audits agent context files (AGENTS.md, CLAUDE.md) and flags the rules the repository contradicts.",
    lines: ["Python · CLI · PyPI", "28 languages"],
  },
  oss: { sub: "contributions", body: "Pull requests merged in external repositories." },
  "workless-case": {
    label: "Workless — case study",
    body: "Case study: the demo scrubbed on scroll, the numbers, what's inside, the stack.",
    lines: ["cover", "scrubbed demo", "6 points"],
  },
  "deckhand-case": {
    label: "Deckhand — case study",
    body: "Case study: editorial slides for coding agents.",
  },
  "memory-vault-case": {
    label: "Memory Vault — case study",
    body: "Case study: the portable .hermes-memory context pack.",
  },
  "oracle-case": {
    label: "Project Oracle — case study",
    body: "Case study: the AGENTS.md audit and context drift.",
  },
  "copy-mail": { label: "Copy the e-mail address", body: "juleszhou01@gmail.com to the clipboard." },
  "copy-link": { label: "Copy the link of this page", sub: "clipboard", body: "The current page URL to the clipboard." },
  github: { body: "Public repositories on GitHub." },
  mail: { body: "Open the mail client." },
  help: { label: "Terminal — help command", href: "/terminal?lang=en&cmd=help", body: "List of terminal commands." },
};

const GROUP_EN: Record<string, string> = {
  Navigation: "Navigation",
  Projets: "Projects",
  Actions: "Actions",
  Liens: "Links",
};

export default function SitePalette({ open, onClose, lang = "fr" }: SitePaletteProps) {
  const en = lang === "en";
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setToast(null);
  }, [open]);

  const copyText = useCallback(
    async (text: string, ok: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setToast(ok);
        window.setTimeout(() => onClose(), 850);
      } catch {
        setToast(en ? "Copy failed" : "Copie impossible");
      }
    },
    [onClose, en]
  );

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => () => router.push(href);
    const ext = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    const pageUrl = () => (typeof window !== "undefined" ? window.location.href : "");
    const list: PaletteItem[] = [
      {
        id: "terminal",
        label: "Ouvrir le terminal",
        sub: "/terminal",
        group: "Navigation",
        icon: SquareTerminal,
        action: go("/terminal"),
        keywords: "terminal console shell cli",
        preview: {
          body: "Terminal interactif du portfolio — invite, historique, thème, langue.",
          lines: ["51 commandes", "thème dark / light / terminal"],
        },
      },
      {
        id: "overview",
        label: "Vue d'ensemble",
        sub: "/",
        group: "Navigation",
        icon: LayoutGrid,
        action: go("/"),
        keywords: "accueil home profil overview",
        preview: { body: "La vue structurée : projets, stack, parcours, contact." },
      },
      {
        id: "profil",
        label: "Profil lisible — CV web",
        sub: "/profil",
        group: "Navigation",
        icon: FileText,
        action: go("/profil"),
        keywords: "cv profil resume",
        preview: { body: "CV web sur papier clair — une page, imprimable." },
      },
      {
        id: "journal",
        label: "Journal",
        sub: "/journal",
        group: "Navigation",
        icon: FileText,
        action: go("/journal"),
        keywords: "journal log changelog releases historique",
        preview: { body: "Le log public : releases Workless, refontes du site, études — daté." },
      },
      {
        id: "preuves",
        label: "Preuves",
        sub: "/preuves",
        group: "Navigation",
        icon: FileText,
        action: go("/preuves"),
        keywords: "preuves proofs chiffres mesures pr stats pypi downloads",
        preview: { body: "Ce qui est mesuré : PR, téléchargements PyPI, chiffres CI — avec leur date." },
      },
      {
        id: "craft",
        label: "Craft — le labo d'interaction",
        sub: "/craft",
        group: "Navigation",
        icon: FileText,
        action: go("/craft"),
        keywords: "craft lab interaction onglets split-flap scramble odometre",
        preview: { body: "Cinq expériences monochromes : onglets, split-flap, scramble, odomètre, copier." },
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
        preview: { body: "Une page, PDF." },
      },
      {
        id: "workless",
        label: "Workless",
        sub: "projet",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#workless"),
        keywords: "workflow automatisation laravel",
        preview: {
          body: "Moteur de workflow auto-hébergé — chaque exécution garde la trace de l'étape où elle s'est arrêtée.",
          lines: ["Laravel 13 · Next.js 16 · PostgreSQL", "Projet principal"],
        },
      },
      {
        id: "oracle",
        label: "hermes-project-oracle",
        sub: "projet",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#oracle"),
        keywords: "project oracle python ci agents agnostic",
        preview: {
          body: "Audite les fichiers de contexte des agents (AGENTS.md, CLAUDE.md) et détecte les règles contredites par le dépôt.",
          lines: ["Python · CLI · PyPI", "28 langages"],
        },
      },
      {
        id: "oss",
        label: "Open Source",
        sub: "contributions",
        group: "Projets",
        icon: FolderGit2,
        action: go("/#open-source"),
        keywords: "oss pr contributions github",
        preview: { body: "Pull requests mergées dans des dépôts externes." },
      },
      {
        id: "workless-case",
        label: "Workless — étude de cas",
        sub: "/projects/workless",
        group: "Projets",
        icon: FileText,
        action: go("/projects/workless"),
        keywords: "workless case study etude",
        preview: {
          body: "Étude de cas : la démo déroulée au scroll, les chiffres, ce qu'il y a dedans, la stack.",
          lines: ["couverture", "démo scrubbée", "6 points"],
        },
      },
      {
        id: "deckhand-case",
        label: "Deckhand — étude de cas",
        sub: "/projects/deckhand",
        group: "Projets",
        icon: FileText,
        action: go("/projects/deckhand"),
        keywords: "deckhand case study etude slides",
        preview: { body: "Étude de cas : slides éditoriales pour agents de code." },
      },
      {
        id: "memory-vault-case",
        label: "Memory Vault — étude de cas",
        sub: "/projects/memory-vault",
        group: "Projets",
        icon: FileText,
        action: go("/projects/memory-vault"),
        keywords: "memory vault case study etude context pack hermes",
        preview: { body: "Étude de cas : le pack de contexte portable .hermes-memory." },
      },
      {
        id: "oracle-case",
        label: "Project Oracle — étude de cas",
        sub: "/projects/project-oracle",
        group: "Projets",
        icon: FileText,
        action: go("/projects/project-oracle"),
        keywords: "oracle case study etude agents md lint",
        preview: { body: "Étude de cas : l'audit des AGENTS.md et le context drift." },
      },
      {
        id: "copy-mail",
        label: "Copier l'adresse e-mail",
        sub: "juleszhou01@gmail.com",
        group: "Actions",
        icon: Copy,
        action: () => void copyText("juleszhou01@gmail.com", "E-mail copié"),
        keywords: "copier email mail presse-papiers clipboard",
        preview: { body: "juleszhou01@gmail.com dans le presse-papiers." },
        keepOpen: true,
      },
      {
        id: "copy-link",
        label: "Copier le lien de cette page",
        sub: "presse-papiers",
        group: "Actions",
        icon: Link2,
        action: () => void copyText(pageUrl(), "Lien copié"),
        keywords: "copier lien url partager clipboard",
        preview: { body: "L'URL de la page courante dans le presse-papiers." },
        keepOpen: true,
      },
      {
        id: "github",
        label: "GitHub — iruzen-dono",
        sub: "github.com",
        group: "Liens",
        icon: GithubMark,
        action: ext("https://github.com/iruzen-dono"),
        keywords: "github code repos",
        preview: { body: "Les dépôts publics sur GitHub." },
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
        preview: { body: "Ouvrir le client mail." },
      },
      {
        id: "help",
        label: "Terminal — commande help",
        sub: "?cmd=help",
        group: "Liens",
        icon: ArrowUpRight,
        action: go("/terminal?cmd=help"),
        keywords: "terminal help commandes",
        preview: { body: "Liste des commandes du terminal." },
      },
    ];
    if (!en) return list;
    return list.map((it) => {
      const t = PALETTE_EN[it.id];
      const group = GROUP_EN[it.group] ?? it.group;
      if (!t) return { ...it, group };
      let action = it.action;
      if (t.href) action = go(t.href);
      if (it.id === "cv") action = () => { window.location.href = "/resume-en.pdf"; };
      if (it.id === "copy-mail") action = () => void copyText("juleszhou01@gmail.com", "E-mail copied");
      if (it.id === "copy-link") action = () => void copyText(pageUrl(), "Link copied");
      return {
        ...it,
        group,
        label: t.label ?? it.label,
        sub: t.sub ?? (t.href ? t.href : it.sub),
        action,
        preview: {
          body: t.body ?? it.preview?.body,
          lines: t.lines ?? it.preview?.lines,
        },
      };
    });
  }, [router, copyText, en]);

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
    /* the list children are group <div>s, not the options — index the options directly
       (DOM order === filtered order) so arrow navigation keeps the selection in view */
    const el = listRef.current?.querySelectorAll<HTMLElement>('[role="option"]')[selected];
    el?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const run = useCallback(
    (item: PaletteItem | undefined) => {
      if (!item) return;
      if (!item.keepOpen) onClose();
      item.action();
    },
    [onClose]
  );

  if (!open) return null;

  const groupsInOrder: string[] = [];
  filtered.forEach((it) => {
    if (!groupsInOrder.includes(it.group)) groupsInOrder.push(it.group);
  });
  const current = filtered[selected];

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
        aria-label={en ? "Site actions" : "Actions du site"}
        className="relative w-full max-w-[760px] overflow-hidden rounded-xl animate-pop-in border border-white/[0.10] bg-[#111113] shadow-2xl"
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
            placeholder={en ? "Go to… or filter" : "Aller à… ou filtrer"}
            aria-label={en ? "Search an action" : "Rechercher une action"}
            className="h-12 flex-1 bg-transparent text-[13.5px] text-zinc-100 outline-none placeholder:text-zinc-600"
            spellCheck={false}
            autoComplete="off"
          />
          <kbd className="rounded border border-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            ESC
          </kbd>
        </div>

        <div
          className="grid sm:grid-cols-[minmax(0,1fr)_236px]"
          onWheel={(e) => {
            /* the preview column does not scroll on its own: forward its wheel to the list */
            const list = listRef.current;
            if (!list || list.contains(e.target as Node)) return;
            list.scrollTop += e.deltaY;
          }}
        >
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

          {/* Aperçu de l'élément surligné (sm+) */}
          <aside className="hidden flex-col border-l border-white/[0.08] sm:flex" aria-hidden="true">
            {current ? (
              <>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    {current.group}
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-zinc-50">
                    {current.label}
                  </p>
                  {current.preview?.body && (
                    <p className="mt-2 text-[12px] leading-relaxed text-zinc-400">
                      {current.preview.body}
                    </p>
                  )}
                  {current.preview?.lines && (
                    <ul className="mt-3 space-y-1 border-t border-white/[0.06] pt-3 font-mono text-[10.5px] leading-relaxed text-zinc-400">
                      {current.preview.lines.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-auto border-t border-white/[0.06] px-4 py-2.5 font-mono text-[10px] text-zinc-500">
                  {en ? "↵ open" : "↵ ouvrir"}
                </div>
              </>
            ) : (
              <div className="p-4 font-mono text-[10.5px] text-zinc-500">—</div>
            )}
          </aside>
        </div>

        <div className="flex items-center gap-4 border-t border-white/[0.08] px-4 py-2.5 font-mono text-[10.5px] text-zinc-500">
          {toast ? (
            <span className="text-zinc-200">{toast} ✓</span>
          ) : (
            <>
              <span>{en ? "↑↓ navigate" : "↑↓ naviguer"}</span>
              <span>{en ? "↵ open" : "↵ ouvrir"}</span>
              <span>{en ? "esc close" : "esc fermer"}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
