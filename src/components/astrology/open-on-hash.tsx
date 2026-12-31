"use client";

import { useEffect } from "react";

/** Opens the folded section a link points at, and any section around it, so a
 * link to #2026 or #2026-leo-rising never lands on something closed. */
export function OpenOnHash() {
  useEffect(() => {
    const show = (id: string) => {
      const el = id && document.getElementById(id);
      if (!el) return;
      for (let d = el.closest("details"); d; d = d.parentElement?.closest("details") ?? null) d.open = true;
      el.scrollIntoView({ block: "start", behavior: "instant" });
    };
    const fromUrl = () => show(decodeURIComponent(window.location.hash.slice(1)));
    // A second tap on the same link changes nothing in the address, so watch taps too.
    const tap = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      if (a) setTimeout(() => show(a.getAttribute("href")!.slice(1)));
    };
    fromUrl();
    window.addEventListener("hashchange", fromUrl);
    document.addEventListener("click", tap);
    return () => {
      window.removeEventListener("hashchange", fromUrl);
      document.removeEventListener("click", tap);
    };
  }, []);
  return null;
}
