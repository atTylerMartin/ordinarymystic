"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { SIGNS, type SkyDays } from "@/lib/astrology/signs";
import { at, BODIES, COLOR, DAY, type Body } from "@/components/astrology/sky";

// The zodiac seen from above, Aries on the left and the signs running
// counterclockwise. Planets sit in their traditional order, Moon nearest Earth.
const C = 320;
const R = 312;
const RING = 0.85;
const LANE: Record<Body, number> = {
  Moon: 0.15, Mercury: 0.245, Venus: 0.335, Sun: 0.425, Mars: 0.52, Jupiter: 0.62, Saturn: 0.715,
  Uranus: 0.8, Neptune: 0.8, Pluto: 0.8,
};
const SIZE: Record<Body, number> = { Moon: 9, Mercury: 9, Venus: 11, Sun: 14, Mars: 11, Jupiter: 15, Saturn: 12, Uranus: 6, Neptune: 6, Pluto: 5 };
const OUTER = new Set<Body>(["Uranus", "Neptune", "Pluto"]);
const SEVEN = BODIES.filter((b) => !OUTER.has(b));

const pt = (lon: number, r: number): [number, number] => {
  const a = ((180 + lon) * Math.PI) / 180;
  return [C + R * r * Math.cos(a), C - R * r * Math.sin(a)];
};
const n = (x: number) => x.toFixed(1);

function wedge(i: number, inner: number, outer: number) {
  const [a, b] = [i * 30, i * 30 + 30];
  const [x0, y0] = pt(a, outer);
  const [x1, y1] = pt(b, outer);
  const [x2, y2] = pt(b, inner);
  const [x3, y3] = pt(a, inner);
  return `M${n(x0)} ${n(y0)}A${n(R * outer)} ${n(R * outer)} 0 0 0 ${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}A${n(R * inner)} ${n(R * inner)} 0 0 1 ${n(x3)} ${n(y3)}Z`;
}

/** Name on the ring, always reading left to right. */
function ringPath(i: number) {
  const mid = i * 30 + 15;
  const top = Math.sin(((180 + mid) * Math.PI) / 180) > 0.01;
  const r = top ? 0.905 : 0.943;
  const [a, b] = top ? [i * 30 + 29, i * 30 + 1] : [i * 30 + 1, i * 30 + 29];
  const [x0, y0] = pt(a, r);
  const [x1, y1] = pt(b, r);
  return `M${n(x0)} ${n(y0)}A${n(R * r)} ${n(R * r)} 0 0 ${top ? 1 : 0} ${n(x1)} ${n(y1)}`;
}

const ASPECTS = [[0, "meets"], [60, "sextile"], [90, "square"], [120, "trine"], [180, "opposite"]] as const;

type Box = [number, number, number, number];
const overlap = (a: Box, b: Box) =>
  Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));

function layout(sky: SkyDays, t: number) {
  const items = BODIES.map((b) => {
    const p = at(sky, b, t);
    const [x, y] = pt(p.lon, LANE[b]);
    return { b, ...p, x, y, s: SIZE[b] };
  });
  const placed: Box[] = [[C - 14, C - 14, C + 14, C + 14]];
  const labels = [...items]
    .sort((a, b) => Number(OUTER.has(a.b)) - Number(OUTER.has(b.b)))
    .map((it) => {
      const fs = OUTER.has(it.b) ? 13 : 17;
      const w = it.b.length * fs * 0.58;
      let best = { v: Infinity, x: 0, y: 0, box: [0, 0, 0, 0] as Box };
      for (const [i, j, cost] of [[1, 0, 0], [-1, 0, 4], [0, 1, 2], [0, -1, 2], [0.8, 0.8, 9], [0.8, -0.8, 9], [-0.8, 0.8, 11], [-0.8, -0.8, 11]]) {
        const cx = it.x + i * (it.s + 5 + w / 2);
        const cy = it.y + j * (it.s + 3 + fs / 2);
        const box: Box = [cx - w / 2, cy - fs / 2, cx + w / 2, cy + fs / 2];
        let v = cost * 6;
        for (const p of placed) v += overlap(p, box) * 4;
        for (const o of items) if (o.b !== it.b) v += overlap([o.x - o.s, o.y - o.s, o.x + o.s, o.y + o.s], box) * 4;
        const far = Math.hypot(cx - C, cy - C) + w * 0.35 - R * RING;
        if (far > 0) v += far * 30;
        if (v < best.v) best = { v, x: cx, y: cy, box };
      }
      placed.push(best.box);
      return { b: it.b, fs, x: best.x, y: best.y };
    });
  const lines = [];
  for (let i = 0; i < SEVEN.length; i++)
    for (let k = i + 1; k < SEVEN.length; k++) {
      const [A, B] = [items.find((o) => o.b === SEVEN[i])!, items.find((o) => o.b === SEVEN[k])!];
      if (A.b === "Moon") continue;
      const d = Math.abs(((A.lon - B.lon + 540) % 360) - 180);
      const hit = ASPECTS.find(([deg]) => Math.abs(d - deg) < 1.3);
      if (hit) lines.push({ A, B, name: hit[1], k: 1 - Math.abs(d - hit[0]) / 1.6 });
    }
  return { items, labels, lines };
}

