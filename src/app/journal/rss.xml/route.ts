/* ─────────────────────────────────────────────────────
   /journal/rss.xml — the public log as RSS 2.0.
   Built from JOURNAL; absolute links; one item per entry,
   enclosure = the entry's OG image (/journal/og/<slug>).
   ───────────────────────────────────────────────────── */

import { JOURNAL, journalSlug, type JournalEntry } from "@/lib/journal";

const BASE = "https://portfolio-terminal-lake.vercel.app";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function abs(href: string): string {
  return /^https?:\/\//.test(href) ? href : `${BASE}${href}`;
}

function item(e: JournalEntry): string {
  const link = e.href ? abs(e.href) : `${BASE}/journal`;
  const img = `${BASE}/journal/og/${journalSlug(e)}`;
  return [
    "    <item>",
    `      <title>${esc(e.title)}</title>`,
    `      <link>${esc(link)}</link>`,
    `      <guid isPermaLink="false">journal:${esc(journalSlug(e))}</guid>`,
    `      <pubDate>${new Date(`${e.date}T12:00:00Z`).toUTCString()}</pubDate>`,
    `      <category>${esc(e.kind)}</category>`,
    e.body ? `      <description>${esc(e.body)}</description>` : null,
    `      <enclosure url="${esc(img)}" type="image/png" length="0" />`,
    "    </item>",
  ]
    .filter(Boolean)
    .join("\n");
}

export const dynamic = "force-static";

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Journal — Jules Zhou</title>
    <link>${BASE}/journal</link>
    <atom:link href="${BASE}/journal/rss.xml" rel="self" type="application/rss+xml" />
    <description>Releases de Workless, refontes du site, études de cas — le log public du portfolio.</description>
    <language>fr</language>
    <lastBuildDate>${new Date(`${JOURNAL[0].date}T12:00:00Z`).toUTCString()}</lastBuildDate>
${JOURNAL.map(item).join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
