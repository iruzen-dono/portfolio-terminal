/* ─────────────────────────────────────────────────────
   /en/proofs — English mirror of /preuves.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import ProofsView from "@/components/ProofsView";
import { getOssStats } from "@/lib/ossStats";
import { getDownloads, getPypiVersion } from "@/lib/proofs";
import { fetchLatestWorklessRelease } from "@/lib/github";

export const revalidate = 3600;

const BASE = "https://portfolio-terminal-lake.vercel.app";

export const metadata: Metadata = {
  title: "Proofs — Jules Zhou",
  description:
    "Measured, not estimated: merged PRs, PyPI downloads, Workless CI counters, GitHub profile — each with the date it was read.",
  alternates: {
    canonical: `${BASE}/en/proofs`,
    languages: { fr: `${BASE}/preuves`, en: `${BASE}/en/proofs` },
  },
  openGraph: {
    title: "Proofs — Jules Zhou",
    description: "Every number comes from an API or a CI log, with its date.",
    url: `${BASE}/en/proofs`,
    type: "website",
    locale: "en_US",
    siteName: "Jules Zhou",
    images: [{ url: "/og.png", width: 1280, height: 640, alt: "Jules Zhou" }],
  },
};

export default async function ProofsPageEn() {
  const [{ stats, live }, { d, live: dlLive }, release, oracle, vault] = await Promise.all([
    getOssStats(),
    getDownloads(),
    fetchLatestWorklessRelease(),
    getPypiVersion("project-oracle"),
    getPypiVersion("hermes-memory-vault"),
  ]);
  return (
    <ProofsView
      lang="en"
      stats={stats}
      downloads={d}
      live={{ stats: live, downloads: dlLive }}
      release={release ? { tag: release.tag, url: release.url, at: release.published_at } : null}
      versions={{ oracle, vault }}
    />
  );
}
