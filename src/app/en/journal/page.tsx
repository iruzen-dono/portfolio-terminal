/* ─────────────────────────────────────────────────────
   /en/journal — the English journal mirror.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import JournalView from "@/components/JournalView";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export const metadata: Metadata = {
  title: "Journal — Jules Zhou",
  description:
    "What's new: Workless releases, site rebuilds, case studies — the dates are the commits'.",
  alternates: {
    canonical: `${BASE}/en/journal`,
    languages: { fr: `${BASE}/journal`, en: `${BASE}/en/journal` },
    types: { "application/rss+xml": `${BASE}/journal/rss.xml` },
  },
  openGraph: {
    title: "Journal — Jules Zhou",
    description: "Workless releases, site rebuilds, case studies — the portfolio's public log.",
    url: `${BASE}/en/journal`,
    type: "website",
    locale: "en_US",
    siteName: "Jules Zhou",
    images: [{ url: "/og.png", width: 1280, height: 640, alt: "Jules Zhou — Full-Stack Developer & AI Agent Tooling" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal — Jules Zhou",
    description: "Workless releases, site rebuilds, case studies.",
    creator: "@iruzendono",
    images: ["/og.png"],
  },
};

export default function JournalPageEn() {
  return <JournalView lang="en" />;
}
