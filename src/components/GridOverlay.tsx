"use client";

/* ─────────────────────────────────────────────────────
   GridOverlay — the "plan" debug mode. Press G to toggle:
   12 columns of the 1080 container, the 8 px baseline grid,
   and the type / colour tokens, as a designer's spec sheet.
   ───────────────────────────────────────────────────── */

import { useEffect, useState } from "react";

export default function GridOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "g" || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      setOn((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!on) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(250,250,250,.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,250,250,.05) 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      />
      <div className="mx-auto h-full max-w-[1080px] px-4 sm:px-6">
        <div className="grid h-full grid-cols-12 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-x border-white/[0.10] bg-white/[0.02]" />
          ))}
        </div>
      </div>
      <div className="absolute left-4 top-16 max-w-[min(92vw,560px)] rounded border border-white/[0.14] bg-[#09090b]/95 px-3 py-2 font-mono text-[10px] leading-relaxed text-zinc-300">
        grid 12 col · gap 16 · container 1080 · padding 16/24 · baseline 8
        <br />
        type 11 · 13.5 · 15 · 22 · 34 · 112 · mono 10.5–13
        <br />
        --bg #09090b · --surface #111113 · --text #fafafa · --text-dim #8a8a93
      </div>
    </div>
  );
}
