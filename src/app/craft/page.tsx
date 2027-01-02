/* ─────────────────────────────────────────────────────
   /craft — the interaction lab: five monochrome
   experiments, all live (tabs, split-flap, scramble,
   odometer, copy → check).
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Topbar from "@/components/Topbar";
import CraftLab from "@/components/CraftLab";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export const metadata: Metadata = {
  title: "Craft — le labo d'interaction · Jules Zhou",
  description:
    "Cinq expériences d'interaction monochromes, toutes fonctionnelles : onglets coulissants, split-flap, scramble, odomètre, copier → copié.",
  alternates: { canonical: `${BASE}/craft` },
  openGraph: {
    title: "Craft — le labo d'interaction · Jules Zhou",
    description: "Cinq expériences d'interaction monochromes, toutes fonctionnelles.",
    url: `${BASE}/craft`,
    type: "website",
    locale: "fr_FR",
    siteName: "Jules Zhou",
    images: [{ url: "/og.png", width: 1280, height: 640, alt: "Jules Zhou" }],
  },
};

export default function CraftPage() {
  return (
    <>
      <Topbar lang="fr" />
      <main id="contenu" tabIndex={-1} className="relative bg-[#09090b] outline-none">
        <div className="relative mx-auto w-full max-w-[880px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Vue d&apos;ensemble
          </Link>

          <header className="pt-8 sm:pt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">Craft</p>
            <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
              Le labo d&apos;interaction
            </h1>
            <p className="mt-4 max-w-[620px] text-[15px] leading-relaxed text-zinc-300">
              Cinq expériences monochromes, toutes fonctionnelles — rien n&apos;est une capture.
              Clique, survole, attends la minute suivante.
            </p>
          </header>

          <div className="mt-10">
            <CraftLab />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-[12px] text-zinc-400">
            <span>Craft — Jules Zhou</span>
            <Link href="/" className="transition-colors hover:text-zinc-200">
              Vue d&apos;ensemble ↑
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
