"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLink } from "@/components/page-parts";
import { trackLinkTap } from "@/lib/analytics";
import { YEAR_AHEAD } from "@/lib/content/year-ahead-2027";
import { planetForAge, RULERS, SIGN_NAMES, type Planet } from "@/lib/planets-2027/houses";
import { HOUSE_THEMES, houseForAge } from "@/lib/year-theme";

const C = YEAR_AHEAD.picker;
const field =
  "mt-1 h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a]";
const step =
  "h-12 w-12 shrink-0 cursor-pointer rounded-full border border-slate-300 bg-white text-xl font-semibold text-slate-900 hover:border-[#2d2a4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a] disabled:cursor-default disabled:opacity-40";

// Everyone turning 19 or older in 2027 is already an adult.
const MIN = 19;
const MAX = 100;

type Pick = "rising" | "sun" | "moon";
type Read = { href: string; name: string; why: string[] };

export type YourYearLinks = {
  /** Where each sign's 2027 is, Aries first, and each planet's. */
  signs: string[];
  planets: Record<Planet, string>;
  /** Sun and Moon signs are only asked for once every sign has a page of its own. */
  hasSignPages: boolean;
};

const planetName = (p: Planet) => (p === "Sun" || p === "Moon" ? `The ${p}` : p);

const inLine = (p: Planet) => planetName(p).replace("The", "the");

/** What to read, in order, with one entry per link however many reasons there are for it. */
function reading(links: YourYearLinks, picks: Record<Pick, number>, age: number): Read[] {
  const [before, after] = [planetForAge(picks.rising, age - 1), planetForAge(picks.rising, age)];
  const out: Read[] = [];
  const add = (href: string, name: string, why: string) => {
    const same = out.find((r) => r.href === href);
    if (same) same.why.push(why);
    else out.push({ href, name, why: [why] });
  };
  const planet = (p: Planet, why: string) =>
    add(links.planets[p], `${planetName(p)} in 2027`, why);
  const sign = (i: number, why: string) =>
    add(links.signs[i], links.hasSignPages ? `${SIGN_NAMES[i]} in 2027` : `${SIGN_NAMES[i]} rising in 2027`, why);

  if (before === after) planet(before, "your Time Lord, in the lead all year");
  else {
    planet(before, "your Time Lord, in the lead until your birthday");
    planet(after, "your Time Lord, in the lead from your birthday on");
  }
  sign(picks.rising, "your rising sign");
  if (picks.sun >= 0) sign(picks.sun, "your Sun sign");
  if (picks.moon >= 0) sign(picks.moon, "your Moon sign");
  planet(RULERS[picks.rising], "the planet that rules your rising sign");
  return out;
}

/** "Find your part in 2027": signs and an age in, the year's house, its planet, and a
 * reading list out. Annual profections, whole signs, traditional rulers. It runs in the
 * browser, and nothing is stored, sent, or put in an analytics event.
 *
 * A link can arrive with signs filled in: /astrology/2027?rising=aquarius#your-2027 (sun and
 * moon work the same way). A birth chart calculator could hand its answer over like that. */
