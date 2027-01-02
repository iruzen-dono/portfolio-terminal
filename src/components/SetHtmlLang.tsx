"use client";

import { useEffect } from "react";

/** Sets <html lang> on mount (the root layout is server-rendered with lang="fr"). */
export default function SetHtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const prev = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = prev;
    };
  }, [lang]);
  return null;
}
