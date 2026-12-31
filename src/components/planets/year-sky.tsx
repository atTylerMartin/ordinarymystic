import { SKY, type PlanetContent } from "@/lib/content/planets";
import { STANDING, standings } from "@/components/planets/dignity-wheel";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const day = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 864e5;

/** "February 9", or "Feb 9" */
export function shortDate(iso: string, long = false) {
  const [, m, d] = iso.split("-").map(Number);
  return `${(long ? LONG : MONTHS)[m - 1]} ${d}`;
}

function spans(planet: PlanetContent, year: number) {
  if (planet.slug === "moon") return [];
  const { signs } = SKY[year][planet.slug];
  return signs.map((s, i) => ({ ...s, to: signs[i + 1]?.from ?? null }));
}

/** The year as one bar: which sign the planet is in, colored by how it does there, with
 * striped retrogrades. The table under it holds the same facts as text. */
export function YearBar({ planet, year }: { planet: PlanetContent; year: number }) {
  if (planet.slug === "moon") return null;
  const start = day(`${year}-01-01`);
  const length = day(`${year + 1}-01-01`) - start;
  const pct = (iso: string) => ((day(iso) - start) / length) * 100;
  const { retrograde } = SKY[year][planet.slug];
  return (
    <div aria-hidden className="select-none">
      <div className="relative h-5 text-xs text-slate-600">
        {MONTHS.map((m, i) => (
          <span
            key={m}
            className={`absolute ${i % 2 ? "hidden sm:inline" : ""}`}
            style={{ left: `${pct(`${year}-${String(i + 1).padStart(2, "0")}-01`)}%` }}
          >
            {m}
          </span>
        ))}
      </div>
      <div className="relative h-14 overflow-hidden rounded-lg bg-white ring-1 ring-slate-300">
        {spans(planet, year).map((s) => {
          const left = Math.max(0, pct(s.from));
          const width = (s.to ? pct(s.to) : 100) - left;
          const best = standings(planet, s.sign)[0];
          return (
            <div
              key={s.from}
              className="absolute inset-y-0 flex items-center justify-center overflow-hidden border-r border-[#f5f4f2] text-xs font-semibold"
              style={{
                left: `${left}%`,
                width: `${width}%`,
                backgroundColor: best ? STANDING[best].fill : "#e2e8f0",
                color: best ? STANDING[best].ink : "#334155",
              }}
            >
              <span className={width < 7 ? "hidden sm:inline" : ""}>
                {width > 25 ? s.sign : width < 4.5 ? "" : s.sign.slice(0, 3)}
              </span>
            </div>
          );
        })}
        {retrograde.map((r) => (
          <div
            key={r.from}
            className="absolute bottom-0 h-2.5"
            style={{
              left: `${pct(r.from)}%`,
              width: `${pct(r.to) - pct(r.from)}%`,
              background: "repeating-linear-gradient(135deg,#151326 0 3px,#ffffff 3px 6px)",
            }}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-700">
        {(["home", "exaltation", "detriment", "fall"] as const)
          .filter((k) => spans(planet, year).some((s) => standings(planet, s.sign)[0] === k))
          .map((k) => (
            <li key={k} className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: STANDING[k].fill }} />
              {STANDING[k].label}
            </li>
          ))}
        {retrograde.length ? (
          <li className="flex items-center gap-2">
            <span
              className="h-3 w-5 rounded-sm"
              style={{
                background: "repeating-linear-gradient(135deg,#151326 0 3px,#ffffff 3px 6px)",
              }}
            />
            Retrograde
          </li>
        ) : null}
      </ul>
    </div>
  );
}

const listItem = "flex break-inside-avoid gap-3 border-b border-slate-200 py-2.5 text-base leading-snug";
const listGrid = "mt-3 gap-x-10 sm:columns-2 lg:columns-3";

/** Every sign the planet is in during the year, with dates. */
export function SignList({ planet, year }: { planet: PlanetContent; year: number }) {
  const from = (iso: string) => shortDate(iso) + (iso < `${year}` ? `, ${iso.slice(0, 4)}` : "");
  return (
    <ul className={spans(planet, year).length > 6 ? listGrid : "mt-3"}>
      {spans(planet, year).map((r) => {
        const how = standings(planet, r.sign).map((k) => STANDING[k].label.toLowerCase());
        return (
          <li key={r.from} className={listItem}>
            <span className="w-[6.75rem] shrink-0 font-semibold text-slate-900">
              {r.sign}
              {how.length ? (
                <span className="block text-sm font-normal text-slate-600">{how.join(" and ")}</span>
              ) : null}
            </span>
            <span className="text-slate-700">
              {`${from(r.from)} ${r.to ? `to ${shortDate(r.to)}` : `into ${year + 1}`}`}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Every new and full moon of the year, eclipses marked. */
export function MoonList({ year }: { year: number }) {
  return (
    <ul className={listGrid}>
      {SKY[year].moon.map((m) => (
        <li key={m.date} className={listItem}>
          <time dateTime={m.date} className="w-16 shrink-0 whitespace-nowrap font-semibold text-slate-900">
            {shortDate(m.date)}
          </time>
          <svg viewBox="0 0 12 12" className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden>
            <circle
              cx="6"
              cy="6"
              r="5"
              fill={m.kind === "new" ? "#151326" : "#ffffff"}
              stroke="#151326"
              strokeWidth="1.5"
            />
          </svg>
          <span className="text-slate-700">
            {`${m.kind === "new" ? "New" : "Full"} moon, ${m.degree}° ${m.sign}`}
            {m.eclipse ? (
              <strong className="block font-semibold text-slate-900">{m.eclipse}</strong>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
