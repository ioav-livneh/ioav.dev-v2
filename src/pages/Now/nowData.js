// Content for the Now page. Edit freely: nothing else needs to change.

// TODO(ioav): draft goals based on the home page bio. Replace with your own.
export const goals = {
  // Shown under the column's title: change it whenever you change the goals
  updated: "January 2027",
  quarter: [
    "Publish 12 posts on ioav.blog",
    "Upload 3 YouTube videos documenting my web development process",
    "Run a half marathon",
  ],
  longTerm: [
    "Become a Developer Advocate",
    "Make a living from things I build and write",
    "Get Spanish citizenship",
  ],
};

// The timeline, newest first. Each era is one group. An era with `rock: true`
// has layers of rock behind it, ending where the Earth formed.
// `when` is the text shown. `year` (negative for BC) or `yearsAgo` is the
// number behind it: the page uses it to place each entry on the time scale.
// `what` is the entry's title and `detail` the line or two under it. Keep
// details short: in the closest-together years there's only about 80–150px
// between entries, and a taller entry pushes the next one off the scale.
// A stretch of time has `year` where it began and `until` where it ended. It's
// drawn as a band along the line, with its entry at the recent end, and can
// have `milestones` inside it ({ when, year, what }, newest first), each
// placed on the scale. Keep milestones to one line, and clear of the entry's
// own text at the top of the band (the newest about 100px down or more).
// A job has `from` and `to` instead ("2024-07", or "present" for `to`). Only
// the year it began is shown, but its dot sits at the month, and a band runs up
// the line from there to the end of the month it finished. Hovering the band
// shows the exact months and how long that was. `color` is the band's colour.
// An entry or milestone can have an `image` (a path in public/timeline/, like
// objects below): a picture beside it, across the line from its text. Until
// the file is there, an empty frame shows the file name it's waiting for.
// `imageWidth` (px) shows an entry's picture at that size, for a small one
// like a logo (otherwise 100–150px). `imageSpot` (0–1) picks where it sits
// across its side of the line, from the outer edge (0) to as close to the line
// as the date beside it allows (1); otherwise it's a spot of its own.
// `imageOffset` (px) places it that far below its date instead of level with
// it (still kept clear of everything else). An entry's picture has no caption,
// since its text is beside it, unless `imageCaption` (and `imageWhen`, the date
// under it) gives it one, like the things from the past below.
// With `imageAbove: true` an entry's picture sits just above its title
// instead, on the same side; keep it a wide, short picture (it's shown 120px
// wide unless imageWidth says otherwise), since it rises into the space above
// the entry. `imageInset` (px) sets how far in it sits from the title's end
// by the line (94 on the left of the line, 0 on the right, unless set),
// `imageGap` (px) the space between it and the title (8 unless set; less than
// 0 overlaps the title, to sit on it) and `imageTilt` (degrees) turns it
// about its bottom edge, counterclockwise if less than 0.
// `imageFramed: true` is for a picture with a background of its own (a photo, a
// flag): rounded corners and a light shadow. Leave it off for cut-outs and logos.
// `major: true` gives an entry a larger title. Keep it to a few turning points.
export const eras = [
  {
    label: "Experience",
    items: [
      {
        from: "2026-04",
        to: "present",
        color: "#7c5cdb", // violet
        what: "Freelance Web Developer",
        detail: "Building websites and apps with personality",
      },
      {
        from: "2024-07",
        to: "2026-03",
        color: "#12a150", // MongoDB's green
        what: "Solutions Architect at MongoDB",
        image: "/timeline/mongodb-logo.png",
        imageWidth: 56,
        imageSpot: 1,
        detail:
          "In Barcelona, where I learned to present, to listen for what people actually need, and to explain complex things clearly",
      },
      {
        from: "2021-07",
        to: "2023-02",
        color: "#e8871e", // orange
        what: "Software Engineer at Itlize",
        detail: "C# and .NET, from home",
      },
      {
        when: "2021",
        year: 2021,
        what: "Graduated from NYIT",
        image: "/timeline/nyit-graduation.png",
        imageAbove: true,
        // Resting on the title, tipped back a little
        imageInset: 110,
        imageGap: -16,
        imageTilt: -8,
        detail: "In New York, with a B.S. in Computer Science",
      },
      {
        from: "2018-01",
        to: "2020-01",
        color: "#2f7fd1", // blue
        what: "Academic Tutor at New York Institute of Technology",
        detail: "Helping other students through their programming courses",
      },
    ],
  },
  {
    label: "Before that",
    items: [
      {
        when: "2017",
        year: 2017,
        what: "Graduated high school in Costa Rica",
        detail: "At American International School",
      },
      {
        when: "2015",
        year: 2015,
        what: "C++ coding bootcamp",
      },
      {
        when: "2013",
        year: 2013,
        what: "Java coding bootcamp",
      },
      {
        when: "2003",
        year: 2003,
        what: "Moved to Costa Rica",
        image: "/timeline/costa-rica.png",
        imageFramed: true,
        imageWidth: 68,
        imageSpot: 1,
      },
      {
        when: "1999",
        year: 1999,
        what: "Born in Israel",
        major: true,
        // Where the heavier line of your own life, down from Now, ends
        birth: true,
        image: "/timeline/israel.png",
        imageFramed: true,
        imageWidth: 68,
        imageSpot: 1,
      },
    ],
  },
  {
    label: "Computing",
    items: [
      {
        when: "1995",
        year: 1995,
        what: "JavaScript is invented",
        detail: "By Brendan Eich",
      },
      {
        when: "1983",
        year: 1983,
        what: "Internet is born",
      },
      {
        when: "1945",
        year: 1945,
        what: "Von Neumann designs computer architecture",
        image: "/timeline/von-neumann.png",
        imageSpot: 1,
      },
      {
        when: "1936",
        year: 1936,
        what: "Alan Turing invents the Turing machine",
        image: "/timeline/turing.png",
        imageSpot: 1,
      },
      {
        when: "1843",
        year: 1843,
        what: "Ada Lovelace invents the first algorithm",
        image: "/timeline/ada-lovelace.png",
        imageSpot: 1,
      },
    ],
  },
  {
    label: "Human history",
    items: [
      {
        when: "1760 AD – 1840 AD",
        year: 1760,
        until: 1840,
        what: "Industrial Revolution",
        image: "/timeline/steam-engine.png",
        imageOffset: 160,
        imageCaption: "Watt's steam engine",
        imageWhen: "1776",
        detail:
          "Steam power and machines moved work from fields and workshops into factories, starting in Britain",
      },
      {
        when: "1543 AD – 1687 AD",
        year: 1543,
        until: 1687,
        what: "Scientific Revolution",
        image: "/timeline/galileo-jupiter.png",
        imageOffset: 312,
        imageCaption: "Galileo's telescope",
        imageWhen: "1609",
        detail:
          "From Copernicus putting the Sun at the centre to Newton's laws of motion: observation and experiment over authority",
      },
      {
        when: "2000 BC – 620 AD",
        year: -2000,
        until: 620,
        what: "Major world religions founded",
        milestones: [
          {
            when: "c. 30 AD",
            year: 30,
            what: "Jesus is crucified in Jerusalem, and Christianity begins to spread",
            image: "/timeline/jesus.png",
          },
          {
            when: "c. 500 BC",
            year: -500,
            what: "The Buddha teaches in India, Confucius in China",
            image: "/timeline/buddha.png",
          },
          {
            when: "586 BC",
            year: -586,
            what: "Exiled in Babylon, Jewish scribes gather the Hebrew Bible",
          },
          {
            when: "c. 1500 BC",
            year: -1500,
            what: "The Vedas, Hinduism's oldest scriptures, are first composed",
          },
        ],
      },
      {
        when: "12,000 years ago",
        yearsAgo: 12_000,
        what: "Agricultural Revolution",
        major: true,
        image: "/timeline/agricultural-revolution.png",
        detail:
          "People began farming and herding instead of foraging, and settled in villages that would grow into cities",
      },
      {
        when: "70,000 years ago",
        yearsAgo: 70_000,
        what: "Cognitive Revolution",
        detail:
          "Language rich enough for stories and shared beliefs let large groups of strangers work together",
      },
      {
        when: "100,000 years ago",
        yearsAgo: 100_000,
        what: "The first known burials",
        detail: "In present-day Israel, people laid their dead in graves",
      },
      {
        when: "300,000 years ago",
        yearsAgo: 300_000,
        what: "The first Homo sapiens",
        major: true,
        detail:
          "The oldest fossils of our species, found at Jebel Irhoud in Morocco",
      },
      {
        when: "1.9 million years ago",
        yearsAgo: 1.9e6,
        what: "Homo erectus walks out of Africa",
        detail:
          "The first humans to spread across the world. By about a million years ago, people were using fire",
      },
    ],
  },
  {
    label: "Life on Earth",
    // Faint layers of rock behind this era, down to when the Earth formed
    rock: true,
    items: [
      {
        when: "7 million years ago",
        yearsAgo: 7e6,
        what: "Humans diverged from chimps, our closest living biological relatives",
        image: "/timeline/chimpanzee.png",
        detail: "We still share about 98% of our DNA with them",
      },
      {
        when: "25 million years ago",
        yearsAgo: 25e6,
        what: "The first apes",
        detail:
          "Our branch splits from the monkeys of Africa and Asia, and loses its tail",
      },
      {
        when: "85 million years ago",
        yearsAgo: 85e6,
        what: "Primates diverged from mammals",
        image: "/timeline/early-primate.png",
        imageFramed: true,
      },
      {
        when: "325 million years ago",
        yearsAgo: 325e6,
        what: "Mammals diverged from reptiles",
        image: "/timeline/early-mammal.png",
      },
      {
        when: "1.5 billion years ago",
        yearsAgo: 1.5e9,
        what: "Animals diverged from plants and fungi",
        image: "/timeline/mushroom.png",
      },
      {
        when: "3.9 billion years ago",
        yearsAgo: 3.9e9,
        what: "The first life",
        major: true,
        image: "/timeline/first-life.png",
        detail:
          "Everything alive today — every person, animal, and blade of grass — descends from a single common ancestor",
      },
      {
        when: "4.5 billion years ago",
        yearsAgo: 4.5e9,
        what: "The Earth forms",
        major: true,
        detail:
          "Dust and rock around the young Sun become a planet",
      },
    ],
  },
  {
    label: "The beginning of time",
    items: [
      {
        when: "13.8 billion years ago",
        yearsAgo: 13.8e9,
        what: "The Big Bang",
        detail:
          "Everything in the universe, packed into a hot, dense point, began expanding. Its afterglow still fills the sky as faint microwaves",
      },
    ],
  },
];

