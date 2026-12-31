import type { PlanetContent } from "./types";

export const mercury: PlanetContent = {
  slug: "mercury",
  name: "Mercury",
  description:
    "What Mercury means in astrology, the signs it rules, and what a Mercury Time Lord year is like.",
  lede: "Mercury is how you think, talk, learn, and get things from one place to another.",
  intro: [
    "Most people meet Mercury because their phone died and somebody said it was in retrograde. That's a little unfair to him, since he's only backwards for about nine weeks a year, and the rest of the time he's the reason you can find the right word, fix the spreadsheet, and text your sister back.",
    "So this page starts with who Mercury is when he isn't in the news, and then we'll get into what he's up to this year.",
  ],
  facts: {
    day: "Wednesday",
    lap: "About a year",
    perSign: "Two to three weeks, or up to ten with a retrograde",
    retrograde: "Three or four times a year, about three weeks each",
    sect: "Day if he rises before the Sun, night if he sets after",
    joy: "1st house",
  },
  dignity: {
    home: ["Gemini", "Virgo"],
    exaltation: "Virgo",
    detriment: ["Sagittarius", "Pisces"],
    fall: "Pisces",
  },
  means: {
    paragraphs: [
      "Mercury is the planet of the in-between. He carries messages, makes trades, asks the follow-up question, and notices that the numbers in column C don't add up. In the old texts he looks after writing, teaching, business, and younger siblings, and all of those are about something moving from one person to another.",
      "He's also the hardest planet to pin down. The tradition calls Venus and Jupiter helpful and Mars and Saturn difficult, and then it gets to Mercury and says it depends on who he's with. He picks up the mood of whatever planet he's closest to, a lot like a kid who comes home from a friend's house talking exactly like that friend.",
    ],
    shows: [
      { label: "Talking and writing", text: "Emails, contracts, group chats, and the thing you wish you'd said in the car." },
      { label: "Learning", text: "How you take something in, and whether you need to see it, say it, or do it wrong twice first." },
      { label: "Buying and selling", text: "Deals, negotiating, side work, and anything with an invoice." },
      { label: "Small trips and errands", text: "The commute, the post office, and the part you had to go back to the hardware store for." },
      { label: "Siblings and neighbors", text: "The people you talk to all the time without planning to." },
    ],
  },
  signs: {
    home: [
      { label: "Gemini", text: "Here he's quick and curious, and he'd like to have nine tabs open. He's gathering, asking, and introducing people to each other." },
      { label: "Virgo", text: "Here he sits down with everything he gathered and sorts it. This is the editor, the mechanic, and the friend who actually reads the instructions." },
    ],
    strong: "Virgo is also his exaltation, so it's the one sign where Mercury is both at home and the guest of honor. No other planet gets both in the same place. When he's there, details turn into something you can use.",
    struggles: [
      { label: "Sagittarius (detriment)", text: "He wants the exact quote, and Sagittarius wants the big idea by Thursday. He can be a wonderful storyteller here, and I'd still double check the dates." },
      { label: "Pisces (detriment and fall)", text: "He's in water and everything's connected to everything, so it's hard to pull out one clean sentence. Poets do fine with this. Tax forms are harder." },
    ],
    note: "A hard sign doesn't mean you're bad at thinking. It tells you Mercury has to work differently there, and plenty of good writers and teachers have him in Pisces.",
  },
  timeLord: {
    paragraphs: [
      "A Mercury year tends to be busy in small ways. There's a lot of paperwork, conversation, studying, and driving around, and the big things often come to you through a message, a class, or somebody you happened to talk to.",
      "Because Mercury picks up on whoever's near him, your own chart matters even more than usual. If he's sitting next to Saturn when you were born, this may be a year of serious study. If he's with Venus, it might be more about what you make and who you're talking to while you make it.",
      "He also goes retrograde three times most years, so I'd build in some time to go back over things. If a conversation has to happen twice this year, that's pretty normal.",
    ],
    questions: [
      "What do I already know that I haven't written down or said out loud yet?",
      "What do I want to learn this year, and who could teach me?",
      "Which conversation have I been having in my head instead of with the person?",
    ],
  },
  chart: [
    { label: "Find the sign", text: "It'll be the same sign as your Sun or the one right before or after it, because Mercury never gets more than about 28 degrees away." },
    { label: "Find the house", text: "That's the part of life where you do your thinking out loud. In the 10th house it shows up at work, and in the 4th it might be mostly at the kitchen table." },
    { label: "Look at who's with him", text: "Any planet in the same sign changes how he sounds, so read the two together before you decide anything." },
    { label: "Check for retrograde", text: "About one in five people are born with it. I wrote a whole guide on [what a natal retrograde means](/guides/natal-retrograde-planets), and it's better news than you'd think." },
  ],
  guides: [
    { href: "/guides/natal-retrograde-planets", label: "Retrograde planets in a natal chart" },
    { href: "/guides/how-to-read-a-birth-chart", label: "How to read a birth chart" },
  ],
  updated: "2026-12-30",
  years: [
    {
      year: 2027,
      title: "Mercury in 2027: the study guide and the final",
      lesson: "Put words and structure to what you already know.",
      search: "Plus Mercury in 2027, with every retrograde date.",
      landing:
        "If you just found out Mercury is your Time Lord, this is what your planet is walking into this year. If you're here for the retrograde dates, they're in the list below.",
      story:
        "Think of a really strict teacher who gives you a study guide at the beginning of the year. In August Jupiter comes to you and helps you put it into words, and then the final comes along, and the teacher’s like, did you use what I gave you?",
      beats: [
        { label: "The study guide (February)", text: "Mercury turns retrograde in Pisces on February 9 and backs into Aquarius on February 18. Aquarius is Saturn's own sign, so that's where the strict teacher hands him some structure. He meets the Sun that same day, and it's a good place to take a breath, because you're about halfway through. It isn't a quiet library, though. There are eclipses on February 6 and 20, and Mars is across from him on February 7, February 16, and March 11." },
        { label: "The practice round (June)", text: "He's retrograde again from June 10 to July 4, from Cancer back into Gemini. It's the same lesson, and it feels softer, because this time he ends up in his own sign. Venus stops by on July 1." },
        { label: "Jupiter comes to him (August)", text: "He starts fresh with the Sun on August 11, gets some friendly time with Saturn on August 15, and meets Jupiter in Virgo on August 19. Virgo is Mercury's home and his exaltation, so he's a really good host. If you've been trying to explain something all year, this is a nice stretch to try again." },
        { label: "The final (September to November)", text: "He faces Saturn three times, on September 23, October 20, and November 4, and the middle one lands during his last retrograde. So he's still changing his answers while the teacher's collecting the papers. It's serious, and if you used the study guide, it can also be the part where you find out how much you know." },
        { label: "The longer story", text: "In 2026 every Mercury retrograde was in a water sign. In 2027 each one starts in water and backs into air, and in 2028 they're all in air. The tradition calls the water signs mute and the air signs talkative, so I think of it as feeling it first, then finding the words, and then being able to talk about it." },
      ],
      dates: [
        { date: "2027-02-09", end: "2027-03-03", text: "First retrograde, from 5 Pisces back to 20 Aquarius" },
        { date: "2027-02-18", text: "Meets the Sun at 29 Aquarius, the middle of the retrograde" },
        { date: "2027-04-19", text: "Meets Saturn at 19 Aries" },
        { date: "2027-06-10", end: "2027-07-04", text: "Second retrograde, from 6 Cancer back to 27 Gemini" },
        { date: "2027-08-11", text: "Meets Venus and the Sun in Leo on the same day" },
        { date: "2027-08-16", end: "2027-09-03", text: "At home in Virgo" },
        { date: "2027-08-19", text: "Meets Jupiter at 5 Virgo" },
        { date: "2027-09-23", text: "Faces Saturn for the first time" },
        { date: "2027-10-07", end: "2027-10-28", text: "Third retrograde, from 4 Scorpio back to 19 Libra" },
        { date: "2027-10-20", text: "Faces Saturn again, this time retrograde" },
        { date: "2027-11-04", text: "Faces Saturn for the third and last time" },
      ],
      timeLord: [
        "If Mercury's your Time Lord for any part of 2027, the lesson I'd take is to put words and structure to what you already know. February is for getting organized, August is for saying it out loud, and the fall is for seeing whether it holds up.",
        "To see where that happens for you, find Aquarius, Gemini, Virgo, and Libra in your chart. Those are the houses where Mercury spends his most important weeks this year.",
      ],
      people: ["clooney", "paltrow", "eilish"],
      credit:
        "Reading these years as a bridge from water to air is something [Chris Brennan and Austin Coppock talk about in their 2027 forecast](https://theastrologypodcast.com/transcripts/tap-ep-562-transcript-2027-year-ahead-astrology-forecast/).",
    },
    {
      year: 2026,
      title: "Mercury in 2026: running on a feeling",
      landing: "A look back at 2026, in case you want to see how the story started.",
      story:
        "Mercury runs 2026 on a feeling, and his notes are all over the place. He almost catches up to Jupiter in June, turns around right before he gets there, and has to try again in August.",
      beats: [
        { label: "On a feeling", text: "All three retrogrades were in water: Pisces from February 26 to March 20, Cancer from June 29 to July 23, and Scorpio from October 24 to November 13." },
        { label: "Notes all over the place", text: "He was in Pisces from February 6 to April 14, which is a long time in his hardest sign. Jupiter was strong in Cancer and trined him three times, so there was help around. Mercury just wasn't in great shape to use it." },
        { label: "Almost catching Jupiter", text: "He got within about 3 degrees in late June and turned retrograde on June 29, and Jupiter left for Leo that night. They finally met on August 15." },
        { label: "Meeting the new teacher", text: "He met Saturn on April 20, less than a week after he got out of Pisces, and faced him on September 18. Saturn was brand new in Aries and didn't have a study guide ready yet." },
        { label: "The whiteboard", text: "He met Venus on October 6, three days after she turned retrograde, and by the end of the month he was retrograde too." },
      ],
      dates: [
        { date: "2026-02-26", end: "2026-03-20", text: "Retrograde in Pisces" },
        { date: "2026-04-20", text: "Met Saturn at 7 Aries" },
        { date: "2026-06-29", end: "2026-07-23", text: "Retrograde in Cancer" },
        { date: "2026-08-15", text: "Met Jupiter at 10 Leo" },
        { date: "2026-09-18", text: "Faced Saturn" },
        { date: "2026-10-24", end: "2026-11-13", text: "Retrograde in Scorpio" },
      ],
      timeLord: [
        "If you were in a Mercury year in 2026 and you had strong feelings about something and no good way to explain it, that fits. The words were always going to come later.",
      ],
    },
  ],
};
