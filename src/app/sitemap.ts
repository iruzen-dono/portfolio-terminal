import type { MetadataRoute } from "next";
import { STUDY_SLUGS } from "@/lib/studies";

const BASE = "https://portfolio-terminal-lake.vercel.app";

function pair(fr: string, en: string) {
  return { languages: { fr: `${BASE}${fr}`, en: `${BASE}${en}` } };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1, alternates: pair("/", "/en") },
    { url: `${BASE}/en`, lastModified: now, changeFrequency: "monthly", priority: 0.9, alternates: pair("/", "/en") },
    { url: `${BASE}/profil`, lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: pair("/profil", "/profil/en") },
    { url: `${BASE}/profil/en`, lastModified: now, changeFrequency: "monthly", priority: 0.6, alternates: pair("/profil", "/profil/en") },
    { url: `${BASE}/terminal`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.6, alternates: pair("/journal", "/en/journal") },
    { url: `${BASE}/en/journal`, lastModified: now, changeFrequency: "weekly", priority: 0.5, alternates: pair("/journal", "/en/journal") },
    { url: `${BASE}/preuves`, lastModified: now, changeFrequency: "monthly", priority: 0.6, alternates: pair("/preuves", "/en/proofs") },
    { url: `${BASE}/en/proofs`, lastModified: now, changeFrequency: "monthly", priority: 0.5, alternates: pair("/preuves", "/en/proofs") },
    { url: `${BASE}/craft`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
  const studies: MetadataRoute.Sitemap = STUDY_SLUGS.flatMap((slug) => [
    {
      url: `${BASE}/projects/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: pair(`/projects/${slug}`, `/en/projects/${slug}`),
    },
    {
      url: `${BASE}/en/projects/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: pair(`/projects/${slug}`, `/en/projects/${slug}`),
    },
  ]);
  return [...fixed, ...studies];
}
