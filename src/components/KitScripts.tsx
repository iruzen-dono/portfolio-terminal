"use client";

import { useEffect } from "react";

/**
 * Loads the design-kit ES modules after hydration (module scripts inserted
 * through innerHTML never run, so we add them to the document here).
 * `async = false` keeps them executing in insertion order.
 */
export default function KitScripts({ srcs }: { srcs: string[] }) {
  const key = srcs.join("|");

  useEffect(() => {
    const added: HTMLScriptElement[] = [];
    for (const src of srcs) {
      if (document.querySelector(`script[data-kit="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      s.async = false;
      s.dataset.kit = src;
      document.body.appendChild(s);
      added.push(s);
    }
    return () => {
      for (const s of added) s.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}
