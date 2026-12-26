"use client";

/* ─────────────────────────────────────────────────────
   DagPreview — the Workless workflow DAG, drawn on scroll.
   Connectors trace in first (motion pathLength), then the
   nodes, labels and step dots settle in. Static when the
   visitor prefers reduced motion.
   ───────────────────────────────────────────────────── */

import { motion } from "motion/react";
import { useCalmMotion } from "@/lib/useCalmMotion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CONNECTORS = [
  "M86 54 H118",
  "M216 54 H236 V24 H244",
  "M171 74 V104",
  "M216 132 H236 V106 H244",
];

/* arrowheads, placed where the original markerEnd pointed */
const ARROWS = [
  { d: "M0 0 L8 4 L0 8 z", t: "translate(110 50)" },
  { d: "M0 0 L8 4 L0 8 z", t: "translate(236 20)" },
  { d: "M0 0 L8 4 L0 8 z", t: "translate(175 96) rotate(90)" },
  { d: "M0 0 L8 4 L0 8 z", t: "translate(236 102)" },
];

const NODES = [
  { x: 2, y: 34, w: 84, h: 40 },
  { x: 126, y: 34, w: 90, h: 40 },
  { x: 252, y: 4, w: 86, h: 40 },
  { x: 126, y: 112, w: 90, h: 40 },
  { x: 252, y: 86, w: 86, h: 40 },
];

export default function DagPreview() {
  const reduce = useCalmMotion();

  const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

  return (
    <svg
      viewBox="0 0 340 190"
      className="h-auto w-full max-w-[340px]"
      role="img"
      aria-label="Schéma d'un workflow Workless : webhook vers transform, puis slack, http_request et condition"
    >
      {/* connectors — traced in one after another */}
      <g stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" fill="none">
        {CONNECTORS.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.55, delay: 0.15 + i * 0.16, ease: EASE }}
          />
        ))}
      </g>

      {/* arrowheads — pop in once their line is drawn */}
      <g fill="rgba(255,255,255,0.5)">
        {ARROWS.map((a, i) => (
          <motion.path
            key={a.t}
            d={a.d}
            transform={a.t}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.25, delay: 0.55 + i * 0.16 }}
          />
        ))}
      </g>

      {/* nodes */}
      <g fill="#151518" stroke="rgba(255,255,255,0.22)">
        {NODES.map((n, i) => (
          <motion.rect
            key={`${n.x}-${n.y}`}
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx="7"
            initial={reduce ? false : { opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.45, delay: 0.2 + i * 0.09, ease: EASE }}
          />
        ))}
      </g>

      {/* labels */}
      <g className="font-mono" fontSize="10.5" fill="#f4f4f5">
        {[
          { x: 12, y: 51, t: "webhook" },
          { x: 136, y: 51, t: "transform" },
          { x: 262, y: 29, t: "slack" },
          { x: 136, y: 129, t: "http_request" },
          { x: 262, y: 103, t: "condition" },
        ].map((l, i) => (
          <motion.text
            key={l.t}
            x={l.x}
            y={l.y}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.35, delay: 0.35 + i * 0.09 }}
          >
            {l.t}
          </motion.text>
        ))}
      </g>
      <g className="font-mono" fontSize="8.5" fill="#a1a1aa">
        {[
          { x: 12, y: 64, t: "trigger" },
          { x: 136, y: 64, t: "json_path" },
          { x: 262, y: 141, t: "200 OK" },
          { x: 262, y: 115, t: "status != 200" },
        ].map((l, i) => (
          <motion.text
            key={l.t}
            x={l.x}
            y={l.y}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ duration: 0.35, delay: 0.45 + i * 0.09 }}
          >
            {l.t}
          </motion.text>
        ))}
      </g>

      {/* step status dots */}
      <g>
        <motion.circle
          cx="76"
          cy="44"
          r="2.5"
          fill="rgba(255,255,255,0.65)"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.3, delay: 0.75 }}
        />
        <motion.circle
          cx="206"
          cy="44"
          r="2.5"
          fill="rgba(255,255,255,0.65)"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.3, delay: 0.85 }}
        />
        <motion.circle
          cx="328"
          cy="14"
          r="2.5"
          fill="rgba(255,255,255,0.28)"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.3, delay: 0.95 }}
        />
      </g>
    </svg>
  );
}
