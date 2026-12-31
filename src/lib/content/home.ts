// Copy for the homepage hub. Prices come from offerings.ts via the readings
// helpers; nothing here states a number.

import { DIGITAL_TAROT_APP_URL } from "@/lib/config";
import { NEWSLETTER } from "@/lib/content/newsletter";
import { LIVE, LIVE_COPY, RECORDED_COPY, REPORT_2027 } from "@/lib/offerings";
import { LIVE_SCHEDULING, lengthList, priceFrom } from "@/lib/content/readings";

export const HOME = {
  // The strip above the site nav, on the home page only. It hides itself when REPORT_2027 closes.
  report2027: {
    line: `The 2027 Report: your year in astrology and tarot, written by me. $${REPORT_2027.price}, through ${REPORT_2027.closesLabel}.`,
    cta: "See the report",
    href: "/2027",
  },

  h1: "Ordinary Mystic Readings",
  hero: "Grounded tarot readings with Tyler Martin, recorded for you or live over Zoom.",
  heroPrimary: { href: "/readings/recorded", label: "Book a recorded reading" },
  heroSecondary: { href: "/readings/live", label: "See live readings" },

  // The free 2027 guide, under the season card.
  yearAhead: {
    title: "Your 2027 year ahead, for free",
    body: "Pick your rising sign and your age, and you'll see what your year is about and which planet has the lead. There's also a wheel that shows where the planets are on any day of the year.",
    links: [
      { href: "/astrology/signs", label: "The twelve signs" },
      { href: "/astrology/planets", label: "The seven planets" },
    ],
  },

  recorded: {
    kicker: RECORDED_COPY.kicker,
    title: RECORDED_COPY.title,
    lede: RECORDED_COPY.lede,
    link: { href: "/readings/recorded", label: "How recorded readings work" },
  },

  live: {
    kicker: LIVE_COPY.kicker,
    title: LIVE_COPY.title,
    lede: LIVE_COPY.lede,
    detail: `${lengthList(LIVE)}, from ${priceFrom(LIVE)}. I email within ${LIVE_SCHEDULING} of booking to set a time.`,
    link: { href: "/readings/live", label: "See live readings" },
  },

  guides: {
    kicker: "Guides",
    title: "Guides to tarot and astrology",
    link: { href: "/guides", label: "All guides" },
  },

  newsletter: {
    kicker: "Newsletter",
    title: "One note, twice a month",
    body: NEWSLETTER.body,
  },

  readers: {
    kicker: "For readers",
    title: "Tools for your own practice",
    items: [
      {
        title: "Querent",
        body: "A notetaking suite for tarot readings, with an AI companion that learns your reading style and card meanings over time.",
        href: "https://querent.app",
        cta: "Try Querent",
        external: true,
      },
      {
        title: "Digital tarot deck",
        body: "A free deck you can shuffle, pull, and rearrange right in your browser, on your phone or your computer.",
        href: DIGITAL_TAROT_APP_URL,
        cta: "Open the deck",
        external: true,
      },
      {
        title: "Notion tools",
        body: "Notion templates for tracking readings, reflections and how you are really doing, so a practice deepens over time.",
        href: "/tools",
        cta: "Browse tools",
        external: false,
      },
    ],
  },
};
