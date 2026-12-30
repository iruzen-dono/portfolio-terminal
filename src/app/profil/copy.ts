/* ─────────────────────────────────────────────────────
   /profil copy — FR (default) and EN (same page, /en).
   Prose lives here so page.tsx stays markup only.
   ───────────────────────────────────────────────────── */

import type { OssStats } from "@/lib/ossStats";

export type ProfilLang = "fr" | "en";

const GITHUB = "https://github.com/iruzen-dono";

export interface ProfilCopy {
  meta: {
    title: string;
    description: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    locale: string;
    lang: string;
  };
  topbar: { label: string; overview: string; terminal: string };
  role: string;
  seeking: { strong: string; rest: string };
  actions: { primary: string; secondary: string };
  summary: (n: {
    merged: number;
    mergedRepos: number;
    repos: number;
    sent: number;
    topMerged: string;
  }) => string;
  figures: {
    merged: (sent: number, merged: number) => string;
    repos: string;
    projects: string;
    packages: string;
  };
  index: { id: string; label: string }[];
  sections: { projects: string; oss: string; skills: string; education: string };
  projects: {
    title: string;
    href: string;
    period: string;
    body: string;
    tags: string;
  }[];
  oss: {
    meta: (sent: number, merged: number) => string;
    body: (repos: number, mergedRepos: number) => string;
    queue: (line: string) => string;
    none: string;
    measured: (date: string) => string;
  };
  skills: [string, string][];
  education: { title: string; org: string; period: string; body: string }[];
  footer: { contact: string; cvFr: string; cvEn: string };
}

