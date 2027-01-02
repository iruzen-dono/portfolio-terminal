/* ─────────────────────────────────────────────────────
   /en/projects/[slug] — English case studies.
   Data: src/lib/studies-en.ts · view: StudyView(lang="en").
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import StudyView, { studyMetadata, studyPaths } from "@/components/StudyView";

export function generateStaticParams() {
  return studyPaths("en");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return studyMetadata(slug, "en");
}

export default async function ProjectStudyPageEn({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <StudyView slug={slug} lang="en" />;
}
