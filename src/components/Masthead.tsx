import React from "react";

/**
 * Typographic masthead — the site's wordmark.
 * Shared by the welcome screen and the `about` command. It replaces the
 * old blocky ASCII banner, which broke up under the scanline overlay.
 */
export function Masthead({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const fr = lang === "fr";
  return (
    <div className="select-text">
      <p className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-dim)]">
        ~/portfolio
      </p>
      <h2 className="mt-2 text-3xl font-semibold leading-[1.05] tracking-tight text-[var(--prompt)] sm:text-[44px]">
        Jules Zhou
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-base">
        {fr
          ? "Développeur full-stack · outils pour agents IA"
          : "Full-stack developer · AI agent tooling"}
      </p>
      <p className="mt-3 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
        <span
          className="blink inline-block h-1.5 w-1.5 rounded-full bg-[var(--prompt)]"
          aria-hidden="true"
        />
        {fr ? "Stage recherché — Lomé, Togo" : "Looking for an internship — Lomé, Togo"}
      </p>
    </div>
  );
}
