// Where each planet is during a year, in US Central time. Generated Dec 30, 2026
// with PyEphem and checked against Astronomy Engine (617 events, largest
// difference 0.008 degrees). Eclipse types are NASA's. To add a year, add one
// block. `from` is the day a planet enters a sign, so the first one is from the year before.

import type { SignName } from "@/lib/zodiac";
import type { PlanetSlug } from "./types";

export type Track = {
  signs: { sign: SignName; from: string }[];
  retrograde: { from: string; to: string }[];
};

export type LunarEvent = {
  date: string;
  kind: "new" | "full";
  degree: number;
  sign: SignName;
  eclipse?: string;
};

type YearSky = Record<Exclude<PlanetSlug, "moon">, Track> & { moon: LunarEvent[] };

export const SKY: Record<number, YearSky> = {
  2027: {
    sun: {
      signs: [
        { sign: "Capricorn", from: "2026-12-21" },
        { sign: "Aquarius", from: "2027-01-20" },
        { sign: "Pisces", from: "2027-02-18" },
        { sign: "Aries", from: "2027-03-20" },
        { sign: "Taurus", from: "2027-04-20" },
        { sign: "Gemini", from: "2027-05-21" },
        { sign: "Cancer", from: "2027-06-21" },
        { sign: "Leo", from: "2027-07-22" },
        { sign: "Virgo", from: "2027-08-23" },
        { sign: "Libra", from: "2027-09-23" },
        { sign: "Scorpio", from: "2027-10-23" },
        { sign: "Sagittarius", from: "2027-11-22" },
        { sign: "Capricorn", from: "2027-12-21" },
      ],
      retrograde: [],
    },
    mercury: {
      signs: [
        { sign: "Capricorn", from: "2026-12-25" },
        { sign: "Aquarius", from: "2027-01-13" },
        { sign: "Pisces", from: "2027-01-31" },
        { sign: "Aquarius", from: "2027-02-18" },
        { sign: "Pisces", from: "2027-03-18" },
        { sign: "Aries", from: "2027-04-08" },
        { sign: "Taurus", from: "2027-04-24" },
        { sign: "Gemini", from: "2027-05-08" },
        { sign: "Cancer", from: "2027-05-28" },
        { sign: "Gemini", from: "2027-06-26" },
        { sign: "Cancer", from: "2027-07-12" },
        { sign: "Leo", from: "2027-08-02" },
        { sign: "Virgo", from: "2027-08-16" },
        { sign: "Libra", from: "2027-09-03" },
        { sign: "Scorpio", from: "2027-09-27" },
        { sign: "Libra", from: "2027-10-16" },
        { sign: "Scorpio", from: "2027-11-09" },
        { sign: "Sagittarius", from: "2027-11-29" },
        { sign: "Capricorn", from: "2027-12-18" },
      ],
      retrograde: [{ from: "2027-02-09", to: "2027-03-03" }, { from: "2027-06-10", to: "2027-07-04" }, { from: "2027-10-07", to: "2027-10-28" }],
    },
    venus: {
      signs: [
        { sign: "Scorpio", from: "2026-12-04" },
        { sign: "Sagittarius", from: "2027-01-07" },
        { sign: "Capricorn", from: "2027-02-03" },
        { sign: "Aquarius", from: "2027-03-01" },
        { sign: "Pisces", from: "2027-03-26" },
        { sign: "Aries", from: "2027-04-19" },
        { sign: "Taurus", from: "2027-05-14" },
        { sign: "Gemini", from: "2027-06-08" },
        { sign: "Cancer", from: "2027-07-02" },
        { sign: "Leo", from: "2027-07-27" },
        { sign: "Virgo", from: "2027-08-20" },
        { sign: "Libra", from: "2027-09-13" },
        { sign: "Scorpio", from: "2027-10-07" },
        { sign: "Sagittarius", from: "2027-11-01" },
        { sign: "Capricorn", from: "2027-11-25" },
        { sign: "Aquarius", from: "2027-12-19" },
      ],
      retrograde: [],
    },
    mars: {
      signs: [
        { sign: "Virgo", from: "2026-11-25" },
        { sign: "Leo", from: "2027-02-21" },
        { sign: "Virgo", from: "2027-05-14" },
        { sign: "Libra", from: "2027-07-15" },
        { sign: "Scorpio", from: "2027-09-01" },
        { sign: "Sagittarius", from: "2027-10-15" },
        { sign: "Capricorn", from: "2027-11-25" },
      ],
      retrograde: [{ from: "2027-01-10", to: "2027-04-01" }],
    },
    jupiter: {
      signs: [
        { sign: "Leo", from: "2026-06-30" },
        { sign: "Virgo", from: "2027-07-25" },
      ],
      retrograde: [{ from: "2027-01-01", to: "2027-04-12" }],
    },
    saturn: {
      signs: [
        { sign: "Aries", from: "2026-02-13" },
      ],
      retrograde: [{ from: "2027-08-09", to: "2027-12-23" }],
    },
    moon: [
      { date: "2027-01-07", kind: "new", degree: 17, sign: "Capricorn" },
      { date: "2027-01-22", kind: "full", degree: 2, sign: "Leo" },
      { date: "2027-02-06", kind: "new", degree: 17, sign: "Aquarius", eclipse: "Annular solar eclipse" },
      { date: "2027-02-20", kind: "full", degree: 2, sign: "Virgo", eclipse: "Penumbral lunar eclipse" },
      { date: "2027-03-08", kind: "new", degree: 17, sign: "Pisces" },
      { date: "2027-03-22", kind: "full", degree: 1, sign: "Libra" },
      { date: "2027-04-06", kind: "new", degree: 16, sign: "Aries" },
      { date: "2027-04-20", kind: "full", degree: 0, sign: "Scorpio" },
      { date: "2027-05-06", kind: "new", degree: 15, sign: "Taurus" },
      { date: "2027-05-20", kind: "full", degree: 29, sign: "Scorpio" },
      { date: "2027-06-04", kind: "new", degree: 13, sign: "Gemini" },
      { date: "2027-06-18", kind: "full", degree: 27, sign: "Sagittarius" },
      { date: "2027-07-03", kind: "new", degree: 11, sign: "Cancer" },
      { date: "2027-07-18", kind: "full", degree: 25, sign: "Capricorn", eclipse: "Penumbral lunar eclipse" },
      { date: "2027-08-02", kind: "new", degree: 9, sign: "Leo", eclipse: "Total solar eclipse" },
      { date: "2027-08-17", kind: "full", degree: 24, sign: "Aquarius", eclipse: "Penumbral lunar eclipse" },
      { date: "2027-08-31", kind: "new", degree: 8, sign: "Virgo" },
      { date: "2027-09-15", kind: "full", degree: 22, sign: "Pisces" },
      { date: "2027-09-29", kind: "new", degree: 6, sign: "Libra" },
      { date: "2027-10-15", kind: "full", degree: 21, sign: "Aries" },
      { date: "2027-10-29", kind: "new", degree: 5, sign: "Scorpio" },
      { date: "2027-11-13", kind: "full", degree: 21, sign: "Taurus" },
      { date: "2027-11-27", kind: "new", degree: 5, sign: "Sagittarius" },
      { date: "2027-12-13", kind: "full", degree: 21, sign: "Gemini" },
      { date: "2027-12-27", kind: "new", degree: 5, sign: "Capricorn" },
    ],
  },
  2026: {
    sun: {
      signs: [
        { sign: "Capricorn", from: "2025-12-21" },
        { sign: "Aquarius", from: "2026-01-19" },
        { sign: "Pisces", from: "2026-02-18" },
        { sign: "Aries", from: "2026-03-20" },
        { sign: "Taurus", from: "2026-04-19" },
        { sign: "Gemini", from: "2026-05-20" },
        { sign: "Cancer", from: "2026-06-21" },
        { sign: "Leo", from: "2026-07-22" },
        { sign: "Virgo", from: "2026-08-22" },
        { sign: "Libra", from: "2026-09-22" },
        { sign: "Scorpio", from: "2026-10-23" },
        { sign: "Sagittarius", from: "2026-11-22" },
        { sign: "Capricorn", from: "2026-12-21" },
      ],
      retrograde: [],
    },
    mercury: {
      signs: [
        { sign: "Sagittarius", from: "2025-12-11" },
        { sign: "Capricorn", from: "2026-01-01" },
        { sign: "Aquarius", from: "2026-01-20" },
        { sign: "Pisces", from: "2026-02-06" },
        { sign: "Aries", from: "2026-04-14" },
        { sign: "Taurus", from: "2026-05-02" },
        { sign: "Gemini", from: "2026-05-17" },
        { sign: "Cancer", from: "2026-06-01" },
        { sign: "Leo", from: "2026-08-09" },
        { sign: "Virgo", from: "2026-08-25" },
        { sign: "Libra", from: "2026-09-10" },
        { sign: "Scorpio", from: "2026-09-30" },
        { sign: "Sagittarius", from: "2026-12-06" },
        { sign: "Capricorn", from: "2026-12-25" },
      ],
      retrograde: [{ from: "2026-02-26", to: "2026-03-20" }, { from: "2026-06-29", to: "2026-07-23" }, { from: "2026-10-24", to: "2026-11-13" }],
    },
    venus: {
      signs: [
        { sign: "Capricorn", from: "2025-12-24" },
        { sign: "Aquarius", from: "2026-01-17" },
        { sign: "Pisces", from: "2026-02-10" },
        { sign: "Aries", from: "2026-03-06" },
        { sign: "Taurus", from: "2026-03-30" },
        { sign: "Gemini", from: "2026-04-23" },
        { sign: "Cancer", from: "2026-05-18" },
        { sign: "Leo", from: "2026-06-13" },
        { sign: "Virgo", from: "2026-07-09" },
        { sign: "Libra", from: "2026-08-06" },
        { sign: "Scorpio", from: "2026-09-10" },
        { sign: "Libra", from: "2026-10-25" },
        { sign: "Scorpio", from: "2026-12-04" },
      ],
      retrograde: [{ from: "2026-10-03", to: "2026-11-13" }],
    },
    mars: {
      signs: [
        { sign: "Capricorn", from: "2025-12-15" },
        { sign: "Aquarius", from: "2026-01-23" },
        { sign: "Pisces", from: "2026-03-02" },
        { sign: "Aries", from: "2026-04-09" },
        { sign: "Taurus", from: "2026-05-18" },
        { sign: "Gemini", from: "2026-06-28" },
        { sign: "Cancer", from: "2026-08-11" },
        { sign: "Leo", from: "2026-09-27" },
        { sign: "Virgo", from: "2026-11-25" },
      ],
      retrograde: [],
    },
    jupiter: {
      signs: [
        { sign: "Cancer", from: "2025-06-09" },
        { sign: "Leo", from: "2026-06-30" },
      ],
      retrograde: [{ from: "2026-01-01", to: "2026-03-10" }, { from: "2026-12-12", to: "2026-12-31" }],
    },
    saturn: {
      signs: [
        { sign: "Pisces", from: "2025-09-01" },
        { sign: "Aries", from: "2026-02-13" },
      ],
      retrograde: [{ from: "2026-07-26", to: "2026-12-10" }],
    },
    moon: [
      { date: "2026-01-03", kind: "full", degree: 13, sign: "Cancer" },
      { date: "2026-01-18", kind: "new", degree: 28, sign: "Capricorn" },
      { date: "2026-02-01", kind: "full", degree: 13, sign: "Leo" },
      { date: "2026-02-17", kind: "new", degree: 28, sign: "Aquarius", eclipse: "Annular solar eclipse" },
      { date: "2026-03-03", kind: "full", degree: 12, sign: "Virgo", eclipse: "Total lunar eclipse" },
      { date: "2026-03-18", kind: "new", degree: 28, sign: "Pisces" },
      { date: "2026-04-01", kind: "full", degree: 12, sign: "Libra" },
      { date: "2026-04-17", kind: "new", degree: 27, sign: "Aries" },
      { date: "2026-05-01", kind: "full", degree: 11, sign: "Scorpio" },
      { date: "2026-05-16", kind: "new", degree: 25, sign: "Taurus" },
      { date: "2026-05-31", kind: "full", degree: 9, sign: "Sagittarius" },
      { date: "2026-06-14", kind: "new", degree: 24, sign: "Gemini" },
      { date: "2026-06-29", kind: "full", degree: 8, sign: "Capricorn" },
      { date: "2026-07-14", kind: "new", degree: 21, sign: "Cancer" },
      { date: "2026-07-29", kind: "full", degree: 6, sign: "Aquarius" },
      { date: "2026-08-12", kind: "new", degree: 20, sign: "Leo", eclipse: "Total solar eclipse" },
      { date: "2026-08-27", kind: "full", degree: 4, sign: "Pisces", eclipse: "Partial lunar eclipse" },
      { date: "2026-09-10", kind: "new", degree: 18, sign: "Virgo" },
      { date: "2026-09-26", kind: "full", degree: 3, sign: "Aries" },
      { date: "2026-10-10", kind: "new", degree: 17, sign: "Libra" },
      { date: "2026-10-25", kind: "full", degree: 2, sign: "Taurus" },
      { date: "2026-11-09", kind: "new", degree: 16, sign: "Scorpio" },
      { date: "2026-11-24", kind: "full", degree: 2, sign: "Gemini" },
      { date: "2026-12-08", kind: "new", degree: 16, sign: "Sagittarius" },
      { date: "2026-12-23", kind: "full", degree: 2, sign: "Cancer" },
    ],
  },
};
