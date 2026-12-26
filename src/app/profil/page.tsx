import type { Metadata } from "next";
import Link from "next/link";
import s from "./profil.module.css";
import { byRepoLine, getOssStats, measuredOn, topRepoNames, type OssStats } from "@/lib/ossStats";
import Reveal from "@/components/Reveal";
import WordsRise from "@/components/WordsRise";
import { AccentBar, Figure, IndexRail, RuleDraw, SheetProgress, SkillRow } from "./ProfilMotion";

export const metadata: Metadata = {
  title: "Profil — Jules Zhou, étudiant IA & Big Data, développeur full-stack",
  description:
    "Profil de Jules Zhou, étudiant en licence Intelligence Artificielle & Big Data à Lomé, développeur full-stack : projets livrés, contributions open source et CV téléchargeable. Recherche de stage.",
  alternates: { canonical: "https://portfolio-terminal-lake.vercel.app/profil" },
  robots: { index: true, follow: true },
};

const EMAIL = "juleszhou01@gmail.com";
const PHONE = "+228 70 41 88 80";
const GITHUB = "https://github.com/iruzen-dono";

const INDEX = [
  { id: "projets", label: "Projets" },
  { id: "open-source", label: "Open source" },
  { id: "competences", label: "Compétences" },
  { id: "formation", label: "Formation" },
];

function buildFigures(stats: OssStats) {
  return [
    {
      value: String(stats.prs.external_merged),
      label: `pull requests mergées sur ${stats.prs.external} envoyées`,
    },
    {
      value: String(stats.prs.external_repos),
      label: "dépôts externes contribués",
    },
    { value: "6", label: "projets publics consultables" },
    { value: "2", label: "paquets publiés sur PyPI" },
  ];
}

const projects = [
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
    title: "Workless",
    href: GITHUB + "/workless",
    period: "2026 — en cours",
    body:
      "Moteur d'automatisation auto-hébergé : éditeur visuel, exécution de graphes de tâches, webhooks et ordonnancement — une alternative installable à Zapier ou Make.",
    tags: "Laravel 13 · Next.js 16 · PostgreSQL",
  },
  {
    title: "Deckhand",
    href: GITHUB + "/deckhand",
    period: "2026 — en cours",
    body:
      "Générateur de slides pour agents de code : huit mises en page éditoriales, une feuille CSS, zéro dépendance. HTML en entrée, PDF et PNG en sortie.",
    tags: "HTML · CSS · JavaScript · CLI · GitHub Pages",
  },
];

const skills = [
  ["Sur mes projets", "TypeScript, React, Next.js, Python, SQL et PostgreSQL, TailwindCSS, Git, GitHub Actions"],
  ["Utilisés ponctuellement", "Node.js, Express, Drizzle ORM, Stripe, Docker, Vercel, Cloudflare"],
  ["Cours et projets académiques (notions)", "Java, Spring Boot, PHP, Laravel, NestJS, Redis"],
  ["IA & agents", "Intégration de modèles de langage, appels d'outils, RAG, serveurs MCP, fiabilité des agents"],
];

const education = [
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
];

