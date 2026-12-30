import type { MetadataRoute } from "next";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/profil`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/profil/en`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/terminal`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/projects/workless`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/projects/xearn`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/projects/deckhand`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/projects/project-oracle`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
