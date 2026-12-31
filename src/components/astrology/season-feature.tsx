"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import { pickSeason, type FeatureSeason } from "@/lib/astrology/signs";

const noop = () => () => {};
const minute = () => Math.floor(Date.now() / 6e4) * 6e4;

/** The home page's season card. It moves to the next sign by itself two weeks
 * before that season starts. The page is built with the season of the day it was
 * built (`builtAt`), then the browser goes by today's date. With no season to
 * show it leaves nothing behind. */
export function SeasonFeature({ seasons, builtAt }: { seasons: (FeatureSeason & { blurb: string; href: string })[]; builtAt: number }) {
  const now = useSyncExternalStore(noop, minute, () => builtAt);
  const pick = pickSeason(seasons, now);
  if (!pick) return null;
  const find = (start: string) => seasons.find((s) => s.start === start)!;
  const f = find(pick.featured.start);
  const upcoming = Date.parse(f.start) > now;

  return (
    <section className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen border-b border-slate-200 bg-white py-10 sm:py-12" aria-label="This season in astrology">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-5 px-4 sm:flex-row sm:items-center sm:px-6">
        <span aria-hidden className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#151326] to-[#213752] text-4xl text-[#f3c469]">
          {f.glyph}
        </span>
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            {upcoming ? "Coming up" : "Right now"} &middot; {f.range}
          </p>
          <h2 className="mt-1 font-heading text-2xl font-black tracking-tight text-slate-900">{f.name} season</h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-700">{f.blurb}</p>
          {pick.current && (
            <p className="mt-2 text-sm text-slate-600">
              <Link href={find(pick.current.start).href} className="underline underline-offset-4 hover:text-slate-900">
                {pick.current.name} season
              </Link>{" "}
              is still going until then.
            </p>
          )}
        </div>
        <Link href={f.href} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-brand-accent)] px-5 text-sm font-medium text-white hover:bg-[var(--color-brand-accent-hover)]">
          Read about {f.name}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
