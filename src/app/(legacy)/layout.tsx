import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "../globals.css";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Jules Zhou | Full-Stack & AI Agent Tooling",
  description:
    "Développeur full-stack et ingénieur en outils d'agents IA. Applications web en React, Next.js et NestJS, et outils open source publiés sur PyPI — project-oracle, hermes-memory-vault.",
  keywords: [
    "portfolio", "développeur", "full-stack", "react", "nextjs",
    "typescript", "python", "nestjs", "kotlin", "java",
    "ai agents", "llm tooling", "mcp", "pypi", "open source",
    "togo", "lome", "jules zhou", "developer", "terminal",
  ],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Jules Zhou | Full-Stack & AI Agent Tooling",
    description:
      "Développeur full-stack et ingénieur en outils d'agents IA. React, Next.js, NestJS, Python, et des outils open-source sur PyPI.",
    type: "website",
    locale: "fr_FR",
    siteName: "Jules Zhou",
    url: "https://portfolio-terminal-lake.vercel.app/terminal",
    images: [
      {
        url: "/og.png",
        width: 1280,
        height: 640,
        alt: "Jules Zhou — Développeur Full-Stack & Ingénieur Outils IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jules Zhou | Full-Stack & AI Agent Tooling",
    description:
      "Développeur full-stack et ingénieur en outils d'agents IA. Portfolio interactif style terminal.",
    creator: "@iruzen_dono",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function LegacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${jetbrains.variable} font-mono antialiased`}
      style={{ fontFamily: "var(--font-mono)" }}
    >
      {children}
    </div>
  );
}