export const FR: ProfilCopy = {
  meta: {
    title: "Profil — Jules Zhou, étudiant IA & Big Data, développeur full-stack",
    description:
      "Profil de Jules Zhou, étudiant en licence Intelligence Artificielle & Big Data à Lomé, développeur full-stack : projets livrés, contributions open source et CV téléchargeable. Recherche de stage.",
    ogDescription:
      "Profil de Jules Zhou, étudiant en licence Intelligence Artificielle & Big Data à Lomé, développeur full-stack : projets livrés, contributions open source et CV téléchargeable.",
    twitterTitle: "Profil — Jules Zhou",
    twitterDescription:
      "Étudiant en licence IA & Big Data, développeur full-stack — projets, open source, CV téléchargeable.",
    locale: "fr_FR",
    lang: "fr",
  },
  topbar: { label: "Profil · CV", overview: "vue d'ensemble →", terminal: "terminal →" },
  role: "Étudiant en licence Intelligence Artificielle & Big Data · développeur full-stack",
  seeking: {
    strong: "Recherche de stage",
    rest: " — période et durée à convenir avec l'établissement. Disponible sur place à Lomé ou à distance.",
  },
  actions: { primary: "Télécharger le CV (PDF, 1 page)", secondary: "CV en anglais" },
  summary: ({ merged, mergedRepos, repos, sent, topMerged }) =>
    `Mon plus grand projet est Workless, un moteur de workflow auto-hébergé (Laravel 13 + ` +
    `Next.js 16) ; je développe aussi des outils open source en Python pour agents IA — ` +
    `Project Oracle, memory-vault — et des applications web de bout en bout : base de données, API, ` +
    `interface. J'écris le code avec des assistants IA, puis je relis, teste et corrige ` +
    `jusqu'à ce que ça tourne. Côté open source, ${merged} pull requests ont été mergées dans ` +
    `${mergedRepos} des ${repos} dépôts externes auxquels j'ai contribué, sur ${sent} envoyées — ` +
    `dont ${topMerged} : à chaque fois une correction ciblée, un test de non-régression et la ` +
    `justification du correctif dans le fil de revue.`,
  figures: {
    merged: (sent) => `pull requests mergées sur ${sent} envoyées`,
    repos: "dépôts externes contribués",
    projects: "projets publics consultables",
    packages: "paquets publiés sur PyPI",
  },
  index: [
    { id: "projets", label: "Projets" },
    { id: "open-source", label: "Open source" },
    { id: "competences", label: "Compétences" },
    { id: "formation", label: "Formation" },
  ],
  sections: {
    projects: "Projets",
    oss: "Contributions open source",
    skills: "Compétences",
    education: "Formation",
  },
  projects: [
    {
      title: "Workless",
      href: GITHUB + "/workless",
      period: "2026 — en cours",
      body:
        "Moteur de workflow auto-hébergé : dispatcher DAG avec rejeu depuis l'étape en échec, builder visuel, 22 types d'étapes, 81 routes API, 644 tests, clients web et desktop Tauri. Une alternative auditable à Zapier, Make ou n8n.",
      tags: "Laravel 13 · Next.js 16 · PostgreSQL · Redis · Tauri 2",
    },
    {
      title: "Hermes — agent IA personnel",
      href: GITHUB + "/hermes-plugin-gen",
      period: "2025 — aujourd'hui",
      body:
        "Agent autonome qui tourne en continu sur Telegram, Discord, CLI et bureau : outils, skills, tâches planifiées, mémoire persistante et serveurs MCP. J'en exploite une instance et je construis les outils autour — le cœur open source vient d'un projet externe.",
      tags: "Python · automatisations · MCP · PyPI",
    },
    {
      title: "XEARN",
      href: GITHUB + "/XEARN",
      period: "2025 — en cours",
      body:
        "Plateforme panafricaine de micro-revenus numériques, en monorepo : plus de 40 endpoints API, suite de tests automatisés, gamification, panneau d'administration.",
      tags: "NestJS 11 · Next.js 15 · Expo · PostgreSQL",
    },
    {
      title: "Project Oracle",
      href: GITHUB + "/project-oracle",
      period: "2026 — en cours",
      body:
        "Outil en ligne de commande qui audite la documentation de contexte d'un projet destinée aux agents IA : détecte les règles que le code contredit, génère AGENTS.md / CLAUDE.md et fait échouer l'intégration continue en cas de dérive.",
      tags: "Python sans dépendance · 28 langages · PyPI",
    },
    {
      title: "memory-vault",
      href: GITHUB + "/memory-vault",
      period: "2026 — en cours",
      body:
        "Format et outil qui empaquettent une session d'agent IA en un fichier de contexte portable, réutilisable d'un modèle et d'une machine à l'autre.",
      tags: "Python · PyPI · 13 commandes",
    },
    {
      title: "Deckhand",
      href: GITHUB + "/deckhand",
      period: "2026 — en cours",
      body:
        "Générateur de slides pour agents de code : huit mises en page éditoriales, une feuille CSS, zéro dépendance. HTML en entrée, PDF et PNG en sortie.",
      tags: "HTML · CSS · JavaScript · CLI · GitHub Pages",
    },
  ],
  oss: {
    meta: (sent, merged) => `${sent} PR · ${merged} mergées`,
    body: (repos, mergedRepos) =>
      `${repos} dépôts externes, ${mergedRepos} avec au moins une PR mergée. Correctifs ciblés, chacun avec un test de non-régression et la justification mesurée dans le fil de revue.`,
    queue: (line) => `En cours de revue : ${line}`,
    none: "Aucune PR externe en attente.",
    measured: (date) =>
      `Mesuré le ${date} — chiffres régénérés chaque jour depuis l'API GitHub.`,
  },
  skills: [
    ["Sur mes projets", "TypeScript, React, Next.js, Python, SQL et PostgreSQL, TailwindCSS, Git, GitHub Actions"],
    ["Utilisés ponctuellement", "Node.js, Express, Drizzle ORM, Stripe, Docker, Vercel, Cloudflare"],
    ["Cours et projets académiques (notions)", "Java, Spring Boot, PHP, Laravel, NestJS, Redis"],
    ["IA & agents", "Intégration de modèles de langage, appels d'outils, RAG, serveurs MCP, fiabilité des agents"],
  ],
  education: [
    {
      title: "Licence Intelligence Artificielle & Big Data",
      org: "Ascencia Keyce Togo, Lomé",
      period: "2026 — en cours",
      body: "Troisième année. Machine learning, traitement de données massives, Python, bases de données.",
    },
    {
      title: "Deux années d'études supérieures en Informatique & Génie Logiciel",
      org: "Collège de Paris Supérieur, Lomé",
      period: "2023 — 2025",
      body: "Algorithmique, programmation orientée objet (Java), bases de données relationnelles, génie logiciel.",
    },
    {
      title: "Baccalauréat série C",
      org: "Mathématiques et sciences physiques",
      period: "2023",
      body: "",
    },
  ],
  footer: { contact: "Contact :", cvFr: "CV (FR)", cvEn: "CV (EN)" },
};

