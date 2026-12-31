// Copy for /astrology/2027, the free 2027 guide. The report it points to is sold on /2027;
// its price and closing date come from REPORT_2027 and are never typed here.
//
// Every date is US Central and was checked against src/lib/planets-2027/events.json by
// scripts/check-year-ahead.mjs (npm run check:year-ahead). Run it after changing a date.
// Nothing on this page predicts what will happen to anybody. Keep it that way.

import { RECORDED, REPORT_2027 as R } from "@/lib/offerings";
import { priceFrom } from "@/lib/content/readings";

export const YEAR_AHEAD_PATH = "/astrology/2027";

export const YEAR_AHEAD = {
  h1: "Your 2027 year ahead, and what the planets are doing",
  intro: [
    "I've been spending a lot of time with the astrology of 2027, and the more I looked at it, the more it felt like a play. There are seven planets in the cast, they keep running into each other, and on Thanksgiving two of them walk back into the same sign where the story started, except now they've learned a few things.",
    "So I made this page for anybody who wants to look at the year ahead. You can watch the whole story, move the planets around yourself, look up your rising sign, or just come back in October when you can't remember if Mercury's retrograde.",
    "I'm Tyler. I read tarot and astrology, and I don't predict the future. I think of all this as something to pay attention with, and what you do with your year is still up to you.",
  ],

  jumps: [
    { href: "#your-2027", label: "Find your part" },
    { href: "#sky", label: "The wheel" },
    { href: "#dates", label: "Key dates" },
    { href: "#story", label: "The story and video" },
    { href: "#rising", label: "Your rising sign" },
    { href: "#planets", label: "The seven planets" },
    { href: "#questions", label: "Questions" },
  ],

  short: {
    title: "2027 in a minute",
    body: [
      "If 2026 was the year we made the plans, I think 2027 is the year we find out what it actually takes to make those plans a reality.",
      "The winter's slow going, because Mars is retrograde from January 10 to April 1. In the first two weeks of April things start moving again, and Jupiter and Saturn finally help each other out. In late July Jupiter moves into Virgo, so growth starts to look a lot like fixing things. Then in the fall almost everybody has to go sit down with Saturn and show their work.",
    ],
  },

  dates: {
    title: "The big 2027 dates",
    body: "These are the big ones. Tap a date and the wheel goes right to it. Everything's in US Central time, so if another site is off by a day, that's usually why.",
    // `go` is a scene id in src/lib/planets-2027/scenes.ts, or a UTC time.
    rows: [
      { when: "January 10 to April 1", what: "Mars retrograde", more: "From Virgo back into Leo", go: "mars-rx" },
      { when: "February 6", what: "Solar eclipse in Aquarius", more: "An annular one, so the Sun shows as a ring", go: "eclipse-feb" },
      { when: "February 9 to March 3", what: "Mercury retrograde", more: "From Pisces back into Aquarius", go: "merc-1" },
      { when: "April 3 and July 11", what: "Jupiter trine Saturn", more: "The two big planets on good terms", go: "forward" },
      { when: "April 12", what: "Jupiter goes direct in Leo", more: "He's been retrograde since December", go: "spring" },
      { when: "June 10 to July 4", what: "Mercury retrograde", more: "From Cancer back into Gemini", go: "merc-2" },
      { when: "July 25", what: "Jupiter enters Virgo", more: "Just before midnight Central, so it's July 26 on the East Coast", go: "jup-virgo" },
      { when: "August 2", what: "Total solar eclipse in Leo", more: "Seen from Spain, North Africa, and the Middle East", go: "eclipse-aug" },
      { when: "August 9 to December 23", what: "Saturn retrograde", more: "All of it in Aries", go: "2027-08-09T18:07:00Z" },
      { when: "August 11", what: "Mercury and Venus both meet the Sun", more: "In Leo, on the same day", go: "leo-pile" },
      { when: "October 7 to 28", what: "Mercury retrograde", more: "From Scorpio back into Libra", go: "merc-3" },
      { when: "November 24", what: "Venus meets Mars", more: "At the very end of Sagittarius, the day before they both enter Capricorn", go: "finish" },
    ],
  },

  wheel: {
    title: "See where the planets are on any day of 2027",
    body: "Drag through the year and watch where everybody goes. Tap a planet to follow its whole path, and when it doubles back and makes a loop, that's a retrograde.",
  },

  story: {
    title: "The story of 2027, in five acts",
    body: "The video's just under six minutes, with music and the words on screen. Nobody's talking in it, so you can watch it with the sound off. The whole script's written out here, too, if you'd rather read it.",
    acts: [
      { title: "Before the curtain", note: "" },
      {
        title: "Act one: the plans fall apart",
        note: "January to March. If you made a big plan last year and it's already giving you trouble, you're in good company, because Mars spends the winter going back over things, and Mercury joins him in February. I'd treat it as a time for finding out what doesn't work while it's still easy to change.",
      },
      {
        title: "Act two: a new way forward",
        note: "April to early July. This is where the whole play turns, and it only takes about two weeks. Everybody comes out of it with a better idea of what the work's going to take.",
      },
      {
        title: "Act three: the workshop",
        note: "July and August. Jupiter moves into the sign Mars just finished tearing up, and one at a time the others stop by to fix something. It's the busiest stretch of the year.",
      },
      {
        title: "Act four: the examination",
        note: "September and October. They each go show Saturn what they've got. It's a check on whether the thing holds up, and nobody's in trouble.",
      },
      {
        title: "Act five: putting it into practice",
        note: "November. Venus and Mars find each other again, and this time they know how to build it.",
      },
      {
        title: "Epilogue: the next assignment",
        note: "December. There's already something else on the desk.",
      },
    ],
  },

  retro: {
    title: "Every retrograde in 2027",
    body: "Mercury goes retrograde three times, Mars once, and Venus not at all. A retrograde only looks like a planet going backward, because of where we're watching from. In astrology it's a time for going back over something, so I'd use it to revise, repair, and finish. You're still allowed to sign things and buy a phone.",
    rows: [
      ["Mercury", "February 9 to March 3", "Pisces into Aquarius"],
      ["Mercury", "June 10 to July 4", "Cancer into Gemini"],
      ["Mercury", "October 7 to 28", "Scorpio into Libra"],
      ["Mars", "January 10 to April 1", "Virgo into Leo"],
      ["Jupiter", "Until April 12", "Leo"],
      ["Saturn", "August 9 to December 23", "Aries"],
      ["Uranus", "Until February 8, and again from September 15", "Gemini"],
      ["Neptune", "July 9 to December 15", "Aries"],
      ["Pluto", "May 8 to October 17", "Aquarius"],
    ],
    after: "Uranus, Neptune, and Pluto spend months of every year retrograde, so I wouldn't rearrange your life around those. If you were born during a retrograde, I wrote about that, too.",
    link: { href: "/guides/natal-retrograde-planets", label: "Retrograde planets in a birth chart" },
  },

  eclipses: {
    title: "The five eclipses of 2027",
    body: "There are two solar eclipses and three lunar ones, and you can't see either of the solar ones from here in Tulsa. All three lunar eclipses are the faint kind, where the Moon only gets a little dimmer. Eclipses have a dramatic reputation, and I'd use them the way I'd use any new or full moon, as a day to notice what's starting and what's wrapping up.",
    rows: [
      ["February 6", "Annular solar eclipse", "17° Aquarius"],
      ["February 20", "Penumbral lunar eclipse", "2° Virgo"],
      ["July 18", "Penumbral lunar eclipse", "25° Capricorn"],
      ["August 2", "Total solar eclipse", "9° Leo"],
      ["August 17", "Penumbral lunar eclipse", "24° Aquarius"],
    ],
    after: "The one on July 18 barely touches the edge of the Earth's shadow, so nobody's going to notice it. If you have something in your chart close to one of those degrees, that's the eclipse I'd pay the most attention to.",
  },

  rising: {
    title: "2027 for your rising sign",
    body: [
      "This is where we set the stage. Your rising sign tells you which part of your life each planet walks into this year, so find yours here, and if you only know your Sun sign, that's okay! Your rising sign is whatever sign was coming up in the east when you were born, so you need your birth time to find it. You might have to dig out your birth certificate or text your mom.",
      "Here's what to look for. Jupiter always lands right where Mars got started, so for every sign, the part of life that got messy in the winter is the part that gets some help in late July. Chris Brennan and Austin Coppock talk about that one on The Astrology Podcast, and I think it's one of the most useful things to know about this year.",
    ],
    links: [
      { href: "/guides/why-birth-time", label: "Why your birth time matters" },
      { href: "/guides/what-the-houses-actually-describe", label: "What the houses describe" },
    ],
    signs: [
      {
        sign: "Aries",
        planet: "Mars",
        text: "If your 2027's slow to get going, that's okay, because your planet's at training camp until April 1. Mars backs up from your daily work into the things you love, so fix the part of your day that wears you out, and then go back to what you enjoy. Saturn's in your sign all year, too, which can feel like having a strict teacher follow you around. He's helping you find out what you can really carry. In late July Jupiter moves into your house of routines, and it's a good time to build habits that hold.",
        question: "What are you pushing that would go better with patience?",
      },
      {
        sign: "Taurus",
        planet: "Venus",
        text: "I've got good news, because your planet's Venus and she doesn't go retrograde at all in 2027. Mars does, and he backs up from your house of creativity, romance, and kids into your house of home, so that old project in the closet might be worth a second try. On May 7 Venus meets Saturn in the quietest part of your chart, which makes it a good week to look at what's been wearing you out where nobody sees it. She comes home to your sign a week later. In late July Jupiter moves into your house of fun, so make things, go on dates, and play a little.",
        question: "When did you last make something just for fun?",
      },
      {
        sign: "Gemini",
        planet: "Mercury",
        text: "You know that thing you've been trying to explain for a year, and it never comes out right? 2027's a good year to work on the words for it. Mercury's your planet, and yes, he goes retrograde three times, but the one in June backs into your own sign, where he's a lot more comfortable. Mars goes from your house of home into your house of communication this winter, so give house projects extra time, and hard conversations, too. Then in late July Jupiter moves into your house of home, and there's more room to settle in.",
        question: "What would make home feel more like yours? It can be as small as a lamp.",
      },
      {
        sign: "Cancer",
        planet: "the Moon",
        text: "If there's a text you've typed out four times and still haven't sent, this one's for you. Mars backs up from your house of communication into your house of money, so reread things before you hit send, and go look for the subscription you forgot about. Your planet's the Moon, and she moves fast, so your year tends to move in small steps. In late July Jupiter comes into your house of communication, and the new moon on August 31 is right next to him. That seems like a pretty good day to send the text.",
        question: "What have you been meaning to tell somebody?",
      },
      {
        sign: "Leo",
        planet: "the Sun",
        text: "This one's mine, too, so let's talk about our year. We've had Jupiter staying with us since last summer, and Mars moves back in from February 21 to May 14, so it's a full house. Mars starts out in our house of money, so I'd look at the budget first, and then at how hard we're pushing. The total solar eclipse on August 2 is in our sign, about a week after Jupiter leaves. By then he's in our house of money, and it's a good time to think about how we earn and what we charge.",
        question: "What are you good at that you keep giving away for free?",
      },
      {
        sign: "Virgo",
        planet: "Mercury",
        text: "Both of the big stories this year happen in your sign. Mars goes retrograde there on January 10 and backs up into your house of rest, so if you feel like you're pushing and nothing's moving, you're not doing it wrong. It's a good time to actually rest. In February your planet, Mercury, backs up from your house of relationships into your house of routines, and if the same conversation keeps coming up, it might really be about the calendar. Then in late July Jupiter moves into your sign for about a year, and Mercury meets him there on August 19, so you've got some help.",
        question: "What would you start if you trusted your own pace?",
      },
      {
        sign: "Libra",
        planet: "Venus",
        text: "You know when plans get canceled and you're kind of thrilled about it? 2027's a good year to stop apologizing for that. Mars backs up from your house of rest and privacy into your house of friends, so notice what's draining you, and which group chats still fit. Saturn's in your house of partnership all year, and your planet, Venus, runs into him twice. On May 7 he gives her a warning, and on October 4 she's home in your sign and ready to answer him. In late July Jupiter moves into your house of rest, so there's good work to do where nobody's watching.",
        question: "What does real rest look like for you?",
      },
      {
        sign: "Scorpio",
        planet: "Mars",
        text: "Your planet's the one that goes to training camp this winter, so this year's story is kind of yours. Mars backs up from your house of friends into your house of career, and it's a good time to look at who you're teaming up with, and whether you still want to go where you're headed. On September 1 he comes home to your sign, and he's a lot more comfortable there. In late July Jupiter moves into your house of friends, so the place that slowed you down in the winter is where you can start meeting people and joining things.",
        question: "Which friendships give you energy, and which ones are just habit?",
      },
      {
        sign: "Sagittarius",
        planet: "Jupiter",
        text: "If you've already got a big work plan for 2027, I'd write it in pencil for now. Mars backs up from your house of career into your house of learning and travel, so it's a good winter to rework the plan before you push it. Your planet's Jupiter, and he spends the first half of the year in that house of learning, and then in late July he moves into your house of career. So you study it first, and then people see it. On November 24 Venus and Mars meet in your sign, and the big reunion's at your place.",
        question: "If nobody was grading you, what work would you pick?",
      },
      {
        sign: "Capricorn",
        planet: "Saturn",
        text: "Your planet's the strict teacher in this story, and this year he's making house calls, because he's in your house of home and family all year. Jupiter helps him out on April 3 and July 11, and he goes back over the work from August to December. Mars backs up from your house of travel and learning into your house of shared money, so double check your trips, and anything you split with somebody. In late July Jupiter moves into your house of learning, so go somewhere, or take a class. And on November 25 Venus and Mars both walk into your sign.",
        question: "What did you used to believe that doesn't fit you anymore?",
      },
      {
        sign: "Aquarius",
        planet: "Saturn",
        text: "You get two eclipses in your sign, on February 6 and August 17, and in between them Mercury picks up his study guide there, too. So a lot of this year is about you and how you say things, especially with your planet, Saturn, in your house of communication all year. Mars backs up from your house of shared money into your house of relationships, so take the money talks slowly, one at a time. In late July Jupiter moves into the house of what you share with other people, and it's a good time to practice letting somebody help.",
        question: "Where could you let somebody carry part of the load? If the answer's just the dishes, that counts.",
      },
      {
        sign: "Pisces",
        planet: "Jupiter",
        text: "I'm a Pisces Sun, so I feel like we're at least cousins. Mars starts out in your house of partnership this winter and backs up into your house of daily work, so the same old argument might really be about the laundry. Mercury's first retrograde starts in your sign on February 9, so give yourself extra time to say what you mean. Your planet's Jupiter, and he's in that house of daily work until late July, when he moves into your house of partnership. It's a good time to ask for what you want from the people closest to you.",
        question: "What do you keep hoping people will just guess?",
      },
    ],
  },

  picker: {
    title: "Find your part in 2027",
    // The frame is Tyler's (Dec 30, 2026): the rising sign is the stage, the seven planets are
    // the players, and the Time Lord has the lead. Uranus, Neptune, and Pluto are the scenery,
    // and the wheel is the theater, so "the stage" only ever means the rising sign.
    body: [
      "Your rising sign sets the stage. It's the environment, it's the ambiance, and that's where most people stop. But now we bring in the players, and every birthday, one of those seven planets gets the lead role in your year.",
      "Astrologers call that planet your Time Lord, which sounds like Doctor Who, and they've been doing this for about 2,000 years. Pick your rising sign, slide to the age you're turning, and I'll show you who's got the lead and what I'd read first.",
    ],
    stage: "Your stage",
    lead: "In the lead",
    noTime: "Don't know your rising sign?",
    empty: "Pick your rising sign, and your year shows up right here.",
    next: "What I'd read first",
    privacy: "This stays on the page. It isn't saved or sent anywhere.",
    fromPlanets: "Find out who has the lead in your year",
  },

  planets: {
    title: "The seven planets in 2027",
    body: "That's the stage, so now let's meet the players. Astrologers have been counting the Sun and Moon as planets for a very long time, so that's how we get to seven. Everybody has all of them somewhere in their chart. If one of them rules your rising sign, or has the lead role in your year, that's the one I'd read first.",
    list: [
      {
        name: "Mercury",
        title: "Mercury in 2027: the study guide",
        rules: "Gemini or Virgo rising",
        text: [
          "Think of a really strict teacher who hands you a study guide at the beginning of the year, and they're like, hey, I don't usually do this, but I really want you to succeed. In 2027 Saturn's the teacher and Mercury's the student.",
          "In 2026 all three Mercury retrogrades were in water signs, so there was a lot of feeling and not a lot of words for it. This year each one starts in water and backs into air, where Mercury's a lot chattier. In August Jupiter meets him in Virgo and helps him put it into words. Then the final comes along, and he sits across from Saturn on September 23, October 20, and November 4, still changing his answers.",
        ],
        lesson: "Put words and structure to what you already know.",
        question: "What's something you know how to do, and you've never had to explain it to anybody?",
      },
      {
        name: "Venus",
        title: "Venus in 2027: back from the whiteboard",
        rules: "Taurus or Libra rising",
        text: [
          "Venus spent the fall of 2026 standing at a whiteboard, rethinking everything she wanted. In 2027 she's made the choices, and now she's carrying them out. There's no Venus retrograde this year, and the next one starts in May of 2028.",
          "On May 7 she's moving fast through Aries, it starts to get a little reckless, and Saturn gives her a warning. On August 11 she meets the Sun and gets a fresh start. On October 4 Saturn checks back in to see if she heeded that warning, and on November 24 she finally meets Mars, so momentum meets action.",
        ],
        lesson: "Give what you value a real shape.",
        question: "What did you decide on back in the fall of 2026, and have you started it yet?",
      },
      {
        name: "Mars",
        title: "Mars in 2027: back to training camp",
        rules: "Aries or Scorpio rising",
        text: [
          "Mars went and went and went in 2026, and by December he was worn out. So on January 10 he heads back to training camp, because he can't keep playing the way he did last year. He's retrograde until April 1, and he's busy the whole time. It's frustrating, and he breaks a few things.",
          "In late July Jupiter comes along behind him and starts fixing them. On August 29 he faces Saturn, and it's a problem he can't muscle his way through. By September he's in Scorpio, one of his own signs, and in November he meets Venus. He squares Saturn on December 22, so I wouldn't promise anybody it's all smooth after that.",
        ],
        lesson: "Put your energy where it's worth the fight.",
        question: "What's one fight you could just put down this year?",
      },
      {
        name: "Jupiter",
        title: "Jupiter in 2027: the workshop",
        rules: "Sagittarius or Pisces rising",
        text: [
          "Jupiter spends the first half of 2027 in Leo, telling everybody they're doing great. Then in late July he walks into Mercury's workshop in Virgo and sees what Mars did to it. It isn't his favorite place, because he likes big ideas and Virgo wants the details.",
          "He gets to work anyway. Mercury stops by on August 19, Venus on August 25, and the Sun on August 31, and they each fix something. On September 10 Uranus interrupts, right in the middle of it. So if 2026 was about dreaming bigger, this is the year for getting better at it.",
        ],
        lesson: "Grow by getting better at it.",
        question: "What do you already have that you'd rather fix than replace?",
      },
      {
        name: "Saturn",
        title: "Saturn in 2027: the strict teacher",
        rules: "Capricorn or Aquarius rising",
        text: [
          "I think of Saturn as a really strict teacher, and in 2027 the teacher's kind of learning on the job. He's in Aries all year, which isn't an easy place for him, but he's got some help from Jupiter on April 3 and July 11.",
          "In April and May he tells the Sun, Mercury, and Venus what he expects. From August 15 to 20 he keeps office hours with the same three. In the fall they come back one at a time to show him what they did with it. He's retrograde himself from August 9 to December 23, so he's going back over his own work, too.",
        ],
        lesson: "Build something that holds up in real life.",
        question: "Who was the strictest teacher you ever had, and did you end up thanking them?",
      },
      {
        name: "Sun",
        title: "The Sun in 2027: a full house",
        rules: "Leo rising",
        text: [
          "The Sun has a full house for the first half of the year. Jupiter's in the guest room until late July, and from February 21 to May 14 Mars is doing push-ups in the living room. It's nice to have an audience, and it's a lot.",
          "By August 2 the guests have gone home, and there's a total solar eclipse in Leo, the Sun's own sign, so the lights go out for a minute. On October 17 he faces Saturn, and now it's about what other people need. It's a good year to think about why you wanted the audience in the first place.",
        ],
        lesson: "Know why you want to be seen.",
        question: "If nobody was watching, what would you still do?",
      },
      {
        name: "Moon",
        title: "The Moon in 2027: she sees everything",
        rules: "Cancer rising",
        text: [
          "The Moon meets up with every other planet every single month, so if you want to know what's really going on in 2027, ask her. On February 20 she's sitting right next to Mars for a faint eclipse. On April 6 the new moon's right beside Saturn, with Jupiter helping them both.",
          "August is her busy month. There's the solar eclipse on the 2nd, a faint lunar one on the 17th, and a new moon on the 31st that lands right next to Jupiter in Virgo, so even the Moon makes it to the workshop.",
        ],
        lesson: "Find your footing while things are still moving.",
        question: "What keeps you steady when everything's moving at once?",
      },
    ],
    outer: "Uranus, Neptune, and Pluto are in there, too, and I treat them like the scenery behind everybody else. All three changed signs in the last few years, and none of them changes signs in 2027, so at least nobody's swapping out the scenery in the middle of the show.",
  },

  calendar: {
    title: "Who's in which sign, and when",
    body: "The striped edge along the bottom of a bar marks a retrograde. Tap anywhere on the chart and the wheel goes to that day.",
    listTitle: "Every 2027 transit, by planet",
    listBody: "Pick a planet to see everything it does this year, which is handy once you know which one you're following. Tap a date to see it on the wheel.",
  },

  faqTitle: "Questions people ask about 2027",
  faq: [
    {
      id: "good-year",
      question: "Is 2027 going to be a good year?",
      answer: "I can't tell you that, and I'd be a little careful with anybody who says they can. What I can say is that the astrology looks like a year for testing things and making them work. The start is slow, and it picks up in April.",
    },
    {
      id: "biggest",
      question: "What are the biggest transits of 2027?",
      answer: "I'd start with Mars retrograde from January 10 to April 1, Jupiter and Saturn's two trines on April 3 and July 11, Jupiter moving into Virgo in late July, and the total solar eclipse in Leo on August 2. Saturn's in Aries the whole year, and he has something to say to everybody.",
    },
    {
      id: "mercury",
      question: "When is Mercury retrograde in 2027?",
      answer: "Mercury's retrograde from February 9 to March 3, from June 10 to July 4, and from October 7 to 28, in US Central time.",
    },
    {
      id: "venus",
      question: "Is Venus retrograde in 2027?",
      answer: "No, Venus moves forward all year. Her last retrograde ended in November of 2026, and the next one starts in May of 2028.",
    },
    {
      id: "jupiter",
      question: "When does Jupiter enter Virgo?",
      answer: "On July 25, 2027 at 11:49 PM Central, which is already July 26 on the East Coast. That's why you'll see both dates. He stays for about a year.",
    },
    {
      id: "which-sign",
      question: "Should I read my Sun sign or my rising sign?",
      answer: "Read your rising sign if you know it. I'm a Pisces, and when I look at my own year, I read Leo. Your rising sign sets the stage, so it tells you which part of your life each planet is moving through, and that's what these sections are about.",
    },
    {
      id: "no-time",
      question: "What if I don't know my birth time?",
      answer: "You can still use the wheel, the dates, and the story, because those are the same for everybody. The rising sign sections and your planet for the year both need a birth time.",
    },
    {
      id: "believe",
      question: "Do I have to believe in astrology for this to be useful?",
      answer: "No. You can read it as a set of good questions to ask at certain times of the year. If a line doesn't fit your life, leave it.",
    },
  ],

  how: {
    title: "How I put this together",
    body: [
      "The dates and positions use the tropical zodiac, the way it looks from Earth. They were calculated with two separate astronomy programs and compared, and the eclipse types come from NASA. The rising sign sections use whole sign houses and the traditional rulers.",
      "The rings on the wheel aren't to scale, but the loops are real. Each planet moves closer to Earth or farther away inside its lane the way it really does, which is why a retrograde dips toward the center.",
    ],
    credit: {
      before: "A few of the ideas here are also in Chris Brennan and Austin Coppock's 2027 forecast: the year as a test of what started in 2026, Jupiter fixing what Mars disrupted, and Mercury going from water signs to air signs. It's a long episode, and it's worth it. ",
      href: "https://theastrologypodcast.com/transcripts/tap-ep-562-transcript-2027-year-ahead-astrology-forecast/",
      label: "Here's the transcript on The Astrology Podcast",
    },
  },

  // Each spot shows only while the report is on sale (WhileOpen), and the page has to read
  // well without any of them.
  offers: {
    cta: `See the 2027 report, $${R.price}`,
    note: `Through ${R.closesLabel}. I write every one myself.`,
    wheel: {
      title: "That's everybody's 2027. Want to look at yours?",
      body: "The wheel's the same for all of us. In your 2027 report I look at your own chart, the planet you're following this year, and three tarot cards I pull just for you.",
    },
    story: {
      title: "So what part are you playing?",
      body: "We're all in the same story this year, and I'd love to help you discover your part in it. That's what my 2027 reports are for.",
    },
    rising: {
      title: "Your rising sign's a really good place to start",
      body: "There's so much more that goes into your year than that. There's your birth chart, your planet for the year, and your solar return, which is the chart for your birthday. I put all of it into your 2027 report, with three tarot cards. And if you don't know your birth time, that's okay! I'll pull five cards instead.",
    },
    final: {
      title: "Take your part of the story with you",
      body: "It's a short written report you can read over coffee and come back to in July. It has your rising sign, both of the birthday years you're in during 2027, your solar return, and three cards, and it's in your inbox within " + R.turnaround + ".",
    },
    after: {
      title: "Want to look at your own year?",
      body: "Bring me a question, and your birth details if you've got them, and I'll pull some cards and send you a recorded reading you can keep.",
      cta: `Recorded readings, ${priceFrom(RECORDED)} and up`,
      href: "/readings/recorded",
    },
  },
} as const;
