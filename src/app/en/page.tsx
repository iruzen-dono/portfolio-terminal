/* ─────────────────────────────────────────────────────
   /en — English overview. Same data, components and ISR
   as /, rendered with lang="en" (EN copy in the
   components + src/lib/experience-en.ts).
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import { fetchGitHubData, fetchLatestWorklessRelease } from "@/lib/github";
import { mergeGitHubData } from "@/lib/mergeGitHubData";
import { getOssStats } from "@/lib/ossStats";
import Topbar from "@/components/Topbar";
import Overview from "@/components/Overview";
import SetHtmlLang from "@/components/SetHtmlLang";

export const revalidate = 3600;

const BASE = "https://portfolio-terminal-lake.vercel.app";

export const metadata: Metadata = {
  title: "Jules Zhou | Full-Stack & AI Agent Tooling",
  description:
    "Full-stack developer and AI agent tooling engineer — Lomé, Togo. Structured profile, open-source projects and an interactive terminal.",
  alternates: {
    canonical: `${BASE}/en`,
    languages: { fr: BASE, en: `${BASE}/en` },
  },
  openGraph: {
    title: "Jules Zhou | Full-Stack & AI Agent Tooling",
    description:
      "Full-stack developer and AI agent tooling engineer. React, Next.js, NestJS, Python, and open-source tools on PyPI.",
    type: "website",
    locale: "en_US",
    siteName: "Jules Zhou",
    url: `${BASE}/en`,
    images: [
      {
        url: "/og.png",
        width: 1280,
        height: 640,
        alt: "Jules Zhou — Full-Stack Developer & AI Agent Tooling",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jules Zhou | Full-Stack & AI Agent Tooling",
    description:
      "Full-stack developer and AI agent tooling engineer. Structured profile and interactive terminal.",
    creator: "@iruzendono",
    images: ["/og.png"],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE}/#person`,
      name: "Jules Zhou",
      url: BASE,
      email: "mailto:juleszhou01@gmail.com",
      jobTitle: "Full-stack developer & AI agent tooling engineer",
      address: { "@type": "PostalAddress", addressLocality: "Lomé", addressCountry: "TG" },
      alumniOf: "Ascencia Keyce Togo",
      sameAs: ["https://github.com/iruzen-dono", "https://x.com/iruzendono"],
      knowsAbout: [
        "TypeScript",
        "React",
        "Next.js",
        "Python",
        "PostgreSQL",
        "Laravel",
        "AI agents",
        "MCP",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: `${BASE}/en`,
      name: "Jules Zhou — Portfolio",
      inLanguage: "en",
      publisher: { "@id": `${BASE}/#person` },
    },
  ],
};

export default async function HomeEn() {
  const [ghData, { stats }, release] = await Promise.all([
    fetchGitHubData(),
    getOssStats(),
    fetchLatestWorklessRelease(),
  ]);
  const portfolioData = mergeGitHubData(ghData);
  const latest = ghData.repos[0];
  const live = {
    lastPush: latest ? { repo: latest.name, at: latest.pushed_at } : null,
    release: release
      ? { tag: release.tag, url: release.url, at: release.published_at }
      : null,
  };

  return (
    <>
      <SetHtmlLang lang="en" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Topbar lang="en" />
      <Overview data={portfolioData} stats={stats} live={live} lang="en" />
    </>
  );
}
