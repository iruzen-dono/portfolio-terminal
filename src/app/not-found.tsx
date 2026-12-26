/* ─────────────────────────────────────────────────────
   404 — monochrome zinc, same language as the rest.
   ───────────────────────────────────────────────────── */

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Topbar from "@/components/Topbar";

export const metadata = {
  title: "404 — Page introuvable · Jules Zhou",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Topbar />
      <main id="contenu" tabIndex={-1} className="relative flex min-h-[calc(100vh-52px)] items-center justify-center overflow-hidden px-5 py-16 outline-none">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
          <div className="bg-grid absolute inset-x-0 top-0 h-[520px] opacity-70" />
          <div className="bg-hero-glow absolute inset-x-0 top-0 h-[420px]" />
        </div>

        <div className="relative w-full max-w-[580px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
            erreur 404 — page introuvable
          </p>

          <p className="mt-6 font-mono text-[clamp(78px,18vw,150px)] font-semibold leading-[0.82] tracking-[-0.06em] text-zinc-50">
            404
          </p>

          <div className="mt-7 border-t border-white/[0.08] pt-5 font-mono text-[13px] leading-relaxed">
            <p className="text-zinc-300">
              <span className="text-zinc-400">$</span> jules@portfolio{" "}
              <span className="text-zinc-400">—</span> open /cette-page
            </p>
            <p className="mt-1 text-zinc-400">open: no such file or directory</p>
          </div>

          <p className="mt-5 max-w-[440px] text-[14px] leading-relaxed text-zinc-400">
            L&apos;adresse demandée n&apos;existe pas — ou plus. Reprends par la vue
            d&apos;ensemble, ou passe par le terminal.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-zinc-50 px-4 text-[12.5px] font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <ArrowLeft size={13} strokeWidth={1.75} />
              Vue d&apos;ensemble
            </Link>
            <Link
              href="/terminal"
              className="group inline-flex h-9 items-center gap-1 rounded-full border border-white/[0.14] px-4 text-[12.5px] text-zinc-200 transition-colors hover:border-white/[0.3] hover:text-white"
            >
              Terminal
              <ArrowUpRight
                size={13}
                strokeWidth={1.5}
                className="text-zinc-500 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/profil"
              className="inline-flex h-9 items-center rounded-full px-3 text-[12.5px] text-zinc-400 transition-colors hover:text-zinc-100"
            >
              Profil
            </Link>
          </div>

          <p className="mt-10 font-mono text-[11px] text-zinc-400">
            code 404 · <span className="text-zinc-300">portfolio-terminal</span>
          </p>
        </div>
      </main>
    </>
  );
}
