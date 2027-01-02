import { useEffect, useState } from "react";
import { formatMoment, momentBetween, universeSize } from "./timelineLayout";

// Everything on the timeline that reacts to scrolling, driven by one
// measurement per frame of where the reading line is (the dashed line across
// the window, READ_LINE of the way down):
//   - the "you are here" readout counting back through time
//   - the timeline's background changing chapter as you go back (the light
//     page, then rock, then space), the beam of light changing colour, and the
//     stars coming out before the Earth formed
//   - entries' dots lighting up as they pass the reading line
//   - your life's line drawing itself down to the reading line, and the jobs'
//     bands along it filling with colour as it goes
//   - when the "back to now" button shows
//   - milestones and scale markers lighting up
// All the text and pictures are there from the start: nothing fades in.
// Most of it is written straight to the DOM and to CSS variables rather than
// through React state, so scrolling doesn't re-render the component.

const DOT_OFFSET = 14; // px from the top of a row to the centre of its dot
// The fixed controls step aside once the closing lines are this far up the
// window, where the page's own "Back to now" button takes over
const ENDING_AT = 0.86;
// How far down the window (0–1) the dashed reading line sits. The moment it
// shows is measured here and entries' dots light up as they pass it. Keep in
// sync with .Timeline-readout's top in Timeline.css.
export const READ_LINE = 0.78;

// Stars only come out before the Earth formed: from 4.5 billion years ago,
// reaching full brightness a billion years further back
const STARS_FROM = 4.5e9;
const STARS_FADE = 1e9;

// The timeline is three chapters, each with its own background:
//   1. Human history: the site's light page colour
//   2. Earth's record: dark rock, from where the rock layers begin (life on
//      Earth) to where they end (the Earth forming), a little darker the older
//   3. Before the Earth: space, darkening to near-black at the Big Bang
// Each change is a short blend, about a screen long, centred on the boundary,
// so there's never a long stretch that's neither light nor dark.
const HUMAN = [247, 246, 242]; // the site's page colour (--bg-page)
const EARTH = [[40, 33, 27], [26, 21, 18]]; // dark umber, from newest to oldest rock
const SPACE = [[10, 11, 20], [2, 3, 8]]; // night sky, to near-black at the Big Bang
const BLEND = 0.5; // half of each blend, in window heights

// The beam of light's colour as you go back: warm white where the Earth's
// record begins, warming to amber where the Earth formed, then brightening
// to white as you near the Big Bang, mostly in the last stretch (BANG_EASE),
// into its white burst. On the light page it's a quiet neutral instead
// (useTimelineScroll picks whichever suits the background, see inkFor).
const BEAM = [
  [255, 241, 222], // warm white
  [255, 179, 102], // amber
  [255, 252, 246], // white
];
const BANG_EASE = 2.5; // >1 holds the amber longer, then whitens near the end
// How strongly the beam's edges show: not at all on the light page (light can't
// glow there), this much in the rock, and up to the second at the Big Bang
const EDGE = [0.5, 0.95];
const LIGHT_POINTS = 240; // points each edge's curve is drawn through
const LIGHT_LEAST = 3; // the least contrast the beam keeps against the background

// 0–1 with an ease in and out, for the blends between chapters
const smooth = (t) => t * t * (3 - 2 * t);

// Relative luminance (WCAG) of an sRGB colour, 0–255 channels
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
};
const mix = (from, to, t) => from.map((channel, c) => channel + (to[c] - channel) * t);
const hexToRgb = (hex) => {
  const value = hex.trim().replace("#", "");
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
};
const BLACK = [0, 0, 0];
const WHITE = [255, 255, 255];

