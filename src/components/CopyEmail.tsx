"use client";

/* ─────────────────────────────────────────────────────
   CopyEmail — a copy button that morphs into a check.
   Used in the contact finale and on /craft.
   ───────────────────────────────────────────────────── */

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({
  email,
  lang = "fr",
  className = "",
}: {
  email: string;
  lang?: "fr" | "en";
  className?: string;
}) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const en = lang === "en";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard unavailable: let the mailto link do the job */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-[13px] text-zinc-200 transition-colors hover:border-white/[0.3] hover:text-white ${className}`}
    >
      {done ? (
        <Check size={14} strokeWidth={1.9} className="copy-pop text-zinc-50" />
      ) : (
        <Copy size={14} strokeWidth={1.5} />
      )}
      <span key={done ? "done" : "idle"} className="copy-swap">
        {done ? (en ? "Copied" : "Copié") : en ? "Copy e-mail" : "Copier l'e-mail"}
      </span>
    </button>
  );
}
