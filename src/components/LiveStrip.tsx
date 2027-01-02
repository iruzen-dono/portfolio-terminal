"use client";

/* ─────────────────────────────────────────────────────
   LiveStrip — la ligne « en direct » sous le hero :
   heure de Lomé (UTC+0) à la minute, dernière release
   Workless et dernier push, avec un « il y a … » qui
   se recalcule toutes les 30 s. Les dates viennent du
   serveur (ISR 1 h) ; le serveur et le client ne
   peignent jamais l'heure en même temps (now = null au
   premier rendu → « --:-- »), donc pas de mismatch.
   ───────────────────────────────────────────────────── */

import { useEffect, useState } from "react";
import FlipClock from "./FlipClock";

export interface LiveInfo {
  lastPush: { repo: string; at: string } | null;
  release: { tag: string; url: string; at: string } | null;
}

function relative(ms: number, en: boolean): string {
  const min = Math.floor(ms / 60000);
  if (min < 1) return en ? "just now" : "à l'instant";
  if (min < 60) return en ? `${min} min ago` : `il y a ${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return en ? `${h} h ago` : `il y a ${h} h`;
  return en ? `${Math.floor(h / 24)} d ago` : `il y a ${Math.floor(h / 24)} j`;
}

export default function LiveStrip({
  lastPush,
  release,
  lang = "fr",
}: LiveInfo & { lang?: "fr" | "en" }) {
  const en = lang === "en";
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const time =
    now === null
      ? null
      : new Intl.DateTimeFormat(en ? "en-GB" : "fr-FR", {
          timeZone: "Africa/Lome",
          hour: "2-digit",
          minute: "2-digit",
        }).format(now);

  const rel = (iso: string) => (now === null ? "" : relative(now - new Date(iso).getTime(), en));

  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[11px] leading-none text-zinc-400">
      <span className="inline-flex items-center gap-1.5 text-zinc-200">
        <span
          aria-hidden="true"
          className="block h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-200 motion-reduce:animate-none"
        />
        {en ? "Live" : "En direct"}
      </span>
      <span aria-hidden="true" className="text-zinc-600">
        ·
      </span>
      <span className="inline-flex items-center gap-1.5">
        Lomé <FlipClock value={time ?? "--:--"} />
      </span>
      {release ? (
        <>
          <span aria-hidden="true" className="text-zinc-600">
            ·
          </span>
          <a
            href={release.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
          >
            {release.tag}
          </a>
          {now !== null && <span>{rel(release.at)}</span>}
        </>
      ) : null}
      {lastPush ? (
        <>
          <span aria-hidden="true" className="text-zinc-600">
            ·
          </span>
          <span>
            {en ? "last push" : "dernier push"} <span className="text-zinc-300">{lastPush.repo}</span>
            {now !== null ? ` ${rel(lastPush.at)}` : ""}
          </span>
        </>
      ) : null}
    </p>
  );
}
