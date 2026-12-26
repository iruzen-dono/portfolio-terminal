"use client";

import { useEffect } from "react";

/** /profil/en: the root layout is lang="fr" — flip the document language once mounted. */
export default function SetLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = "fr";
    };
  }, [lang]);
  return null;
}
