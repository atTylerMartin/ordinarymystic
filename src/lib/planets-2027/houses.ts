// Whole sign houses for the 2027 guide, worked out from the sign numbers so the page never
// types a house by hand. Signs are 0 (Aries) to 11 (Pisces).

import { houseForAge } from "@/lib/year-theme";

export const SIGN_NAMES = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
] as const;

export type Planet = "Sun" | "Moon" | "Mercury" | "Venus" | "Mars" | "Jupiter" | "Saturn";

/** The traditional ruler of each sign, Aries first. */
export const RULERS: Planet[] = [
  "Mars",
  "Venus",
  "Mercury",
  "Moon",
  "Sun",
  "Mercury",
  "Venus",
  "Mars",
  "Jupiter",
  "Saturn",
  "Saturn",
  "Jupiter",
];

/** Which house (1 to 12) a sign is, counted from the rising sign. */
export const houseOf = (sign: number, rising: number) => ((sign - rising + 12) % 12) + 1;

/** The planet of the year (Time Lord) for a rising sign and an age. */
export const planetForAge = (rising: number, age: number): Planet =>
  RULERS[(rising + houseForAge(age) - 1) % 12];

export function ordinal(n: number): string {
  const suffix = n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th";
  return `${n}${suffix}`;
}

const [ARIES, LEO, VIRGO, CAPRICORN, AQUARIUS] = [0, 4, 5, 9, 10];

/** Where the big 2027 transits land for a rising sign. */
export function landing(rising: number): { label: string; value: string }[] {
  const h = (sign: number) => ordinal(houseOf(sign, rising));
  return [
    { label: "Mars retrograde", value: `${h(VIRGO)} house, then ${h(LEO)}` },
    { label: "Jupiter", value: `${h(LEO)}, then ${h(VIRGO)} from late July` },
    { label: "Saturn", value: `${h(ARIES)} house all year` },
    {
      label: "Eclipses",
      value: `${h(AQUARIUS)} (two), ${h(VIRGO)}, ${h(CAPRICORN)}, and ${h(LEO)}`,
    },
  ];
}
