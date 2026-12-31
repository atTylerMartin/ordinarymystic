import { SIGNS, shortDate, type SkyDays } from "@/lib/astrology/signs";
import { COLOR, DAY, mod360, rawLon, type Body } from "@/components/astrology/sky";
import type { KeyDate } from "@/lib/astrology/content";

const ROWS: Body[] = ["Mercury", "Venus", "Mars", "Jupiter", "Saturn"];

/** Who is in which sign, day by day, for one season. Drawn at build time. */
export function SignBars({ sky, start, end, dates }: { sky: SkyDays; start: string; end: string; dates: KeyDate[] }) {
  const a = Date.parse(start);
  const b = Date.parse(end);
  const pc = (t: number) => `${(((t - a) / (b - a)) * 100).toFixed(2)}%`;
  const step = DAY / 8;
  const rows = ROWS.map((body) => {
    const signs: { sign: number; from: number; to: number }[] = [];
    const retro: { from: number; to: number }[] = [];
    for (let t = a; t < b; t += step) {
      const to = Math.min(b, t + step);
      const s = Math.floor(mod360(rawLon(sky, body, t + step / 2)) / 30);
      const last = signs[signs.length - 1];
      if (last?.sign === s) last.to = to;
      else signs.push({ sign: s, from: t, to });
      if (rawLon(sky, body, t + step) < rawLon(sky, body, t)) {
        const r = retro[retro.length - 1];
        if (r && r.to === t) r.to = to;
        else retro.push({ from: t, to });
      }
    }
    return { body, signs, retro };
  });
  const moons = dates.filter((d) => d.kind === "moon" || d.kind === "eclipse");
  const ticks: number[] = [];
  for (let t = a; t <= b - 3 * DAY; t += 7 * DAY) ticks.push(t);

  return (
    <figure className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="space-y-1.5 text-xs">
        <div className="grid grid-cols-[4rem_1fr] items-center gap-2">
          <span />
          <div className="relative h-4 text-slate-500">
            {ticks.map((t) => (
              <span key={t} className="absolute whitespace-nowrap" style={{ left: pc(t) }}>
                {shortDate(new Date(t).toISOString())}
              </span>
            ))}
          </div>
        </div>
        {rows.map((r) => (
          <div key={r.body} className="grid grid-cols-[4rem_1fr] items-center gap-2">
            <span className="font-medium text-slate-900">{r.body}</span>
            <div className="relative h-8 overflow-hidden rounded-md">
              {r.signs.map((s, i) => (
                <span
                  key={s.from}
                  className="absolute inset-y-0 flex items-center overflow-hidden whitespace-nowrap border-r-2 border-white px-2 font-medium text-slate-900"
                  style={{ left: pc(s.from), width: `${(((s.to - s.from) / (b - a)) * 100).toFixed(2)}%`, background: COLOR[r.body], opacity: i % 2 ? 0.7 : 1 }}
                >
                  {(s.to - s.from) / (b - a) > 0.27 ? SIGNS[s.sign].name : (s.to - s.from) / (b - a) > 0.14 ? SIGNS[s.sign].name.slice(0, 3) : ""}
                </span>
              ))}
              {r.retro.map((s) => (
                <span
                  key={s.from}
                  className="absolute bottom-0 h-1.5"
                  style={{ left: pc(s.from), width: `${(((s.to - s.from) / (b - a)) * 100).toFixed(2)}%`, background: "repeating-linear-gradient(90deg,#151326 0 5px,transparent 5px 9px)" }}
                />
              ))}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-[4rem_1fr] items-center gap-2">
          <span className="font-medium text-slate-900">Moon</span>
          <div className="relative h-8 rounded-md bg-slate-100">
            {moons.map((m) => {
              const x = (Date.parse(m.at) - a) / (b - a);
              return (
                <span key={m.at} className="absolute inset-y-0 flex items-center gap-1.5" style={x > 0.6 ? { right: `${((1 - x) * 100).toFixed(1)}%`, flexDirection: "row-reverse" } : { left: `${(x * 100).toFixed(1)}%` }}>
                  <span className={`h-3.5 w-3.5 rounded-full border-2 border-slate-900 ${/^New/.test(m.name) || /solar/i.test(m.name) ? "bg-slate-900" : "bg-white"}`} />
                  <span className="whitespace-nowrap text-slate-700">{/^New|solar/i.test(m.name) ? "New" : "Full"}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
        Each bar shows the sign a planet is in. A dashed line under it means retrograde.
      </figcaption>
    </figure>
  );
}