export const EN: ProfilCopy = {
  meta: {
    title: "Profile — Jules Zhou, AI & Big Data student, full-stack developer",
    description:
      "Profile of Jules Zhou, Artificial Intelligence & Big Data student in Lomé, full-stack developer: shipped projects, open-source contributions and a downloadable CV. Looking for an internship.",
    ogDescription:
      "Profile of Jules Zhou, Artificial Intelligence & Big Data student in Lomé, full-stack developer: shipped projects, open-source contributions and a downloadable CV.",
    twitterTitle: "Profile — Jules Zhou",
    twitterDescription:
      "AI & Big Data student, full-stack developer — projects, open source, downloadable CV.",
    locale: "en_US",
    lang: "en",
  },
  topbar: { label: "Profile · CV", overview: "overview →", terminal: "terminal →" },
  role: "Artificial Intelligence & Big Data student · full-stack developer",
  seeking: {
    strong: "Looking for an internship",
    rest: " — dates and length to be agreed with the school. Available on-site in Lomé or remotely.",
  },
  actions: { primary: "Download the CV (PDF, 1 page)", secondary: "CV in French" },
  summary: ({ merged, mergedRepos, repos, sent, topMerged }) =>
    `My largest project is Workless, a self-hosted workflow engine (Laravel 13 + Next.js 16); ` +
    `I also build open-source tools in Python for AI agents — Project Oracle, memory-vault — ` +
    `and end-to-end web applications: database, API, interface. I write code with AI assistants, ` +
    `then review, test and fix it until it runs. On the open-source side, ${merged} pull requests ` +
    `were merged into ${mergedRepos} of the ${repos} external repositories I contributed to, out ` +
    `of ${sent} sent — including ${topMerged}: each time a targeted fix, a regression test ` +
    `and the rationale in the review thread.`,
  figures: {
    merged: (sent) => `pull requests merged out of ${sent} sent`,
    repos: "external repositories contributed to",
    projects: "public projects to browse",
    packages: "packages published on PyPI",
  },
  index: [
    { id: "projets", label: "Projects" },
    { id: "open-source", label: "Open source" },
    { id: "competences", label: "Skills" },
    { id: "formation", label: "Education" },
  ],
  sections: {
    projects: "Projects",
    oss: "Open-source contributions",
    skills: "Skills",
    education: "Education",
  },
  projects: [
    {
      title: "Workless",
      href: GITHUB + "/workless",
      period: "2026 — ongoing",
      body:
        "Self-hosted workflow engine: DAG dispatcher that replays from the failed step, visual builder, 22 step types, 81 API routes, 644 tests, web and Tauri desktop clients. An auditable alternative to Zapier, Make or n8n.",
      tags: "Laravel 13 · Next.js 16 · PostgreSQL · Redis · Tauri 2",
    },
    {
      title: "Hermes — personal AI agent",
      href: GITHUB + "/hermes-plugin-gen",
      period: "2025 — today",
      body:
        "Autonomous agent running around the clock on Telegram, Discord, CLI and desktop: tools, skills, scheduled tasks, persistent memory and MCP servers. I run an instance and build the tools around it — the open-source core comes from an external project.",
      tags: "Python · automation · MCP · PyPI",
    },
    {
      title: "XEARN",
      href: GITHUB + "/XEARN",
      period: "2025 — ongoing",
      body:
        "Pan-African micro-earnings platform in a monorepo: 40+ API endpoints, an automated test suite, gamification, an admin panel.",
      tags: "NestJS 11 · Next.js 15 · Expo · PostgreSQL",
    },
    {
      title: "Project Oracle",
      href: GITHUB + "/project-oracle",
      period: "2026 — ongoing",
      body:
        "Command-line tool that audits a project's agent-facing context documentation: flags the rules the code contradicts, generates AGENTS.md / CLAUDE.md and fails continuous integration when the context drifts.",
      tags: "Zero-dependency Python · 28 languages · PyPI",
    },
    {
      title: "memory-vault",
      href: GITHUB + "/memory-vault",
      period: "2026 — ongoing",
      body:
        "Format and tool that pack an agent session into a portable context file, reusable across models and machines.",
      tags: "Python · PyPI · 13 commands",
    },
    {
      title: "Deckhand",
      href: GITHUB + "/deckhand",
      period: "2026 — ongoing",
      body:
        "Slide generator for coding agents: eight editorial layouts, one stylesheet, zero dependencies. HTML in, PDF and PNG out.",
      tags: "HTML · CSS · JavaScript · CLI · GitHub Pages",
    },
  ],
  oss: {
    meta: (sent, merged) => `${sent} PRs · ${merged} merged`,
    body: (repos, mergedRepos) =>
      `${repos} external repositories, ${mergedRepos} with at least one merged PR. Targeted fixes, each with a non-regression test and the measured rationale in the review thread.`,
    queue: (line) => `In review: ${line}`,
    none: "No external PR waiting for review.",
    measured: (date) => `Measured on ${date} — figures refreshed daily from the GitHub API.`,
  },
  skills: [
    ["On my projects", "TypeScript, React, Next.js, Python, SQL and PostgreSQL, TailwindCSS, Git, GitHub Actions"],
    ["Used occasionally", "Node.js, Express, Drizzle ORM, Stripe, Docker, Vercel, Cloudflare"],
    ["Coursework and academic projects (basics)", "Java, Spring Boot, PHP, Laravel, NestJS, Redis"],
    ["AI & agents", "LLM integration, tool calling, RAG, MCP servers, agent reliability"],
  ],
  education: [
    {
      title: "BSc Artificial Intelligence & Big Data",
      org: "Ascencia Keyce Togo, Lomé",
      period: "2026 — ongoing",
      body: "Third year. Machine learning, large-scale data processing, Python, databases.",
    },
    {
      title: "Two years of undergraduate studies in Computer Science & Software Engineering",
      org: "Collège de Paris Supérieur, Lomé",
      period: "2023 — 2025",
      body: "Algorithms, object-oriented programming (Java), relational databases, software engineering.",
    },
    {
      title: "Baccalauréat, science track (C)",
      org: "Mathematics and physics",
      period: "2023",
      body: "",
    },
  ],
  footer: { contact: "Contact:", cvFr: "CV (FR)", cvEn: "CV (EN)" },
};

export const COPY: Record<ProfilLang, ProfilCopy> = { fr: FR, en: EN };

export function figureRows(stats: OssStats, c: ProfilCopy) {
  return [
    {
      value: String(stats.prs.external_merged),
      label: c.figures.merged(stats.prs.external, stats.prs.external_merged),
    },
    { value: String(stats.prs.external_repos), label: c.figures.repos },
    { value: "6", label: c.figures.projects },
    { value: "2", label: c.figures.packages },
  ];
}
