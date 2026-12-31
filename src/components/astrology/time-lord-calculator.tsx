"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { HOUSE_THEMES, houseForAge } from "@/lib/year-theme";
import { ordinal, planetName, SIGNS, withArticle, type Planet } from "@/lib/astrology/signs";
import { cn } from "@/lib/utils";

/** Annual profections by whole sign: one house for every birthday, counted from
 * the rising sign. The ruler of that house's sign is the Time Lord. Runs in the
 * browser; nothing is sent or saved. */
function yearFor(rising: number, age: number) {
  const house = houseForAge(age);
  const sign = SIGNS[(rising + house - 1) % 12];
  return { age, house, sign, lord: sign.ruler, topic: HOUSE_THEMES[house - 1].topic };
}

export function TimeLordCalculator({
  rising,
  year,
  planetHref,
}: {
  /** Index of the rising sign, 0 for Aries. */
  rising: number;
  year: number;
  /** Where each planet's year is told. A planet that's missing gets no link. */
  planetHref: Partial<Record<Planet, string>>;
}) {
  const id = useId();
  const [age, setAge] = useState(34);
  const me = SIGNS[rising];
  const parts = [
    { when: `Until your ${year} birthday`, ...yearFor(rising, age - 1) },
    { when: `From your ${year} birthday on`, ...yearFor(rising, age) },
  ];
  const planets = [...new Set([me.ruler, ...parts.map((p) => p.lord)])].filter((p) => planetHref[p]);
  const alsoLord = parts.find((p) => p.lord === me.ruler);

  return (
    <section aria-labelledby={`${id}h`} className="rounded-2xl bg-gradient-to-br from-[#151326] via-[#1a2742] to-[#213752] p-5 text-slate-200 shadow-md sm:p-8">
      <h2 id={`${id}h`} className="font-heading text-2xl font-black tracking-tight text-white">
        Are you {withArticle(me.name)} rising?
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed">
        Then you can find your year with nothing but your age. In an old technique called annual
        profections, every birthday moves you one house around the chart, and the planet that rules
        that house becomes your Time Lord until the next one.
      </p>

      <label htmlFor={`${id}a`} className="mt-6 block text-sm font-semibold text-white">
        How old are you turning in {year}?
      </label>
      <div className="mt-1 flex items-center gap-3">
        <button type="button" aria-label="One year younger" onClick={() => setAge((a) => Math.max(1, a - 1))} className="h-11 w-11 shrink-0 cursor-pointer rounded-full border border-white/25 text-lg hover:bg-white/10">&minus;</button>
        <input
          id={`${id}a`}
          type="range"
          min={1}
          max={100}
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          className="h-11 min-w-0 flex-1 cursor-pointer accent-[#d8b26e]"
        />
        <button type="button" aria-label="One year older" onClick={() => setAge((a) => Math.min(100, a + 1))} className="h-11 w-11 shrink-0 cursor-pointer rounded-full border border-white/25 text-lg hover:bg-white/10">+</button>
        <output htmlFor={`${id}a`} className="w-14 text-right font-heading text-4xl font-black tabular-nums text-white">
          {age}
        </output>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        {parts.map((p, i) => (
          <div key={p.when} className={cn("rounded-xl p-4", i ? "bg-white/12 ring-1 ring-[#d8b26e]/60" : "bg-white/6")}>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-300">
              {p.when}, age {p.age}
            </p>
            <p className="mt-2 font-heading text-lg font-bold text-white">
              {ordinal(p.house)} house year, {p.sign.name}
            </p>
            <p className="mt-0.5 text-sm">{p.topic}</p>
            <p className="mt-3 text-sm">
              Your Time Lord is <strong className="font-semibold text-[#f3c469]">{planetName(p.lord)}</strong>.
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed">
        {alsoLord
          ? `${me.ruler === "Sun" || me.ruler === "Moon" ? "The " : ""}${me.ruler} rules your rising sign and is your Time Lord for part of ${year}, too, so one planet is telling a lot of your story this year.`
          : `Whatever your age, ${planetName(me.ruler)} rules your rising sign, so keep an eye on it all year.`}
      </p>

      {planets.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {planets.map((p) => (
            <li key={p}>
              <Link href={planetHref[p]!} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-200">
                {p === me.ruler
                  ? alsoLord
                    ? `What ${planetName(p)}, your ruler and Time Lord, is doing in ${year}`
                    : `What ${planetName(p)}, the ruler of your rising sign, is doing in ${year}`
                  : `What ${planetName(p)}, your Time Lord, is doing in ${year}`}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs leading-relaxed text-slate-300">
        Not sure of your rising sign? You need your birth time for that, and{" "}
        <Link href="/guides/why-birth-time" className="underline underline-offset-4 hover:text-white">
          here&apos;s how to find it
        </Link>
        . Nothing you enter here is sent or saved.
      </p>
    </section>
  );
}
