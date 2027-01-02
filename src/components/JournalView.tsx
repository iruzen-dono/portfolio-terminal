/* ─────────────────────────────────────────────────────
   JournalView — the public log, FR (/journal) or EN
   (/en/journal). Same layout, same entries order.
   ───────────────────────────────────────────────────── */

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Topbar from "@/components/Topbar";
import { JOURNAL, JOURNAL_KIND_LABEL } from "@/lib/journal";
import { JOURNAL_EN } from "@/lib/journal-en";
import type { Lang } from "@/lib/lang";

const DATE_FMT: Record<Lang, Intl.DateTimeFormat> = {
  fr: new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
  en: new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
};

export default function JournalView({ lang }: { lang: Lang }) {
  const en = lang === "en";
  const entries = en ? JOURNAL_EN : JOURNAL;
  const homeHref = en ? "/en" : "/";
  const dateFmt = DATE_FMT[lang];
  return (
    <>
      <Topbar lang={lang} />
      <main
        id="contenu"
        tabIndex={-1}
        lang={lang}
        className="relative bg-[#09090b] outline-none"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden"
        >
          <div className="bg-grid absolute inset-x-0 top-0 h-[420px] opacity-70" />
          <div className="bg-hero-glow absolute inset-x-0 top-0 h-[320px]" />
        </div>

        <div className="relative mx-auto w-full max-w-[760px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
          <Link
            href={homeHref}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            {en ? "Overview" : "Vue d'ensemble"}
          </Link>

          <header className="pt-8 sm:pt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              Journal
            </p>
            <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
              {en ? "What's new" : "Ce qui bouge"}
            </h1>
            <p className="mt-4 max-w-[580px] text-[15px] leading-relaxed text-zinc-300">
              {en
                ? `Workless releases, site rebuilds, case studies — ${entries.length} entries, the dates are the commits'.`
                : `Releases de Workless, refontes du site, études de cas — ${entries.length} entrées, les dates sont celles des commits.`}
            </p>
          </header>

          <ol className="mt-10 border-t border-white/[0.08]">
            {entries.map((e) => (
              <li
                key={`${e.date}-${e.title}`}
                id={undefined}
                className="grid grid-cols-[84px_minmax(0,1fr)] gap-x-5 gap-y-1.5 border-b border-white/[0.08] py-5 sm:grid-cols-[120px_minmax(0,1fr)]"
              >
                <time
                  dateTime={e.date}
                  className="pt-0.5 font-mono text-[11px] tabular-nums leading-none text-zinc-400"
                >
                  {dateFmt.format(new Date(`${e.date}T00:00:00Z`))}
                </time>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                      {JOURNAL_KIND_LABEL[e.kind]}
                    </span>
                    <span className="text-[14.5px] font-medium leading-snug text-zinc-50">
                      {e.title}
                    </span>
                  </p>
                  {e.body && (
                    <p className="mt-1.5 max-w-[560px] text-[13px] leading-relaxed text-zinc-400">
                      {e.body}
                    </p>
                  )}
                  {e.href &&
                    (e.external ? (
                      <a
                        href={e.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-2 inline-flex items-center gap-1 text-[12.5px] text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                      >
                        {en ? "Open" : "Voir"}
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.5}
                          className="text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ) : (
                      <Link
                        href={e.href}
                        className="group mt-2 inline-flex items-center gap-1 text-[12.5px] text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                      >
                        {en ? "Open" : "Voir"}
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.5}
                          className="text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    ))}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[12px] text-zinc-400">
            <span>Journal — Jules Zhou</span>
            <Link href={homeHref} className="transition-colors hover:text-zinc-200">
              {en ? "Overview ↑" : "Vue d'ensemble ↑"}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
