/* ─────────────────────────────────────────────────────
   /projects/[slug] — case studies for the flagship
   projects (Workless, XEARN): what it is, a visual,
   the numbers, what is inside.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Topbar from "@/components/Topbar";
import Reveal from "@/components/Reveal";
import DemoScrub from "@/components/DemoScrub";
import { ShinyText } from "@/components/ShinyText";
import {
  CoverFrame,
  DemoFrame,
  NameBand,
  NextStudy,
  PointList,
  SectionLabel,
  StackChips,
  StatGrid,
  StudyBackdrop,
  StudyProgress,
} from "@/components/StudyMotion";

interface Study {
  slug: string;
  /** Flagship project — gets the « Projet principal » badge on its study page. */
  featured?: boolean;
  kicker: string;
  name: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  demo?: { src: string; alt: string; caption: string; width: number; height: number; steps?: string[] };
  stats: { value: string; label: string }[];
  points: { title: string; body: string }[];
  stack: string[];
  links: { label: string; href: string }[];
}

const STUDIES: Record<string, Study> = {
  workless: {
    slug: "workless",
    featured: true,
    kicker: "Moteur de workflow auto-hébergé · v1.5.0",
    name: "Workless",
    intro:
      "Workless est un moteur d'orchestration open source que l'on héberge soi-même. Chaque exécution enregistre la définition exacte qu'elle a utilisée et l'étape où elle s'est arrêtée — avec son entrée et sa tentative — pour repartir de cette étape au lieu de rejouer tout le workflow. Une alternative auditable à Zapier, Make ou n8n.",
    image: "/projects/workless-cover.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Bannière Workless : titre, promesse, badges 673 tests / 93 routes / 22 types d'étapes / v1.5.0 et trois cartes — workflow webhook → transform → slack, exécution #1284, rejeu depuis l'étape 3",
    demo: {
      src: "/projects/workless-demo.gif",
      alt:
        "Démonstration animée de Workless : connexion, tableau de bord, workflow, builder, exécutions, détail d'un run, approbations, analytique",
      caption:
        "Enregistré sur la stack de démonstration (php artisan workless:demo) : login, dashboard, builder, exécutions, analytique.",
      width: 1000,
      height: 562,
      steps: ["Connexion", "Tableau de bord", "Workflows", "Builder", "Exécutions", "Détail d'un run", "Analytique"],
    },
    stats: [
      { value: "673", label: "tests (2 797 assertions)" },
      { value: "93", label: "routes HTTP" },
      { value: "22", label: "types d'étapes" },
      { value: "v1.5.0", label: "dernière release — 1ᵉʳ janv. 2027" },
    ],
    points: [
      {
        title: "Dispatcher DAG",
        body: "Rejeu depuis l'étape en échec, retry par étape, branches d'erreur, condition, boucles bornées, sous-workflows (profondeur 3) et plafond de concurrence par workflow.",
      },
      {
        title: "Builder visuel et 8 templates",
        body: "Éditeur React Flow : 22 types d'étapes (21 runners et l'alias email_send), 2 types de déclencheurs ; templates vérifiés à l'import — pas de cycle, pas d'orphelin, types connus.",
      },
      {
        title: "API et sécurité",
        body: "93 routes HTTP, 673 tests, clés d'API rotatives avec quota par clé, webhooks signés HMAC et Idempotency-Key, approbations humaines, rôles admin.",
      },
      {
        title: "Exploitation",
        body: "Alertes de panne et seuils par workflow, santé des planifications, épinglage d'exécutions, sauvegarde/restauration (dump + APP_KEY), Prometheus et Alertmanager. PHPStan niveau 5, Pint, 9 jobs CI.",
      },
      {
        title: "Espaces & membres",
        body: "Un admin invite un compte existant par e-mail ou par lien (token SHA-256, 7 jours, montré une fois) — une invitation expirée reste visible et révocable. Rôles admin ou member, l'espace garde toujours au moins un admin. Chaque utilisateur a un current_workspace_id et un sélecteur d'espace. Mot de passe oublié : lien à usage unique (60 min), toutes les sessions révoquées.",
      },
      {
        title: "Deux clients",
        body: "Web Next.js 16 (« Noir », Geist + zinc) et desktop Tauri 2 avec mise à jour intégrée et jeton dans le keyring Windows.",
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
    kicker: "Micro-revenus digitaux — Afrique de l'Ouest",
    name: "XEARN",
    intro:
      "XEARN est une plateforme de micro-revenus : des micro-tâches payées en FCFA, réglées par Mobile Money sans compte bancaire. Un monorepo — API NestJS, web Next.js, app mobile Expo — avec parrainage, gamification et tableau de bord admin.",
    image: "/projects/xearn.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Bannière XEARN : titre, promesse « micro-tâches payées en FCFA, sans compte bancaire », badges 40+ endpoints / 16 modules / 99 tests / Expo et trois cartes — paiement 2 500 FCFA, parrainage 10/5/2 %, tâches rémunérées",
    stats: [
      { value: "40+", label: "endpoints API" },
      { value: "16", label: "modules" },
      { value: "3", label: "niveaux de parrainage" },
      { value: "99", label: "tests automatisés" },
    ],
    points: [
      {
        title: "Micro-tâches rémunérées",
        body: "Catalogue de tâches, solde et retraits via FedaPay (Mobile Money) — sans compte bancaire.",
      },
      {
        title: "Parrainage sur 3 niveaux",
        body: "Chaque inscription peut parrainer, avec des commissions calculées par niveau.",
      },
      {
        title: "Gamification",
        body: "16 badges et des streaks pour tenir l'engagement sur la durée.",
      },
      {
        title: "Back-office",
        body: "Tableau de bord admin : statistiques, utilisateurs, journaux.",
      },
      {
        title: "Monorepo",
        body: "API NestJS 11, web Next.js 15, app Expo (React Native) — Prisma + PostgreSQL, Docker.",
      },
    ],
    stack: ["NestJS 11", "Next.js 15", "Prisma", "PostgreSQL", "Expo", "FedaPay", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/iruzen-dono/XEARN" }],
  },

  deckhand: {
    slug: "deckhand",
    kicker: "Slides éditoriales pour agents de code · v0.5.0",
    name: "Deckhand",
    intro:
      "Deckhand est la couche qui manque aux présentations générées par un agent : tu écris un petit fragment HTML par slide dans l'une des huit mises en page, le build assemble un fichier autonome (polices incluses, ~327 Ko, lisible hors ligne) puis exporte le PDF et un PNG 1600×900 par slide. Typographie, grille, accent et espacements sont déjà décidés — l'agent ne remplit que le contenu.",
    image: "/projects/deckhand-cover.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Bannière Deckhand : titre, promesse « editorial slides for coding agents », badges 8 mises en page / 3 thèmes / 0 dépendance et aperçu de slides empilées",
    stats: [
      { value: "8", label: "mises en page" },
      { value: "3", label: "thèmes : paper, ink, night" },
      { value: "0", label: "dépendance" },
      { value: "v0.5.0", label: "version" },
    ],
    points: [
      {
        title: "Huit mises en page, zéro choix de style",
        body: "cover, section, list, data, quote, two-col, full, end : l'agent choisit la mise en page selon la forme du contenu (une idée par slide, six lignes maximum, un seul accent) et n'a jamais à toucher au CSS.",
      },
      {
        title: "Un fichier autonome en sortie",
        body: "Un seul deck.html — polices Instrument Serif, Instrument Sans et JetBrains Mono embarquées en base64, grille 1600×900, marges 96 px — plus deck.pdf (une page par slide) et un PNG par slide, sans réseau ni dépendance.",
      },
      {
        title: "Audit éditorial bloquant",
        body: "deckhand audit vérifie la mise en page et le contrat éditorial : un défaut et le build échoue. C'est ce qui empêche l'agent de retomber sur le hero dégradé, les deux colonnes égales et l'emoji en guise d'icône.",
      },
      {
        title: "Playground et API HTTP",
        body: "Un serveur sans dépendance : playground navigateur (plan, aperçu live au ratio 1600×900, audit, plates) et API pour agents (build async, thèmes, images, ZIP), token en Bearer ou X-Deckhand-Token.",
      },
      {
        title: "Skill et thèmes",
        body: "deckhand install pose un SKILL.md pour Claude Code, Codex ou tout agent qui lit le format ; trois thèmes (paper, ink, night) et un seul accent, terracotta #b4451f — pas de dégradé, pas de verre, pas de glow.",
      },
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node 18+", "CLI", "PDF"],
    links: [
      { label: "GitHub", href: "https://github.com/iruzen-dono/deckhand" },
      { label: "Démo live", href: "https://iruzen-dono.github.io/deckhand/" },
    ],
  },

  "project-oracle": {
    slug: "project-oracle",
    kicker: "Audit de la documentation d'agents · v3, sur PyPI",
    name: "Project Oracle",
    intro:
      "Project Oracle audite le fichier que lisent les agents de code. oracle-lint juge chaque règle d'un AGENTS.md contre le dépôt — contredite, bruit, ou vérifiée — et sort en erreur quand le fichier dérive ; oracle-scan et oracle-generate l'écrivent quand il n'existe pas encore, et oracle-check fait échouer la CI dès que le contexte ne correspond plus au code.",
    image: "/projects/project-oracle.png",
    imageWidth: 1280,
    imageHeight: 640,
    imageAlt:
      "Bannière Project Oracle : titre, promesse et verdicts d'audit — verified 12 / contradicted 3 / noise 2 — sur fond sombre accent ambre, plus oracle-lint et une citation",
    demo: {
      src: "/projects/project-oracle-demo.gif",
      alt:
        "Démonstration d'oracle-lint : trois règles contredites par le dépôt et deux règles invérifiables signalées dans un vrai AGENTS.md, une vérifiée, sortie 1",
      caption:
        "Run réel, non édité : oracle-lint sur un AGENTS.md qui avait dérivé — trois règles contredites par le dépôt, deux invérifiables, une vérifiée, exit 1.",
      width: 780,
      height: 474,
    },
    stats: [
      { value: "5", label: "commandes CLI" },
      { value: "28", label: "langages détectés" },
      { value: "0", label: "dépendance" },
      { value: "v3", label: "version, Python 3.11+" },
    ],
    points: [
      {
        title: "Trois verdicts, chacun prouvé par le dépôt",
        body: "contredite : le script cité n'existe pas (scripts: build, lint, start) ; bruit : rien de vérifiable dans la règle ; vérifiée : package.json, manifeste d'outil ou fichier cité l'attestent. Une citation introduite par « add » ou « create » n'est pas comptée comme fausse.",
      },
      {
        title: "Audite un fichier que tu n'as pas écrit",
        body: "AGENTS.md copié d'un autre projet, CLAUDE.md laissé à l'abandon : oracle-lint sort en erreur au-delà d'un seuil de bruit (--max-noise 20, --strict), en JSON, avec un badge local sans service tiers.",
      },
      {
        title: "Garde-fou CI",
        body: "oracle-check relit le dépôt et échoue quand le contexte généré ne correspond plus ; l'action GitHub iruzen-dono/project-oracle@v3 tourne sans étape d'installation et accepte lint + max-noise.",
      },
      {
        title: "Scanner : 28 langages, zéro secret",
        body: "Frameworks multiples détectés, scripts npm avec leur commande réelle, variables d'env lues depuis .env.example (jamais le .env), git dé-identifié, monorepos sur 2 niveaux, node_modules et .venv ignorés pendant la marche — 0,30 s sur un fixture de 4 000 fichiers.",
      },
      {
        title: "Génère sans écraser",
        body: "Quatre modèles (AGENTS.md, CLAUDE.md, note Obsidian, tout en un) plus une interview d'intention et de pièges ; la régénération ne rafraîchit qu'entre les marqueurs oracle:start/end, le reste exige --force et garde un .bak.",
      },
    ],
    stack: ["Python 3.11+", "stdlib", "CLI", "GitHub Actions", "PyPI"],
    links: [
      { label: "GitHub", href: "https://github.com/iruzen-dono/project-oracle" },
      { label: "PyPI", href: "https://pypi.org/project/project-oracle/" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(STUDIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = STUDIES[slug];
  if (!study) return { title: "Projet — Jules Zhou" };
  const url = `https://portfolio-terminal-lake.vercel.app/projects/${study.slug}`;
  const description = study.intro.slice(0, 158);
  return {
    title: `${study.name} — étude de cas · Jules Zhou`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${study.name} — étude de cas · Jules Zhou`,
      description,
      url,
      type: "article",
      locale: "fr_FR",
      siteName: "Jules Zhou",
      images: [{ url: study.image, width: 1280, height: 640, alt: study.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.name} — étude de cas · Jules Zhou`,
      description,
      creator: "@iruzendono",
      images: [study.image],
    },
  };
}

export default async function ProjectStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = STUDIES[slug];
  if (!study) notFound();

  const slugs = Object.keys(STUDIES);
  const next = STUDIES[slugs[(slugs.indexOf(slug) + 1) % slugs.length]];
  const url = `https://portfolio-terminal-lake.vercel.app/projects/${study.slug}`;
  const repo = study.links.find((l) => l.href.includes("github.com"));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: study.name,
    description: study.intro,
    url,
    codeRepository: repo ? repo.href : undefined,
    programmingLanguage: study.stack,
    keywords: study.stack.join(", "),
    author: { "@type": "Person", name: "Jules Zhou", url: "https://portfolio-terminal-lake.vercel.app" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Topbar />
      <main id="contenu" tabIndex={-1} className="print-reset relative bg-[#09090b] outline-none">
        <StudyBackdrop />
        <StudyProgress />
        <div className="relative mx-auto w-full max-w-[880px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Vue d&apos;ensemble
          </Link>

          <header className="pt-8 sm:pt-10">
            {study.featured && (
              <Reveal mount delay={0.02} y={6}>
                <p className="mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                    <span aria-hidden="true" className="inline-block h-1 w-1 rounded-full bg-zinc-50" />
                    Projet principal
                  </span>
                </p>
              </Reveal>
            )}
            <Reveal mount delay={0.04} y={8}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
                <ShinyText duration={3.4} repeatDelay={1.4} spread={2.2}>
                  {study.kicker}
                </ShinyText>
              </p>
            </Reveal>
            <ViewTransition name={`study-title-${study.slug}`}>
              <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
                {study.name}
              </h1>
            </ViewTransition>
            <Reveal mount delay={0.22} y={10}>
              <p className="mt-4 max-w-[660px] text-[15px] leading-relaxed text-zinc-300">
                {study.intro}
              </p>
            </Reveal>
            <Reveal mount delay={0.3} y={10}>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                {study.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[13px] text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      className="text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </header>

          <CoverFrame
            src={study.image}
            alt={study.imageAlt}
            width={study.imageWidth}
            height={study.imageHeight}
          />

          <StatGrid stats={study.stats} />

          {study.demo && (
            study.demo.steps ? (
              <DemoScrub
                src={study.demo.src}
                alt={study.demo.alt}
                caption={study.demo.caption}
                width={study.demo.width}
                height={study.demo.height}
                steps={study.demo.steps}
              />
            ) : (
              <section aria-labelledby="demo-titre" className="mt-14">
                <SectionLabel id="demo-titre">En mouvement</SectionLabel>
                <DemoFrame
                  src={study.demo.src}
                  alt={study.demo.alt}
                  caption={study.demo.caption}
                  width={study.demo.width}
                  height={study.demo.height}
                />
              </section>
            )
          )}

          <section aria-labelledby="inside-titre" className="mt-14">
            <SectionLabel id="inside-titre">Ce qu&apos;il y a dedans</SectionLabel>
            <PointList points={study.points} />
          </section>

          <section aria-labelledby="stack-titre" className="mt-14">
            <SectionLabel id="stack-titre">Stack</SectionLabel>
            <StackChips items={study.stack} />
          </section>

          <NextStudy slug={next.slug} name={next.name} kicker={next.kicker} />

          <NameBand name={study.name} />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[12px] text-zinc-400">
            <span>Étude de cas — {study.name}</span>
            <Link href="/" className="transition-colors hover:text-zinc-200">
              Vue d&apos;ensemble ↑
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
