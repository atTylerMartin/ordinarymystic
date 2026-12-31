"use client";

import { useEffect } from "react";
import { trackLinkTap } from "@/lib/analytics";

/** Brings the server-rendered page to life. The wheel's code and data load after the page. */
export function YearAheadRuntime({ from, to }: { from: string; to: string }) {
  useEffect(() => {
    let cancelled = false;
    let unmount: (() => void) | undefined;
    import("@/components/year-ahead/controller").then(({ mount }) => {
      const root = document.querySelector<HTMLElement>("[data-ya-root]");
      if (cancelled || !root) return;
      unmount = mount(root, {
        from,
        to,
        onWatch: () => trackLinkTap({ label: "year-ahead-video" }),
      });
    });
    return () => {
      cancelled = true;
      unmount?.();
    };
  }, [from, to]);
  return null;
}
