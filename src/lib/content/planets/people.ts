// Famous people for the "having this Time Lord too" part of each planet's year.
// Rules: living people only, and a rising sign only counts if the birth time has
// an AA Rodden rating (it comes from a birth certificate or birth record).
//
// Checked 2026-12-30: birth times and AA ratings on Astrotheme (Billie Eilish and
// her 12:17 PM birth certificate on Astro-Databank too), birthdays on Wikipedia,
// and every rising sign recalculated from the birth time. Nobody here has a rising
// sign within three degrees of changing. The Time Lords are counted on the page,
// so only the birthday and the rising sign are stored.
//
// Before reusing someone for a new year, check that they're still living.

import type { SignName } from "@/lib/zodiac";

export type Person = { name: string; as: string; rising: SignName; born: string };

export const PEOPLE = {
  streisand: { name: "Barbra Streisand", as: "singer and actor", rising: "Aries", born: "1942-04-24" },
  eilish: { name: "Billie Eilish", as: "singer", rising: "Aries", born: "2001-12-18" },
  serena: { name: "Serena Williams", as: "tennis champion", rising: "Taurus", born: "1981-09-26" },
  springsteen: { name: "Bruce Springsteen", as: "songwriter", rising: "Gemini", born: "1949-09-23" },
  cher: { name: "Cher", as: "singer and actor", rising: "Cancer", born: "1946-05-20" },
  hanks: { name: "Tom Hanks", as: "actor", rising: "Virgo", born: "1956-07-09" },
  dylan: { name: "Bob Dylan", as: "songwriter", rising: "Sagittarius", born: "1941-05-24" },
  obama: { name: "Barack Obama", as: "former president", rising: "Aquarius", born: "1961-08-04" },
  whoopi: { name: "Whoopi Goldberg", as: "actor and host", rising: "Aquarius", born: "1955-11-13" },
  clooney: { name: "George Clooney", as: "actor", rising: "Pisces", born: "1961-05-06" },
  paltrow: { name: "Gwyneth Paltrow", as: "actor", rising: "Pisces", born: "1972-09-27" },
} satisfies Record<string, Person>;

export type PersonId = keyof typeof PEOPLE;