// The section's text and line colours, worked out from its background as it
// darkens. Each has a light-page colour (the site's own token) and a
// dark-page one (Timeline.css), and the least contrast it may have against
// the background. Text keeps to the accessibility minimum (4.5:1) or better,
// aiming at 4.6 so rounding to whole RGB values can't take it under; lines
// keep to about what they have on the light page. Right where the ink
// changes, nothing can pass about 4.6:1 against the grey, so the higher
// aims settle there.
const INKS = [
  { name: "--text", dark: "--dark-text", least: 7 },
  { name: "--text-soft", dark: "--dark-text-soft", least: 5.5 },
  { name: "--text-muted", dark: "--dark-text-muted", least: 4.6 },
  { name: "--accent", dark: "--accent-on-dark", least: 4.6 },
  { name: "--line", dark: "--dark-line", least: 1.2 },
  { name: "--line-strong", dark: "--dark-line-strong", least: 1.5 },
  { name: "--line-dashed", dark: "--dark-line-dashed", least: 1.9 },
];
// Dark ink above this background luminance, light ink below: where black and
// white have the same contrast against it, so the change of ink happens where
// either can reach the most (about 4.6:1)
const LIGHT_INK_BELOW = 0.179;

// One colour for a background: the light- or dark-page colour, whichever
// side the background is on, moved just far enough towards black (dark ink)
// or white (light ink) to reach its least contrast
function inkFor(background, onLight, onDark, least) {
  const light = luminance(background) < LIGHT_INK_BELOW;
  const base = light ? onDark : onLight;
  const extreme = light ? WHITE : BLACK;
  if (contrast(base, background) >= least) return base;
  let low = 0;
  let high = 1;
  for (let step = 0; step < 12; step++) {
    const t = (low + high) / 2;
    if (contrast(mix(base, extreme, t), background) >= least) high = t;
    else low = t;
  }
  return mix(base, extreme, high);
}
const toCss = (rgb) => `rgb(${rgb.map(Math.round).join(" ")})`;

// Text the readout must never be drawn over: entries (each already shows its
// own date), milestones, pictures, asides and scale markers. Where the readout
// would touch one, it steps aside until the reading line is past it.
const READOUT_OBSTACLES = [
  ".Timeline-when",
  ".Timeline-what",
  ".Timeline-milestone",
  ".Timeline-stretch-start",
  ".Timeline-object-card",
  ".Timeline-aside-text",
  ".Timeline-scale-label",
  ".Timeline-ending-line",
].join(", ");
const READOUT_CLEARANCE = 10; // px of air kept around the readout

const clamp01 = (n) => Math.min(1, Math.max(0, n));

const overlaps = (a, b, pad) =>
  a.left - pad < b.right &&
  a.right + pad > b.left &&
  a.top - pad < b.bottom &&
  a.bottom + pad > b.top;

// The background, the beam's colour and how strongly its edges show at `y` (px down the page),
// from where the chapters change: `earth` (the rock begins), `space` (the
// Earth formed) and `bang` (the Big Bang), and how long the blends are
function chapterAt(y, { earth, space, bang }, blend) {
  const along = (from, to) => clamp01((y - from) / (to - from));
  let background;
  if (y < earth - blend) background = HUMAN;
  else if (y < earth + blend) background = mix(HUMAN, EARTH[0], smooth(along(earth - blend, earth + blend)));
  else if (y < space - blend) background = mix(EARTH[0], EARTH[1], along(earth + blend, space - blend));
  else if (y < space + blend) background = mix(EARTH[1], SPACE[0], smooth(along(space - blend, space + blend)));
  else background = mix(SPACE[0], SPACE[1], along(space + blend, bang));
  const beam =
    y < space
      ? mix(BEAM[0], BEAM[1], along(earth, space))
      : mix(BEAM[1], BEAM[2], along(space, bang) ** BANG_EASE);
  const edge =
    y < space
      ? EDGE[0] * smooth(along(earth - blend, earth + blend))
      : EDGE[0] + (EDGE[1] - EDGE[0]) * along(space, bang);
  return { background: background.map(Math.round), beam, edge };
}

