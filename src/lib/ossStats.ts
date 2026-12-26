/* ─────────────────────────────────────────────────────
   oss-stats — the open-source numbers, read from the
   JSON the profile README already generates every day.

   One computation, three surfaces: the README block, this
   site and the CV. Before this, /profil was hand-edited and
   drifted by a dozen PRs within a week.
   ───────────────────────────────────────────────────── */

const STATS_URL =
  "https://raw.githubusercontent.com/iruzen-dono/iruzen-dono/main/assets/stats.json";

export interface OssStats {
  generated_at: string;
  username: string;
  prs: {
    all: number;
    merged: number;
    external: number;
    external_merged: number;
    external_open: number;
    external_repos: number;
    merged_external_repos: number;
  };
  merged_by_repo: Record<string, number>;
  queue_by_repo: Record<string, number>;
  profile: {
    followers: number;
    repos: number;
    stars: number;
    contributions: number;
  };
}

/** Last known-good values. Only used if the generated file cannot be read. */
export const FALLBACK_STATS: OssStats = {
  generated_at: "2026-12-24T11:28:36Z",
  username: "iruzen-dono",
  prs: {
    all: 211,
    merged: 125,
    external: 119,
    external_merged: 40,
    external_open: 23,
    external_repos: 41,
    merged_external_repos: 12,
  },
  merged_by_repo: {
    "GoDiao/dreamcoder": 17,
    "abundantbeing/hermes-browser-extension": 7,
    "neomjs/neo": 7,
    "mrdoob/three.js": 1,
    "NVIDIA/auto-ontology": 1,
    "docling-project/docling": 1,
    "keisary/KeycePass": 1,
    "medusajs/medusa": 1,
    "meta/prophet": 1,
    "neomjs/neo-agent-brain": 1,
    "neomjs/neo-agent-institution": 1,
    "tt-a1i/archify": 1,
  },
  queue_by_repo: {
    "GoDiao/dreamcoder": 4,
    "Dokploy/dokploy": 2,
    "NousResearch/hermes-agent": 2,
    "aio-libs/aiohttp": 2,
    "github/spec-kit": 2,
    "jellyfin/jellyfin": 2,
    "langflow-ai/langflow": 2,
    "agno-agi/agno": 1,
    "appwrite/appwrite": 1,
    "clash-verge-rev/clash-verge-rev": 1,
    "excalidraw/excalidraw": 1,
    "hoppscotch/hoppscotch": 1,
    "langgenius/dify": 1,
    "mealie-recipes/mealie": 1,
  },
  profile: { followers: 12, repos: 12, stars: 13, contributions: 1212 },
};

/** Mirrors DISPLAY_NAME in the README generator so both surfaces read alike. */
const DISPLAY_NAME: Record<string, string> = {
  "GoDiao/dreamcoder": "dreamcoder",
  "abundantbeing/hermes-browser-extension": "hermes-browser-extension",
  "neomjs/neo": "neo.mjs",
  "neomjs/neo-agent-brain": "neo.mjs (agent-brain)",
  "neomjs/neo-agent-institution": "neo.mjs (institution)",
  "docling-project/docling": "docling",
  "medusajs/medusa": "Medusa",
  "meta/prophet": "Meta Prophet",
  "keisary/KeycePass": "KeycePass",
  "agno-agi/agno": "agno",
  "aio-libs/aiohttp": "aiohttp",
  "lingdojo/kana-dojo": "kana-dojo",
  "NVIDIA/auto-ontology": "NVIDIA/auto-ontology",
};

export function repoName(full: string): string {
  return DISPLAY_NAME[full] ?? full.split("/").pop() ?? full;
}

/** "dreamcoder 8 · hermes-browser-extension 7 · neo.mjs 5 · …" */
export function byRepoLine(counts: Record<string, number>): string {
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([full, n]) => `${repoName(full)} ${n}`)
    .join(" · ");
}

/** "dreamcoder, hermes-browser-extension, neo.mjs" — for prose, not the tally. */
export function topRepoNames(counts: Record<string, number>, n = 3): string[] {
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
    .map(([full]) => repoName(full));
}

export function measuredOn(iso: string, locale = "fr-FR"): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function getOssStats(): Promise<{ stats: OssStats; live: boolean }> {
  try {
    const res = await fetch(STATS_URL, {
      headers: { "User-Agent": "portfolio-terminal" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as OssStats;
    // A zeroed file means the collector ran during an API outage — keep the fallback.
    if (!data?.prs?.external || !data?.prs?.external_merged) {
      throw new Error("empty counters");
    }
    return { stats: data, live: true };
  } catch (err) {
    console.warn("[oss-stats] falling back to last known values:", err);
    return { stats: FALLBACK_STATS, live: false };
  }
}
