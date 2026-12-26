/* ─────────────────────────────────────────────────────
   /terminal — the interactive terminal, one click away
   from the overview (navbar tab) or via ` / ⌘K.
   Same data pipeline as the overview (ISR every hour).
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import { fetchGitHubData } from "@/lib/github";
import { mergeGitHubData } from "@/lib/mergeGitHubData";
import TerminalView from "@/components/TerminalView";
import type { Lang } from "@/lib/i18n";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Terminal — Jules Zhou",
  description:
    "Terminal interactif du portfolio de Jules Zhou : commandes, projets, contributions open source, CV.",
  alternates: { canonical: "https://portfolio-terminal-lake.vercel.app/terminal" },
  openGraph: {
    title: "Terminal — Jules Zhou",
    description:
      "Terminal interactif du portfolio de Jules Zhou : commandes, projets, contributions open source, CV.",
    url: "https://portfolio-terminal-lake.vercel.app/terminal",
    type: "website",
    locale: "fr_FR",
    siteName: "Jules Zhou",
    images: [{ url: "/og-terminal.png", width: 1280, height: 640, alt: "Terminal — jules@portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terminal — Jules Zhou",
    description: "Terminal interactif du portfolio : commandes, projets, open source, CV.",
    creator: "@iruzendono",
    images: ["/og-terminal.png"],
  },
};

interface TerminalPageProps {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function TerminalPage({ searchParams }: TerminalPageProps) {
  const resolved = await searchParams;
  const ghData = await fetchGitHubData();
  const portfolioData = mergeGitHubData(ghData);

  const initialCmd = typeof resolved?.cmd === "string" ? resolved.cmd : undefined;
  const initialLang: Lang = resolved?.lang === "en" ? "en" : "fr";
  const initialTheme =
    typeof resolved?.theme === "string" && ["dark", "light", "terminal"].includes(resolved.theme)
      ? resolved.theme
      : "dark";

  return (
    <TerminalView
      portfolioData={portfolioData}
      initialCmd={initialCmd}
      initialLang={initialLang}
      initialTheme={initialTheme}
    />
  );
}