const TZ = "America/Chicago";
const dayFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, month: "long", day: "numeric" });
const degree = (lon: number) => `${Math.floor(lon % 30)}° ${SIGNS[Math.floor(lon / 30) % 12].name}`;
const VERB: Record<string, string> = { meets: "meets", sextile: "sextiles", square: "squares", trine: "trines", opposite: "faces" };

export function SeasonWheel({
  sky,
  end,
  signIndex,
  label,
  marks,
}: {
  sky: SkyDays;
  end: string;
  signIndex: number;
  label: string;
  /** The season's key dates, as shortcuts. */
  marks: { at: string; name: string }[];
}) {
  const uid = useId();
  // Noon Central on each day of the season.
  const days = useMemo(() => {
    const out: number[] = [];
    const first = Date.parse(sky.t0) + 2 * DAY;
    for (let t = first; t <= Date.parse(end) + DAY / 2; t += DAY) out.push(t);
    return out;
  }, [sky.t0, end]);
  const [day, setDay] = useState(0);
  const [exact, setExact] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setExact(null);
      setDay((d) => {
        if (d >= days.length - 1) {
          setPlaying(false);
          return d;
        }
        return d + 1;
      });
    }, 450);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, days.length]);

  const t = exact ?? days[day];
  const { items, labels, lines } = useMemo(() => layout(sky, t), [sky, t]);
  const go = (d: number) => {
    setPlaying(false);
    setExact(null);
    setDay(Math.max(0, Math.min(days.length - 1, d)));
  };
  const jump = (iso: string) => {
    const ms = Date.parse(iso);
    setPlaying(false);
    setExact(ms);
    let best = 0;
    days.forEach((x, i) => {
      if (Math.abs(x - ms) < Math.abs(days[best] - ms)) best = i;
    });
    setDay(best);
  };
  // Key dates on this day first, then whoever else is close to lined up.
  const today = marks.filter((m) => dayFmt.format(new Date(m.at)) === dayFmt.format(t)).map((m) => m.name);
  const near = lines.map((l) => `${l.A.b} ${VERB[l.name]} ${l.B.b}`).filter((x) => !today.some((m) => m.startsWith(x)));

  return (
    <figure className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#151326] via-[#1a2742] to-[#213752] p-3 text-slate-200 shadow-md sm:p-6">
      <div className="mx-auto max-w-[34rem]">
        <svg viewBox="0 0 640 640" role="img" aria-label={`${label}, ${dayFmt.format(t)}. ${items.map((i) => `${i.b} at ${degree(i.lon)}`).join(", ")}.`} className="block h-auto w-full">
          <defs>
            {SIGNS.map((s, i) => (
              <path key={s.slug} id={`${uid}r${i}`} d={ringPath(i)} fill="none" />
            ))}
          </defs>
          {SIGNS.map((s, i) => (
            <path key={s.slug} d={wedge(i, RING, 1)} fill={i === signIndex ? "#d8b26e" : i % 2 ? "#2d2a4a" : "#262a4c"} stroke="#d8b26e" strokeWidth={1} />
          ))}
          <path d={wedge(signIndex, 0.06, RING)} fill="#d8b26e" opacity={0.13} />
          {SEVEN.map((b) => (
            <circle key={b} cx={C} cy={C} r={R * LANE[b]} fill="none" stroke="#9fb3d6" strokeOpacity={0.15} />
          ))}
          {SIGNS.map((s, i) => {
            const [x0, y0] = pt(i * 30, 0.09);
            const [x1, y1] = pt(i * 30, RING);
            return <line key={s.slug} x1={n(x0)} y1={n(y0)} x2={n(x1)} y2={n(y1)} stroke="#9fb3d6" strokeOpacity={0.22} />;
          })}
          {SIGNS.map((s, i) => (
            <text key={s.slug} fill={i === signIndex ? "#151326" : "#eef1f5"} fontSize={19} fontWeight={700} className="font-heading">
              <textPath href={`#${uid}r${i}`} startOffset="50%" textAnchor="middle">
                {s.name}
              </textPath>
            </text>
          ))}
          {lines.map((l) => (
            <line key={l.A.b + l.B.b} x1={n(l.A.x)} y1={n(l.A.y)} x2={n(l.B.x)} y2={n(l.B.y)} stroke={l.name === "trine" || l.name === "sextile" ? "#7fd0cf" : l.name === "meets" ? "#f3c469" : "#ef7257"} strokeWidth={3.5} strokeOpacity={0.35 + 0.6 * l.k} strokeLinecap="round" />
          ))}
          <circle cx={C} cy={C} r={11} fill="#3f86b0" stroke="#bfe0c4" strokeWidth={2} />
          {items.map((i) => (
            <g key={i.b}>
              {i.b === "Sun" && <circle cx={n(i.x)} cy={n(i.y)} r={26} fill="#f3c469" opacity={0.18} />}
              {i.b === "Saturn" && <ellipse cx={n(i.x)} cy={n(i.y)} rx={21} ry={6} fill="none" stroke="#efe6c4" strokeWidth={2.5} transform={`rotate(-20 ${n(i.x)} ${n(i.y)})`} />}
              <circle cx={n(i.x)} cy={n(i.y)} r={i.s} fill={COLOR[i.b]} opacity={OUTER.has(i.b) ? 0.75 : 1} stroke={i.retro && !OUTER.has(i.b) ? "#fff" : "none"} strokeWidth={2.5} strokeDasharray="4 3" />
            </g>
          ))}
          {labels.map((l) => (
            <text key={l.b} x={n(l.x)} y={n(l.y)} dy="0.35em" textAnchor="middle" fontSize={l.fs} fontWeight={600} fill={OUTER.has(l.b) ? "#b9c3d9" : "#fff"} stroke="#161830" strokeWidth={4} paintOrder="stroke" strokeLinejoin="round">
              {l.b}
            </text>
          ))}
        </svg>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="font-heading text-xl font-bold text-white" aria-live={playing ? "off" : "polite"}>
            {dayFmt.format(t)}
          </p>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => go(day - 1)} aria-label="One day back" className="h-11 w-11 cursor-pointer rounded-full border border-white/25 text-lg hover:bg-white/10">&#8249;</button>
            <button type="button" onClick={() => { if (!playing && day >= days.length - 1) setDay(0); setPlaying((p) => !p); }} className="h-11 cursor-pointer rounded-full bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-200">
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" onClick={() => go(day + 1)} aria-label="One day forward" className="h-11 w-11 cursor-pointer rounded-full border border-white/25 text-lg hover:bg-white/10">&#8250;</button>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={days.length - 1}
          value={day}
          onChange={(e) => go(Number(e.target.value))}
          aria-label="Day of the season"
          aria-valuetext={dayFmt.format(days[day])}
          className="mt-2 h-11 w-full cursor-pointer accent-[#d8b26e]"
        />
        <p className="min-h-10 text-sm leading-relaxed">
          {today.length > 0 && <strong className="font-semibold text-white">{today.join(", ")}. </strong>}
          {near.length > 0 && `Close to lined up: ${near.join(", ")}.`}
          {!today.length && !near.length && "Nobody's lined up closely on this day."}
        </p>
        {marks.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {marks.map((m) => (
              <button key={m.at} type="button" onClick={() => jump(m.at)} aria-pressed={exact === Date.parse(m.at)} className="min-h-9 cursor-pointer rounded-full border border-white/25 px-3 py-1.5 text-left text-xs hover:bg-white/10 aria-pressed:border-[#d8b26e] aria-pressed:text-[#f3c469]">
                {m.name}
              </button>
            ))}
          </div>
        )}
        <figcaption className="mt-3 text-xs leading-relaxed text-slate-300">
          You&apos;re looking down at the zodiac with the Earth in the middle.{" "}
          {SIGNS[signIndex].name} is lit up. A dashed edge means that planet is retrograde, and a line
          between two planets means they&apos;re lined up, or close to it. Positions are for noon Central.
        </figcaption>
      </div>
    </figure>
  );
}
