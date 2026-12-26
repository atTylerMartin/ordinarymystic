"use client";

import { useState, type FormEvent } from "react";
import { YearWheel } from "@/components/report-2027/year-wheel";
import { OrderButton } from "@/components/report-2027/order-button";
import { trackLinkTap } from "@/lib/analytics";
import { REPORT_PAGE } from "@/lib/content/report-2027";
import {
  HOUSE_THEMES,
  MONTHS,
  daysInMonth,
  themesForYear,
  type YearTheme,
} from "@/lib/year-theme";

const C = REPORT_PAGE.finder;
const field =
  "h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a]";

/** Enter a birthday, see which houses 2027 falls in. Runs in the browser; the
 * birthday is never stored, sent, or put in an analytics event. */
export function ThemeFinder() {
  const [themes, setThemes] = useState<YearTheme[] | null>(null);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const [month, day, year] = ["month", "day", "year"].map((k) => Number(data.get(k)));
    setThemes(null);
    if (!month || !Number.isInteger(day) || !Number.isInteger(year) || year < 1900 || year > 2027) {
      return setError("Add the month, the day, and the four digits of the year.");
    }
    if (day < 1 || day > daysInMonth(month, year)) {
      return setError(`${MONTHS[month - 1]} ${year} doesn't have that day. Check it and try again.`);
    }
    if (new Date(year + 18, month - 1, day) > new Date()) {
      return setError("This report is for adults, 18 and up.");
    }
    setError("");
    setThemes(themesForYear({ year, month, day }, 2027));
    trackLinkTap({ label: "2027-theme" });
  }

  return (
    <div className="grid items-center gap-8 md:grid-cols-[3fr_2fr] md:gap-14">
      <div>
        <h2 className="font-heading text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {C.title}
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">{C.body}</p>

        <form onSubmit={onSubmit} noValidate className="mt-6 max-w-xl">
          <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)_minmax(0,1fr)] gap-3">
            <div>
              <label htmlFor="theme-month" className="text-sm font-medium text-slate-700">Month</label>
              <select id="theme-month" name="month" defaultValue="" autoComplete="bday-month" className={`mt-1 ${field}`}>
                <option value="" disabled>Month</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="theme-day" className="text-sm font-medium text-slate-700">Day</label>
              <input id="theme-day" name="day" inputMode="numeric" maxLength={2} autoComplete="bday-day" className={`mt-1 ${field}`} />
            </div>
            <div>
              <label htmlFor="theme-year" className="text-sm font-medium text-slate-700">Year</label>
              <input id="theme-year" name="year" inputMode="numeric" maxLength={4} autoComplete="bday-year" className={`mt-1 ${field}`} />
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 h-12 w-full cursor-pointer rounded-full bg-[#2d2a4a] px-8 text-base font-semibold text-white hover:bg-[#3d3a6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d2a4a] focus-visible:ring-offset-2 sm:w-auto"
          >
            {C.button}
          </button>
          <p className="mt-3 text-sm text-slate-600">{C.privacy}</p>
          <p role="alert" className="mt-2 text-sm font-medium text-rose-800 empty:hidden">{error}</p>
        </form>

        <div aria-live="polite">
          {themes ? (
            <div className="mt-8 max-w-xl">
              <h3 className="font-heading text-xl font-bold text-slate-900">
                {C.resultTitle(themes.length)}
              </h3>
              <ol className="mt-4 space-y-3">
                {themes.map((t, i) => (
                  <li key={t.from} className="flex gap-4 rounded-xl bg-white p-4 shadow-sm">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg font-bold text-[#151326]"
                      style={{ backgroundColor: i === 0 ? "#d8b26e" : "#5fb3b3" }}
                    >
                      {t.house}
                    </span>
                    <div>
                      <p className="text-sm text-slate-600">
                        {t.from} to {t.to} · {HOUSE_THEMES[t.house - 1].ordinal} house
                      </p>
                      <p className="mt-0.5 text-lg font-semibold leading-snug text-slate-900">
                        {HOUSE_THEMES[t.house - 1].topic}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-lg text-slate-700">{C.next}</p>
              <OrderButton className="mt-4 w-full sm:w-auto" />
            </div>
          ) : null}
        </div>
      </div>
      <YearWheel
        tone="light"
        lit={themes?.map((t) => t.house) ?? []}
        className="mx-auto max-w-[17rem] md:max-w-none"
      />
    </div>
  );
}
