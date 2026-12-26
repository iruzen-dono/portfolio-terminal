/* ─────────────────────────────────────────────────────
   /projects/[slug] — case studies for the flagship
   projects (Workless, XEARN): what it is, a visual,
   the numbers, what is inside.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Topbar from "@/components/Topbar";
import Reveal from "@/components/Reveal";
import WordsRise from "@/components/WordsRise";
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
  kicker: string;
  name: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  demo?: { src: string; alt: string; caption: string; width: number; height: number };
  stats: { value: string; label: string }[];
  points: { title: string; body: string }[];
  stack: string[];
  links: { label: string; href: string }[];
}

const STUDIES: Record<string, Study> = {
  workless: {
    slug: "workless",
    kicker: "Moteur de workflow auto-hébergé · v1.0.0, API gelée",
    name: "Workless",
    intro:
      "Workless est un moteur d'orchestration open source que l'on héberge soi-même. Chaque exécution enregistre la définition exacte qu'elle a utilisée et l'étape où elle s'est arrêtée — avec son entrée et sa tentative — pour repartir de cette étape au lieu de rejouer tout le workflow. Une alternative auditable à Zapier, Make ou n8n.",
    image: "/projects/workless-cover.png",
    imageWidth: 2560,
    imageHeight: 1280,
    imageAlt:
      "Bannière Workless : titre, promesse, badges 627 tests / 78 routes et schéma de workflow webhook → transform → slack / http_request",
    demo: {
      src: "/projects/workless-demo.gif",
      alt:
        "Démonstration animée de Workless : connexion, tableau de bord, workflow, builder, exécutions, détail d'un run, approbations, analytique",
      caption:
        "Enregistré sur la stack de démonstration (php artisan workless:demo) : login, dashboard, builder, exécutions, analytique.",
      width: 1000,
      height: 562,
    },
    stats: [
      { value: "78", label: "routes HTTP" },
      { value: "22", label: "types d'étapes" },
      { value: "8", label: "templates" },
      { value: "v1.0.0", label: "API gelée — 23 déc. 2026" },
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
        body: "78 routes HTTP, clés d'API rotatives avec quota par clé, webhooks signés HMAC et Idempotency-Key, approbations humaines, rôles admin.",
      },
      {
        title: "Exploitation",
        body: "Alertes de panne et seuils par workflow, santé des planifications, épinglage d'exécutions, sauvegarde/restauration (dump + APP_KEY), Prometheus et Alertmanager. PHPStan niveau 5, Pint, 9 jobs CI.",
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
      "Bannière XEARN : « Des micro-tâches payées en FCFA », sans compte bancaire, Mobile Money direct — NestJS 11, Next.js 15, Expo, FedaPay",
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
  return {
    title: `${study.name} — étude de cas · Jules Zhou`,
    description: study.intro.slice(0, 158),
    alternates: {
      canonical: `https://portfolio-terminal-lake.vercel.app/projects/${study.slug}`,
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

  return (
    <>
      <Topbar />
      <main className="relative bg-[#09090b]">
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
            <Reveal mount delay={0.04} y={8}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
                <ShinyText duration={3.4} repeatDelay={1.4} spread={2.2}>
                  {study.kicker}
                </ShinyText>
              </p>
            </Reveal>
            <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
              <WordsRise text={study.name} delay={0.12} stagger={0.09} />
            </h1>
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
