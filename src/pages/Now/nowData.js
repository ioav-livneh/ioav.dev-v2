// Content for the Now page. Edit freely: nothing else needs to change.

// TODO(ioav): draft goals based on the home page bio. Replace with your own.
export const goals = {
  quarter: [
    "Finalize Liv Ceramic site, Syntopicon, 1010, and Chrome extensions",
    "Publish 12 posts on ioav.blog",
    "Upload 3 YouTube videos documenting my process",
    "Run a half marathon",
  ],
  longTerm: [
    "Make a living from things I build and write",
    "Become a teacher/coach",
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
// An entry or milestone can have an `image` (a path in public/timeline/, like
// objects below): a picture beside it, across the line from its text. Until
// the file is there, an empty frame shows the file name it's waiting for.
export const eras = [
  {
    label: "Experience",
    items: [
      {
        when: "2026",
        year: 2026,
        what: "Freelance Web Developer",
        detail:
          "Building sites, apps and Chrome extensions, mostly by directing AI agents and editing their work.",
      },
      {
        when: "2024",
        year: 2024,
        what: "Solution Architect at MongoDB",
        detail:
          "In Barcelona, where I learned to present, to listen for what people actually need, and to explain complex things clearly.",
      },
      {
        when: "2022",
        year: 2022,
        what: "Software Engineer at Itlize",
        // TODO(ioav): placeholder, say what you worked on
        detail: "My first full-time job as a software engineer.",
      },
      {
        when: "2021",
        year: 2021,
        what: "Graduated from NYIT with a B.S. in Computer Science",
        image: "/timeline/nyit-graduation.png",
        detail: "Four years of computer science in New York.",
      },
      {
        when: "2018",
        year: 2018,
        what: "Academic Tutor at New York Institute of Technology",
        // TODO(ioav): placeholder, add which subjects you tutored
        detail: "Helping other students through their courses.",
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
        detail: "Then packed up for New York to study computer science.",
      },
      {
        when: "2015",
        year: 2015,
        what: "First steps in C++",
        // TODO(ioav): placeholder, what did you make with it?
        detail: "A second language, and a closer look at how the machine works.",
      },
      {
        when: "2013",
        year: 2013,
        what: "First steps in Java",
        // TODO(ioav): placeholder, what got you started?
        detail: "The first code I ever wrote.",
      },
      {
        when: "2003",
        year: 2003,
        what: "Moved to Costa Rica",
        image: "/timeline/costa-rica.png",
        detail: "Where I grew up, from age four until I left for university.",
      },
      {
        when: "1999",
        year: 1999,
        what: "Born in Israel",
        image: "/timeline/israel.png",
        // TODO(ioav): placeholder, make it your own
        detail: "Where it all started for me.",
      },
    ],
  },
  {
    label: "Computing",
    items: [
      {
        when: "1995",
        year: 1995,
        what: "Brendan Eich invents JavaScript",
        detail:
          "Written in ten days at Netscape, it now runs on nearly every website, including this one.",
      },
      {
        when: "1983",
        year: 1983,
        what: "Internet is born",
        detail:
          "On 1 January, ARPANET switched to TCP/IP, the common language computers on the internet still speak.",
      },
      {
        when: "1945",
        year: 1945,
        what: "Von Neumann designs computer architecture",
        image: "/timeline/von-neumann.png",
        detail:
          "Programs and data stored side by side in the same memory. Almost every computer since has been built this way.",
      },
      {
        when: "1936",
        year: 1936,
        what: "Alan Turing invents the Turing machine",
        image: "/timeline/turing.png",
        detail:
          "An imaginary machine reading and writing symbols on a tape, which defined what any computer can and can't compute.",
      },
      {
        when: "1843",
        year: 1843,
        what: "Ada Lovelace invents the first algorithm",
        image: "/timeline/ada-lovelace.png",
        detail:
          "Written for Babbage's Analytical Engine, which was never built. She saw that such a machine could work with more than numbers.",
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
        detail:
          "Steam power and machines moved work from fields and workshops into factories, starting in Britain.",
        milestones: [
          {
            when: "1825",
            year: 1825,
            what: "The first public railway to run steam trains opens",
          },
          {
            when: "1804",
            year: 1804,
            what: "Trevithick's steam locomotive pulls the first train on rails",
          },
          {
            when: "1769",
            year: 1769,
            what: "James Watt patents his far more efficient steam engine",
            image: "/timeline/watt-steam-engine.png",
          },
        ],
      },
      {
        when: "1543 AD – 1687 AD",
        year: 1543,
        until: 1687,
        what: "Scientific Revolution",
        detail:
          "From Copernicus putting the Sun at the centre to Newton's laws of motion: observation and experiment over authority.",
        milestones: [
          {
            when: "1660",
            year: 1660,
            what: "The Royal Society is founded to share experiments",
          },
          {
            when: "1628",
            year: 1628,
            what: "William Harvey shows the heart pumps blood around the body",
          },
          {
            when: "1610",
            year: 1610,
            what: "Galileo's telescope finds four moons circling Jupiter",
            image: "/timeline/galileo-jupiter.png",
          },
          {
            when: "1572",
            year: 1572,
            what: "Tycho Brahe sees a new star: the heavens can change",
          },
        ],
      },
      {
        when: "2000 BC – 620 AD",
        year: -2000,
        until: 620,
        what: "Major world religions founded",
        detail:
          "Judaism, Hinduism, Buddhism, Christianity and Islam all took shape in this stretch.",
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
        image: "/timeline/agricultural-revolution.png",
        detail:
          "People began farming and herding instead of foraging, and settled in villages that would grow into cities.",
      },
      {
        when: "70,000 years ago",
        yearsAgo: 70_000,
        what: "Cognitive Revolution",
        detail:
          "Language rich enough for stories and shared beliefs let large groups of strangers work together.",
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
        detail: "We still share about 98% of our DNA with them.",
      },
      {
        when: "85 million years ago",
        yearsAgo: 85e6,
        what: "Primates diverged from mammals",
        image: "/timeline/early-primate.png",
        detail:
          "The first primates were small tree-dwellers, living alongside the dinosaurs.",
      },
      {
        when: "325 million years ago",
        yearsAgo: 325e6,
        what: "Mammals diverged from reptiles",
        image: "/timeline/early-mammal.png",
        detail:
          "Early land animals split into two lines: one leading to mammals, the other to reptiles and birds.",
      },
      {
        when: "1.5 billion years ago",
        yearsAgo: 1.5e9,
        what: "Animals diverged from plants and fungi",
        image: "/timeline/mushroom.png",
        detail:
          "Plants went their own way first, so a mushroom is a closer relative of yours than a tree is.",
      },
      {
        when: "3.9 billion years ago",
        yearsAgo: 3.9e9,
        what: "The first life.",
        image: "/timeline/first-life.png",
        detail:
          "Everything alive today — every person, animal, and blade of grass — descends from a single common ancestor.",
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
          "Everything in the universe, packed into a hot, dense point, began expanding. Its afterglow still fills the sky as faint microwaves.",
      },
    ],
  },
];

// Things from the past, shown at their exact date beside the timeline: a
// picture with its name and date. `year` (negative for BC) or `yearsAgo`
// places it, like the entries; `when` is the date shown under it.
// `image` is a path to a picture in public/timeline/, e.g.
// "/timeline/iphone.png" (transparent PNGs look best). Until it's set, an
// empty frame shows where the picture will go.
// Keep objects at least about 150px apart, and about 130px from an entry, so
// they don't overlap (the scale near today is about 130px a year).
export const objects = [
  {
    name: "The first iPhone",
    when: "2007",
    year: 2007,
    image: "/timeline/iPhone.png",
  },
  {
    name: "The first website",
    when: "1991",
    year: 1991,
    image: "/timeline/first-website.png",
  },
  {
    name: "The Moon landing",
    when: "1969",
    year: 1969,
    image: "/timeline/moon-landing.jpeg",
  },
  {
    name: "Wright Flyer",
    when: "1903",
    year: 1903,
    image: "/timeline/flyer.jpg",
  },
  {
    name: "Bell's telephone",
    when: "1876",
    year: 1876,
    image: "/timeline/telephone.png",
  },
  {
    name: "Gutenberg's printing press",
    when: "c. 1440",
    year: 1440,
    image: "/timeline/Gutenberg-press.png",
  },
  {
    name: "The Great Pyramid",
    when: "c. 2560 BC",
    year: -2560,
    image: "/timeline/pyramid.jpg",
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
  {
    name: "The Sun",
    when: "4.6 billion years ago",
    yearsAgo: 4.6e9,
    image: "/timeline/sun.png",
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
    // Born before anyone still alive when you were growing up
    kind: "aside",
    text: "No one you've ever met was alive yet.",
    year: 1890,
  },
  {
    // Writing began in Mesopotamia around 3200 BC
    kind: "aside",
    text: "From here on, nothing was written down.",
    year: -3600,
  },
  {
    kind: "comparison",
    text: "You've scrolled back 100 human lifetimes",
    yearsAgo: 7_300,
  },
  {
    // The oldest Homo sapiens fossils are about 300,000 years old
    kind: "aside",
    text: "Every human who ever lived is above you now.",
    yearsAgo: 350_000,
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
    // The Sun formed 4.6 billion years ago, the Earth just after it
    kind: "aside",
    text: "No Earth beneath you yet. No Sun either.",
    yearsAgo: 5e9,
  },
  {
    kind: "comparison",
    text: "You're halfway through time: 6.9 billion years to go",
    yearsAgo: 6.9e9,
  },
];

// The ending, in the darkness past the Big Bang, each line about a screen
// apart: a few lines, a question, the egg (Andy Weir's short story "The Egg",
// played over the page when clicked), then closing lines and the ride back
// up to today. Keep the question from giving the story away: the egg is the
// answer, and the story explains it.
export const ending = {
  before: [
    "This is as far back as anything goes.",
    "Before this, there was no “before”.",
    "Everything you scrolled past came out of this moment. Every star. Every cell. Every person.",
  ],
  question: "So what is the universe, really?",
  egg: {
    title: "The Egg",
    credit: "A short story by Andy Weir",
    // YouTube video id (the part after watch?v=)
    videoId: "h6fcK_fRYaI",
  },
  after: [
    "13.8 billion years. Every star, every life, every one of them.",
    "And somehow, it all led to you, reading this.",
  ],
};

// The egg's link, for opening it in a new tab (or without JavaScript)
export const EGG_URL = `https://www.youtube.com/watch?v=${ending.egg.videoId}`;
