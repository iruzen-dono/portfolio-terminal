# Portfolio Terminal

Jules Zhou's portfolio — a **structured overview** in monochrome dark, plus an **interactive
terminal** kept as a second mode. **Next.js 16** (App Router, ISR 1 h), **React 19**,
**TypeScript** and **Tailwind CSS 3.4**. Bilingual: French at `/`, English at `/en`.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

## Demo

[![Portfolio Terminal](public/og.png)](https://portfolio-terminal-lake.vercel.app/)

**Live:** [portfolio-terminal-lake.vercel.app](https://portfolio-terminal-lake.vercel.app/)
· **English:** [`/en`](https://portfolio-terminal-lake.vercel.app/en)
· **Terminal:** [`/terminal`](https://portfolio-terminal-lake.vercel.app/terminal)
· **Readable page:** [`/profil`](https://portfolio-terminal-lake.vercel.app/profil)
· **Journal:** [`/journal`](https://portfolio-terminal-lake.vercel.app/journal)
· **Proofs:** [`/preuves`](https://portfolio-terminal-lake.vercel.app/preuves)

## What is inside

### Overview — `/` (default) · `/en`

Monochrome zinc interface (`#09090b`, surfaces `#111113`, 1 px borders, text `#fafafa` /
`#a1a1aa`):

- **Compact header**: name, positioning, status line « available for an L3 internship / freelance »,
  GitHub and email links, a **live strip** (Lomé time, latest Workless release, last push).
- **Featured projects** (bento grid): Workless (full width, animated DAG), Project Oracle, XEARN,
  Deckhand, Memory Vault — then a full-width **Open Source** band whose numbers are read from
  `assets/stats.json` (and dated).
- **Stack & skills** in thin rows, then the **background** timeline.
- **52 px topbar**: `Overview | Terminal` switch, ⌘K / Ctrl K palette, FR/EN switch, CV button (PDF).
- **`⌘K` / `Ctrl+K` / `/` palette**: navigation, project anchors, studies, GitHub, email, CV.
- The `` ` `` (backtick) key jumps to the terminal.

### Case studies — `/projects/[slug]` · `/en/projects/[slug]`

Five studies: **Workless**, **XEARN**, **Deckhand**, **Project Oracle**, **Memory Vault**.
Each has a cover, animated stats, a demo (Workless scrubbed on scroll, Oracle as video), « what's
inside » points, the stack, and the next study. JSON-LD `SoftwareSourceCode` + Open Graph per page.

### Terminal — `/terminal`

The original terminal, with its own logic (50+ commands, ↑↓ history, Tab, `Ctrl+L`, `Ctrl+K`,
`Ctrl+±`): compact text header, `jules@portfolio:~$` prompt, quick-command bar on mobile.

- **Showcase**: `about`, `skills`, `projects`, `open <id>`, `experience`, `contact`, `neofetch`, `stats`
- **Virtual files**: `ls`, `cd`, `cat`, `tree`, `grep`, `pwd`, `man`
- **Play**: `calc`, `cowsay`, `fortune`, `banner`, `demo`, `present`, `matrix`, `sl`, `hack`, `sudo hire-me`
- **System**: `theme`, `lang`, `sound`, `gui`, `history`, `clear`, `analytics`, `welcome`
- **3 themes** (terminal only): `dark`, `light`, `terminal` (Matrix rain)

`lang fr | en` or `/terminal?lang=en` switches the terminal language.

### `/profil` · `/profil/en`

Documentary, A4-printable version for a non-technical reader: profile, projects, open-source
contributions, skills, education, one-click PDF CV. Open-source numbers are read from
**`assets/stats.json`** in the profile repository (regenerated daily by GitHub Actions), with a
fallback value when the file is unreachable.

### `/journal` · `/en/journal` and `/preuves` · `/en/proofs`

- **Journal**: the public log — Workless releases, site rebuilds, case studies. Dates are the
  commits'. RSS feed at [`/journal/rss.xml`](https://portfolio-terminal-lake.vercel.app/journal/rss.xml)
  and one 1200×630 OG card per entry (`/journal/og/[slug]`, linked as `<enclosure>` in the feed).
- **Proofs**: every number is measured, never typed — GitHub PRs and repositories (`stats.json`),
  PyPI downloads (`downloads.json`), PyPI versions, Workless CI counters (673 tests / 2 797
  assertions / 93 routes, read from the v1.5.0 CI log). Each section carries its date.

### Mobile & accessibility

- No horizontal overflow at 390 px; the terminal follows `visualViewport` when the keyboard opens.
- Text contrast ≥ 4.5:1 on the overview (measured, min ~7.3:1), `:focus-visible` outline,
  `prefers-reduced-motion` respected, `role="log"` + `aria-live` on the terminal output.
- Skip link on every page; `<html lang>` follows the active locale (`/en` pages set it client-side).

### Privacy

`analytics` counts commands in `localStorage` — no external service, no data sent.

## Getting started

```bash
git clone https://github.com/iruzen-dono/portfolio-terminal.git
cd portfolio-terminal
npm install
npm run dev        # http://localhost:3000
```

| Script | Effect |
|---|---|
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm run start` | serve the build |
| `npm run typecheck` | `tsc --noEmit` |

URL parameters: `/terminal?cmd=projects`, `/terminal?theme=terminal`, `/terminal?lang=en`.
Old links `/?cmd=projects` redirect to `/terminal?cmd=projects`.

## CI

`.github/workflows/ci.yml` — three jobs: `build` (install, build, then an **internal link check**
with linkinator against the served build), `lighthouse` (LHCI budgets from `lighthouserc.json`:
accessibility ≥ 0.95 and SEO ≥ 0.9 are errors, performance/best-practices warn, console errors
fail, CLS ≤ 0.1; reports uploaded as an artifact).

## Structure

```
src/
├── app/
│   ├── layout.tsx          # metadata, Inter + JetBrains Mono, lang
│   ├── page.tsx            # overview FR: GitHub (ISR) + OSS stats
│   ├── en/                 # EN mirror: /en, /en/projects/[slug], /en/journal, /en/proofs
│   ├── projects/[slug]/    # the five case studies (data in lib/studies.ts + studies-en.ts)
│   ├── journal/            # /journal, /journal/rss.xml, /journal/og/[slug] (ImageResponse)
│   ├── preuves/            # /preuves (FR) — /en/proofs
│   ├── profil/             # documentary page + print CSS, /profil/en
│   ├── globals.css         # zinc tokens, terminal themes, animations
│   ├── not-found.tsx       # 404
│   └── terminal/page.tsx   # /terminal: GitHub fetch + URL params
├── components/
│   ├── Overview.tsx        # header, featured projects, stack, background
│   ├── OverviewScroll.tsx  # scroll progress, headings, stack list, timeline, footer
│   ├── StudyView.tsx       # shared case-study page (FR + EN)
│   ├── ProofsView.tsx      # /preuves + /en/proofs
│   ├── JournalView.tsx     # /journal + /en/journal
│   ├── Topbar.tsx          # 52 px sticky: Overview | Terminal, palette, FR/EN, CV
│   ├── SitePalette.tsx     # ⌘K palette
│   ├── TerminalView.tsx    # terminal client shell (theme, language, viewport)
│   ├── Terminal.tsx        # interactive terminal (history, Tab, palette)
│   └── icons.tsx           # GitHub mark (lucide v1 dropped brand icons)
└── lib/
    ├── studies.ts, studies-en.ts   # case-study data (FR / EN)
    ├── journal.ts, journal-en.ts   # journal entries + slug helper
    ├── proofs.ts                   # downloads.json + PyPI version fetchers
    ├── lang.ts                     # Lang type + study chrome labels
    ├── data.ts                     # portfolio content
    ├── ossStats.ts                 # OSS numbers read from stats.json
    ├── commands.tsx, fileSystem.ts, i18n.ts  # terminal engine + virtual FS
    ├── github.ts, mergeGitHubData.ts
    └── analytics.ts, useSound.ts, confetti.ts, PortfolioContext.tsx
```

## Tech

- **Framework**: Next.js 16 (App Router, ISR)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **Icons**: lucide-react
- **Fonts**: Inter (UI), JetBrains Mono (tags, meta, terminal)
- **Deploy**: Vercel

## License

MIT — see [LICENSE](./LICENSE).
