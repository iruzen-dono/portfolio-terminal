import type { MetadataRoute } from "next";
import { STUDY_SLUGS } from "@/lib/studies";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/profil`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/profil/en`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/terminal`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/en/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${BASE}/preuves`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/en/proofs`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
  const studies: MetadataRoute.Sitemap = STUDY_SLUGS.flatMap((slug) => [
    { url: `${BASE}/projects/${slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/en/projects/${slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ]);
  return [...fixed, ...studies];
}
