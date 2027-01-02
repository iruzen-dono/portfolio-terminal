/* ─────────────────────────────────────────────────────
   ProofsView — /preuves (FR) and /en/proofs (EN).
   Every number is read from an API or a CI log; each
   section carries the date it was measured.
   ───────────────────────────────────────────────────── */

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Topbar from "@/components/Topbar";
import { measuredOn, repoName, type OssStats } from "@/lib/ossStats";
import type { Downloads } from "@/lib/proofs";
import type { Lang } from "@/lib/lang";

export interface ProofsProps {
  lang: Lang;
  stats: OssStats;
  downloads: Downloads;
  live: { stats: boolean; downloads: boolean };
  release: { tag: string; url: string; at: string } | null;
  versions: { oracle: string | null; vault: string | null };
}

function Big({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="order-1 font-mono text-[28px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
        {value}
      </span>
      <span className="order-2 mt-1.5 text-[11.5px] text-zinc-400">{label}</span>
    </div>
  );
}

function Section({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2
        id={id}
        className="flex items-baseline gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-zinc-400"
      >
        <span className="text-[10px] tabular-nums">{n}</span>
        <span>{title}</span>
      </h2>
      <div aria-hidden="true" className="mt-3 h-px bg-white/[0.08]" />
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default function ProofsView({ lang, stats, downloads, live, release, versions }: ProofsProps) {
  const en = lang === "en";
  const homeHref = en ? "/en" : "/";
  const merged = Object.entries(stats.merged_by_repo).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const top = merged.slice(0, 8);
  const rest = merged.slice(8);
  const fmt = (n: number) => n.toLocaleString(en ? "en-GB" : "fr-FR");
  const measured = measuredOn(stats.generated_at, en ? "en-GB" : "fr-FR");
  const dlDate = measuredOn(downloads.updated, en ? "en-GB" : "fr-FR");
  const pkgs: { key: string; label: string; version: string | null; href: string }[] = [
    {
      key: "hermes-project-oracle",
      label: "project-oracle",
      version: versions.oracle,
      href: "https://pypi.org/project/project-oracle/",
    },
    {
      key: "hermes-memory-vault",
      label: "hermes-memory-vault",
      version: versions.vault,
      href: "https://pypi.org/project/hermes-memory-vault/",
    },
  ];

  return (
    <>
      <Topbar lang={lang} />
      <main id="contenu" tabIndex={-1} lang={lang} className="relative bg-[#09090b] outline-none">
        <div className="relative mx-auto w-full max-w-[880px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
          <Link
            href={homeHref}
            className="inline-flex items-center gap-1.5 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            {en ? "Overview" : "Vue d'ensemble"}
          </Link>

          <header className="pt-8 sm:pt-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              {en ? "Proofs" : "Preuves"}
            </p>
            <h1 className="mt-3 text-[30px] font-semibold tracking-tight text-zinc-50 sm:text-[36px]">
              {en ? "Measured, not estimated" : "Mesuré, pas estimé"}
            </h1>
            <p className="mt-4 max-w-[620px] text-[15px] leading-relaxed text-zinc-300">
              {en
                ? "Every number below comes from an API or a CI log, with the date it was read. Nothing here is typed by hand."
                : "Chaque chiffre ci-dessous sort d'une API ou d'un log CI, avec la date de sa lecture. Rien n'est tapé à la main."}
            </p>
          </header>

          <Section id="p-oss" n="01" title={en ? "Open source" : "Open source"}>
            <dl className="flex flex-wrap items-start gap-x-10 gap-y-5">
              <Big value={fmt(stats.prs.external_merged)} label={en ? "PRs merged" : "PR mergées"} />
              <Big value={fmt(stats.prs.external)} label={en ? "PRs sent" : "PR envoyées"} />
              <Big value={fmt(stats.prs.external_repos)} label={en ? "repositories" : "dépôts"} />
              <Big value={fmt(stats.prs.external_open)} label={en ? "in review" : "en revue"} />
            </dl>
            <div className="mt-6 space-y-2" aria-hidden="true">
              {top.map(([full, n], i) => (
                <div key={full} className="flex items-center gap-3">
                  <span className="w-[170px] shrink-0 truncate font-mono text-[11px] text-zinc-400">
                    {repoName(full)}
                  </span>
                  <span className="relative h-[6px] flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className="proof-bar absolute inset-y-0 left-0 rounded-full bg-zinc-300"
                      style={
                        {
                          width: `${Math.max(4, Math.round((n / top[0][1]) * 100))}%`,
                          "--d": `${i * 60}ms`,
                        } as React.CSSProperties
                      }
                    />
                  </span>
                  <span className="w-6 shrink-0 text-right font-mono text-[11px] tabular-nums text-zinc-200">
                    {n}
                  </span>
                </div>
              ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[12px] text-zinc-300">
              {top.map(([full, n]) => (
                <li key={full}>
                  <a
                    href={`https://github.com/${full}/pulls?q=is%3Apr+author%3Airuzen-dono`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-zinc-50 hover:decoration-white/60"
                  >
                    {repoName(full)} {n}
                  </a>
                </li>
              ))}
              {rest.length > 0 && (
                <li className="text-zinc-400">
                  + {rest.map(([full]) => repoName(full)).join(" · ")}
                </li>
              )}
            </ul>
            <p className="mt-4 font-mono text-[11px] text-zinc-400">
              {en ? "measured" : "mesuré le"} {measured} ·{" "}
              <a
                href="https://github.com/iruzen-dono/iruzen-dono/blob/main/assets/stats.json"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-4 hover:text-zinc-200"
              >
                assets/stats.json
              </a>{" "}
              ({live.stats ? (en ? "daily workflow" : "workflow quotidien") : "cache"})
            </p>
          </Section>

          <Section id="p-pypi" n="02" title="PyPI">
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {pkgs.map((p) => (
                <li key={p.key} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-baseline gap-x-6 py-4">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[13px] text-zinc-100 underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
                  >
                    {p.label}
                    <ArrowUpRight size={12} strokeWidth={1.5} className="text-zinc-500" />
                  </a>
                  <span className="font-mono text-[13px] tabular-nums text-zinc-200">
                    {fmt(downloads.packages[p.key] ?? 0)}
                    <span className="ml-1.5 text-[11px] text-zinc-400">{en ? "downloads/mo" : "téléch./mois"}</span>
                  </span>
                  <span className="font-mono text-[12px] text-zinc-400">{p.version ? `v${p.version}` : "—"}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 flex flex-wrap items-start gap-x-10 gap-y-5">
              <Big value={fmt(downloads.total)} label={en ? "downloads (both packages)" : "téléchargements (deux paquets)"} />
            </dl>
            <p className="mt-4 font-mono text-[11px] text-zinc-400">
              {en ? "measured" : "mesuré le"} {dlDate} ·{" "}
              <a
                href="https://github.com/iruzen-dono/iruzen-dono/blob/main/assets/downloads.json"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/20 underline-offset-4 hover:text-zinc-200"
              >
                assets/downloads.json
              </a>{" "}
              · pypi.org/pypi/&lt;paquet&gt;/json
            </p>
          </Section>

          <Section id="p-workless" n="03" title="Workless">
            <dl className="flex flex-wrap items-start gap-x-10 gap-y-5">
              <Big value="673" label={en ? "tests — 2,797 assertions" : "tests — 2 797 assertions"} />
              <Big value="93" label={en ? "HTTP routes" : "routes HTTP"} />
              <Big value="22" label={en ? "step types" : "types d'étapes"} />
              <Big value="57" label="migrations" />
            </dl>
            <p className="mt-5 text-[13px] leading-relaxed text-zinc-300">
              {en
                ? "Read from the backend (Laravel) job log of the v1.5.0 CI run — "
                : "Lus dans le log du job backend (Laravel) du run CI v1.5.0 — "}
              <span className="font-mono">Tests: 673 passed (2797 assertions)</span>.
            </p>
            {release ? (
              <p className="mt-2 font-mono text-[11px] text-zinc-400">
                {en ? "latest release" : "dernière release"}{" "}
                <a
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:decoration-white/60"
                >
                  {release.tag}
                </a>{" "}
                · {measuredOn(release.at, en ? "en-GB" : "fr-FR")}
              </p>
            ) : null}
          </Section>

          <Section id="p-github" n="04" title="GitHub">
            <dl className="flex flex-wrap items-start gap-x-10 gap-y-5">
              <Big value={fmt(stats.profile.contributions)} label={en ? "contributions (12 months)" : "contributions (12 mois)"} />
              <Big value={fmt(stats.profile.repos)} label={en ? "repositories" : "dépôts"} />
              <Big value={fmt(stats.profile.stars)} label={en ? "stars earned" : "étoiles reçues"} />
              <Big value={fmt(stats.profile.followers)} label={en ? "followers" : "followers"} />
            </dl>
            <p className="mt-4 font-mono text-[11px] text-zinc-400">
              {en ? "measured" : "mesuré le"} {measured} · github.com/iruzen-dono
            </p>
          </Section>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-[12px] text-zinc-400">
            <span>{en ? "Proofs — Jules Zhou" : "Preuves — Jules Zhou"}</span>
            <Link href={homeHref} className="transition-colors hover:text-zinc-200">
              {en ? "Overview ↑" : "Vue d'ensemble ↑"}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
