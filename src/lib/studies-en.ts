/* ─────────────────────────────────────────────────────
   Case studies data (EN) — mirrors STUDIES in studies.ts.
   Same slugs, same structure; only the copy is English.
   ───────────────────────────────────────────────────── */

import type { Study } from "./studies";

export const STUDIES_EN: Record<string, Study> = {
  workless: {
    slug: "workless",
    featured: true,
    kicker: "Self-hosted workflow engine · v1.5.0",
    name: "Workless",
    intro:
      "Workless is an open-source orchestration engine you host yourself. Every run records the exact definition it used and the step where it stopped — with its input and attempt — so a retry resumes from that step instead of replaying the whole workflow. An auditable alternative to Zapier, Make or n8n.",
    image: "/projects/workless-cover.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Workless cover: title, promise, badges 673 tests / 93 routes / 22 step types / v1.5.0 and three cards — workflow webhook → transform → slack, run #1284, replay from step 3",
    demo: {
      src: "/projects/workless-demo.gif",
      alt:
        "Animated demo of Workless: sign in, dashboard, workflow, builder, executions, run detail, approvals, analytics",
      caption:
        "Recorded on the demo stack (php artisan workless:demo): login, dashboard, builder, executions, analytics.",
      width: 1000,
      height: 562,
      steps: ["Sign in", "Dashboard", "Workflows", "Builder", "Executions", "Run detail", "Analytics"],
    },
    stats: [
      { value: "673", label: "tests (2,797 assertions)" },
      { value: "93", label: "HTTP routes" },
      { value: "22", label: "step types" },
      { value: "v1.5.0", label: "latest release — Jan 1, 2027" },
    ],
    points: [
      {
        title: "DAG dispatcher",
        body: "Replay from the failed step, per-step retry, error branches, conditions, bounded loops, sub-workflows (depth 3) and a per-workflow concurrency cap.",
      },
      {
        title: "Visual builder and 8 templates",
        body: "React Flow editor: 22 step types (21 runners plus the email_send alias), 2 trigger types; templates are validated on import — no cycle, no orphan, known types.",
      },
      {
        title: "API and security",
        body: "93 HTTP routes, 673 tests, rotatable API keys with a per-key quota, HMAC-signed webhooks and Idempotency-Key, human approvals, admin roles.",
      },
      {
        title: "Operations",
        body: "Failure alerts and per-workflow thresholds, schedule health, execution pinning, backup/restore (dump + APP_KEY), Prometheus and Alertmanager. PHPStan level 5, Pint, 9 CI jobs.",
      },
      {
        title: "Workspaces & members",
        body: "An admin invites an existing account by email or by link (SHA-256 token, 7 days, shown once) — an expired invitation stays visible and revocable. admin or member roles, a workspace always keeps at least one admin. Every user has a current_workspace_id and a workspace switcher. Forgot password: single-use link (60 min), all sessions revoked.",
      },
      {
        title: "Two clients",
        body: "Next.js 16 web app (« Noir », Geist + zinc) and Tauri 2 desktop app with built-in updates and a token in the Windows keyring.",
      },
    ],
    stack: ["Laravel 13", "Next.js 16", "PostgreSQL", "Redis", "Docker", "Tauri 2"],
    links: [
      { label: "GitHub", href: "https://github.com/iruzen-dono/workless" },
      { label: "Releases", href: "https://github.com/iruzen-dono/workless/releases" },
    ],
  },

  xearn: {
    slug: "xearn",
    kicker: "Digital micro-earnings — West Africa",
    name: "XEARN",
    intro:
      "XEARN is a micro-earnings platform: paid micro-tasks in FCFA, settled by Mobile Money without a bank account. A monorepo — NestJS API, Next.js web, Expo mobile app — with referrals, gamification and an admin dashboard.",
    image: "/projects/xearn.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "XEARN cover: title, promise « paid micro-tasks in FCFA, no bank account », badges 40+ endpoints / 16 modules / 99 tests / Expo and three cards — 2,500 FCFA payout, 10/5/2 % referral, paid tasks",
    stats: [
      { value: "40+", label: "API endpoints" },
      { value: "16", label: "modules" },
      { value: "3", label: "referral levels" },
      { value: "99", label: "automated tests" },
    ],
    points: [
      {
        title: "Paid micro-tasks",
        body: "Task catalogue, balance and withdrawals through FedaPay (Mobile Money) — no bank account.",
      },
      {
        title: "3-level referrals",
        body: "Every signup can refer, with commissions computed per level.",
      },
      {
        title: "Gamification",
        body: "16 badges and streaks to keep engagement over time.",
      },
      {
        title: "Back office",
        body: "Admin dashboard: statistics, users, logs.",
      },
      {
        title: "Monorepo",
        body: "NestJS 11 API, Next.js 15 web, Expo (React Native) app — Prisma + PostgreSQL, Docker.",
      },
    ],
    stack: ["NestJS 11", "Next.js 15", "Prisma", "PostgreSQL", "Expo", "FedaPay", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/iruzen-dono/XEARN" }],
  },

  deckhand: {
    slug: "deckhand",
    kicker: "Editorial slides for coding agents · v0.5.0",
    name: "Deckhand",
    intro:
      "Deckhand is the layer agent-generated presentations are missing: you write a small HTML fragment per slide in one of eight layouts, the build assembles a self-contained file (fonts embedded, ~327 KB, readable offline) then exports the PDF and a 1600×900 PNG per slide. Typography, grid, accent and spacing are already decided — the agent only fills in the content.",
    image: "/projects/deckhand-cover.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Deckhand cover: title, promise « editorial slides for coding agents », badges 8 layouts / 3 themes / 0 dependency and a stacked slides preview",
    stats: [
      { value: "8", label: "layouts" },
      { value: "3", label: "themes: paper, ink, night" },
      { value: "0", label: "dependencies" },
      { value: "v0.5.0", label: "version" },
    ],
    points: [
      {
        title: "Eight layouts, zero style choices",
        body: "cover, section, list, data, quote, two-col, full, end: the agent picks the layout from the shape of the content (one idea per slide, six lines max, one accent) and never touches CSS.",
      },
      {
        title: "One self-contained file out",
        body: "A single deck.html — Instrument Serif, Instrument Sans and JetBrains Mono embedded in base64, 1600×900 grid, 96 px margins — plus deck.pdf (one page per slide) and one PNG per slide, no network or dependency.",
      },
      {
        title: "Blocking editorial audit",
        body: "deckhand audit checks layout and editorial contract: one defect and the build fails. That is what stops an agent from falling back on the faded hero, equal two columns and an emoji as an icon.",
      },
      {
        title: "Playground and HTTP API",
        body: "A zero-dependency server: browser playground (plan, live 1600×900 preview, audit, plates) and an API for agents (async build, themes, images, ZIP), token via Bearer or X-Deckhand-Token.",
      },
      {
        title: "Skill and themes",
        body: "deckhand install drops a SKILL.md for Claude Code, Codex or any agent that reads the format; three themes (paper, ink, night) and a single accent, terracotta #b4451f — no gradient, no glass, no glow.",
      },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node 18+", "CLI", "PDF"],
    links: [
      { label: "GitHub", href: "https://github.com/iruzen-dono/deckhand" },
      { label: "Live demo", href: "https://iruzen-dono.github.io/deckhand/" },
    ],
  },

  "project-oracle": {
    slug: "project-oracle",
    kicker: "Agent documentation audit · v3, on PyPI",
    name: "Project Oracle",
    intro:
      "Project Oracle audits the file coding agents read. oracle-lint judges every rule of an AGENTS.md against the repository — contradicted, noise, or verified — and exits non-zero when the file drifts; oracle-scan and oracle-generate write it when it does not exist yet, and oracle-check fails CI as soon as the context stops matching the code.",
    image: "/projects/project-oracle.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Project Oracle cover: title, promise and audit verdicts — verified 12 / contradicted 3 / noise 2 — on a dark amber-accent background, plus oracle-lint and a quote",
    demo: {
      src: "/projects/project-oracle-demo.gif",
      alt:
        "oracle-lint demo: three rules contradicted by the repository and two unverifiable rules flagged in a real AGENTS.md, one verified, exit 1",
      caption:
        "Real, unedited run: oracle-lint on an AGENTS.md that had drifted — three rules contradicted by the repository, two unverifiable, one verified, exit 1.",
      width: 780,
      height: 474,
    },
    stats: [
      { value: "5", label: "CLI commands" },
      { value: "28", label: "languages detected" },
      { value: "0", label: "dependencies" },
      { value: "v3", label: "version, Python 3.11+" },
    ],
    points: [
      {
        title: "Three verdicts, each proven by the repository",
        body: "contradicted: the quoted script does not exist (scripts: build, lint, start); noise: nothing checkable in the rule; verified: package.json, a tool manifest or a cited file backs it. A citation introduced by “add” or “create” is not counted as false.",
      },
      {
        title: "Audits a file you did not write",
        body: "AGENTS.md copied from another project, an abandoned CLAUDE.md: oracle-lint fails past a noise threshold (--max-noise 20, --strict), in JSON, with a local badge and no third-party service.",
      },
      {
        title: "CI guard",
        body: "oracle-check re-reads the repository and fails when the generated context no longer matches; the GitHub action iruzen-dono/project-oracle@v3 runs with no install step and accepts lint + max-noise.",
      },
      {
        title: "Scanner: 28 languages, zero secrets",
        body: "Multiple frameworks detected, npm scripts with their real command, env variables read from .env.example (never .env), git de-identified, monorepos over 2 levels, node_modules and .venv skipped during the walk — 0.30 s on a 4,000-file fixture.",
      },
      {
        title: "Generates without overwriting",
        body: "Four templates (AGENTS.md, CLAUDE.md, Obsidian note, all-in-one) plus an interview for intent and pitfalls; regeneration only refreshes between oracle:start/end markers, the rest needs --force and keeps a .bak.",
      },
    ],
    stack: ["Python 3.11+", "stdlib", "CLI", "GitHub Actions", "PyPI"],
    links: [
      { label: "GitHub", href: "https://github.com/iruzen-dono/project-oracle" },
      { label: "PyPI", href: "https://pypi.org/project/project-oracle/" },
    ],
  },

  "memory-vault": {
    slug: "memory-vault",
    kicker: "Portable Context Protocol · v0.2.1, on PyPI",
    name: "Memory Vault",
    intro:
      "Memory Vault turns any Hermes agent session into a portable `.hermes-memory` context pack: the conversation, the tool traces, the files created and a handoff brief — enough to pick the session up in another agent exactly where it stopped.",
    image: "/projects/memory-vault.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Memory Vault cover: title, promise « from agent session to shareable context in one command », badges 12 commands / 91 tests / 3 LLM backends / v0.2.1 and three cards — .hermes-memory export, pack contents, handoff to another agent",
    stats: [
      { value: "12", label: "CLI commands" },
      { value: "91", label: "tests" },
      { value: "3", label: "LLM backends + template fallback" },
      { value: "v0.2.1", label: "version, Python 3.11+" },
    ],
    points: [
      {
        title: "A pack, not a chat export",
        body: "A .hermes-memory file is a clean tar.gz archive: manifest.json (title, tags, commit, tool usage), narrative.md, messages.json, decisions.json, artifacts/ (the files created or modified), tool-traces.json, context/handoff.md and references.md.",
      },
      {
        title: "A handoff another agent can read",
        body: "handoff.md says what was done and how to resume; decisions.json gathers the key decisions; artifacts are copied into the pack — the receiver never needs the session database.",
      },
      {
        title: "TUI, search, diff",
        body: "memory-vault browse walks sessions and packs, search runs a regex over packs, render outputs Markdown or HTML, diff compares two packs side by side, index enriches titles and summaries with an LLM.",
      },
      {
        title: "Three LLM backends, a fallback that always works",
        body: "Cloudflare Workers AI by default, Anthropic, or any OpenAI-compatible API — a config change, not a code change. Without a key, a deterministic template still writes the narrative; the output never depends on a service.",
      },
      {
        title: "Shipped on PyPI",
        body: "pip install hermes-memory-vault (the distribution is hermes-memory-vault because memory-vault was taken on PyPI; the command stays memory-vault). Two dependencies (typer, pydantic), reads state.db directly, webhook included.",
      },
    ],
    stack: ["Python 3.11+", "Typer", "Pydantic", "CLI", "TUI", "PyPI"],
    links: [
      { label: "GitHub", href: "https://github.com/iruzen-dono/memory-vault" },
      { label: "PyPI", href: "https://pypi.org/project/hermes-memory-vault/" },
    ],
  },
};

export const STUDY_SLUGS_EN = Object.keys(STUDIES_EN);