export function YourYear({ links }: { links: YourYearLinks }) {
  const [picks, setPicks] = useState<Record<Pick, number>>({ rising: -1, sun: -1, moon: -1 });
  const [age, setAge] = useState(40);
  const [spoken, setSpoken] = useState("");
  const counted = useRef(false);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const from = (k: Pick) =>
      SIGN_NAMES.findIndex((s) => s.toLowerCase() === query.get(k)?.toLowerCase());
    const found = { rising: from("rising"), sun: from("sun"), moon: from("moon") };
    if (found.rising < 0 && found.sun < 0 && found.moon < 0) return;
    // The page is static, so the address can only be read once it's in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPicks(found);
  }, []);

  const ready = picks.rising >= 0;
  const years = ready
    ? [
        { when: `Until your 2027 birthday, at ${age - 1}`, at: age - 1 },
        { when: `From your 2027 birthday, at ${age}`, at: age },
      ].map((y) => ({
        ...y,
        house: HOUSE_THEMES[houseForAge(y.at) - 1],
        planet: planetForAge(picks.rising, y.at),
      }))
    : [];

  // Screen readers hear the answer once the slider settles, not at every stop along the way.
  const summary = years
    .map((y) => `${y.when}: ${y.house.ordinal} house year, with ${inLine(y.planet)} in the lead.`)
    .join(" ");
  useEffect(() => {
    if (!summary) return;
    const id = setTimeout(() => setSpoken(summary), 700);
    return () => clearTimeout(id);
  }, [summary]);

  function pick(k: Pick, value: string) {
    setPicks((p) => ({ ...p, [k]: value === "" ? -1 : Number(value) }));
    if (k === "rising" && !counted.current) {
      counted.current = true;
      trackLinkTap({ label: "year-ahead-picker" });
    }
  }

  const fields: { key: Pick; label: string; none: string }[] = [
    { key: "rising", label: "Rising sign", none: "Pick one" },
    ...(links.hasSignPages
      ? ([
          { key: "sun", label: "Sun sign (optional)", none: "Skip it" },
          { key: "moon", label: "Moon sign (optional)", none: "Skip it" },
        ] as const)
      : []),
  ];

  return (
    <div>
      <div className={links.hasSignPages ? "grid gap-4 sm:grid-cols-3" : "max-w-sm"}>
        {fields.map((f) => (
          <div key={f.key}>
            <label htmlFor={`yy-${f.key}`} className="text-sm font-medium text-slate-700">
              {f.label}
            </label>
            <select
              id={`yy-${f.key}`}
              value={picks[f.key] < 0 ? "" : picks[f.key]}
              onChange={(e) => pick(f.key, e.target.value)}
              className={field}
            >
              <option value="" disabled={f.key === "rising"}>
                {f.none}
              </option>
              {SIGN_NAMES.map((s, i) => (
                <option key={s} value={i}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <p className="mt-2">
        <ArrowLink href="/guides/why-birth-time#find-your-rising-sign">{C.noTime}</ArrowLink>
      </p>

      <div className="mt-5 max-w-2xl">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="yy-age" className="text-sm font-medium text-slate-700">
            How old are you turning in 2027?
          </label>
          <output htmlFor="yy-age" className="font-heading text-3xl font-black text-slate-900">
            {age}
          </output>
        </div>
        <div className="mt-1 flex items-center gap-3">
          <button
            type="button"
            aria-label="One year younger"
            disabled={age <= MIN}
            onClick={() => setAge((a) => Math.max(MIN, a - 1))}
            className={step}
          >
            −
          </button>
          <input
            id="yy-age"
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="h-12 w-full min-w-0 cursor-pointer accent-[#2d2a4a]"
          />
          <button
            type="button"
            aria-label="One year older"
            disabled={age >= MAX}
            onClick={() => setAge((a) => Math.min(MAX, a + 1))}
            className={step}
          >
            +
          </button>
        </div>
      </div>

      <p role="status" className="sr-only">
        {spoken}
      </p>

      {ready ? (
        <div data-yy="result" className="mt-7">
          <p className="font-heading text-xl font-bold text-slate-900">
            {C.stage}: {SIGN_NAMES[picks.rising]} rising
          </p>
          <ol className="mt-3 grid gap-3 md:grid-cols-2">
            {years.map((y) => (
              <li key={y.at} className="rounded-xl bg-[#2d2a4a] p-5 text-slate-200 sm:p-6">
                <p className="text-sm">{y.when}</p>
                <p className="mt-1 font-heading text-2xl font-black text-white">
                  {y.house.ordinal} house year
                </p>
                <p className="mt-1 text-base">{y.house.topic}</p>
                <p className="mt-3 text-base">
                  {C.lead}:{" "}
                  <strong className="font-semibold text-[#e6c78c]">{inLine(y.planet)}</strong>, your
                  Time Lord
                </p>
              </li>
            ))}
          </ol>
          <h3 className="mt-7 font-heading text-xl font-bold text-slate-900">{C.next}</h3>
          <ul className="mt-2 grid gap-x-10 md:grid-cols-2">
            {reading(links, picks, age).map((r) => (
              <li key={r.href} className="border-b border-slate-200">
                <a href={r.href} className="group flex min-h-14 flex-col justify-center py-2.5">
                  <span className="text-base font-semibold text-slate-900 underline underline-offset-4 group-hover:decoration-2">
                    {r.name}
                  </span>
                  <span className="text-sm text-slate-600">
                    {r.why.join(", and ").replace(/^./, (c) => c.toUpperCase())}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-6 text-base text-slate-600">{C.empty}</p>
      )}
      <p className="mt-5 text-sm text-slate-600">{C.privacy}</p>
    </div>
  );
}
