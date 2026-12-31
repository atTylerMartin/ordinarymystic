import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type YearSection = { year: number; heading: string; summary: string; children: ReactNode };

/** One block per year, newest first. The newest is open and the older ones fold
 * up under it, with their text still in the page. Shared by the sign and planet
 * pages; link to a year with #2027. */
export function YearSections({ items }: { items: YearSection[] }) {
  return (
    <div className="space-y-4">
      {items.map((y, i) => (
        <details key={y.year} id={String(y.year)} open={i === 0} className="group scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50/60">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-7 [&::-webkit-details-marker]:hidden">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {i === 0 ? "This year's season" : `Looking back at ${y.year}`}
              </p>
              <h2 className="mt-1 font-heading text-2xl font-black tracking-tight text-slate-900">{y.heading}</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">{y.summary}</p>
            </div>
            <ChevronDown className="mt-1 h-6 w-6 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="space-y-8 px-5 pb-7 sm:px-7">{y.children}</div>
        </details>
      ))}
    </div>
  );
}