export default async function Profil() {
  const { stats } = await getOssStats();
  const figures = buildFigures(stats);
  const mergedLine = byRepoLine(stats.merged_by_repo);
  const queueLine = byRepoLine(stats.queue_by_repo);
  const topMerged = topRepoNames(stats.merged_by_repo, 3).join(", ");

  return (
    <main className={`${s.page} print-reset`}>
      <SheetProgress />
      <IndexRail items={INDEX} />
      <div className={s.sheet}>
        <nav className={s.topbar}>
          <span>Profil · CV</span>
          <span style={{ display: "flex", gap: 16 }}>
            <Link href="/">vue d&apos;ensemble →</Link>
            <Link href="/terminal">terminal →</Link>
          </span>
        </nav>

        <header>
          <h1 className={s.name}>
            <WordsRise text="Jules Zhou" delay={0.05} stagger={0.1} />
          </h1>
          <Reveal mount delay={0.22} y={10}>
            <p className={s.role}>
              Étudiant en licence Intelligence Artificielle &amp; Big Data · développeur full-stack
            </p>
          </Reveal>
          <Reveal mount delay={0.3} y={10}>
            <div className={s.contact}>
              <span>Lomé, Togo</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>{PHONE}</a>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                github.com/iruzen-dono
              </a>
            </div>
          </Reveal>

          <Reveal mount delay={0.38} y={10}>
            <p className={s.seeking}>
              <AccentBar />
              <strong>Recherche de stage</strong> — période et durée à convenir avec l&apos;établissement.
              Disponible sur place à Lomé ou à distance.
            </p>
          </Reveal>

          <Reveal mount delay={0.46} y={10}>
            <div className={s.actions}>
              <a className={`${s.btn} ${s.btnSolid}`} href="/resume.pdf" download>
                Télécharger le CV (PDF, 1 page)
              </a>
              <a className={s.btn} href="/resume-en.pdf" download>
                CV en anglais
              </a>
              <a className={s.btn} href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </Reveal>

          <Reveal mount delay={0.54} y={10}>
            <p className={s.summary}>
              Je développe des outils open source pour agents IA en Python — Workless, Project Oracle,
              memory-vault — et des applications web de bout en bout : base de données, API,
              interface. J&apos;écris le code avec des assistants IA, puis je relis, teste et corrige
              jusqu&apos;à ce que ça tourne. Côté open source,
              {" "}{stats.prs.external_merged} pull requests ont été mergées dans {stats.prs.merged_external_repos} des {stats.prs.external_repos} dépôts externes auxquels j&apos;ai
              contribué, sur {stats.prs.external} envoyées — dont {topMerged} : à chaque fois une correction ciblée, un test de non-régression et la
              justification du correctif dans le fil de revue.
            </p>
          </Reveal>

          <div className={s.figures}>
            {figures.map((f, i) => (
              <Figure
                key={f.label}
                value={f.value}
                label={f.label}
                className={s.figure}
                valueClassName={s.figureValue}
                labelClassName={s.figureLabel}
                delay={i * 0.07}
              />
            ))}
          </div>
        </header>

        <section id="projets" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>Projets</h2>
            <RuleDraw className={s.rule} />
          </div>
          {projects.map((p, i) => (
            <Reveal key={p.title} className={s.row} delay={Math.min(i, 5) * 0.05} y={14}>
              <article className={s.item}>
                <div className={s.itemMeta}>{p.period}</div>
                <div>
                  <h3 className={s.itemTitle}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                      {p.title}
                    </a>
                  </h3>
                  <p className={s.itemBody}>{p.body}</p>
                  <p className={s.tags}>{p.tags}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </section>


        <section id="open-source" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>Contributions open source</h2>
            <RuleDraw className={s.rule} />
          </div>
          <Reveal className={s.row} y={14}>
            <article className={s.item}>
              <div className={s.itemMeta}>{stats.prs.external} PR · {stats.prs.external_merged} mergées</div>
              <div>
                <p className={s.itemBody}>
                  {stats.prs.external_repos} dépôts externes, {stats.prs.merged_external_repos} avec au moins une PR mergée. Correctifs ciblés, chacun avec un
                  test de non-régression et la justification mesurée dans le fil de revue.
                </p>
                <p className={s.tags}>{mergedLine}</p>
                <p className={s.tags}>
                  {stats.prs.external_open > 0
                    ? `En cours de revue : ${queueLine}`
                    : "Aucune PR externe en attente."}
                </p>
                <p className={s.tags}>
                  Mesuré le {measuredOn(stats.generated_at)} — chiffres régénérés chaque jour depuis l&apos;API GitHub.
                </p>
              </div>
            </article>
          </Reveal>
        </section>

        <section id="competences" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>Compétences</h2>
            <RuleDraw className={s.rule} />
          </div>
          <dl className={s.skills}>
            {skills.map(([label, detail], i) => (
              <SkillRow key={label} term={label} desc={detail} className={s.skillRow} delay={i * 0.06} />
            ))}
          </dl>
        </section>

        <section id="formation" className={s.section}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>Formation</h2>
            <RuleDraw className={s.rule} />
          </div>
          {education.map((e, i) => (
            <Reveal key={e.title} className={s.row} delay={i * 0.06} y={14}>
              <article className={s.item}>
                <div className={s.itemMeta}>{e.period}</div>
                <div>
                  <h3 className={s.itemTitle}>{e.title}</h3>
                  <p className={s.itemBody}>
                    {e.org}
                    {e.body ? " — " + e.body : ""}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </section>

        <Reveal y={10}>
          <footer className={s.foot}>
            <span>
              Contact : <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · {PHONE}
            </span>
            <span>
              <a href="/resume.pdf" download>
                CV (FR)
              </a>{" "}
              ·{" "}
              <a href="/resume-en.pdf" download>
                CV (EN)
              </a>{" "}
              ·{" "}
              <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </span>
          </footer>
        </Reveal>
      </div>
    </main>
  );
}