// The variables set on the timeline's <section> as you scroll: its own
// background colour (--bg, so everything inside drawn in the page colour
// matches it), the text and line colours that go with it (--mark, the dots,
// dates and bands on the line, is the soft text colour), the beam of light's
// colour (--light) and its edges' strength (--light-edge), and the stars. The rest of the page keeps the site's usual
// colours.
const SECTION_VARS = [
  "--bg",
  ...INKS.map((ink) => ink.name),
  "--mark",
  "--light",
  "--light-edge",
  "--star-opacity",
];

// Returns { active, deep }: whether the reading line is inside the timeline,
// and whether it's far enough down to offer a way back.
export function useTimelineScroll(sectionRef) {
  const [hud, setHud] = useState({ active: false, deep: false });

  useEffect(() => {
    const section = sectionRef.current;
    const track = section.querySelector(".Timeline-track");
    const rows = [...section.querySelectorAll(".Timeline-row")];
    const yearsAgo = rows.map((row) => Number(row.dataset.ago));
    // Milestones in a stretch: each lights up at its own position
    const milestones = [...section.querySelectorAll(".Timeline-milestone")];
    const scaleMarkers = [...section.querySelectorAll(".Timeline-scale")];
    // The first entry of the second era: past it, the way back is offered
    const secondEraStart = rows.indexOf(
      section.querySelectorAll(".Timeline-era")[1]?.querySelector(".Timeline-row"),
    );
    const lifeLine = section.querySelector(".Timeline-life");
    const bands = [...section.querySelectorAll(".Timeline-tenure")];
    const readout = section.querySelector(".Timeline-readout-value");
    const endingAfter = section.querySelector(".Timeline-ending-after");
    // "So what is the universe, really?": once it's in view, the readout and
    // its line go, leaving the closing lines alone in the dark
    const question = section.querySelector(".Timeline-ending-line.is-question");
    const readoutLine = section.querySelector(".Timeline-readout");
    const lastWhen = rows[rows.length - 1].querySelector(".Timeline-when").textContent;

    // Skip DOM writes whose value hasn't changed since the last frame
    const written = new Map();
    const write = (key, value, apply) => {
      if (written.get(key) === value) return;
      written.set(key, value);
      apply(value);
    };
    const setSectionVar = (name, value) =>
      write(name, value, (v) => section.style.setProperty(name, v));

    // Each ink's light-page and dark-page colour, read once from the CSS
    // (App.css and Timeline.css), before any are overridden on the section
    const rootStyle = getComputedStyle(document.documentElement);
    const sectionStyle = getComputedStyle(section);
    const inkColors = INKS.map((ink) => ({
      ...ink,
      onLight: hexToRgb(rootStyle.getPropertyValue(ink.name)),
      onDark: hexToRgb(sectionStyle.getPropertyValue(ink.dark)),
    }));
    // Sets them all for a background (only when the background has changed)
    let inkedFor = null;
    const setInks = (background) => {
      const key = background.join();
      if (key === inkedFor) return;
      inkedFor = key;
      inkColors.forEach(({ name, onLight, onDark, least }) => {
        const color = toCss(inkFor(background, onLight, onDark, least));
        setSectionVar(name, color);
        if (name === "--text-soft") setSectionVar("--mark", color);
      });
    };
    // The beam on the light page: the muted text colour, a quiet hairline
    const lightOnPage = hexToRgb(rootStyle.getPropertyValue("--text-muted"));

    // The beam of light (.Timeline-light): from the top of the track down to
    // the Big Bang's dot, its sides the universe's width at each moment
    // (universeSize), from the window's edges today to a point on the line.
    // Measured from offsets, so scrolling doesn't change the numbers. Only
    // the layout changes it.
    const light = section.querySelector(".Timeline-light");
    const lightFill = light.querySelector(".Timeline-light-fill");
    const lightEdges = [...light.querySelectorAll(".Timeline-light-edge")];
    const bangRow = rows[rows.length - 1];
    const birthRow = section.querySelector(".Timeline-row.is-birth");
    // px from the top of the track down to an entry's dot
    const dotTop = (row) => row.parentElement.offsetTop + row.offsetTop + DOT_OFFSET;
    const sizeLight = () => {
      const height = dotTop(bangRow);
      // The heavier line of your own life ends at the birth entry's dot
      if (birthRow) track.style.setProperty("--life-height", `${dotTop(birthRow)}px`);
      const trackWidth = track.offsetWidth;
      const lineVar = getComputedStyle(track).getPropertyValue("--line-x").trim();
      const lineX = lineVar.endsWith("%")
        ? (trackWidth * parseFloat(lineVar)) / 100
        : parseFloat(lineVar);
      // The beam is the window's width, centred on the track. Where the line
      // is across it, in the SVG's 0–100 units.
      const width = light.getBoundingClientRect().width;
      const apex = ((lineX + (width - trackWidth) / 2) / width) * 100;
      // On the track, since the line itself ends there too (Timeline.css)
      track.style.setProperty("--light-height", `${height}px`);
      // Points down the curve, closer and closer together towards the Big
      // Bang, where it turns in fastest
      const dots = rows.map(dotTop);
      const left = [];
      const right = [];
      let current = 0;
      for (let i = 0; i <= LIGHT_POINTS; i++) {
        const y = height * (1 - (1 - i / LIGHT_POINTS) ** 3);
        while (current < rows.length - 2 && dots[current + 1] <= y) current++;
        const progress = clamp01((y - dots[current]) / (dots[current + 1] - dots[current]));
        const size =
          i === LIGHT_POINTS
            ? 0
            : universeSize(momentBetween(yearsAgo[current], yearsAgo[current + 1], progress));
        const down = ((y / height) * 100).toFixed(4);
        left.push(`${(apex * (1 - size)).toFixed(3)},${down}`);
        right.push(`${(apex + (100 - apex) * size).toFixed(3)},${down}`);
      }
      const outline = `M ${left.join(" L ")} L ${right.reverse().join(" L ")}`;
      lightFill.setAttribute("d", `${outline} Z`);
      lightEdges.forEach((edge) => edge.setAttribute("d", outline));
    };
    // On phones the line's labels (scale markers, a stretch's start year) share
    // one narrow column with the text and pictures, which flow down the page
    // while the labels stay at their place on the time scale. Any label that
    // something would cover is hidden. Only the layout changes this.
    const lineLabels = [
      ...section.querySelectorAll(".Timeline-scale-label, .Timeline-stretch-start"),
    ];
    const flowing = [
      ...section.querySelectorAll(
        ".Timeline-what, .Timeline-when, .Timeline-milestone, .Timeline-object-card",
      ),
    ];
    const narrow = window.matchMedia("(max-width: 640px)");
    // Phones: things from the past (captioned pictures) at their date on the
    // time scale, but never on the text. Each goes as near its date as it can
    // while staying below its entry's text, milestones and own pictures, the
    // picture before it, and any aside it would cover. If the last one would
    // run into the next entry, the entry grows (--phone-min).
    // Milestones go at their dates the same way, each with its own picture
    // just above it.
    const PHONE_PICTURE_GAP = 20;
    const PHONE_MILESTONE_GAP = 6;
    // From the top of a milestone's text to its dot (0.7em, Timeline.css)
    const PHONE_MILESTONE_DOT = 10.5;
    const entries = [...section.querySelectorAll(".Timeline-items > li")]
      .map((li) => ({
        li,
        milestones: [...li.querySelectorAll(":scope > .Timeline-milestones > .Timeline-milestone")],
        pictures: [
          ...li.querySelectorAll(":scope > .Timeline-objects > .Timeline-object:not(.is-bare)"),
        ],
      }))
      .filter((entry) => entry.pictures.length > 0 || entry.milestones.length > 0);
    const placePhonePictures = () => {
      entries.forEach(({ li, pictures }) => {
        li.style.removeProperty("--phone-min");
        pictures.forEach((picture) => picture.style.removeProperty("--phone-top"));
      });
      if (!narrow.matches) return;
      entries.forEach(({ li, milestones, pictures }) => {
        const liTop = li.getBoundingClientRect().top;
        const above = li.querySelectorAll(
          ":scope > .Timeline-row, :scope > .Timeline-objects > .is-bare:not([data-milestone])",
        );
        let floor =
          Math.max(0, ...[...above].map((element) => element.getBoundingClientRect().bottom - liTop)) +
          PHONE_PICTURE_GAP;
        // Asides, and the ruler's scale labels ("1 tick = 10 years"), which
        // share the column here too
        const asides = [
          ...li.querySelectorAll(
            ":scope > .Timeline-asides .Timeline-aside-text, :scope > .Timeline-ruler .Timeline-scale-label",
          ),
        ]
          .map((aside) => {
            const box = aside.getBoundingClientRect();
            return [box.top - liTop, box.bottom - liTop];
          })
          .sort((a, b) => a[0] - b[0]);
        milestones.forEach((milestone, index) => {
          const picture = li.querySelector(
            `:scope > .Timeline-objects > [data-milestone="${index}"]`,
          );
          const room = picture ? picture.offsetHeight + PHONE_PICTURE_GAP / 2 : 0;
          const height = room + milestone.offsetHeight;
          const date = DOT_OFFSET + parseFloat(milestone.style.getPropertyValue("--top"));
          let top = Math.max(date - PHONE_MILESTONE_DOT - room, floor);
          asides.forEach(([asideTop, asideBottom]) => {
            if (top < asideBottom + 12 && top + height > asideTop - 12) top = asideBottom + 12;
          });
          picture?.style.setProperty("--phone-top", `${Math.round(top)}px`);
          // Milestones are placed from the entry's dot, not its top
          milestone.style.setProperty("--phone-top", `${Math.round(top + room - DOT_OFFSET)}px`);
          floor =
            top + height + (index < milestones.length - 1 ? PHONE_MILESTONE_GAP : PHONE_PICTURE_GAP);
        });
        pictures.forEach((picture) => {
          const height = picture.offsetHeight;
          const date = DOT_OFFSET + parseFloat(picture.style.getPropertyValue("--top"));
          let top = Math.max(date - height / 2, floor);
          asides.forEach(([asideTop, asideBottom]) => {
            if (top < asideBottom + 12 && top + height > asideTop - 12) top = asideBottom + 12;
          });
          picture.style.setProperty("--phone-top", `${Math.round(top)}px`);
          floor = top + height + PHONE_PICTURE_GAP;
        });
        if (floor + 12 > li.offsetHeight) {
          li.style.setProperty("--phone-min", `${Math.ceil(floor + 12)}px`);
        }
      });
    };

    const declutterLabels = () => {
      const boxes = narrow.matches ? flowing.map((element) => element.getBoundingClientRect()) : [];
      lineLabels.forEach((label) => {
        const box = label.getBoundingClientRect();
        label.classList.toggle(
          "is-crowded",
          boxes.some((other) => overlaps(box, other, 4)),
        );
      });
    };

    // Where the chapters change, in px down from the top of the section (so
    // content loading above it doesn't move them): where the rock layers
    // begin and end, and the Big Bang's dot. Without rock layers, at fixed
    // points along the timeline instead.
    let chapters = null;
    const measureChapters = () => {
      const sectionTop = section.getBoundingClientRect().top;
      const pageY = (element) => element.getBoundingClientRect().top - sectionTop;
      const first = pageY(rows[0]) + DOT_OFFSET;
      const bang = pageY(bangRow) + DOT_OFFSET;
      const rockStart = section.querySelector(".Timeline-rock.is-first");
      const rockEnd = section.querySelector(".Timeline-rock.is-last");
      chapters = {
        earth: rockStart ? pageY(rockStart) : first + (bang - first) * 0.6,
        space: rockEnd ? pageY(rockEnd) + rockEnd.offsetHeight : first + (bang - first) * 0.85,
        bang,
      };
    };

    const onLayout = () => {
      placePhonePictures();
      sizeLight();
      declutterLabels();
      measureChapters();
    };
    onLayout();
    // The track, and each entry's own text: an entry shorter than its stretch
    // of time can change height (web fonts arriving, say) without the track
    // changing size.
    // The layout runs in the next frame, not inside the observer's callback:
    // it resizes the entries it watches (--phone-min), and resizing them within
    // the callback makes the browser report a "ResizeObserver loop" error.
    // Several changes in one frame share a single layout pass.
    let layoutFrame = null;
    const resizeObserver = new ResizeObserver(() => {
      if (layoutFrame !== null) return;
      layoutFrame = requestAnimationFrame(() => {
        layoutFrame = null;
        onLayout();
      });
    });
    resizeObserver.observe(track);
    rows.forEach((row) => resizeObserver.observe(row));
    let mounted = true;
    document.fonts?.ready.then(() => mounted && onLayout());

    // Only the text in a band of the window around the reading line can touch
    // the readout, so an observer keeps that short list and each frame checks
    // just those few against it. The band runs from 12% of the window above
    // the line to 4% below it (the readout sits just above the line).
    const nearReadout = new Set();
    const bandObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) nearReadout.add(entry.target);
          else nearReadout.delete(entry.target);
        });
        requestUpdate();
      },
      {
        rootMargin: `-${Math.round((READ_LINE - 0.12) * 100)}% 0px -${Math.round(
          (1 - READ_LINE - 0.04) * 100,
        )}% 0px`,
      },
    );
    section
      .querySelectorAll(READOUT_OBSTACLES)
      .forEach((element) => bandObserver.observe(element));

    let frame = null;
    const update = () => {
      frame = null;
      const viewport = window.innerHeight;
      const reading = viewport * READ_LINE;

      // 1. Measure everything first…
      const rowTops = rows.map((row) => row.getBoundingClientRect().top + DOT_OFFSET);
      const scaleTops = scaleMarkers.map((marker) => marker.getBoundingClientRect().top);
      const milestoneDots = milestones.map((milestone) => {
        const rect = milestone.getBoundingClientRect();
        return rect.top + (narrow.matches ? PHONE_MILESTONE_DOT : rect.height / 2);
      });
      const lifeTop = track.getBoundingClientRect().top + DOT_OFFSET;
      const lifeBottom = birthRow ? birthRow.getBoundingClientRect().top + DOT_OFFSET : lifeTop;
      const bandBoxes = bands.map((band) => band.getBoundingClientRect());
      const endingAfterTop = endingAfter.getBoundingClientRect().top;
      const sectionTop = section.getBoundingClientRect().top;
      const questionInView = question.getBoundingClientRect().top < viewport;
      // Whether the readout, where it is now, would sit on any text
      const readoutBox = readout.getBoundingClientRect();
      const readoutBlocked =
        readoutBox.width > 0 &&
        [...nearReadout].some((element) =>
          overlaps(readoutBox, element.getBoundingClientRect(), READOUT_CLEARANCE),
        );
      const first = rowTops[0];
      const last = rowTops[rowTops.length - 1];

      // 2. …then write.
      // How far into the darkness after the Big Bang the reading line is (0–1)
      const beyond = clamp01((reading - last) / (viewport * 0.9));
      const quantisedBeyond = Math.round(beyond * 50) / 50;

      // Background: the chapter the reading line is in (blending at the
      // boundaries), then fading to pure black past the Big Bang, and the text
      // and line colours to match. Whole RGB steps, so most frames skip the
      // writes.
      const blend = Math.min(
        viewport * BLEND,
        (chapters.space - chapters.earth) / 3,
        (chapters.bang - chapters.space) / 3,
      );
      const { background, beam, edge } = chapterAt(reading - sectionTop, chapters, blend);
      const [r, g, b] = background.map((channel) => Math.round(channel * (1 - quantisedBeyond)));
      setSectionVar("--bg", `rgb(${r} ${g} ${b})`);
      setInks([r, g, b]);
      setSectionVar("--light", toCss(inkFor([r, g, b], lightOnPage, beam, LIGHT_LEAST)));

      setSectionVar("--light-edge", edge.toFixed(2));

      // The moment in time at the reading line (years ago), from the entry
      // just above it and how far it is towards the next one
      let current = -1;
      while (current < rows.length - 1 && rowTops[current + 1] <= reading) current++;
      const progress =
        current >= 0 && current < rows.length - 1
          ? (reading - rowTops[current]) / (rowTops[current + 1] - rowTops[current])
          : 0;
      const ago =
        current < 0
          ? 0
          : current === rows.length - 1
            ? yearsAgo[current]
            : momentBetween(yearsAgo[current], yearsAgo[current + 1], progress);

      // No stars while there's an Earth to stand on. They come out once you
      // pass 4.5 billion years ago, before it formed, brightening over the next
      // billion years, and thin out again in the darkness at the end.
      const starsIn = Math.round(clamp01((ago - STARS_FROM) / STARS_FADE) * 100) / 100;
      setSectionVar("--star-opacity", (starsIn * (1 - 0.85 * quantisedBeyond)).toFixed(3));

      // Your life's line is drawn from "Now" as far as the reading line, and
      // each job's band filled as far (--drawn, 0–1)
      const draw = (key, element, top, bottom) =>
        write(key, clamp01((reading - top) / (bottom - top || 1)).toFixed(5), (drawn) =>
          element.style.setProperty("--drawn", drawn),
        );
      draw("life", lifeLine, lifeTop, lifeBottom);
      bands.forEach((band, i) => draw(band, band, bandBoxes[i].top, bandBoxes[i].bottom));

      // Entries' dots light up once they pass the reading line
      rows.forEach((row, i) => {
        row.classList.toggle("is-lit", rowTops[i] <= reading);
      });
      // Scale markers brighten as you pass them, at the moment the ticks step up
      scaleMarkers.forEach((marker, i) => {
        marker.classList.toggle("is-lit", scaleTops[i] <= reading);
      });
      // Milestones inside a stretch do the same, measured at their own dot
      milestones.forEach((milestone, i) => {
        milestone.classList.toggle("is-lit", milestoneDots[i] <= reading);
      });

      // Readout: the moment in time at the reading line
      let moment = "";
      if (current === rows.length - 1) {
        // On the last entry, show its own date rather than a rounded one
        moment = beyond > 0.15 ? "Before time" : lastWhen;
      } else if (current >= 0) {
        moment = formatMoment(ago);
      }
      write("readout", moment, (text) => {
        readout.textContent = text;
      });
      write("readout-done", questionInView, (done) => {
        readoutLine.classList.toggle("is-done", done);
      });
      write("readout-blocked", readoutBlocked, (blocked) => {
        readout.classList.toggle("is-tucked", blocked);
      });

      const next = {
        // On from the first entry until the closing lines arrive, where the
        // page's own "Back to now" button takes over
        active: first <= reading && endingAfterTop > viewport * ENDING_AT,
        deep: secondEraStart > 0 && rowTops[secondEraStart] <= reading,
      };
      setHud((previous) =>
        previous.active === next.active && previous.deep === next.deep
          ? previous
          : next,
      );
    };

    const requestUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
      mounted = false; // fonts arriving after this have nothing to lay out
      resizeObserver.disconnect();
      cancelAnimationFrame(layoutFrame);
      bandObserver.disconnect();
      SECTION_VARS.forEach((name) => section.style.removeProperty(name));
    };
  }, [sectionRef]);

  return hud;
}
