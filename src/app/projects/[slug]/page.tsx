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

interface Study {
  slug: string;
  kicker: string;
  name: string;
  intro: string;
  image: string;
  imageAlt: string;
  demo?: { src: string; alt: string; caption: string };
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
    imageAlt:
      "Bannière Workless : titre, promesse, badges 627 tests / 78 routes et schéma de workflow webhook → transform → slack / http_request",
    demo: {
      src: "/projects/workless-demo.gif",
      alt:
        "Démonstration animée de Workless : connexion, tableau de bord, workflow, builder, exécutions, détail d'un run, approbations, analytique",
      caption:
        "Enregistré sur la stack de démonstration (php artisan workless:demo) : login, dashboard, builder, exécutions, analytique.",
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

  return (
    <>
      <Topbar />
      <main className="bg-[#09090b]">
        <div className="mx-auto w-full max-w-[880px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Vue d&apos;ensemble
          </Link>

          <header className="pt-8 sm:pt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              {study.kicker}
            </p>
            <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
              {study.name}
            </h1>
            <p className="mt-4 max-w-[660px] text-[15px] leading-relaxed text-zinc-300">
              {study.intro}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {study.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                >
                  {link.label}
                  <ArrowUpRight size={13} strokeWidth={1.5} className="text-zinc-500" />
                </a>
              ))}
            </div>
          </header>

          <figure className="mt-8 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111113]">
            <img src={study.image} alt={study.imageAlt} className="block w-full" />
          </figure>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {study.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="order-2 mt-1.5 text-[11.5px] text-zinc-400">{stat.label}</dt>
                <dd className="order-1 text-[26px] font-semibold leading-none tracking-tight text-zinc-50">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          {study.demo && (
            <section aria-labelledby="demo-titre" className="mt-12">
              <h2
                id="demo-titre"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400"
              >
                En mouvement
              </h2>
              <figure className="mt-4 overflow-hidden rounded-lg border border-white/[0.08] bg-[#111113]">
                <img src={study.demo.src} alt={study.demo.alt} className="block w-full" loading="lazy" />
              </figure>
              <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-zinc-400">
                {study.demo.caption}
              </figcaption>
            </section>
          )}

          <section aria-labelledby="inside-titre" className="mt-12">
            <h2
              id="inside-titre"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400"
            >
              Ce qu&apos;il y a dedans
            </h2>
            <ul className="mt-4 border-t border-white/[0.08]">
              {study.points.map((point) => (
                <li key={point.title} className="border-b border-zinc-800/60 py-4">
                  <p className="text-[13.5px] text-zinc-200">{point.title}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{point.body}</p>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-8 font-mono text-[11px] text-zinc-400">{study.stack.join(" · ")}</p>
        </div>
      </main>
    </>
  );
}
