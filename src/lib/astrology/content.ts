// Reads content/astrology/signs/<sign>/. `sign.md` is the page about the sign and
// stays true every year. `<year>.md` is that year's season: add 2028.md to a
// sign's folder and it opens first, with the older years folded under it.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { SIGNS } from "@/lib/astrology/signs";

const DIR = path.join(process.cwd(), "content", "astrology", "signs");
const EM_DASH = String.fromCharCode(0x2014);

export type SignFrontmatter = {
  title: string;
  description: string;
  h1: string;
  /** First published and last changed, YYYY-MM-DD. */
  date: string;
  updated: string;
  keywords: string[];
  inShort: string;
  goodAt: string[];
  watchFor: string[];
  sun: string;
  moon: string;
  rising: string;
  /** Tyler's own tarot section. Nothing shows until he fills it in. */
  cards?: string;
};

export type KeyDate = {
  /** The moment, UTC. */
  at: string;
  name: string;
  where?: string;
  note: string;
  kind: "moon" | "eclipse" | "turn" | "meeting" | "move";
};

export type YearFrontmatter = {
  year: number;
  heading: string;
  summary: string;
  /** Said before the section, for one that was written at the time. */
  note?: string;
  dates?: KeyDate[];
  /** One entry per rising sign, by slug. */
  rising?: Record<string, string>;
  questions?: string[];
};

export type SignYear = { fm: YearFrontmatter; body: string };

function read(file: string) {
  const raw = fs.readFileSync(file, "utf8");
  if (raw.includes(EM_DASH)) throw new Error(`${file} contains an em dash`);
  return matter(raw);
}

export function getSignContent(slug: string): {
  fm: SignFrontmatter;
  intro: string;
  body: string;
  years: SignYear[];
} {
  const dir = path.join(DIR, slug);
  const { data, content } = read(path.join(dir, "sign.md"));
  const [intro, body] = content.split("<!-- at a glance -->");
  if (!body) throw new Error(`${slug}/sign.md needs the "at a glance" marker`);
  const years = fs
    .readdirSync(dir)
    .filter((f) => /^\d{4}\.md$/.test(f))
    .sort()
    .reverse()
    .map((f) => {
      const y = read(path.join(dir, f));
      const fm = y.data as YearFrontmatter;
      if (fm.rising) {
        for (const s of SIGNS) if (!fm.rising[s.slug]) throw new Error(`${slug}/${f}: no text for ${s.slug} rising`);
      }
      return { fm, body: y.content };
    });
  return { fm: data as SignFrontmatter, intro, body, years };
}

export const publishedSigns = () => SIGNS.filter((s) => fs.existsSync(path.join(DIR, s.slug, "sign.md")));

/** Frontmatter only, for routes.ts. */
export function signMeta(slug: string): SignFrontmatter {
  return read(path.join(DIR, slug, "sign.md")).data as SignFrontmatter;
}