// Things from the past, shown at their exact date beside the timeline: a
// picture with its name and date. `year` (negative for BC) or `yearsAgo`
// places it, like the entries; `when` is the date shown under it (leave it
// out for just the name). `width` (px) sets the picture's size (otherwise
// 130–180px). `spot` (0–1) sets where it sits across its side, from the
// outer edge (0) to as close to the line as it can go (1); otherwise it's a
// spot of its own. `framed: true` is for photos, like `imageFramed` above.
// `image` is a path to a picture in public/timeline/, e.g.
// "/timeline/first-website.png" (transparent PNGs look best). Until it's set, an
// empty frame shows where the picture will go.
// An object goes on the other side of the line from the entry above it,
// unless `side` ("left" or "right") says which side; on the entry's own side
// it stays below that entry's text. (Phones show everything in one column.)
// Keep objects at least about 150px apart, and about 130px from an entry, so
// they don't overlap (the scale near today is about 130px a year).
export const objects = [
  {
    // No `when`: just the name under it
    name: "Me",
    year: 2010,
    image: "/timeline/me.png",
    framed: true,
    width: 200,
    spot: 0.25,
  },
  {
    name: "The first website",
    when: "1991",
    year: 1991,
    image: "/timeline/first-website.png",
    framed: true,
  },
  {
    name: "The Moon landing",
    when: "1969",
    year: 1969,
    image: "/timeline/moon-landing.jpeg",
    framed: true,
    side: "left",
  },
  {
    name: "The first flight",
    when: "1903",
    year: 1903,
    image: "/timeline/flyer.jpg",
    framed: true,
    side: "left",
  },
  {
    name: "The first telephone",
    when: "1876",
    year: 1876,
    image: "/timeline/telephone.png",
  },
  {
    name: "Gutenberg's printing press",
    when: "1440",
    year: 1440,
    image: "/timeline/Gutenberg-press.png",
  },
  {
    name: "The Great Pyramid",
    when: "c. 2560 BC",
    year: -2560,
    image: "/timeline/pyramid.jpg",
    framed: true,
  },
  {
    name: "Cuneiform writing",
    when: "c. 3200 BC",
    year: -3200,
    image: "/timeline/cuneiform.png",
  },
  {
    name: "The last woolly mammoths",
    when: "4,000 years ago",
    yearsAgo: 4_000,
    image: "/timeline/Woolly_mammoth.webp",
  },
  {
    name: "Lascaux cave paintings",
    when: "17,000 years ago",
    yearsAgo: 17_000,
    image: "/timeline/Lascaux.jpeg",
    framed: true,
  },
  {
    name: "The last Neanderthals",
    when: "40,000 years ago",
    yearsAgo: 40_000,
    image: "/timeline/neanderthal.webp",
  },
  {
    name: "Lucy",
    when: "3.2 million years ago",
    yearsAgo: 3.2e6,
    image: "/timeline/lucy.png",
  },
  {
    name: "Tyrannosaurus rex",
    when: "67 million years ago",
    yearsAgo: 67e6,
    image: "/timeline/t-rex.webp",
  },
  {
    name: "Trilobites",
    when: "521 million years ago",
    yearsAgo: 521e6,
    image: "/timeline/trilobites.webp",
  },
];

