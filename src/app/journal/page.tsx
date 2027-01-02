/* ─────────────────────────────────────────────────────
   /journal — le log public : releases Workless, refontes
   du site, contributions. Vue partagée : JournalView.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import JournalView from "@/components/JournalView";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export const metadata: Metadata = {
  title: "Journal — Jules Zhou",
  description:
    "Ce qui bouge : releases de Workless, refontes du site, études de cas — les dates sont celles des commits.",
  alternates: {
    canonical: `${BASE}/journal`,
    languages: { fr: `${BASE}/journal`, en: `${BASE}/en/journal` },
    types: { "application/rss+xml": `${BASE}/journal/rss.xml` },
  },
  openGraph: {
    title: "Journal — Jules Zhou",
    description:
      "Releases de Workless, refontes du site, études de cas — le log public du portfolio.",
    url: `${BASE}/journal`,
    type: "website",
    locale: "fr_FR",
    siteName: "Jules Zhou",
    images: [{ url: "/og.png", width: 1280, height: 640, alt: "Jules Zhou — Développeur Full-Stack & Ingénieur Outils IA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Journal — Jules Zhou",
    description: "Releases de Workless, refontes du site, études de cas.",
    creator: "@iruzendono",
    images: ["/og.png"],
  },
};

export default function JournalPage() {
  return <JournalView lang="fr" />;
}
