import { Fragment, type ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubMark } from "./icons";
import SpotlightCard from "./SpotlightCard";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import Aurora from "./Aurora";
import BlurText from "./BlurText";
import ClickSpark from "./ClickSpark";
import type { PortfolioData } from "@/lib/data";
import { measuredOn, repoName, type OssStats } from "@/lib/ossStats";

interface OverviewProps {
  data: PortfolioData;
  stats: OssStats;
}

function SectionLabel({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-400"
    >
      {children}
    </h2>
  );
}

interface CardLink {
  label: string;
  href: string;
}

function StackLine({ stack }: { stack: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-400">
      {stack.map((item, i) => (
        <Fragment key={item}>
          {i > 0 && (
            <span aria-hidden="true" className="text-zinc-500">
              ·
            </span>
          )}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  );
}

function CardLinks({ links }: { links: CardLink[] }) {
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {links.map((link) => {
        const external = !link.href.startsWith("/");
        return (
          <a
            key={link.href}
            href={link.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group/link inline-flex items-center gap-1 text-[12.5px] text-zinc-300 transition-colors hover:text-white"
          >
            {link.label}
            <ArrowUpRight
              size={13}
              strokeWidth={1.5}
              className="text-zinc-500 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        );
      })}
    </span>
  );
}

function CardFooter({ metrics, links }: { metrics: string[]; links: CardLink[] }) {
  return (
    <div className="mt-auto pt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-zinc-800/60 pt-4">
        <span className="font-mono text-[11px] tabular-nums text-zinc-200">
          {metrics.join(" · ")}
        </span>
        <CardLinks links={links} />
      </div>
    </div>
  );
}

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  stack: string[];
  metrics: string[];
  links: CardLink[];
  className?: string;
  delay?: number;
  children?: ReactNode;
}

function ProjectCard({
  id,
  title,
  description,
  stack,
  metrics,
  links,
  className = "",
  delay = 0,
  children,
}: ProjectCardProps) {
  return (
    <SpotlightCard
      id={id}
      delay={delay}
      className={`group flex scroll-mt-28 flex-col p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:p-6 ${className}`}
    >
      <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{description}</p>
      {children}
      <StackLine stack={stack} />
      <CardFooter metrics={metrics} links={links} />
    </SpotlightCard>
  );
}

/* Abstract monochrome preview of a Workless run: the DAG of a workflow. */
function DagPreview() {
  return (
    <svg
      viewBox="0 0 340 190"
      className="h-auto w-full max-w-[340px]"
      role="img"
      aria-label="Schéma d'un workflow Workless : webhook vers transform, puis slack, http_request et condition"
    >
      <defs>
        <marker
          id="dag-arrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L8 4 L0 8 z" fill="rgba(255,255,255,0.45)" />
        </marker>
      </defs>

      {/* connectors */}
      <g stroke="rgba(255,255,255,0.24)" strokeWidth="1.2" fill="none">
        <path d="M86 54 H118" markerEnd="url(#dag-arrow)" />
        <path d="M216 54 H236 V24 H244" markerEnd="url(#dag-arrow)" />
        <path d="M171 74 V104" markerEnd="url(#dag-arrow)" />
        <path d="M216 132 H236 V106 H244" markerEnd="url(#dag-arrow)" />
      </g>

      {/* nodes */}
      <g fill="#151518" stroke="rgba(255,255,255,0.22)">
        <rect x="2" y="34" width="84" height="40" rx="7" />
        <rect x="126" y="34" width="90" height="40" rx="7" />
        <rect x="252" y="4" width="86" height="40" rx="7" />
        <rect x="126" y="112" width="90" height="40" rx="7" />
        <rect x="252" y="86" width="86" height="40" rx="7" />
      </g>

      {/* labels */}
      <g className="font-mono" fontSize="10.5" fill="#f4f4f5">
        <text x="12" y="51">webhook</text>
        <text x="136" y="51">transform</text>
        <text x="262" y="29">slack</text>
        <text x="136" y="129">http_request</text>
        <text x="262" y="103">condition</text>
      </g>
      <g className="font-mono" fontSize="8.5" fill="#a1a1aa">
        <text x="12" y="64">trigger</text>
        <text x="136" y="64">json_path</text>
        <text x="262" y="141">200 OK</text>
        <text x="262" y="115">status != 200</text>
      </g>

      {/* step status moved into the node corners */}
      <circle cx="76" cy="44" r="2.5" fill="rgba(255,255,255,0.65)" />
      <circle cx="206" cy="44" r="2.5" fill="rgba(255,255,255,0.65)" />
      <circle cx="328" cy="14" r="2.5" fill="rgba(255,255,255,0.28)" />
    </svg>
  );
}

const STACK_ROWS: { label: string; items: string[] }[] = [
  {
    label: "Front & mobile",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "React Native / Expo"],
  },
  {
    label: "Backend & données",
    items: [
      "PHP / Laravel",
      "Python / Flask",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "Prisma",
      "Drizzle ORM",
    ],
  },
  {
    label: "Infra & DevOps",
    items: ["Docker", "Debian", "Proxmox", "Réseaux", "Git", "GitHub Actions", "Vercel", "Cloudflare"],
  },
  {
    label: "AI Agent Tooling",
    items: ["CLI agents", "MCP", "Intégrations API multi-providers", "Hermes"],
  },
  {
    label: "Notions",
    items: ["Java / Swing", "Spring Boot", "Kotlin / Ktor"],
  },
];

export default function Overview({ data, stats }: OverviewProps) {
  const linkedin = data.contact.linkedin?.trim();
  const mergedEntries = Object.entries(stats.merged_by_repo).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
  const mergedTop = mergedEntries.slice(0, 3);
  const mergedRest = mergedEntries.slice(3);
  const prLink = (full: string) =>
    `https://github.com/${full}/pulls?q=is%3Apr+author%3Airuzen-dono`;

  return (
    <ClickSpark sparkColor="#d4d4d8" sparkSize={10} sparkRadius={16} sparkCount={8} duration={420} glow={0.35}>
    <main className="relative overflow-hidden bg-[#09090b]">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[640px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      >
        <Aurora
          colorStops={["#a1a1aa", "#52525b", "#71717a"]}
          amplitude={0.95}
          blend={0.55}
          speed={0.75}
          height={0.46}
          glow={0.6}
          brightness={1.15}
          opacity={0.85}
          mouseInteraction
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1080px] px-4 pb-10 sm:px-6">
        {/* ── En-tête compact ─────────────────────────── */}
        <header className="pb-12 pt-16 sm:pb-14 sm:pt-24">
          <h1 className="m-0">
            <BlurText
              text={data.name}
              animateBy="words"
              direction="top"
              delay={120}
              className="text-[34px] font-semibold leading-none tracking-tight text-zinc-50 sm:text-[42px]"
            />
          </h1>
          <p className="mt-4 text-[15px] text-zinc-300 sm:text-[16px]">
            Full-Stack Developer &amp; AI Agent Tooling
            <span className="mx-2 text-zinc-600" aria-hidden="true">
              —
            </span>
            <span className="text-zinc-400">Lomé,&nbsp;Togo</span>
          </p>
          <p className="mt-1.5 max-w-[680px] text-[14px] leading-relaxed text-zinc-400">
            Outils open source pour agents IA (Python, PyPI) et applications web de bout en
            bout — React, Next.js, Laravel, PostgreSQL.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px]">
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-50"
              />
              Disponible pour stage L3 / missions freelance
            </span>

            <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/10 sm:inline-block" />

            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="https://github.com/iruzen-dono"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <GithubMark size={14} />
                iruzen-dono
              </a>
              <a
                href={`mailto:${data.email}`}
                className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
              >
                <Mail size={14} strokeWidth={1.5} />
                Email
              </a>
              <a
                href="https://x.com/iruzendono"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
                aria-label="X (Twitter) — @iruzendono"
              >
                <span aria-hidden="true" className="font-mono text-[13px] leading-none">𝕏</span>
                @iruzendono
              </a>
              {linkedin ? (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  LinkedIn
                </a>
              ) : null}
            </span>
          </div>
        </header>

        {/* ── Projets phares : bento asymétrique ──────── */}
        <section aria-labelledby="projets-titre">
          <div className="flex items-center justify-between gap-4">
            <SectionLabel id="projets-titre">Projets phares</SectionLabel>
            <a
              href="https://github.com/iruzen-dono"
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1 text-[12px] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              Tous les dépôts
              <ArrowUpRight
                size={12}
                strokeWidth={1.5}
                className="transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              />
            </a>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {/* Workless — carte large, avec aperçu du DAG */}
            <SpotlightCard
              id="workless"
              delay={0}
              className="group flex scroll-mt-28 flex-col gap-6 p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:col-span-2 sm:p-6 lg:flex-row lg:items-stretch lg:gap-8"
            >
              <div className="flex flex-1 flex-col">
                <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">Workless</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">
                  Moteur d&apos;orchestration open source auto-hébergé : chaque exécution garde la
                  trace de l&apos;étape où elle s&apos;est arrêtée — avec son entrée et sa
                  tentative — et repart de là au lieu de rejouer tout le workflow.
                </p>
                <StackLine stack={["Laravel 13", "Next.js 16", "PostgreSQL", "Redis", "Tauri 2"]} />
                <CardFooter
                  metrics={["v1.0.0", "78 routes HTTP", "22 types d'étapes"]}
                  links={[
                    { label: "Étude de cas", href: "/projects/workless" },
                    { label: "Repo", href: "https://github.com/iruzen-dono/workless" },
                  ]}
                />
              </div>
              <div className="hidden items-center justify-center lg:flex lg:w-[344px] lg:shrink-0 lg:border-l lg:border-white/[0.06] lg:pl-8">
                <DagPreview />
              </div>
            </SpotlightCard>

            <ProjectCard
              id="oracle"
              delay={0.05}
              title="hermes-project-oracle"
              description="Outil Python / CI qui détecte le context drift : règles qu'un AGENTS.md affirme et que le dépôt contredit, puis génère le fichier manquant."
              stack={["Python", "CLI", "GitHub Actions", "PyPI"]}
              metrics={["0 dépendance", "28 langages", "PyPI"]}
              links={[
                { label: "Repo", href: "https://github.com/iruzen-dono/project-oracle" },
                { label: "PyPI", href: "https://pypi.org/project/project-oracle/" },
              ]}
            />

            <ProjectCard
              id="xearn"
              delay={0.1}
              title="XEARN"
              description="Plateforme panafricaine de micro-revenus digitaux : tâches rémunérées, parrainage, paiements Mobile Money (FedaPay) — monorepo web, API et app Expo."
              stack={["NestJS", "Next.js", "Prisma", "PostgreSQL", "Expo", "Docker"]}
              metrics={["40+ endpoints", "16 modules", "99 tests"]}
              links={[
                { label: "Étude de cas", href: "/projects/xearn" },
                { label: "Repo", href: "https://github.com/iruzen-dono/XEARN" },
              ]}
            />

            <ProjectCard
              id="deckhand"
              delay={0.15}
              title="Deckhand"
              description="Slides éditoriales pour agents de code : huit mises en page, une seule feuille CSS, zéro dépendance — HTML en entrée, PDF et PNG en sortie."
              stack={["HTML", "CSS", "JavaScript", "CLI", "PDF"]}
              metrics={["v0.5.0", "8 layouts", "0 dépendance"]}
              links={[
                { label: "Repo", href: "https://github.com/iruzen-dono/deckhand" },
                { label: "Live", href: "https://iruzen-dono.github.io/deckhand/" },
              ]}
            />

            {/* Open Source — carte compacte alignée sur Deckhand */}
            <SpotlightCard
              id="open-source"
              delay={0.2}
              className="group flex scroll-mt-28 flex-col p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:p-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">Open Source</h3>
                <span className="font-mono text-[10.5px] text-zinc-400">
                  mesuré le {measuredOn(stats.generated_at)}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">
                {stats.prs.external_merged} PR mergées dans {stats.prs.merged_external_repos}{" "}
                dépôts, sur {stats.prs.external} envoyées à {stats.prs.external_repos} — le reste
                en revue ({stats.prs.external_open}) ou fermé.
              </p>

              <dl className="mt-5 flex flex-wrap items-start gap-x-8 gap-y-3">
                <div className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[11px] text-zinc-400">PR mergées</dt>
                  <dd className="order-1 font-mono text-[24px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
                    <CountUp to={stats.prs.external_merged} />
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[11px] text-zinc-400">en revue</dt>
                  <dd className="order-1 font-mono text-[24px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
                    <CountUp to={stats.prs.external_open} />
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[11px] text-zinc-400">dépôts</dt>
                  <dd className="order-1 font-mono text-[24px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
                    <CountUp to={stats.prs.external_repos} />
                  </dd>
                </div>
              </dl>

              <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-400">
                {mergedTop.map(([full, n], i) => (
                  <Fragment key={full}>
                    {i > 0 && (
                      <span aria-hidden="true" className="text-zinc-500">
                        ·
                      </span>
                    )}
                    <a
                      href={prLink(full)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-zinc-100 hover:decoration-white/60"
                    >
                      {repoName(full)} {n}
                    </a>
                  </Fragment>
                ))}
              </p>
              {mergedRest.length > 0 && (
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-zinc-400">
                  + {mergedRest.map(([full]) => repoName(full)).join(" · ")}
                </p>
              )}

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-zinc-800/60 pt-4">
                  <span className="font-mono text-[11px] tabular-nums text-zinc-200">
                    <CountUp to={stats.profile.contributions} /> contributions
                  </span>
                  <CardLinks links={[{ label: "GitHub", href: "https://github.com/iruzen-dono" }]} />
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* ── Stack & capacités ───────────────────────── */}
        <Reveal className="mt-20">
          <section aria-labelledby="stack-titre">
          <SectionLabel id="stack-titre">Stack &amp; capacités</SectionLabel>
          <dl className="mt-4 border-t border-white/[0.08]">
            {STACK_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-x-6 gap-y-2 border-b border-zinc-800/60 py-4 sm:grid-cols-[190px_1fr]"
              >
                <dt className="text-[13px] text-zinc-400">{row.label}</dt>
                <dd className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  {row.items.map((item, i) => (
                    <Fragment key={item}>
                      {i > 0 && (
                        <span aria-hidden="true" className="text-zinc-500">
                          ·
                        </span>
                      )}
                      <span className="font-mono text-[12px] text-zinc-300">{item}</span>
                    </Fragment>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          </section>
        </Reveal>

        {/* ── Parcours ────────────────────────────────── */}
        <Reveal className="mt-20">
          <section aria-labelledby="parcours-titre">
          <SectionLabel id="parcours-titre">Parcours</SectionLabel>
          <ul className="mt-4 border-t border-white/[0.08]">
            {data.experience.slice(0, 3).map((item) => (
              <li
                key={`${item.role}-${item.period}`}
                className="flex flex-col gap-1 border-b border-zinc-800/60 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="text-[13.5px] text-zinc-200">{item.role}</p>
                  <p className="mt-0.5 text-[12.5px] text-zinc-400">{item.company}</p>
                </div>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-zinc-400">
                  {item.period}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12.5px] leading-relaxed text-zinc-400">
            <span className="font-mono text-[11px]">2025 — 2026</span>{" "}
            Année d&apos;activité indépendante entre les deux formations — freelance, SaaS et open
            source.
          </p>
          </section>
        </Reveal>

        {/* ── Pied de page ────────────────────────────── */}
        <footer className="mt-20 flex flex-col gap-2 border-t border-white/[0.08] pt-6 text-[12px] text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {data.name} — Lomé, Togo</span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={`mailto:${data.email}`} className="transition-colors hover:text-zinc-200">
              {data.email}
            </a>
            <a
              href="https://github.com/iruzen-dono"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              GitHub
            </a>
            <a href="/profil" className="transition-colors hover:text-zinc-200">
              Profil lisible
            </a>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-zinc-400 sm:inline-flex">
              <kbd className="rounded border border-zinc-800 bg-[#111113] px-1.5 py-0.5 text-[10.5px]">
                ⌘K
              </kbd>
              actions
              <kbd className="rounded border border-zinc-800 bg-[#111113] px-1.5 py-0.5 text-[10.5px]">
                `
              </kbd>
              terminal
            </span>
          </span>
        </footer>
      </div>
    </main>
    </ClickSpark>
  );
}
