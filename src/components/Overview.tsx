import { Fragment, type ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubMark } from "./icons";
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
      className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400"
    >
      {children}
    </h2>
  );
}

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  stack: string[];
  links: { label: string; href: string }[];
  children?: ReactNode;
}

function ProjectCard({ id, title, description, stack, links, children }: ProjectCardProps) {
  return (
    <article
      id={id}
      className="group flex scroll-mt-24 flex-col rounded-lg border border-white/[0.08] bg-[#111113] p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:p-6"
    >
      <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{description}</p>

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

      {children}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
        {links.map((link) => {
          const external = !link.href.startsWith("/");
          return (
            <a
              key={link.href}
              href={link.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-1 text-[12.5px] text-zinc-300 transition-colors hover:text-white"
            >
              {link.label}
              <ArrowUpRight size={13} strokeWidth={1.5} className="text-zinc-500" />
            </a>
          );
        })}
      </div>
    </article>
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
    <main className="bg-[#09090b]">
      <div className="mx-auto w-full max-w-[1080px] px-4 pb-10 sm:px-6">
        {/* ── En-tête compact ─────────────────────────── */}
        <header className="pb-10 pt-14 sm:pb-12 sm:pt-20">
          <h1 className="text-[34px] font-semibold leading-none tracking-tight text-zinc-50 sm:text-[42px]">
            {data.name}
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

        {/* ── Projets phares ──────────────────────────── */}
        <section aria-labelledby="projets-titre">
          <div className="flex items-center justify-between gap-4">
            <SectionLabel id="projets-titre">Projets phares</SectionLabel>
            <a
              href="https://github.com/iruzen-dono"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[12px] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              Tous les dépôts
              <ArrowUpRight size={12} strokeWidth={1.5} />
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <ProjectCard
              id="workless"
              title="Workless"
              description="Plateforme d'automatisation de workflows auto-hébergée — v1.0.0, API gelée : éditeur visuel, exécution DAG avec rejeu depuis l'étape en échec, 22 types d'étapes, 78 routes HTTP."
              stack={["Laravel 13", "Next.js 16", "PostgreSQL", "Redis"]}
              links={[
                { label: "Étude de cas", href: "/projects/workless" },
                { label: "Repo", href: "https://github.com/iruzen-dono/workless" },
              ]}
            />

            <ProjectCard
              id="oracle"
              title="hermes-project-oracle"
              description="Outil Python / CI qui détecte le context drift : règles qu'un AGENTS.md affirme et que le dépôt contredit, puis génère le fichier manquant. 28 langages scannés."
              stack={["Python", "CLI", "GitHub Actions", "PyPI"]}
              links={[
                { label: "Repo", href: "https://github.com/iruzen-dono/project-oracle" },
                { label: "PyPI", href: "https://pypi.org/project/project-oracle/" },
              ]}
            />

            <ProjectCard
              id="xearn"
              title="XEARN"
              description="Plateforme panafricaine de micro-revenus digitaux : tâches rémunérées, parrainage, paiements Mobile Money (FedaPay) — monorepo web, API et app Expo."
              stack={["NestJS", "Next.js", "Prisma", "PostgreSQL", "Expo", "Docker"]}
              links={[
                { label: "Étude de cas", href: "/projects/xearn" },
                { label: "Repo", href: "https://github.com/iruzen-dono/XEARN" },
              ]}
            >
              {/* ligne alignée sur la carte Open Source voisine */}
              <p className="mt-4 font-mono text-[11px] text-zinc-400">
                40+ endpoints API · suite de tests
              </p>
            </ProjectCard>

            <ProjectCard
              id="deckhand"
              title="Deckhand"
              description="Slides éditoriales pour agents de code : huit mises en page, une seule feuille CSS, zéro dépendance — HTML en entrée, PDF et PNG en sortie."
              stack={["HTML", "CSS", "JavaScript", "CLI", "PDF"]}
              links={[
                { label: "Repo", href: "https://github.com/iruzen-dono/deckhand" },
                { label: "Live", href: "https://iruzen-dono.github.io/deckhand/" },
              ]}
            >
              <p className="mt-4 font-mono text-[11px] text-zinc-400">
                v0.5.0 · 8 layouts · playground en ligne
              </p>
            </ProjectCard>
          </div>

          {/* ── Open Source : bande pleine largeur, chiffres lus dans stats.json ── */}
          <article
            id="open-source"
            className="mt-3 flex scroll-mt-24 flex-col gap-6 rounded-lg border border-white/[0.08] bg-[#111113] p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:p-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-[580px]">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">Open Source</h3>
                <span className="font-mono text-[10.5px] text-zinc-400">
                  mesuré le {measuredOn(stats.generated_at)}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">
                {stats.prs.external_merged} PR mergées dans {stats.prs.merged_external_repos} dépôts,
                sur {stats.prs.external} envoyées à {stats.prs.external_repos} — le reste en cours de
                revue ({stats.prs.external_open}) ou fermé. Correctifs ciblés, tests de non-régression,
                justification en revue.
              </p>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-400">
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
                <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                  + {mergedRest.map(([full]) => repoName(full)).join(" · ")}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-end gap-x-8 gap-y-4 lg:shrink-0">
              <dl className="flex items-start gap-7 sm:gap-10">
                <div>
                  <dd className="text-[26px] font-semibold leading-none tracking-tight text-zinc-50">
                    {stats.prs.external_merged}
                  </dd>
                  <dt className="mt-1.5 text-[11.5px] text-zinc-400">PR mergées</dt>
                </div>
                <div>
                  <dd className="text-[26px] font-semibold leading-none tracking-tight text-zinc-50">
                    {stats.prs.external_open}
                  </dd>
                  <dt className="mt-1.5 text-[11.5px] text-zinc-400">en revue</dt>
                </div>
                <div>
                  <dd className="text-[26px] font-semibold leading-none tracking-tight text-zinc-50">
                    {stats.prs.external_repos}
                  </dd>
                  <dt className="mt-1.5 text-[11.5px] text-zinc-400">dépôts</dt>
                </div>
              </dl>
              <a
                href="https://github.com/iruzen-dono"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pb-0.5 text-[12.5px] text-zinc-300 transition-colors hover:text-white"
              >
                GitHub
                <ArrowUpRight size={13} strokeWidth={1.5} className="text-zinc-500" />
              </a>
            </div>
          </article>
        </section>

        {/* ── Stack & capacités ───────────────────────── */}
        <section aria-labelledby="stack-titre" className="mt-14">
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

        {/* ── Parcours ────────────────────────────────── */}
        <section aria-labelledby="parcours-titre" className="mt-14">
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
                <span className="shrink-0 font-mono text-[11px] text-zinc-400">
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

        {/* ── Pied de page ────────────────────────────── */}
        <footer className="mt-14 flex flex-col gap-2 border-t border-white/[0.08] pt-6 text-[12px] text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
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
              <kbd className="rounded border border-white/[0.08] px-1 text-[10px]">⌘K</kbd>
              actions
              <kbd className="rounded border border-white/[0.08] px-1 text-[10px]">`</kbd>
              terminal
            </span>
          </span>
        </footer>
      </div>
    </main>
  );
}
