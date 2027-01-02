/* ─────────────────────────────────────────────────────
   proofs — measured numbers for /preuves: PyPI downloads
   (assets/downloads.json from the profile repo), latest
   release of Workless, PyPI versions of the two packages.
   ───────────────────────────────────────────────────── */

const DOWNLOADS_URL =
  "https://raw.githubusercontent.com/iruzen-dono/iruzen-dono/main/assets/downloads.json";

export interface Downloads {
  packages: Record<string, number>;
  total: number;
  updated: string;
}

/** Last known-good values, only if the generated file cannot be read. */
export const FALLBACK_DOWNLOADS: Downloads = {
  packages: { "hermes-project-oracle": 385, "hermes-memory-vault": 159 },
  total: 544,
  updated: "2027-01-01T12:48:45+00:00",
};

export async function getDownloads(): Promise<{ d: Downloads; live: boolean }> {
  try {
    const res = await fetch(DOWNLOADS_URL, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(String(res.status));
    const d = (await res.json()) as Downloads;
    if (!d || !d.packages || typeof d.total !== "number") throw new Error("shape");
    return { d, live: true };
  } catch {
    return { d: FALLBACK_DOWNLOADS, live: false };
  }
}

export async function getPypiVersion(pkg: string): Promise<string | null> {
  try {
    const res = await fetch(`https://pypi.org/pypi/${pkg}/json`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { info?: { version?: string } };
    return j.info?.version ?? null;
  } catch {
    return null;
  }
}
