import type { Metadata } from "next";
import { COPY, type ProfilLang } from "./copy";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export function profilMetadata(lang: ProfilLang): Metadata {
  const c = COPY[lang];
  const url = lang === "fr" ? `${BASE}/profil` : `${BASE}/profil/en`;
  return {
    title: c.meta.title,
    description: c.meta.description,
    alternates: {
      canonical: url,
      languages: { fr: `${BASE}/profil`, en: `${BASE}/profil/en` },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title: c.meta.title,
      description: c.meta.ogDescription,
      url,
      type: "profile",
      locale: c.meta.locale,
      siteName: "Jules Zhou",
      images: [{ url: "/og-profil.png", width: 1280, height: 640, alt: "Jules Zhou — Profil / CV" }],
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.twitterTitle,
      description: c.meta.twitterDescription,
      creator: "@iruzendono",
      images: ["/og-profil.png"],
    },
  };
}
