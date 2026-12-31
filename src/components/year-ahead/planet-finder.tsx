"use client";

import { useState, type FormEvent } from "react";
import { trackLinkTap } from "@/lib/analytics";
import { YEAR_AHEAD } from "@/lib/content/year-ahead-2027";
import { planetForAge, SIGN_NAMES, type Planet } from "@/lib/planets-2027/houses";
import { HOUSE_THEMES, houseForAge } from "@/lib/year-theme";

const C = YEAR_AHEAD.finder;
const field =
  "mt-1 h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a]";

type Result = { when: string; house: number; planet: Planet }[];

const withThe = (p: Planet) => (p === "Sun" || p === "Moon" ? `The ${p}` : p);

/** Rising sign plus age gives the house and planet of the year (annual profections, whole
 * signs, traditional rulers). Runs in the browser; nothing is stored or sent. */
export function PlanetFinder() {
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const rising = Number(data.get("rising") || -1);
    const age = Number(data.get("age"));
    setResult(null);
    if (rising < 0 || !Number.isInteger(age) || age < 1 || age > 120) {
      return setError("Pick your rising sign, and put in your age as a number.");
    }
    if (age < 18) return setError("This one's for adults, 18 and up.");
    setError("");
    setResult(
      [
        { when: `Now, at ${age}`, at: age },
        { when: `From your next birthday, at ${age + 1}`, at: age + 1 },
      ].map(({ when, at }) => ({
        when,
        house: houseForAge(at),
        planet: planetForAge(rising, at),
      })),
    );
    trackLinkTap({ label: "year-ahead-finder" });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h3 className="font-heading text-2xl font-black tracking-tight text-slate-900">{C.title}</h3>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700">{C.body}</p>
      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-5 grid max-w-2xl gap-3 sm:grid-cols-[2fr_1fr_auto] sm:items-end"
      >
        <div>
          <label htmlFor="ya-rising" className="text-sm font-medium text-slate-700">
            Rising sign
          </label>
          <select id="ya-rising" name="rising" defaultValue="" className={field}>
            <option value="" disabled>
              Pick one
            </option>
            {SIGN_NAMES.map((s, i) => (
              <option key={s} value={i}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ya-age" className="text-sm font-medium text-slate-700">
            Your age today
          </label>
          <input id="ya-age" name="age" inputMode="numeric" maxLength={3} className={field} />
        </div>
        <button
          type="submit"
          className="h-12 cursor-pointer rounded-full bg-[#2d2a4a] px-8 text-base font-semibold text-white hover:bg-[#3d3a6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a] focus-visible:ring-offset-2"
        >
          Show me
        </button>
      </form>
      <p className="mt-3 text-sm text-slate-600">{C.privacy}</p>
      <p role="alert" className="mt-2 text-sm font-medium text-rose-800 empty:hidden">
        {error}
      </p>
      <div aria-live="polite">
        {result ? (
          <ol className="mt-5 grid gap-3 md:grid-cols-2">
            {result.map((r) => (
              <li key={r.when} className="rounded-xl bg-[#eef1f5] p-5">
                <p className="text-sm text-slate-600">{r.when}</p>
                <p className="mt-1 font-heading text-xl font-bold text-slate-900">
                  {withThe(r.planet)}
                </p>
                <p className="mt-1 text-base leading-relaxed text-slate-700">
                  {HOUSE_THEMES[r.house - 1].ordinal} house: {HOUSE_THEMES[r.house - 1].topic}
                </p>
                <a
                  href={`#${r.planet.toLowerCase()}`}
                  className="mt-3 inline-block py-1 text-base font-medium text-slate-900 underline underline-offset-4"
                >
                  Read {r.planet === "Sun" || r.planet === "Moon" ? `the ${r.planet}` : r.planet}
                  {"'s"} 2027
                </a>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </div>
  );
}
