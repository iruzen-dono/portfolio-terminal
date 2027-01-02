"use client";

/* ─────────────────────────────────────────────────────
   CraftLab — five small interaction experiments, the
   "design engineer" proof page: sliding tabs, split-flap
   clock, text scramble, odometer, copy → check.
   ───────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import FlipClock from "./FlipClock";
import CopyEmail from "./CopyEmail";

/* 1. Sliding pill between tabs (layout animation) */
const TABS = ["Index", "Études", "Contact"];
const TAB_NOTES = [
  "l'index des expériences — ce que fait ce labo",
  "les quatre études de cas : Workless, Deckhand, Project Oracle, Memory Vault",
  "le contact — sans formulaire, un e-mail et c'est tout",
];

function TabsDemo() {
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div className="relative inline-flex rounded-full border border-white/[0.08] bg-[#111113] p-[2px]">
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(i)}
            aria-pressed={tab === i}
            className={`relative z-10 h-8 rounded-full px-4 text-[12.5px] transition-colors ${
              tab === i ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {tab === i && (
              <motion.span
                layoutId="craft-tab-pill"
                className="absolute inset-0 -z-10 rounded-full bg-zinc-50"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            {t}
          </button>
        ))}
      </div>
      <p className="mt-3 font-mono text-[11px] leading-relaxed text-zinc-400">→ {TAB_NOTES[tab]}</p>
    </div>
  );
}

/* 2. Text scramble on hover / click */
const CHARS = "!<>-_\\/[]{}—=+*^?#";
const SCRAMBLE_TEXT = "JULES ZHOU";

function ScrambleDemo() {
  const [out, setOut] = useState(SCRAMBLE_TEXT);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const run = () => {
    let f = 0;
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      f++;
      const k = Math.ceil((f / 18) * SCRAMBLE_TEXT.length);
      setOut(
        SCRAMBLE_TEXT.split("")
          .map((c, i) => (c === " " ? " " : i < k ? c : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join("")
      );
      if (f >= 18) {
        if (timer.current) clearInterval(timer.current);
        setOut(SCRAMBLE_TEXT);
      }
    }, 32);
  };
  return (
    <button
      type="button"
      onMouseEnter={run}
      onClick={run}
      className="font-mono text-[22px] font-semibold tracking-[0.06em] text-zinc-100 transition-colors hover:text-white"
      aria-label={SCRAMBLE_TEXT}
    >
      {out}
    </button>
  );
}

/* 3. Odometer — a run id that counts up */
function OdometerDemo() {
  const [v, setV] = useState(0);
  const raf = useRef<number | null>(null);
  useEffect(() => () => { if (raf.current) cancelAnimationFrame(raf.current); }, []);
  const go = () => {
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      const e = 1 - Math.pow(1 - p, 3);
      setV(Math.round(e * 1284));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  return (
    <div className="flex flex-wrap items-center gap-4">
      <span className="font-mono text-[34px] font-semibold leading-none tabular-nums tracking-tight text-zinc-50">
        #{String(v).padStart(4, "0")}
      </span>
      <button
        type="button"
        onClick={go}
        className="inline-flex h-8 items-center rounded-full border border-white/[0.14] px-3.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/[0.3] hover:text-white"
      >
        relancer
      </button>
    </div>
  );
}

/* 4. Split-flap clock, Lomé time, ticking every 30 s */
function ClockDemo() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("fr-FR", {
          timeZone: "Africa/Lome",
          hour: "2-digit",
          minute: "2-digit",
        }).format(Date.now())
      );
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <FlipClock value={time ?? "--:--"} />
      <span className="font-mono text-[11px] text-zinc-400">heure de Lomé · bascule chaque minute</span>
    </div>
  );
}

function Card({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <article className="flex flex-col rounded-lg border border-white/[0.08] bg-[#111113] p-5 sm:p-6">
      <h2 className="text-[14px] font-medium tracking-tight text-zinc-50">{title}</h2>
      <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-zinc-400">{note}</p>
      <div className="mt-5 flex flex-1 items-center">{children}</div>
    </article>
  );
}

export default function CraftLab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card title="Onglets coulissants" note="une seule pilule partagée (layoutId) — elle glisse d'un onglet à l'autre">
        <TabsDemo />
      </Card>
      <Card title="Split-flap" note="afficheur mécanique en CSS 3D : chaque chiffre bascule quand il change">
        <ClockDemo />
      </Card>
      <Card title="Scramble" note="au survol ou au clic, le texte se reconstruit caractère par caractère">
        <ScrambleDemo />
      </Card>
      <Card title="Odomètre" note="un compteur qui s'arrête sur une valeur réelle (run #1284)" >
        <OdometerDemo />
      </Card>
      <Card title="Copier → copié" note="le bouton se transforme en coche, puis revient — sans changer de largeur">
        <CopyEmail email="juleszhou01@gmail.com" />
      </Card>
      <Card title="Prochainement" note="grille réactive, typo variable, rejeu d'exécution épinglé">
        <span className="font-mono text-[11px] text-zinc-400">— en chantier</span>
      </Card>
    </div>
  );
}
