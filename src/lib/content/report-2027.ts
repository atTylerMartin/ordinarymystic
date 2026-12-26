// Copy for /2027, the 2027 report. Price, cap, closing date and turnaround come
// from REPORT_2027 in offerings.ts and are never typed here.
//
// Tyler writes every report. Part one is one piece per rising sign, shared by
// everyone with that sign, and the page says so. Keep it that way.

import { CONTACT_EMAIL } from "@/lib/config";
import { priceFrom } from "@/lib/content/readings";
import { RECORDED, REPORT_2027 as R, REPORT_2027_FRIENDS as F } from "@/lib/offerings";

export const REPORT_PAGE = {
  name: "The 2027 report",
  h1: "Every year has a theme. Find out what yours is.",
  lede: `A short written report on your 2027: the astrology of your year, three tarot cards pulled just for you, and plain words about what to do with it. In your inbox within ${R.turnaround}.`,
  cta: "Get my 2027 report",
  heroNote: `${R.spots} reports, through ${R.closesLabel}. One payment, nothing to cancel.`,

  intro:
    "I'm Tyler, a tarot reader in Tulsa, Oklahoma. I use tarot and astrology to think through real life, and I don't predict the future.",
  introDigitalTarot: "If you came here from Digital Tarot, I made that too.",

  finder: {
    title: "What's your 2027 about?",
    body: "Astrologers have an old way of finding the theme of a year, and it starts with your birthday. Put yours in and see.",
    privacy: "Your birthday stays on this page. It isn't saved or sent anywhere.",
    button: "Show me",
    resultTitle: (n: number) =>
      n === 1 ? "Your 2027 has one theme" : "Your 2027 has two themes",
    next: "That's the topic. The report is about what to do with it.",
  },

  gets: {
    title: "What lands in your inbox",
    body: "A PDF of about 450 words, short enough to read over coffee and worth coming back to in July. It has two parts.",
    one: {
      label: "Part one",
      title: "Your rising sign's 2027",
      body: "Where your year gets busy, when that shifts, and what you can do with it.",
      note: "I write one of these for each of the twelve rising signs, so everyone who shares yours gets the same piece.",
    },
    two: {
      label: "Part two",
      title: "Only yours",
      items: [
        "Three cards pulled for your year, with a photo of your spread",
        "What I see in them: what to lean into, what to go easy on, and what helps",
        "The two themes of your 2027, and the day one hands over to the other",
        "The planet that guides your year, and where it sits in your chart",
        "Your 2027 solar return, and what it adds to your theme",
      ],
      note: "I write this part for you and nobody else.",
    },
    noTime: {
      title: "Don't know your birth time?",
      body: "Your rising sign depends on it, and I won't guess. I can't read your solar return without it, so you'd get five cards and both themes of your year. That's about 280 words, all of it written for you, at the same price.",
      link: { href: "/guides/why-birth-time", label: "Why birth time matters" },
    },
  },

  fit: {
    title: "This is for you if",
    yes: [
      "You want a direction for the year, and resolutions haven't stuck.",
      "You're curious about astrology and want it in plain English.",
      "You'd take a good question over a big promise.",
      "You'd rather read something twice than sit on a call.",
    ],
    caption: "Me at an in-person reading. The report is in writing.",
    no: "If you want someone to tell you what's going to happen, I'm not your reader. And if you have one pressing question, a recorded reading will do more for you.",
    link: { href: "/readings/recorded", label: `Recorded readings, from ${priceFrom(RECORDED)}` },
  },

  method: {
    title: "The method is a lot older than I am",
    body: [
      "The cards are my own reading. The timing comes from a tradition that astrologers have been using, arguing about, and passing down for a very long time.",
      "It starts with annual profections: count one house of your chart for every birthday, and the house you land on is the topic of your year. The planet that rules it is your guide.",
      "Then I read your solar return, the chart for the moment the Sun comes back to where it was when you were born. It fills in the details.",
    ],
    steps: [
      {
        when: "About 2,000 years ago",
        what: "Astrologers in the ancient Mediterranean count houses to find the topic of a person's year. Counting houses becomes one of the most widely used timing techniques in Hellenistic astrology.",
      },
      {
        when: "The second century",
        what: "Vettius Valens comes back to it again and again in his Anthology, working through one example chart after another.",
      },
      {
        when: "Now",
        what: "Astrologers still teach it. I learned it from Kelly Surtees's classes on annual profections and solar returns. In 2026, I also began my formal education in ancient astrology at Nightlight Astrology, taught by Adam Elenbaas.",
      },
    ],
    close:
      "Old doesn't mean certain. I use it as a way to pay attention, and what you do with your year is up to you.",
    note: "Kelly and Adam are teachers I've learned from. They haven't reviewed this report and don't endorse it.",
    source: {
      href: "https://theastrologypodcast.com/transcripts/ep-153-annual-profections-an-ancient-time-lord-technique/",
      label: "Chris Brennan on annual profections, The Astrology Podcast",
    },
  },

  reviews: {
    title: "What people say after a reading",
    note: "These are about my other readings. The report is new, so it doesn't have reviews yet.",
    more: "Read them in full on the testimonials page",
    // Approved, public testimonials from /testimonials, word for word. An
    // ellipsis marks a cut.
    items: [
      {
        name: "L.B",
        about: "60-minute recorded reading",
        body: "i booked a 60 minute recorded reading, i honestly can’t word how amazing and THOROUGH it turned out to be! i was given my report and video incredibly quick, the astrology and tarot were so informative and gave me the answers to my questions! … The time and care that was taken i’m very grateful for! i HIGHLY recommend to book a reading!! thank you so much!!",
      },
      {
        name: "Yadira",
        about: "Reading with Ordinary Mystic",
        body: "My reading with Ordinary Mystic was amazing. It helped bring to light the answers I had been looking for and I feel like I have a clearer sense of direction in my life path. … I'm grateful we crossed paths. Thank you so much!!",
      },
    ],
  },

  how: {
    title: "How it works",
    steps: [
      {
        title: "Order and send your birthday",
        body: "Checkout asks for your birth date with the year, your birth time, and your birthplace. If you don't know the time, write \"don't know\". You can also name one area for the cards, like love, work, money, or home.",
      },
      {
        title: "I pull your cards and write",
        body: "I look at your chart, pull your cards, take a photo of the spread, and write your part.",
      },
      {
        title: "Your report arrives",
        body: `It comes by email as a PDF, within ${R.turnaround} of when I have your birth details.`,
      },
    ],
  },

  offer: {
    items: [
      "Your rising sign's 2027",
      "Three cards, or five with no birth time",
      "Both themes of your year",
      "A photo of your spread",
    ],
    noTime:
      "No birth time? Write \"don't know\" at checkout. It changes what you get, to five cards and both themes of your year, and you still get everything I can write from your birth date.",
    refund: "Full refund any time before I start writing.",
    pay: "Secure checkout with Stripe.",
    closed: "The 2027 report is closed. Recorded readings are open all year.",
    closedCta: "See recorded readings",
  },

  faqTitle: "Fair questions",
  faq: [
    {
      id: "predict",
      question: "Will this tell me what's going to happen?",
      answer: "No. I write about timing, tendencies, and patterns, and the choices stay yours.",
    },
    {
      id: "believe",
      question: "Do I have to believe in astrology?",
      answer:
        "No. You can read it as a set of good questions about your year, asked at the right time. If a line doesn't fit your life, leave it.",
    },
    {
      id: "just-me",
      question: "Is the whole report written just for me?",
      answer:
        "Part two is. Part one is written for your rising sign, and other people with that sign get it too.",
    },
    {
      id: "no-time",
      question: "What if I don't know my birth time?",
      answer:
        "Write \"don't know\" where checkout asks for it. It changes what you get: five cards in place of three, plus both themes of your year, all of it written for you. I leave out the rising sign part, your guiding planet, and your solar return, because all three depend on the time.",
    },
    {
      id: "rough-time",
      question: "What if I only know roughly when I was born?",
      answer:
        "Put it in at checkout, and tell me how rough it is. A close time often settles your rising sign, and I'll only use what your solar return can still show. If your rising sign could be either of two signs, I'll email you before I write.",
    },
    {
      id: "january",
      question: "What if my birthday is in January or December?",
      answer: "Then one theme covers almost your whole year, and that's where I'll spend the words. I'll read the solar return that goes with it.",
    },
    {
      id: "recorded",
      question: "How is this different from a recorded reading?",
      answer:
        "A recorded reading answers a question you bring, on video, with a written summary. This is a short look at your whole year, in writing only.",
    },
    {
      id: "refund",
      question: "Can I get a refund?",
      answer: `Yes, in full, any time before I start writing. Email me at ${CONTACT_EMAIL}.`,
    },
  ],

  final: {
    title: "Give your year a place to start",
    body: "Two themes, three cards, and a page or two you can come back to.",
  },
};

