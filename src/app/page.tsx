/* ─────────────────────────────────────────────────────
   page.tsx — Server component for the profile overview.
   Fetches GitHub data + open-source stats at build time
   (ISR every hour) and renders the structured profile.
   Old deep links (?cmd=…) are forwarded to /terminal.
   ───────────────────────────────────────────────────── */

import { redirect } from "next/navigation";
import { fetchGitHubData } from "@/lib/github";
import { mergeGitHubData } from "@/lib/mergeGitHubData";
import { getOssStats } from "@/lib/ossStats";
import Topbar from "@/components/Topbar";
import Overview from "@/components/Overview";

export const revalidate = 3600; // ISR: rebuild every 1 hour

interface HomeProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const resolvedParams = await searchParams;

  // Legacy testing hook: /?cmd=about now lives on /terminal?cmd=about
  if (typeof resolvedParams?.cmd === "string" && resolvedParams.cmd) {
    redirect(`/terminal?cmd=${encodeURIComponent(resolvedParams.cmd)}`);
  }

  const [ghData, { stats }] = await Promise.all([fetchGitHubData(), getOssStats()]);
  const portfolioData = mergeGitHubData(ghData);

  return (
    <>
      <Topbar />
      <Overview data={portfolioData} stats={stats} />
    </>
  );
}
