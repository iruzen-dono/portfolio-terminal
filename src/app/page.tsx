import type { Metadata, Viewport } from "next";
import { getOssStats } from "@/lib/ossStats";
import { renderHomePage } from "@/lib/homePage";
import KitScripts from "@/components/KitScripts";

export const revalidate = 3600;

export const viewport: Viewport = {
  themeColor: "#dfdedb",
};

export const metadata: Metadata = {
  title: "Jules Zhou — développeur d'outils pour agents IA",
  description:
    "Portfolio de Jules Zhou, développeur à Lomé : Project Oracle, memory-vault, Workless et Deckhand, des outils open source pour agents de code. Six projets publics, contributions mesurées chaque jour, CV téléchargeable.",
  keywords: [
    "Jules Zhou", "portfolio", "développeur", "Lomé", "Togo", "Python", "TypeScript",
    "agents IA", "outils pour agents", "Project Oracle", "memory-vault", "Workless",
    "Deckhand", "open source", "PyPI",
  ],
  alternates: { canonical: "https://portfolio-terminal-lake.vercel.app/" },
  openGraph: {
    title: "Jules Zhou — développeur d'outils pour agents IA",
    description:
      "Six projets publics pour agents de code : Project Oracle, memory-vault, Workless, Deckhand. Contributions open source mesurées chaque jour.",
    type: "website",
    locale: "fr_FR",
    siteName: "Jules Zhou",
    url: "https://portfolio-terminal-lake.vercel.app/",
    images: [
      {
        url: "/og.png",
        width: 1280,
        height: 640,
        alt: "Jules Zhou — développeur d'outils pour agents IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jules Zhou — développeur d'outils pour agents IA",
    description:
      "Six projets publics pour agents de code : Project Oracle, memory-vault, Workless, Deckhand.",
    creator: "@iruzen_dono",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

const KIT_CSS = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/pipeline-board/fragment.css",
  "/assets/ui/terminal-run/fragment.css",
  "/assets/ui/code/fragment.css",
  "/assets/ui/window/fragment.css",
  "/assets/ui/stat/fragment.css",
  "/assets/ui/chat/fragment.css",
  "/assets/ui/diff-review/fragment.css",
  "/assets/ui/doc/fragment.css",
  "/assets/layout/demo.css",
  "/assets/home.css",
];

export default async function Home() {
  const { stats } = await getOssStats();
  const html = renderHomePage(stats);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400..700&family=IBM+Plex+Mono:wght@400;500&display=swap"
        rel="stylesheet"
        precedence="font"
      />
      {KIT_CSS.map((href, i) => (
        <link
          key={href}
          rel="stylesheet"
          href={href}
          precedence={`kit-${String(i).padStart(2, "0")}`}
        />
      ))}
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
      <KitScripts
        srcs={["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"]}
      />
    </>
  );
}
