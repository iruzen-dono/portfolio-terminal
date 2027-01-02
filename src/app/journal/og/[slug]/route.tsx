/* ─────────────────────────────────────────────────────
   /journal/og/[slug] — one 1200×630 OG card per journal entry
   (linked as <enclosure> in /journal/rss.xml). Static: the
   slugs are generated from JOURNAL + JOURNAL_EN at build.
   ───────────────────────────────────────────────────── */

import { ImageResponse } from "next/og";
import { JOURNAL, journalSlug } from "@/lib/journal";
import { JOURNAL_EN } from "@/lib/journal-en";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...JOURNAL, ...JOURNAL_EN].map((e) => ({ slug: journalSlug(e) }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const entry = [...JOURNAL, ...JOURNAL_EN].find((e) => journalSlug(e) === slug);
  if (!entry) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          color: "#fafafa",
          padding: "56px 64px",
          borderTop: "8px solid #fafafa",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a1a1aa",
          }}
        >
          Journal — {entry.kind}
        </div>
        <div style={{ display: "flex", fontSize: 58, fontWeight: 700, lineHeight: 1.12 }}>
          {entry.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#a1a1aa" }}>
          <span>{entry.date}</span>
          <span>Jules Zhou · portfolio-terminal</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
