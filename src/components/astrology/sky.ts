// Positions for any moment inside a season, from the daily table in seasons.json.
import type { SkyDays } from "@/lib/astrology/signs";

export const DAY = 864e5;
export const BODIES = ["Moon", "Mercury", "Venus", "Sun", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"] as const;
export type Body = (typeof BODIES)[number];

export const COLOR: Record<Body, string> = {
  Sun: "#f3c469", Moon: "#e6ebf3", Mercury: "#7fd0cf", Venus: "#f2b8a6", Mars: "#ef7257",
  Jupiter: "#b3a5ee", Saturn: "#dccf9f", Uranus: "#93bcdc", Neptune: "#7f9ae6", Pluto: "#a4aac0",
};

export const mod360 = (x: number) => ((x % 360) + 360) % 360;

/** Catmull-Rom through the daily noon positions. Unwrapped degrees. */
export function rawLon(sky: SkyDays, body: Body, t: number): number {
  const a = sky.pos[body];
  const x = Math.max(1, Math.min(a.length - 2.001, (t - Date.parse(sky.t0)) / DAY));
  const i = Math.floor(x);
  const f = x - i;
  const [p0, p1, p2, p3] = [a[i - 1], a[i], a[i + 1], a[Math.min(i + 2, a.length - 1)]];
  return p1 + 0.5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0)));
}

export function at(sky: SkyDays, body: Body, t: number): { lon: number; retro: boolean } {
  return {
    lon: mod360(rawLon(sky, body, t)),
    retro: body !== "Sun" && body !== "Moon" && rawLon(sky, body, t + DAY / 4) < rawLon(sky, body, t - DAY / 4),
  };
}
