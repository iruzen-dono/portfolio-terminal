/* ─────────────────────────────────────────────────────
   Portfolio data — Updated 2026-11-27
   ───────────────────────────────────────────────────── */

export const portfolioData = {
  name: "Jules Zhou",
  title: "Développeur Full-Stack & Ingénieur Outils IA",
  location: "Lomé, Togo",
  email: "juleszhou01@gmail.com",
  github: "https://github.com/iruzen-dono",
  bio: [
    "Développeur full-stack autodidacte basé à Lomé.",
    "Du PHP/MySQL au TypeScript/Next.js, je conçois des plateformes",
    "complètes avec une attention particulière à l'architecture,",
    "la sécurité et l'expérience utilisateur.",
    "",
    "Toujours en train d'apprendre, toujours en train de construire.",
    "J'opère et gère un agent IA personnel (Hermes) déployé sur Telegram,",
    "Discord, CLI et desktop — de l'installation à la configuration",
    "des outils, skills et tâches planifiées.",
    "J'ai publié quatre outils open-source pour les agents de code :",
    "un générateur de plugins, un protocole de packs de contexte portable,",
    "un oracle qui audite les fichiers AGENTS.md, et Deckhand pour les slides.",
    "Mon plus gros projet open-source est XEARN, une plateforme",
    "fintech panafricaine de micro-revenus digitaux (NestJS + Next.js + Expo).",
  ],

  /* Proficiency is a tier, not a percentage: 3 = shipped on my own projects,
     2 = used occasionally, 1 = coursework and notions only. Same grouping as
     the CV and /profil, so the two surfaces cannot contradict each other. */
  skills: [
    { name: "TypeScript", level: 3, category: "projects" },
    { name: "Python", level: 3, category: "projects" },
    { name: "React / Next.js", level: 3, category: "projects" },
    { name: "Tailwind CSS", level: 3, category: "projects" },
    { name: "HTML / CSS", level: 3, category: "projects" },
    { name: "PostgreSQL", level: 3, category: "projects" },
    { name: "Drizzle ORM", level: 3, category: "projects" },
    { name: "React Native / Expo", level: 3, category: "projects" },
    { name: "Git / GitHub", level: 3, category: "projects" },
    { name: "AI Agents", level: 3, category: "projects" },

    { name: "Node.js", level: 2, category: "occasional" },
    { name: "Prisma", level: 2, category: "occasional" },
    { name: "MySQL", level: 2, category: "occasional" },
    { name: "Neon", level: 2, category: "occasional" },
    { name: "Docker", level: 2, category: "occasional" },
    { name: "Three.js / R3F", level: 2, category: "occasional" },

    { name: "Java", level: 1, category: "notions" },
    { name: "Spring Boot", level: 1, category: "notions" },
    { name: "PHP", level: 1, category: "notions" },
    { name: "Laravel", level: 1, category: "notions" },
    { name: "NestJS", level: 1, category: "notions" },
    { name: "Kotlin", level: 1, category: "notions" },
    { name: "Ktor", level: 1, category: "notions" },
    { name: "SQLite / Exposed", level: 1, category: "notions" },
  ],

  projects: [
    {
      id: "workless",
      name: "Workless",
      description:
        "Moteur de workflow open-source auto-hébergé (v0.14.0) : builder visuel React Flow, dispatcher DAG avec rejeu depuis l'étape en échec, 22 types d'étapes, API HTTP de 72 routes, alertes de panne et clés d'API rotatives. Alternative auditable à Zapier/Make.com/n8n. Stack Laravel 13 + Next.js 16 + PostgreSQL.",
      tech: ["Laravel 13", "Next.js 16", "TypeScript", "React Flow", "PostgreSQL", "Redis", "Python", "Docker"],
      github: "https://github.com/iruzen-dono/workless",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/workless",
      year: 2026,
    },
    {
      id: "memory-vault",
      name: "Memory Vault",
      description:
        "Package les sessions d'un agent AI en packs `.hermes-memory` portables (format v1.1.0). CLI de 13 commandes, trois backends LLM interchangeables (Cloudflare Workers AI, Anthropic, tout endpoint compatible OpenAI), livraison par webhook et sauvegarde cron. Publié sur PyPI.",
      tech: ["Python", "Typer", "Pydantic", "Cloudflare Workers AI", "Anthropic", "OpenAI-compatible", "JSON Schema", "Cron"],
      github: "https://github.com/iruzen-dono/memory-vault",
      live: "https://pypi.org/project/hermes-memory-vault/",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/memory-vault",
      year: 2026,
    },
    {
      id: "keycepass",
      name: "KeycePass",
      description:
        "Application de gestion de présence multi-plateforme (Android/Desktop) avec QR codes, géolocalisation, anti-fraude HMAC, Ktor backend, architecture KMP et interface Compose.",
      tech: ["Kotlin", "KMP", "Compose Multiplatform", "Ktor", "SQLite", "Exposed", "Gradle"],
      github: "https://github.com/keisary/KeycePass/pull/1",
      live: "",
      image: "https://opengraph.githubassets.com/1/keisary/KeycePass",
      year: 2025,
    },
    {
      id: "xearn",
      name: "XEARN",
      description:
        "Plateforme panafricaine de micro-revenus digitaux — tâches rémunérées, parrainage 3 niveaux, paiement Mobile Money (FedaPay), gamification (16 badges, streaks), dashboard admin complet (stats, utilisateurs, logs), app mobile Expo/Reanimated premium.",
      tech: ["Next.js 15", "React 19", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Expo", "Reanimated", "TailwindCSS", "Docker"],
      github: "https://github.com/iruzen-dono/XEARN",
      live: "",
      image: "/projects/xearn.png",
      year: 2025,
    },
    {
      id: "java-springboot",
      name: "Java-SpringBoot",
      description:
        "Application web Spring Boot 4.1.0 de gestion d'utilisateurs : CRUD complet, authentification par session HTTP, vues Thymeleaf et persistance JDBC sur PostgreSQL. Projet académique, dépôt archivé.",
      tech: ["Java 17", "Spring Boot 4.1", "Spring MVC", "Spring Data JDBC", "Thymeleaf", "PostgreSQL", "Maven"],
      github: "https://github.com/iruzen-dono/Java-sprinboot",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/Java-sprinboot",
      year: 2026,
    },
    {
      id: "hermes-bot",
      name: "Hermes Agent",
      description:
        "Déploiement et gestion d'un agent IA personnel (Hermes Agent) opérationnel sur Telegram, Discord, CLI, TUI et desktop. Configuration d'outils, skills, mémoire persistante, tâches CRON, plugins MCP, pipeline CI/CD. Administration quotidienne d'un système agentique complet avec monitoring et curation automatique.",
      tech: ["Python", "Hermes Agent", "Telegram API", "Discord API", "SQLite", "Docker", "CLI/TUI", "Webhooks", "Cron"],
      github: "https://github.com/iruzen-dono/iruzen-dono",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/iruzen-dono",
      year: 2025,
    },
    {
      id: "portfolio-terminal",
      name: "Portfolio Terminal",
      description:
        "Portfolio interactif style terminal Unix avec boot sequence, 30+ commandes, système de fichiers virtuel, mode GUI brutaliste et thèmes dark/light/terminal.",
      tech: ["Next.js 16", "React 19", "TypeScript", "TailwindCSS", "Web Audio API", "Canvas API"],
      github: "https://github.com/iruzen-dono/portfolio-terminal",
      live: "https://portfolio-terminal-lake.vercel.app",
      image: "/projects/portfolio-terminal.png",
      year: 2026,
    },
    {
      id: "hermes-plugin-gen",
      name: "Hermes Plugin Generator",
      description:
        "Scaffolder de plugins Hermes : décris ton plugin en langage naturel, il génère plugin.yaml, __init__.py, schemas.py, tools.py et une skill embarquée. Qualité production avec check_fn, emoji, kind standalone.",
      tech: ["Python", "Hermes Agent", "Plugin System", "Code Generation", "YAML", "NLP"],
      github: "https://github.com/iruzen-dono/hermes-plugin-gen",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/hermes-plugin-gen",
      year: 2026,
    },
    {
      id: "deckhand",
      name: "Deckhand",
      description:
        "Slides éditoriales pour agents de code : huit mises en page, une seule feuille CSS, zéro dépendance. HTML en entrée, PDF et PNG en sortie — de quoi produire un deck propre sans quitter le terminal.",
      tech: ["HTML", "CSS", "JavaScript", "PDF", "PNG", "CLI"],
      github: "https://github.com/iruzen-dono/deckhand",
      live: "https://iruzen-dono.github.io/deckhand/",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/deckhand",
      year: 2026,
    },
    {
      id: "hermes-project-oracle",
      name: "Project Oracle",
      description:
        "Audite le fichier de contexte qu'un agent de code lit comme une vérité : quelles règles le dépôt confirme, lesquelles il contredit (`npm run test` sur un script supprimé), lesquelles ne sont pas vérifiables — puis génère AGENTS.md / CLAUDE.md quand il n'en existe pas. Scanne 28 langages. Zéro dépendance, bibliothèque standard Python. Publié sur PyPI, installable via pipx.",
      tech: ["Python", "Hermes Agent", "pathlib", "ast", "JSON Schema", "GitHub Actions", "setuptools"],
      github: "https://github.com/iruzen-dono/project-oracle",
      live: "https://pypi.org/project/project-oracle/",
      image: "/projects/project-oracle.png",
      year: 2026,
    },
    {
      id: "novashop-pro",
      name: "NovaShop Pro",
      description:
        "Plateforme e-commerce PHP/MySQL avec architecture MVC. Gestion utilisateurs, catalogue produits avec variantes, panier, commandes, panel admin et sécurité multi-couche.",
      tech: ["PHP 7.4", "MySQL", "MVC", "Composer", "HTML/CSS", "JavaScript"],
      github: "https://github.com/iruzen-dono/Nova",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/Nova",
      year: 2026,
    },
    {
      id: "restaurant-app",
      name: "RestaurantApp",
      description:
        "Application de bureau Java pour la gestion de restaurant : stocks, commandes, statistiques, export CSV et historique d'audit. Architecture MVC avec pattern DAO.",
      tech: ["Java SE", "Java Swing", "MySQL", "JDBC", "DAO Pattern"],
      github: "https://github.com/iruzen-dono/RestaurantApp",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/RestaurantApp",
      year: 2026,
    },
    {
      id: "landlord-kit",
      name: "LandLordKit",
      description:
        "SaaS de gestion locative : suivi des biens, locataires, loyers et charges. Dashboard analytics avec graphiques, auth sécurisée, notifications email via Resend. Stack Next.js + Drizzle + Neon.",
      tech: ["Next.js 16", "React 19", "Drizzle ORM", "Neon", "NextAuth", "Stripe", "Resend", "TailwindCSS"],
      github: "",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/landlord-kit",
      year: 2026,
    },
    {
      id: "quotask",
      name: "Quotask",
      description:
        "SaaS de devis freelance avec création PDF, signature électronique, paiements Lemon Squeezy et relances email automatisées. Architecture Next.js 16 App Router avec Base UI et Drizzle.",
      tech: ["Next.js 16", "React 19", "Drizzle ORM", "Neon", "NextAuth", "Lemon Squeezy", "React PDF", "Resend"],
      github: "",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/quotask",
      year: 2026,
    },
    {
      id: "trade-quote",
      name: "TradeQuote",
      description:
        "SaaS de devis pour artisans et prestataires : création de devis, articles réutilisables, profil entreprise, TVA paramétrable, export PDF et page publique d'acceptation/refus pour le client. Stack Next.js 16 + Drizzle + Neon.",
      tech: ["Next.js 16", "React 19", "Drizzle ORM", "Neon", "NextAuth", "React PDF", "TailwindCSS"],
      github: "",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/trade-quote",
      year: 2026,
    },
    {
      id: "roue-fortune",
      name: "Roue de la Fortune",
      description:
        "Application web multi-joueur pour soirées musicales interactives : scan QR code, roue de la fortune Spotify, mode Quiz (deviner titre/extrait), mode Jukebox. Stack Next.js + Socket.IO + Spotify API.",
      tech: ["Next.js", "React", "Socket.IO", "Spotify API", "TypeScript", "TailwindCSS"],
      github: "https://github.com/iruzen-dono/playlist-roue-fortune",
      live: "",
      image: "https://opengraph.githubassets.com/1/iruzen-dono/playlist-roue-fortune",
      year: 2026,
    },
  ],

  experience: [
    {
      role: "Développeur Full-Stack & SaaS Builder",
      company: "Freelance / Open Source",
      period: "2024 — Présent",
      description:
        "Conception et développement de SaaS multi-stack : Workless (moteur workflow open-source Laravel + Next.js), LandLordKit (gestion locative avec Drizzle + Neon + Stripe), Quotask (plateforme de devis avec signature PDF et Lemon Squeezy), TradeQuote (devis pour artisans et prestataires, acceptation en ligne). Opération d'un agent IA Hermes personnel déployé sur Telegram, Discord, CLI, TUI et desktop avec configuration outils, skills, plugins, mémoire persistante et tâches CRON. Publication de quatre outils open-source pour les agents de code : Project Oracle (audit des fichiers AGENTS.md, 28 langages), Plugin Generator (scaffolder NLP), Memory Vault (format de pack portable v1.1.0), Deckhand (slides HTML vers PDF/PNG).",
    },
    {
      role: "Licence Intelligence Artificielle & Big Data (3e année)",
      company: "Ascencia Keyce Togo (Africa Campus, Lomé)",
      period: "2026 — en cours",
      description:
        "Machine learning, traitement de données massives, Python, bases de données. Projet académique : KeycePass (application mobile de contrôle de présence par QR code, géolocalisation et anti-fraude HMAC), dont la correction a été mergée en amont.",
    },
    {
      role: "Informatique & Génie Logiciel — deux années",
      company: "Collège de Paris Supérieur (Lomé)",
      period: "2023 — 2025",
      description:
        "Algorithmique, programmation orientée objet (Java), bases de données relationnelles et transactions SQL, génie logiciel. Projet académique : CDPS, cahier des charges d'une plateforme de suivi d'insertion professionnelle.",
    },
    {
      role: "Développeur Java — Projet Académique",
      company: "Université — Travaux Pratiques",
      period: "Février 2026",
      description:
        "Application de bureau Java SE (Swing) pour la gestion de restaurant : stocks, commandes, statistiques, export CSV et historique d'audit. Architecture MVC avec pattern DAO et base de données MySQL.",
    },
  ],

  contact: {
    email: "juleszhou01@gmail.com",
    github: "github.com/iruzen-dono",
    linkedin: "",
    twitter: "@iruzendono",
  },

  githubProfile: {
    followers: 12,
    following: 4,
    publicRepos: 16,
    totalStars: 13,
    avatarUrl: "https://avatars.githubusercontent.com/u/187991500?v=4",
    updatedAt: "2026-12-14",
  },
};

export type PortfolioData = typeof portfolioData;
