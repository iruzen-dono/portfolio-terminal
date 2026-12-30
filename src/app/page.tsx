/* ─────────────────────────────────────────────────────
   page.tsx — Server component for the profile overview.
   Fetches GitHub data + open-source stats at build time
   (ISR every hour) and renders the structured profile.
   Old deep links (?cmd=…) are forwarded to /terminal.
   ───────────────────────────────────────────────────── */

import { redirect } from "next/navigation";
import { fetchGitHubData, fetchLatestWorklessRelease } from "@/lib/github";
import { mergeGitHubData } from "@/lib/mergeGitHubData";
import { getOssStats } from "@/lib/ossStats";
import Topbar from "@/components/Topbar";
import Overview from "@/components/Overview";

export const revalidate = 3600; // ISR: rebuild every 1 hour

const BASE = "https://portfolio-terminal-lake.vercel.app";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE}/#person`,
      name: "Jules Zhou",
      url: BASE,
      email: "mailto:juleszhou01@gmail.com",
      jobTitle: "Développeur full-stack & ingénieur d'outils pour agents IA",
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
        "agents IA",
        "MCP",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      url: BASE,
      name: "Jules Zhou — Portfolio",
      inLanguage: "fr",
      publisher: { "@id": `${BASE}/#person` },
    },
  ],
};


interface HomeProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const resolvedParams = await searchParams;

  // Legacy testing hook: /?cmd=about now lives on /terminal?cmd=about
  if (typeof resolvedParams?.cmd === "string" && resolvedParams.cmd) {
    redirect(`/terminal?cmd=${encodeURIComponent(resolvedParams.cmd)}`);
  }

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Topbar />
      <Overview data={portfolioData} stats={stats} live={live} />
    </>
  );
}
