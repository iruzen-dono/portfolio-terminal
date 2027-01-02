/* ─────────────────────────────────────────────────────
   /preuves — the measured numbers: OSS PRs, PyPI downloads,
   Workless CI counters, GitHub profile. Server-rendered,
   ISR 1 h (same data files as the profile README).
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import ProofsView from "@/components/ProofsView";
import { getOssStats } from "@/lib/ossStats";
import { getDownloads, getPypiVersion } from "@/lib/proofs";
import { fetchLatestWorklessRelease } from "@/lib/github";

export const revalidate = 3600;

const BASE = "https://portfolio-terminal-lake.vercel.app";

export const metadata: Metadata = {
  title: "Preuves — Jules Zhou",
  description:
    "Ce qui est mesuré, pas estimé : PR mergées, téléchargements PyPI, chiffres CI de Workless, profil GitHub — avec la date de chaque lecture.",
  alternates: {
    canonical: `${BASE}/preuves`,
    languages: { fr: `${BASE}/preuves`, en: `${BASE}/en/proofs` },
  },
  openGraph: {
    title: "Preuves — Jules Zhou",
    description: "Chaque chiffre vient d'une API ou d'un log CI, avec sa date.",
    url: `${BASE}/preuves`,
    type: "website",
    locale: "fr_FR",
    siteName: "Jules Zhou",
    images: [{ url: "/og.png", width: 1280, height: 640, alt: "Jules Zhou" }],
  },
};

export default async function PreuvesPage() {
  const [{ stats, live }, { d, live: dlLive }, release, oracle, vault] = await Promise.all([
    getOssStats(),
    getDownloads(),
    fetchLatestWorklessRelease(),
    getPypiVersion("project-oracle"),
    getPypiVersion("hermes-memory-vault"),
  ]);
  return (
    <ProofsView
      lang="fr"
      stats={stats}
      downloads={d}
      live={{ stats: live, downloads: dlLive }}
      release={release ? { tag: release.tag, url: release.url, at: release.published_at } : null}
      versions={{ oracle, vault }}
    />
  );
}
