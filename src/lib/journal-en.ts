/* ─────────────────────────────────────────────────────
   Journal (EN) — mirrors JOURNAL in journal.ts.
   Same dates, same order; internal links point to /en.
   ───────────────────────────────────────────────────── */

import type { JournalEntry } from "./journal";

export const JOURNAL_EN: JournalEntry[] = [
  {
    date: "2027-01-02",
    kind: "site",
    title: "The site speaks English — /en mirror, Memory Vault study, proofs, RSS",
    body: "The overview, the studies and the journal exist in English (/en, /en/projects/[slug], /en/journal, /en/proofs) with a FR/EN switch and hreflang; new Memory Vault study; /preuves gathers the measured numbers (PRs, PyPI, Workless CI); the journal has its RSS feed and one OG image per entry; CI now runs Lighthouse and checks internal links.",
    href: "/en",
  },
  {
    date: "2027-01-01",
    kind: "release",
    title: "Workless 1.5.0 — invitations tested end to end, deploy documented",
    body: "The expired invitation stays visible and revocable; docs/deploy.md (source + APP_KEY, domain, TLS, backups, rollback, /up, metrics); full e2e admin → link → register → join → dashboard, axe a11y on /invite/{token}; FRONTEND_URL was missing from the compose file. 93 routes, 673 tests (2,797 assertions).",
    href: "/en/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.4.0 — the design pass",
    body: "Last-run health card on the builder, View Transitions in the dashboard, attention queue on top of the Tableau, harmonised empty states, Team and Cockpit pages on desktop.",
    href: "/en/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.3.0 — invitations by link",
    body: "POST /api/invitations (SHA-256 token, 7 days, shown once), public /invite/{token} page, accept, revoke, workspace rename.",
    href: "/en/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.2.9 — members & workspaces",
    body: "Email invitation of an existing account, admin / member roles, workspace switcher (current_workspace_id), /dashboard/members page. Six more routes, 87 in total — 656 tests.",
    href: "/en/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "site",
    title: "The site moves — transitions, scrubbed demo, live strip, ⌘K v2",
    body: "A card title flies to its study (View Transitions), the Workless demo scrubs with the scroll, a « live » line (Lomé time, latest release, last push), the ⌘K palette gains a preview pane and actions — and this /journal page.",
    href: "/en",
  },
  {
    date: "2026-12-30",
    kind: "site",
    title: "Workless front and centre",
    body: "« Main project » line under the hero, badge on the card and on the study, Workless first in the CV, numbers up to date (656 tests, 87 routes, v1.2.9).",
    href: "/en/projects/workless",
  },
  {
    date: "2026-12-30",
    kind: "release",
    title: "Workless 1.2.8 — Composer audit green",
    body: "egulias 4.0.7, commonmark 2.13.0, nette/utils 4.1.7, predis 3.9.0; the three following Dependabot PRs pass.",
    href: "https://github.com/iruzen-dono/workless/releases",
    external: true,
  },
  {
    date: "2026-12-27",
    kind: "release",
    title: "Workless 1.2.7 — forgot password",
    body: "/forgot-password and /reset-password, single-use link (60 min), all sessions revoked; 81 routes.",
    href: "https://github.com/iruzen-dono/workless/releases",
    external: true,
  },
  {
    date: "2026-12-27",
    kind: "site",
    title: "Deckhand and Project Oracle case studies, /profil in English",
    body: "Two more studies, per-page OG and JSON-LD, skip link, contrast, Oracle demo as video, `case` terminal command.",
    href: "/en/projects/deckhand",
  },
  {
    date: "2026-12-26",
    kind: "site",
    title: "Intro curtain, sitemap, robots, 404",
    body: "Opening curtain counted 000 → 100, real sitemap.xml and robots.txt routes, rebuilt 404, SSR-safe reduced-motion, CLS at 0.",
    href: "/en",
  },
  {
    date: "2026-12-25",
    kind: "site",
    title: "Terminal v2.0 and a scroll-cinema overview",
    body: "Glyph background, ASCII banner, decrypted reveal; progress bar, parallax, section rail and animated Workless DAG.",
    href: "/terminal?lang=en",
  },
  {
    date: "2026-12-24",
    kind: "site",
    title: "Workless case study",
    body: "A /projects/[slug] page with cover, animated numbers and « what's inside ».",
    href: "/en/projects/workless",
  },
  {
    date: "2026-12-23",
    kind: "site",
    title: "Redesign — structured overview by default, switchable terminal",
    body: "The site goes from a single terminal to two views: the structured overview and the interactive terminal.",
    href: "/en",
  },
];