// Lines that talk to you as you scroll, centred across the timeline at their
// date. `kind` is "aside" (a thought, in large italics) or "comparison" (how
// far you've come, in small capitals). `year` (negative for BC) or `yearsAgo`
// places it, like the entries.
// Asides span both sides of the line, so they need clear space: about 140px
// below an entry's dot, 60px above the next one, and 95px from an object.
// Human lifetimes are counted as 73 years (the world's life expectancy).
export const asides = [
  {
    // Just below where the line of your own life ends
    kind: "aside",
    text: "Everything from here happened without me",
    year: 1996.7,
  },
  {
    // Two 73-year lifetimes, as the comparisons below count them
    kind: "comparison",
    text: "You've scrolled back 2 human lifetimes",
    yearsAgo: 146,
  },
  {
    kind: "comparison",
    text: "You've scrolled back 100 human lifetimes",
    yearsAgo: 7_300,
  },
  {
    kind: "comparison",
    text: "You've scrolled back 10,000 human lifetimes",
    yearsAgo: 730_000,
  },
  {
    kind: "comparison",
    text: "0.1% of the way back to the Big Bang",
    yearsAgo: 13.8e6,
  },
  {
    kind: "comparison",
    text: "1% of the way back to the Big Bang",
    yearsAgo: 138e6,
  },
  {
    kind: "comparison",
    text: "You're halfway through time: 6.9 billion years to go",
    yearsAgo: 6.9e9,
  },
];

// The ending, in the darkness past the Big Bang, each line about half a
// screen apart: a line, a question, the egg (Andy Weir's short story "The Egg",
// played over the page when clicked), then a closing line and the ride back
// up to today. Kept short: one line on each side of the egg. Keep the question from giving the story away: the egg is the
// answer, and the story explains it.
export const ending = {
  question: "So what is the universe, really?",
  egg: {
    title: "The Egg",
    credit: "A short story by Andy Weir",
    // YouTube video id (the part after watch?v=)
    videoId: "h6fcK_fRYaI",
  },
};

// The egg's link, for opening it in a new tab (or without JavaScript)
export const EGG_URL = `https://www.youtube.com/watch?v=${ending.egg.videoId}`;
