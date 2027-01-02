"use client";

/* ─────────────────────────────────────────────────────
   FlipClock — a split-flap (Vestaboard) clock, monochrome.
   Each digit is a tile; when the digit changes the new one
   flips down into place (CSS keyframes, reduced-motion safe).
   Used by the LiveStrip and the /craft lab.
   ───────────────────────────────────────────────────── */

import { memo } from "react";

function Digit({ d }: { d: string }) {
  if (d === ":" || d === " ") {
    return (
      <span aria-hidden="true" className="px-[1px] font-mono text-zinc-500">
        {d}
      </span>
    );
  }
  return (
    <span className="flap-digit font-mono" aria-hidden="true">
      <span key={d}>{d}</span>
    </span>
  );
}

function FlipClockInner({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-[3px] align-middle" role="img" aria-label={value}>
      <span className="sr-only">{value}</span>
      {value.split("").map((c, i) => (
        <Digit key={i} d={c} />
      ))}
    </span>
  );
}

const FlipClock = memo(FlipClockInner);
export default FlipClock;