/** /2027/friends: the same page at REPORT_2027_FRIENDS' price. Only these lines
 * differ, so an edit to REPORT_PAGE reaches both pages. */
export const REPORT_FRIENDS = {
  title: "The 2027 Report, for Digital Tarot friends",
  description: "A thank you price on the 2027 report, for people who helped with Digital Tarot.",
  thanksTitle: "Thank you for your help with Digital Tarot",
  thanksBody: `You tried it and took the time to tell me what you thought, and that means a lot to me. As a thank you, your 2027 report is $${F.price}.`,
  heroNote: `Up to ${F.spots} at this price, through ${R.closesLabel}. One payment, nothing to cancel.`,
};

export const THANKS_REPORT = {
  title: "Thank you. Your 2027 report is on my list.",
  have: `I have your birth details from checkout, so there's nothing else you need to do. Your report arrives by email as a PDF within ${R.turnaround}.`,
  missing:
    "Need to fix a birth detail, send a birth time you've tracked down, or change the area for your cards? Use the button below before I start writing.",
  mailtoLabel: "Email me",
  mailtoSubject: "My 2027 report",
  mailtoBody:
    "The email I ordered with:\n\nA birth detail to add or fix:\n\nOne area for the cards (love, work, money, home), if I want to change it:\n",
};
