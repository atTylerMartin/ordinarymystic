// The twelve signs and seven traditional planets as plain data, plus the season
// dates. No filesystem here, so client components may import it. Page copy lives
// in content/astrology/signs/<sign>/ (sign.md, then one file per year).

import seasons from "@/data/astrology/seasons.json";

export const PLANETS = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"] as const;
export type Planet = (typeof PLANETS)[number];

export type Element = "fire" | "earth" | "air" | "water";
export type Modality = "cardinal" | "fixed" | "mutable";

export type Sign = {
  slug: string;
  name: string;
  glyph: string;
  symbol: string;
  element: Element;
  modality: Modality;
  /** Traditional ruler. */
  ruler: Planet;
  exalted?: Planet;
  detriment: Planet;
  fall?: Planet;
  body: string;
};

const T = "\uFE0E"; // text style, so phones don't swap in the emoji

export const SIGNS: Sign[] = [
  { slug: "aries", name: "Aries", glyph: `\u2648${T}`, symbol: "The Ram", element: "fire", modality: "cardinal", ruler: "Mars", exalted: "Sun", detriment: "Venus", fall: "Saturn", body: "The head" },
  { slug: "taurus", name: "Taurus", glyph: `\u2649${T}`, symbol: "The Bull", element: "earth", modality: "fixed", ruler: "Venus", exalted: "Moon", detriment: "Mars", body: "The neck and throat" },
  { slug: "gemini", name: "Gemini", glyph: `\u264A${T}`, symbol: "The Twins", element: "air", modality: "mutable", ruler: "Mercury", detriment: "Jupiter", body: "The shoulders, arms, and hands" },
  { slug: "cancer", name: "Cancer", glyph: `\u264B${T}`, symbol: "The Crab", element: "water", modality: "cardinal", ruler: "Moon", exalted: "Jupiter", detriment: "Saturn", fall: "Mars", body: "The chest and stomach" },
  { slug: "leo", name: "Leo", glyph: `\u264C${T}`, symbol: "The Lion", element: "fire", modality: "fixed", ruler: "Sun", detriment: "Saturn", body: "The heart and upper back" },
  { slug: "virgo", name: "Virgo", glyph: `\u264D${T}`, symbol: "The Maiden", element: "earth", modality: "mutable", ruler: "Mercury", exalted: "Mercury", detriment: "Jupiter", fall: "Venus", body: "The belly" },
  { slug: "libra", name: "Libra", glyph: `\u264E${T}`, symbol: "The Scales", element: "air", modality: "cardinal", ruler: "Venus", exalted: "Saturn", detriment: "Mars", fall: "Sun", body: "The hips and lower back" },
  { slug: "scorpio", name: "Scorpio", glyph: `\u264F${T}`, symbol: "The Scorpion", element: "water", modality: "fixed", ruler: "Mars", detriment: "Venus", fall: "Moon", body: "The reproductive organs" },
  { slug: "sagittarius", name: "Sagittarius", glyph: `\u2650${T}`, symbol: "The Archer", element: "fire", modality: "mutable", ruler: "Jupiter", detriment: "Mercury", body: "The thighs" },
  { slug: "capricorn", name: "Capricorn", glyph: `\u2651${T}`, symbol: "The Sea-Goat", element: "earth", modality: "cardinal", ruler: "Saturn", exalted: "Mars", detriment: "Moon", fall: "Jupiter", body: "The knees" },
  { slug: "aquarius", name: "Aquarius", glyph: `\u2652${T}`, symbol: "The Water Bearer", element: "air", modality: "fixed", ruler: "Saturn", detriment: "Sun", body: "The shins and ankles" },
  { slug: "pisces", name: "Pisces", glyph: `\u2653${T}`, symbol: "The Fishes", element: "water", modality: "mutable", ruler: "Jupiter", exalted: "Venus", detriment: "Mercury", fall: "Mercury", body: "The feet" },
];

export const signIndex = (slug: string): number => {
  const i = SIGNS.findIndex((s) => s.slug === slug);
  if (i < 0) throw new Error(`Unknown sign "${slug}"`);
  return i;
};
export const getSign = (slug: string): Sign => SIGNS[signIndex(slug)];

/** "a Leo" or "an Aries". */
export const withArticle = (name: string) => `${/^[AEIOU]/.test(name) ? "an" : "a"} ${name}`;

/** "the Moon" and "the Sun", but plain "Venus". */
export const planetName = (p: Planet) => (p === "Sun" || p === "Moon" ? `the ${p}` : p);

/** Which whole sign house `sign` is for somebody with `rising` on the horizon. */
export const houseOf = (sign: number, rising: number): number => ((sign - rising + 12) % 12) + 1;

export function ordinal(n: number): string {
  const s = n % 100 > 10 && n % 100 < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${s}`;
}

// ---------------------------------------------------------------------------
// Seasons. src/data/astrology/seasons.json holds the moment the Sun enters each
// sign (UTC) and, for 2027, a daily noon position for every planet. Add a year
// there and every page, chart, and the home page picks it up.

export type SkyDays = { t0: string; pos: Record<string, number[]> };
export type Season = { start: string; end: string } & Partial<SkyDays>;

const DATA = seasons as unknown as Record<string, Record<string, Season>>;

export function getSeason(slug: string, year: number): Season {
  const s = DATA[slug]?.[String(year)];
  if (!s) throw new Error(`No season dates for ${slug} ${year}`);
  return s;
}

const TZ = "America/Chicago";
const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: TZ, ...o });
export const longDate = (iso: string, year = false) =>
  fmt({ month: "long", day: "numeric", ...(year ? { year: "numeric" } : {}) }).format(new Date(iso));
export const shortDate = (iso: string) => fmt({ month: "short", day: "numeric" }).format(new Date(iso));
export const clockTime = (iso: string) =>
  fmt({ hour: "numeric", minute: "2-digit" }).format(new Date(iso)).replace(/\u202f/g, " ");

/** "January 20 to February 18", with years when the season crosses into the next one. */
export function seasonRange(s: Season): string {
  const y = (iso: string) => fmt({ year: "numeric" }).format(new Date(iso));
  const cross = y(s.start) !== y(s.end);
  return `${longDate(s.start, cross)} to ${longDate(s.end, cross)}`;
}

export type FeatureSeason = {
  slug: string;
  year: number;
  name: string;
  glyph: string;
  start: string;
  end: string;
  range: string;
};

/** Every dated season, in order, for the home page feature. */
export function allSeasons(): FeatureSeason[] {
  return SIGNS.flatMap((sign) =>
    Object.entries(DATA[sign.slug] ?? {}).map(([year, s]) => ({
      slug: sign.slug,
      year: Number(year),
      name: sign.name,
      glyph: sign.glyph,
      start: s.start,
      end: s.end,
      range: seasonRange(s),
    })),
  ).sort((a, b) => a.start.localeCompare(b.start));
}

/** Two weeks before a season starts, the home page moves on to it. */
export const LEAD_DAYS = 14;

export function pickSeason(
  list: FeatureSeason[],
  now: number,
): { featured: FeatureSeason; current: FeatureSeason | null } | null {
  const current = list.find((s) => Date.parse(s.start) <= now && now < Date.parse(s.end)) ?? null;
  const lead = LEAD_DAYS * 864e5;
  const next = list.find((s) => Date.parse(s.start) > now && Date.parse(s.start) - lead <= now) ?? null;
  const featured = next ?? current;
  return featured ? { featured, current: next ? current : null } : null;
}
