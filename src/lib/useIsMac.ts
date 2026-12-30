"use client";

import { useEffect, useState } from "react";

/**
 * Vrai sur macOS / iOS. Sert à afficher le bon raccourci : « ⌘K » sur Mac,
 * « Ctrl K » ailleurs (Windows / Linux). false au serveur et au premier rendu
 * client → pas de mismatch d'hydratation ; bascule après le mount.
 */
export function useIsMac(): boolean {
  const [mac, setMac] = useState(false);
  useEffect(() => {
    const p = navigator.platform || navigator.userAgent || "";
    setMac(/Mac|iPhone|iPad|iPod/i.test(p));
  }, []);
  return mac;
}
