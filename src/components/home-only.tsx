"use client";

import { usePathname } from "next/navigation";

/** Shows its children on the home page only. For the shared site header. */
export function HomeOnly({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? <>{children}</> : null;
}
