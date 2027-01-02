import { Fragment, type ReactNode, ViewTransition } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubMark } from "./icons";
import SpotlightCard from "./SpotlightCard";
import CountUp from "./CountUp";
import BlurText from "./BlurText";
import ClickSpark from "./ClickSpark";
import DagPreview from "./DagPreview";
import {
  FooterFinale,
  OverviewAtmosphere,
  ParcoursList,
  ScrollCue,
  ScrollDrift,
  ScrollProgress,
  SectionHeading,
  SectionSpy,
  StackList,
} from "./OverviewScroll";
import type { PortfolioData } from "@/lib/data";
import { measuredOn, repoName, type OssStats } from "@/lib/ossStats";
import LiveStrip, { type LiveInfo } from "./LiveStrip";
import type { Lang } from "@/lib/lang";
import { EXPERIENCE_EN, STACK_ROWS_EN } from "@/lib/experience-en";

interface OverviewProps {
  data: PortfolioData;
  stats: OssStats;
  live?: LiveInfo;
  lang?: Lang;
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
        const cls =
          "group/link inline-flex items-center gap-1 text-[12.5px] text-zinc-300 transition-colors hover:text-white";
        const inner = (
          <>
            {link.label}
            <ArrowUpRight
              size={13}
              strokeWidth={1.5}
              className="text-zinc-500 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </>
        );
        /* Internal links go through next/link: a plain <a> reloads the page and
           the shared-element view transition (card title → study h1) never fires. */
        return external ? (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
          >
            {inner}
          </a>
        ) : (
          <Link key={link.href} href={link.href} className={cls}>
            {inner}
          </Link>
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
  const studySlug = links
    .find((l) => l.href.startsWith("/projects/"))
    ?.href.split("/")
    .pop();
  return (
    <SpotlightCard
      id={id}
      delay={delay}
      className={`group flex scroll-mt-28 flex-col p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:p-6 ${className}`}
    >
      {studySlug ? (
        <ViewTransition name={`study-title-${studySlug}`}>
          <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">{title}</h3>
        </ViewTransition>
      ) : (
        <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">{title}</h3>
      )}
      <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">{description}</p>
      {children}
      <StackLine stack={stack} />
      <CardFooter metrics={metrics} links={links} />
    </SpotlightCard>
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

export default function Overview({ data, stats, live, lang = "fr" }: OverviewProps) {
  const en = lang === "en";
  const projectsBase = en ? "/en/projects" : "/projects";
  const linkedin = data.contact.linkedin?.trim();
  const mergedEntries = Object.entries(stats.merged_by_repo).sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );
  const mergedTop = mergedEntries.slice(0, 3);
  const mergedRest = mergedEntries.slice(3);
  const prLink = (full: string) =>
    `https://github.com/${full}/pulls?q=is%3Apr+author%3Airuzen-dono`;

  return (
    <>
    <ScrollProgress />
    <SectionSpy lang={lang} />
    <ClickSpark sparkColor="#d4d4d8" sparkSize={10} sparkRadius={16} sparkCount={8} duration={420} glow={0.35}>
    <main id="contenu" tabIndex={-1} className="relative overflow-hidden bg-[#09090b] outline-none">
      <span id="top" aria-hidden="true" className="absolute left-0 top-0" />
      <OverviewAtmosphere />

      <div className="relative mx-auto w-full max-w-[1080px] px-4 pb-10 sm:px-6">
        {/* ── En-tête compact ─────────────────────────── */}
        <ScrollDrift>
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
            {en
              ? "Open-source tools for AI agents (Python, PyPI) and end-to-end web applications — React, Next.js, Laravel, PostgreSQL."
              : "Outils open source pour agents IA (Python, PyPI) et applications web de bout en bout — React, Next.js, Laravel, PostgreSQL."}
          </p>
          <p className="mt-2 max-w-[680px] text-[14px] leading-relaxed text-zinc-400">
            <span className="text-zinc-300">{en ? "Main project:" : "Projet principal :"}</span>{" "}
            <Link
              href={`${projectsBase}/workless`}
              className="font-medium text-zinc-100 underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white/70"
            >
              Workless
            </Link>{" "}
            {en ? "— self-hosted workflow engine, 673 tests, v1.5.0." : "— moteur de workflow auto-hébergé, 673 tests, v1.5.0."}
          </p>
          {live ? <LiveStrip lastPush={live.lastPush} release={live.release} lang={lang} /> : null}

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px]">
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-50"
              />
              {en ? "Available for an L3 internship / freelance work" : "Disponible pour stage L3 / missions freelance"}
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
          <div className="mt-9 hidden sm:block">
            <ScrollCue lang={lang} />
          </div>
        </header>
        </ScrollDrift>

        {/* ── Projets phares : bento asymétrique ──────── */}
        <section aria-labelledby="projets-titre">
          <SectionHeading
            id="projets-titre"
            n="01"
            right={
              <a
                href="https://github.com/iruzen-dono"
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 text-[12px] text-zinc-400 transition-colors hover:text-zinc-100"
              >
                {en ? "All repositories" : "Tous les dépôts"}
                <ArrowUpRight
                  size={12}
                  strokeWidth={1.5}
                  className="transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
            }
          >
            {en ? "Featured projects" : "Projets phares"}
          </SectionHeading>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {/* Workless — carte large, avec aperçu du DAG */}
            <SpotlightCard
              id="workless"
              delay={0}
              className="group flex scroll-mt-28 flex-col gap-6 p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:col-span-2 sm:p-6 lg:flex-row lg:items-stretch lg:gap-8"
            >
              <div className="flex flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <ViewTransition name="study-title-workless">
                    <h3 className="text-[17px] font-medium tracking-tight text-zinc-50">Workless</h3>
                  </ViewTransition>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-2 py-[3px] font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300">
                    <span aria-hidden="true" className="inline-block h-1 w-1 rounded-full bg-zinc-50" />
                    {en ? "Main project" : "Projet principal"}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">
                  {en
                    ? "Self-hosted open-source orchestration engine: every run keeps the trace of the step where it stopped — with its input and attempt — and resumes from there instead of replaying the whole workflow."
                    : "Moteur d’orchestration open source auto-hébergé : chaque exécution garde la trace de l’étape où elle s’est arrêtée — avec son entrée et sa tentative — et repart de là au lieu de rejouer tout le workflow."}
                </p>
                <StackLine stack={["Laravel 13", "Next.js 16", "PostgreSQL", "Redis", "Tauri 2"]} />
                <CardFooter
                  metrics={
                    en
                      ? ["673 tests", "93 HTTP routes", "22 step types", "v1.5.0"]
                      : ["673 tests", "93 routes HTTP", "22 types d'étapes", "v1.5.0"]
                  }
                  links={[
                    { label: en ? "Case study" : "Étude de cas", href: `${projectsBase}/workless` },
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
              title="Project Oracle"
              description={
                en
                  ? "Python / CI tool that detects context drift: rules an AGENTS.md claims and the repository contradicts, then generates the missing file."
                  : "Outil Python / CI qui détecte le context drift : règles qu'un AGENTS.md affirme et que le dépôt contredit, puis génère le fichier manquant."
              }
              stack={["Python", "CLI", "GitHub Actions", "PyPI"]}
              metrics={en ? ["0 dependencies", "28 languages", "PyPI"] : ["0 dépendance", "28 langages", "PyPI"]}
              links={[
                { label: en ? "Case study" : "Étude de cas", href: `${projectsBase}/project-oracle` },
                { label: "Repo", href: "https://github.com/iruzen-dono/project-oracle" },
                { label: "PyPI", href: "https://pypi.org/project/project-oracle/" },
              ]}
            />

            <ProjectCard
              id="xearn"
              delay={0.1}
              title="XEARN"
              description={
                en
                  ? "Pan-African digital micro-earnings platform: paid tasks, referrals, Mobile Money payouts (FedaPay) — web, API and Expo app monorepo."
                  : "Plateforme panafricaine de micro-revenus digitaux : tâches rémunérées, parrainage, paiements Mobile Money (FedaPay) — monorepo web, API et app Expo."
              }
              stack={["NestJS", "Next.js", "Prisma", "PostgreSQL", "Expo", "Docker"]}
              metrics={["40+ endpoints", "16 modules", "99 tests"]}
              links={[
                { label: en ? "Case study" : "Étude de cas", href: `${projectsBase}/xearn` },
                { label: "Repo", href: "https://github.com/iruzen-dono/XEARN" },
              ]}
            />

            <ProjectCard
              id="deckhand"
              delay={0.15}
              title="Deckhand"
              description={
                en
                  ? "Editorial slides for coding agents: eight layouts, one CSS file, zero dependency — HTML in, PDF and PNG out."
                  : "Slides éditoriales pour agents de code : huit mises en page, une seule feuille CSS, zéro dépendance — HTML en entrée, PDF et PNG en sortie."
              }
              stack={["HTML", "CSS", "JavaScript", "CLI", "PDF"]}
              metrics={en ? ["v0.5.0", "8 layouts", "0 dependencies"] : ["v0.5.0", "8 layouts", "0 dépendance"]}
              links={[
                { label: en ? "Case study" : "Étude de cas", href: `${projectsBase}/deckhand` },
                { label: "Repo", href: "https://github.com/iruzen-dono/deckhand" },
                { label: "Live", href: "https://iruzen-dono.github.io/deckhand/" },
              ]}
            />

            <ProjectCard
              id="memory-vault"
              delay={0.18}
              title="Memory Vault"
              description={
                en
                  ? "Portable context packs for agent sessions: conversation, tool traces, files and a handoff brief in one .hermes-memory — 12 commands, a TUI, 3 LLM backends."
                  : "Packs de contexte portables pour sessions d'agents : conversation, traces d'outils, fichiers et brief de passation dans un .hermes-memory — 12 commandes, une TUI, 3 backends LLM."
              }
              stack={["Python", "Typer", "Pydantic", "CLI", "TUI"]}
              metrics={en ? ["v0.2.1", "12 commands", "91 tests"] : ["v0.2.1", "12 commandes", "91 tests"]}
              links={[
                { label: en ? "Case study" : "Étude de cas", href: `${projectsBase}/memory-vault` },
                { label: "Repo", href: "https://github.com/iruzen-dono/memory-vault" },
                { label: "PyPI", href: "https://pypi.org/project/hermes-memory-vault/" },
              ]}
            />

            {/* Open Source — carte large sous les projets */}
            <SpotlightCard
              id="open-source"
              delay={0.2}
              className="group flex scroll-mt-28 flex-col p-5 transition-colors hover:border-white/[0.18] hover:bg-[#18181b] sm:col-span-2 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-[15px] font-medium tracking-tight text-zinc-50">Open Source</h3>
                <span className="font-mono text-[10.5px] text-zinc-400">
                  {en ? "measured" : "mesuré le"} {measuredOn(stats.generated_at, en ? "en-GB" : "fr-FR")}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-zinc-400">
                {en
                  ? `${stats.prs.external_merged} PRs merged in ${stats.prs.merged_external_repos} repositories, out of ${stats.prs.external} sent to ${stats.prs.external_repos} — the rest in review (${stats.prs.external_open}) or closed.`
                  : `${stats.prs.external_merged} PR mergées dans ${stats.prs.merged_external_repos} dépôts, sur ${stats.prs.external} envoyées à ${stats.prs.external_repos} — le reste en revue (${stats.prs.external_open}) ou fermé.`}
              </p>

              <dl className="mt-5 flex flex-wrap items-start gap-x-8 gap-y-3">
                <div className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[11px] text-zinc-400">{en ? "merged PRs" : "PR mergées"}</dt>
                  <dd className="order-1 font-mono text-[24px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
                    <CountUp to={stats.prs.external_merged} />
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[11px] text-zinc-400">{en ? "in review" : "en revue"}</dt>
                  <dd className="order-1 font-mono text-[24px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
                    <CountUp to={stats.prs.external_open} />
                  </dd>
                </div>
                <div className="flex flex-col">
                  <dt className="order-2 mt-1.5 text-[11px] text-zinc-400">{en ? "repos" : "dépôts"}</dt>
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
                    <CountUp to={stats.profile.contributions} /> {en ? "contributions" : "contributions"}
                  </span>
                  <CardLinks links={[{ label: "GitHub", href: "https://github.com/iruzen-dono" }]} />
                </div>
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* ── Stack & capacités ───────────────────────── */}
        <section aria-labelledby="stack-titre" className="mt-20">
          <SectionHeading id="stack-titre" n="02">
            {en ? "Stack & skills" : "Stack & capacités"}
          </SectionHeading>
          <StackList rows={en ? STACK_ROWS_EN : STACK_ROWS} />
        </section>

        {/* ── Parcours ────────────────────────────────── */}
        <section aria-labelledby="parcours-titre" className="mt-20">
          <SectionHeading id="parcours-titre" n="03">
            {en ? "Background" : "Parcours"}
          </SectionHeading>
          <ParcoursList items={en ? EXPERIENCE_EN : data.experience.slice(0, 3)} lang={lang} />
        </section>

        {/* ── Finale : contact + signature + bande défilante ── */}
        <FooterFinale name={data.name} email={data.email} lang={lang} />

      </div>
    </main>
    </ClickSpark>
    </>
  );
}
