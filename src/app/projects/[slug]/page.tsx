/* ─────────────────────────────────────────────────────
   /projects/[slug] — case studies (FR).
   Data: src/lib/studies.ts · chrome & view: StudyView.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import StudyView, { studyMetadata, studyPaths } from "@/components/StudyView";

export function generateStaticParams() {
  return studyPaths("fr");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return studyMetadata(slug, "fr");
}

export default async function ProjectStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StudyView slug={slug} lang="fr" />;
}
