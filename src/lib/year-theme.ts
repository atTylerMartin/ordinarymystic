// Annual profections: count one house for every birthday, starting at birth.
// Age 0 is a first house year, age 1 a second house year, and so on, coming
// back to the first house every twelve years. Needs a birth date only.

export const HOUSE_THEMES = [
  { ordinal: "First", topic: "You, and a fresh start" },
  { ordinal: "Second", topic: "What you earn, own, and value" },
  { ordinal: "Third", topic: "Your voice, siblings, and everyday learning" },
  { ordinal: "Fourth", topic: "Home, family, and roots" },
  { ordinal: "Fifth", topic: "Joy, creativity, romance, and kids" },
  { ordinal: "Sixth", topic: "Daily work, routines, and taking care of yourself" },
  { ordinal: "Seventh", topic: "Partners and close relationships" },
  { ordinal: "Eighth", topic: "Trust, and what you share with other people" },
  { ordinal: "Ninth", topic: "Study, travel, and faith" },
  { ordinal: "Tenth", topic: "Work, reputation, and being seen" },
  { ordinal: "Eleventh", topic: "Friends, community, and hopes" },
  { ordinal: "Twelfth", topic: "Rest, and time behind the scenes" },
] as const;

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

/** House of the year (1 to 12) for the birthday year that starts at `age`. */
export function houseForAge(age: number): number {
  return (((age % 12) + 12) % 12) + 1;
}

export type YearTheme = { house: number; from: string; to: string };

/** The one or two themes a calendar year holds. `month` is 1 to 12. */
export function themesForYear(
  birth: { year: number; month: number; day: number },
  year: number,
): YearTheme[] {
  const age = year - birth.year;
  // February 29 birthdays turn over on February 28 in a common year.
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const day = birth.month === 2 && birth.day === 29 && !leap ? 28 : birth.day;
  const birthday = `${MONTHS[birth.month - 1]} ${day}`;
  if (birth.month === 1 && day === 1) {
    return [{ house: houseForAge(age), from: "January 1", to: "December 31" }];
  }
  return [
    { house: houseForAge(age - 1), from: "January 1", to: birthday },
    { house: houseForAge(age), from: birthday, to: "December 31" },
  ];
}

export function daysInMonth(month: number, year: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}
