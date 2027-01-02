/* ─────────────────────────────────────────────────────
   StudyView — shared case-study page (FR at /projects/[slug],
   EN at /en/projects/[slug]). Text comes from studies.ts /
   studies-en.ts, chrome from STUDY_CHROME.
   ───────────────────────────────────────────────────── */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Topbar from "@/components/Topbar";
import Reveal from "@/components/Reveal";
import DemoScrub from "@/components/DemoScrub";
import { ShinyText } from "@/components/ShinyText";
import {
  CoverFrame,
  DemoFrame,
  NameBand,
  NextStudy,
  PointList,
  SectionLabel,
  StackChips,
  StatGrid,
  StudyBackdrop,
  StudyProgress,
} from "@/components/StudyMotion";
import { STUDIES, type Study } from "@/lib/studies";
import { STUDIES_EN } from "@/lib/studies-en";
import { STUDY_CHROME, type Lang } from "@/lib/lang";

const BASE = "https://portfolio-terminal-lake.vercel.app";

export function studiesFor(lang: Lang): Record<string, Study> {
  return lang === "en" ? STUDIES_EN : STUDIES;
}

export function studyPaths(lang: Lang) {
  return Object.keys(studiesFor(lang)).map((slug) => ({ slug }));
}

export function studyMetadata(slug: string, lang: Lang): Metadata {
  const studies = studiesFor(lang);
  const c = STUDY_CHROME[lang];
  const study = studies[slug];
  if (!study) return { title: lang === "en" ? "Project — Jules Zhou" : "Projet — Jules Zhou" };
  const frUrl = `${BASE}/projects/${study.slug}`;
  const enUrl = `${BASE}/en/projects/${study.slug}`;
  const url = lang === "en" ? enUrl : frUrl;
  const description = study.intro.slice(0, 158);
  const title = `${study.name} — ${c.metaSuffix} · Jules Zhou`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: { fr: frUrl, en: enUrl } },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      locale: c.ogLocale,
      siteName: "Jules Zhou",
      images: [{ url: study.image, width: 1280, height: 640, alt: study.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@iruzendono",
      images: [study.image],
    },
  };
}

export default function StudyView({ slug, lang }: { slug: string; lang: Lang }) {
  const studies = studiesFor(lang);
  const c = STUDY_CHROME[lang];
  const study = studies[slug];
  if (!study) notFound();

  const slugs = Object.keys(studies);
  const next = studies[slugs[(slugs.indexOf(slug) + 1) % slugs.length]];
  const url = lang === "en" ? `${BASE}/en/projects/${study.slug}` : `${BASE}/projects/${study.slug}`;
  const repo = study.links.find((l) => l.href.includes("github.com"));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: study.name,
    description: study.intro,
    url,
    inLanguage: c.htmlLang,
    codeRepository: repo ? repo.href : undefined,
    programmingLanguage: study.stack,
    keywords: study.stack.join(", "),
    author: { "@type": "Person", name: "Jules Zhou", url: BASE },
  };
  const overviewHref = lang === "en" ? "/en" : "/";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Topbar lang={lang} />
      <main id="contenu" tabIndex={-1} className="print-reset relative bg-[#09090b] outline-none">
        <StudyBackdrop />
        <StudyProgress />
        <div className="relative mx-auto w-full max-w-[880px] px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          <Link
            href={overviewHref}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            {c.back}
          </Link>

          <header className="pt-8 sm:pt-10">
            {study.featured && (
              <Reveal mount delay={0.02} y={6}>
                <p className="mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-300">
                    <span aria-hidden="true" className="inline-block h-1 w-1 rounded-full bg-zinc-50" />
                    {c.featured}
                  </span>
                </p>
              </Reveal>
            )}
            <Reveal mount delay={0.04} y={8}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]">
                <ShinyText duration={3.4} repeatDelay={1.4} spread={2.2}>
                  {study.kicker}
                </ShinyText>
              </p>
            </Reveal>
            <ViewTransition name={`study-title-${study.slug}${lang === "en" ? "-en" : ""}`}>
              <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
                {study.name}
              </h1>
            </ViewTransition>
            <Reveal mount delay={0.22} y={10}>
              <p className="mt-4 max-w-[660px] text-[15px] leading-relaxed text-zinc-300">
                {study.intro}
              </p>
            </Reveal>
            <Reveal mount delay={0.3} y={10}>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                {study.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[13px] text-zinc-200 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      className="text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </header>

          <CoverFrame
            src={study.image}
            alt={study.imageAlt}
            width={study.imageWidth}
            height={study.imageHeight}
          />

          <StatGrid stats={study.stats} />

          {study.demo &&
            (study.demo.steps ? (
              <DemoScrub
                src={study.demo.src}
                alt={study.demo.alt}
                caption={study.demo.caption}
                width={study.demo.width}
                height={study.demo.height}
                steps={study.demo.steps}
              />
            ) : (
              <section aria-labelledby="demo-titre" className="mt-14">
                <SectionLabel id="demo-titre">{c.inMotion}</SectionLabel>
                <DemoFrame
                  src={study.demo.src}
                  alt={study.demo.alt}
                  caption={study.demo.caption}
                  width={study.demo.width}
                  height={study.demo.height}
                />
              </section>
            ))}

          <section aria-labelledby="inside-titre" className="mt-14">
            <SectionLabel id="inside-titre">{c.inside}</SectionLabel>
            <PointList points={study.points} />
          </section>

          <section aria-labelledby="stack-titre" className="mt-14">
            <SectionLabel id="stack-titre">{c.stack}</SectionLabel>
            <StackChips items={study.stack} />
          </section>

          <NextStudy slug={next.slug} name={next.name} kicker={next.kicker} label={c.next} lang={lang} />

          <NameBand name={study.name} />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[12px] text-zinc-400">
            <span>
              {c.caseStudy} — {study.name}
            </span>
            <Link href={overviewHref} className="transition-colors hover:text-zinc-200">
              {c.overviewUp}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
