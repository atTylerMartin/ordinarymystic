// Shape of one planet page (/astrology/planets/<slug>). The lasting part comes
// first and stays true every year. `years` is newest first: to add 2028, add
// one block at the top of each planet's `years` and one year in `sky.ts`. The
// newest year opens by default and the older ones fold up under it.
//
// Copy may use [label](/path) and **bold**. An internal link to a page that
// isn't registered in routes.ts yet renders as plain text.

import type { PersonId } from "./people";
import type { SignName } from "@/lib/zodiac";

export type PlanetSlug =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn";

export type LabeledText = { label: string; text: string };

export type PlanetYear = {
  year: number;
  title: string;
  /** The year's lesson in one line. Shown on the index too. */
  lesson?: string;
  /** Newest year only: a short sentence added to the search description. */
  search?: string;
  /** First lines under the heading, for someone who just learned their Time Lord. */
  landing: string;
  /** The planet's story for the year, set large. */
  story: string;
  beats: LabeledText[];
  /** Central time. `date` is ISO; `end` makes it a range. */
  dates: { date: string; end?: string; text: string }[];
  timeLord: string[];
  /** Famous people who have this Time Lord in this year. See people.ts for the rules. */
  people?: PersonId[];
  credit?: string;
};

export type PlanetContent = {
  slug: PlanetSlug;
  /** "Mercury", "The Sun" */
  name: string;
  /** Search description. The newest year's `search` is added after it; keep both under 165 characters. */
  description: string;
  /** One line for the index and the top of the page. */
  lede: string;
  intro: string[];
  facts: { day: string; lap: string; perSign: string; retrograde: string; sect: string; joy: string };
  dignity: { home: SignName[]; exaltation: SignName; detriment: SignName[]; fall: SignName };
  means: { paragraphs: string[]; shows: LabeledText[] };
  signs: { home: LabeledText[]; strong: string; struggles: LabeledText[]; note: string };
  timeLord: { paragraphs: string[]; questions: string[] };
  chart: LabeledText[];
  guides: { href: string; label: string }[];
  /** ISO date of the last copy change. Drives the sitemap. */
  updated: string;
  years: PlanetYear[];
};
