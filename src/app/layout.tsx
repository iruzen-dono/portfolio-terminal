import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import IntroCurtain from "@/components/IntroCurtain";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-terminal-lake.vercel.app"),
  title: "Jules Zhou | Full-Stack & AI Agent Tooling",
  description:
    "Développeur full-stack et ingénieur en outils d'agents IA — Lomé, Togo. Vue structurée du profil, projets open source et terminal interactif.",
  keywords: [
    "portfolio", "développeur", "full-stack", "react", "nextjs",
    "workless", "workflow engine", "laravel",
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
    url: "https://portfolio-terminal-lake.vercel.app",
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
      "Développeur full-stack et ingénieur en outils d'agents IA. Profil structuré et terminal interactif.",
    creator: "@iruzendono",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://portfolio-terminal-lake.vercel.app",
    languages: {
      fr: "https://portfolio-terminal-lake.vercel.app",
      en: "https://portfolio-terminal-lake.vercel.app/en",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="font-sans antialiased">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <IntroCurtain />
        <noscript
          // No JS → the curtain would never leave: hide it (same for reduced motion, in CSS).
          dangerouslySetInnerHTML={{ __html: "<style>.intro-curtain{display:none!important}</style>" }}
        />
        {children}
      </body>
    </html>
  );
}
