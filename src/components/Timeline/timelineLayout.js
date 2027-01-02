// Turns the eras in nowData.js into what the timeline draws: every entry plus
// the gap that follows it (how tall, its ruler ticks, the objects in it),
// and formats moments in time for the scroll readout.

const THIS_YEAR = new Date().getFullYear();

// The time scale: how far down the line (px) a moment `yearsAgo` sits.
//   position = SCALE_PX × ln(1 + yearsAgo / SCALE_YEARS)
// For the last decade or so this is nearly linear (about 130px a year, so a
// 2-year gap is about twice a 1-year gap). Further back each year takes less
// room, at the same rate all the way to the Big Bang: every tenfold step back
// in time (10 to 100 years ago, a million to 10 million…) gets the same
// distance, about 3,200px. The entries, the ruler ticks and the "you are
// here" readout all use this one scale.
const SCALE_PX = 1400;
const SCALE_YEARS = 10;
// The scale counts whole years, so an entry dated this year sits at the top
// (0 years ago). Today is further on than that, by however much of the year has
// gone: the "Now" point at the top of the line sits that far above it, on the
// same scale (about 130px by December), and at least NOW_MIN_GAP px, so
// the two don't crowd each other in early January.
const NOW_MIN_GAP = 96;
const startOfYear = new Date(THIS_YEAR, 0, 1);
const yearGone = (Date.now() - startOfYear) / (new Date(THIS_YEAR + 1, 0, 1) - startOfYear);
// When the Earth formed (years ago): where the layers of rock end
const EARTH_FORMED = 4.5e9;
const positionOf = (yearsAgo) => SCALE_PX * Math.log1p(yearsAgo / SCALE_YEARS);
// px from the "Now" point down to the top of the scale (the start of this year)
const NOW_GAP = Math.max(NOW_MIN_GAP, Math.round(positionOf(yearGone)));
// How many years one px stands for at a given moment
const yearsPerPx = (yearsAgo) => (SCALE_YEARS + yearsAgo) / SCALE_PX;
// The moment at a position on the line: positionOf backwards. It has no
// closed form, so it's found by halving the range (on a log scale) until it's
// well under a year out at any depth.
const yearsAgoAt = (position) => {
  if (position <= 0) return 0;
  let low = 0;
  let high = 2e10;
  for (let i = 0; i < 80; i++) {
    const mid = low === 0 ? high / 2 : Math.sqrt(low * high);
    if (positionOf(mid) < position) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
};

// Ruler ticks: at least this far apart (px), with a labelled tick at least
// every LABEL_SPACING px. Labels sit just left of the line, so they stay clear
// of the entry above (whose text can be on that side, about 100px tall) and of
// the next entry's date.
const TICK_SPACING = 22;
const LABEL_SPACING = 120;
const LABEL_CLEARANCE_AFTER = 110;
const LABEL_CLEARANCE_BEFORE = 44;
const DOT_CLEARANCE = 10; // no ticks this close to an entry's dot
// Before this many years ago, ticks fall on round calendar years (1990, 500
// BC); from here on, on round numbers of years ago (100,000 years ago)
const CALENDAR_LIMIT = 10000;


// ---------- Jobs: entries with `from` and `to` ----------
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthName = ([year, month]) => `${MONTHS[month - 1]} ${year}`;

// "10 mos", "1 yr 9 mos", "2 yrs"
function formatMonths(months) {
  const count = (n, unit) => (n ? `${n} ${unit}${n === 1 ? "" : "s"}` : "");
  return [count(Math.floor(months / 12), "yr"), count(months % 12, "mo")].filter(Boolean).join(" ");
}

// A job's `year` (when its first month began, 2024.5 for July 2024), the year
// shown for it, and where it ended: `ended` is the end of its last month, or
// null while it's still going. `dates` and `lasted` (the last month counts in
// full) are for the card shown over its band. Any other entry is left as it is.
function withDates(item) {
  if (!item.from) return item;
  const from = item.from.split("-").map(Number);
  const to = item.to === "present" ? null : item.to.split("-").map(Number);
  const today = new Date();
  const until = to ?? [today.getFullYear(), today.getMonth() + 1];
  return {
    ...item,
    year: from[0] + (from[1] - 1) / 12,
    when: `${from[0]}`,
    ended: to && to[0] + to[1] / 12,
    dates: `${monthName(from)} – ${to ? monthName(to) : "Present"}`,
    lasted: formatMonths((until[0] - from[0]) * 12 + until[1] - from[1] + 1),
  };
}

// An entry's dot sits at its moment, or for a stretch of time (one with
// `until`), at the recent end of it
const yearsAgoOf = (item) =>
  item.until != null ? THIS_YEAR - item.until : item.yearsAgo ?? THIS_YEAR - item.year;
// Where a stretch began
const startAgoOf = (item) => item.yearsAgo ?? THIS_YEAR - item.year;

// "1760 AD", "2000 BC"
const formatYear = (year) => (year > 0 ? `${year} AD` : `${-year} BC`);

// 2 significant figures: 7974 → 8000, 1.175e9 → 1.2e9
const round2 = (n) => Number(n.toPrecision(2));

// A length of time: "3 years", "58,000 years", "1.2 billion years"
export function formatSpan(years) {
  if (years < 1000) return `${years} ${years === 1 ? "year" : "years"}`;
  if (years < 1e6) return `${round2(years).toLocaleString("en-US")} years`;
  if (years < 1e9) return `${round2(years / 1e6)} million years`;
  return `${round2(years / 1e9)} billion years`;
}

const roundTo = (n, step) => Math.round(n / step) * step;

// A point in time for the "you are here" readout, rounded so it doesn't look
// more exact than it is: "1987", "1540", "30 AD", "3800 BC",
// "40 million years ago"
export function formatMoment(yearsAgo) {
  // Still in steps of 0.1 past 10 billion, so it counts up to the Big Bang's
  // 13.8 rather than rounding past it to 14
  if (yearsAgo >= 1e10) return `${Number((yearsAgo / 1e9).toFixed(1))} billion years ago`;
  if (yearsAgo >= 10000) return `${formatSpan(yearsAgo)} ago`;
  const year = THIS_YEAR - yearsAgo;
  // The calendar year it falls in (the tiny extra is for rounding errors right
  // on a new year)
  if (yearsAgo < 300) return `${Math.floor(year + 1e-6)}`;
  if (year >= 1000) return `${roundTo(year, 10)}`;
  if (year >= 1) return `${Math.max(roundTo(year, 10), 10)} AD`;
  const bc = 1 - year;
  return `${Math.max(roundTo(bc, bc >= 1000 ? 100 : 50), 50)} BC`;
}

// The moment part-way (0–1) between two entries, on the same scale they're
// drawn on, so the readout agrees with the ruler ticks
export function momentBetween(fromAgo, toAgo, progress) {
  const from = positionOf(fromAgo);
  return yearsAgoAt(from + (positionOf(toAgo) - from) * progress);
}

// How wide the universe was `yearsAgo`, from 1 today to 0 at the Big Bang: its
// scale factor, for a flat universe with today's mix of matter and dark energy
// (EXPANSION comes from about 31.5% matter, 68.5% dark energy)
const UNIVERSE_AGE = 13.8e9;
const EXPANSION = 1.181;
export function universeSize(yearsAgo) {
  const age = Math.max(0, 1 - yearsAgo / UNIVERSE_AGE);
  return (Math.sinh(EXPANSION * age) / Math.sinh(EXPANSION)) ** (2 / 3);
}

// Smallest 1, 2 or 5 × 10ⁿ that's at least `years` (and at least 1)
function niceStep(years) {
  if (years <= 1) return 1;
  const power = 10 ** Math.floor(Math.log10(years));
  return [1, 2, 5, 10].map((m) => m * power).find((step) => step >= years);
}

// A number from 0 to 1 that's always the same for the same text, so each
// picture keeps its place and size on every visit (FNV-1a hash, then a mix)
function steadyRandom(text, salt) {
  let hash = 2166136261 ^ salt;
  for (let i = 0; i < text.length; i++) {
    hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  }
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

// ---------- Placing the pictures ----------
// Each picture gets a size and a spot across its side of the line of its own
// (steadyRandom), so they don't line up in columns. If that spot would overlap
// a picture already placed on that side, or the text that sits by the line
// at its height (a date, an aside, a scale marker's label), it moves to the
// nearest spot that's clear.
// Worked out in px for how wide a side of the line is: 508px on the widest
// layout (a 1016px column), less on a narrower window (Timeline.js measures
// it), where the pictures shrink too, to SMALLEST at the least. The page places
// a picture by x, 0 (the outer edge) to 1 (as close to the line as it may go).
export const WIDEST_SIDE = 508;
const SMALLEST = 0.6;
// How close a picture may come to the line: on the left the tick years are
// in the way, on the right only the ticks
const LINE_CLEARANCE = { left: 150, right: 60 };
const PICTURE_GAP = 18; // px kept clear around each picture
const MONO_CHAR = 8.4; // px per character of the 14px mono dates

// The picture's image size (px), and its card's width and height around it:
// captioned objects 130–180px with their name and date under it, entries' and
// milestones' own pictures (bare) 100–150px, or an entry's own `imageWidth`
// (a logo or flag: already small, so it stays that size on a narrower window)
function pictureSize(object, sidePx) {
  const full = object.width ?? (object.bare ? 100 : 130) + steadyRandom(object.name, 4) * 50;
  const shrink = object.bare && object.width ? 1 : Math.max(SMALLEST, sidePx / WIDEST_SIDE);
  const size = Math.round(full * shrink);
  return object.bare
    ? { size, width: size, height: size + 4 }
    : { size, width: size + 20, height: size + 64 };
}

// Text beside the line in a gap that a picture on `side` must stay clear of:
// [{ top, bottom, reach }], reach in px out from the line
function lineText(item, stretch, asides, markers, side, ticks = []) {
  const text = [
    // The entry's own date, at its dot
    { top: -14, bottom: 14, reach: 28 + item.when.length * MONO_CHAR },
    // Asides, centred across the line on a pill
    ...asides.map((aside) => ({
      top: aside.top - 24,
      bottom: aside.top + 24,
      reach: (aside.text.length * (aside.kind === "aside" ? 10.5 : 8)) / 2 + 20,
    })),
  ];
  if (stretch) {
    const top = stretch.length;
    text.push({ top: top - 12, bottom: top + 12, reach: 14 + stretch.startLabel.length * MONO_CHAR });
  }
  // The ruler's year labels are left of the line (11px mono, about 6.6px a
  // character, 10px out from the tick). Pictures stay LINE_CLEARANCE.left
  // away from the line anyway, clear of them, except one placed by its entry
  // (imageSpot), which only has to keep clear of the ones level with it.
  if (side === "left") {
    ticks
      .filter((tick) => tick.label)
      .forEach((tick) =>
        text.push({ top: tick.top - 8, bottom: tick.top + 8, reach: 20 + tick.label.length * 6.6 }),
      );
  }
  // Scale markers' labels are always right of the line, just above their rule
  if (side === "right") {
    markers.forEach((marker) =>
      // 12px mono, untracked: about 7.2px per character
      text.push({ top: marker.top - 24, bottom: marker.top + 24, reach: 28 + marker.label.length * 7.2 }),
    );
  }
  return text;
}

// Roughly how tall an entry's title and detail are (px), from their length:
// about 50 characters a line for the title (34 for a larger, `major` one), 60
// for the detail, and fewer on a narrower window
function textHeight(item, sidePx) {
  const narrower = (sidePx - 28) / (WIDEST_SIDE - 28);
  const lines = (text, perLine) =>
    Math.max(1, Math.ceil((text?.length ?? 0) / (perLine * narrower)));
  const title = item.major ? lines(item.what, 34) * 34 : lines(item.what, 50) * 25;
  return title + (item.detail ? 8 + lines(item.detail, 60) * 26 : 0);
}

// How far up or down from its date a picture may move (px) before it's
// misleading, tried in this order: on its date if possible
const SHIFTS = [0, -20, 20, -40, 40, -60, 60, -80, 80, -100, 100, -120, 120];

// → { x, size, shift } for one picture. `at` is its date down the whole line
// (px), `placed` the pictures already on its side ({ at, off, width, height },
// off being px in from the outer edge), `text` what's by the line in its gap
// (tops relative to `gapTop`, its entry's dot), and `room` the space between
// the entries' text on its side ([top, bottom], relative to gapTop as well).
// shift is how far it's moved up or down from its date to stay clear of
// things, only when there's no clear spot across its side.
function placePicture(object, at, gapTop, side, placed, text, room, sidePx) {
  const { size, width, height } = pictureSize(object, sidePx);
  // One placed by its entry (imageSpot) may come as close as the ticks allow
  // on either side, kept clear of the year labels by `text` instead
  const clearance = object.spot != null ? LINE_CLEARANCE.right : LINE_CLEARANCE[side];
  const range = Math.max(0, sidePx - clearance - width);
  // Its own spot across the side (0 the outer edge, 1 by the line), unless
  // its entry chose one (imageSpot in nowData.js)
  const wanted = object.spot ?? steadyRandom(object.name, 1);
  // Within the room between the entries' text, as near its date as it can be
  const lowest = gapTop + room[0] + PICTURE_GAP + height / 2 - at;
  const highest = gapTop + room[1] - PICTURE_GAP - height / 2 - at;
  const shifts =
    lowest <= highest
      ? SHIFTS.filter((shift) => shift >= lowest && shift <= highest)
      : [Math.round((lowest + highest) / 2)];
  if (!shifts.length) shifts.push(Math.round(Math.min(Math.max(0, lowest), highest)));

  let best = null;
  for (const shift of shifts) {
    const centre = at + shift;
    const near = (top, bottom) =>
      centre - height / 2 - PICTURE_GAP < bottom && top < centre + height / 2 + PICTURE_GAP;
    // No closer to the line than the text level with it
    const clear = text
      .filter((line) => near(gapTop + line.top, gapTop + line.bottom))
      .reduce((max, line) => Math.min(max, sidePx - line.reach - PICTURE_GAP - width), range);
    const limit = Math.max(0, clear);
    // No room beside that text, even at the outer edge: counts as overlapping
    // it, so the picture tries further up or down
    const onText = Math.max(0, -clear);
    const neighbours = placed.filter((other) =>
      near(other.at - other.height / 2, other.at + other.height / 2),
    );
    const overlap = (off) =>
      neighbours.reduce((total, other) => {
        const across = Math.min(off + width, other.off + other.width) - Math.max(off, other.off);
        return total + Math.max(0, across + PICTURE_GAP);
      }, 0);
    // Its own spot, or failing that the nearest one beside a neighbour or at
    // either end
    const candidates = [
      wanted * limit,
      0,
      limit,
      ...neighbours.flatMap((other) => [
        other.off - width - PICTURE_GAP,
        other.off + other.width + PICTURE_GAP,
      ]),
    ].filter((off) => off >= 0 && off <= limit);
    for (const off of candidates) {
      const score = [overlap(off) + onText, Math.abs(off - wanted * limit)];
      if (
        !best ||
        score[0] < best.score[0] ||
        (score[0] === best.score[0] && best.shift === shift && score[1] < best.score[1])
      ) {
        best = { off, shift, score };
      }
    }
    // Clear here: no need to move it any further from its date
    if (best.score[0] === 0) break;
  }
  placed.push({ at: at + best.shift, off: best.off, width, height });
  return {
    x: range ? Number((best.off / range).toFixed(3)) : 0,
    size,
    shift: best.shift,
  };
}

// Smallest power of ten that's at least `years` (and at least 1): the
// spacing between ruler ticks. Only powers of ten, so each change of scale
// is a clear step (1 year → 10 years → 100 years… → 1 billion years) worth
// marking, the same all the way down.
function tickStep(years) {
  if (years <= 1) return 1;
  return 10 ** Math.ceil(Math.log10(years));
}

// A tick's label: a calendar year ("1990", "500 BC") or a time ago
// ("100,000 years ago", "2 billion years ago")
function tickLabel(yearsAgo, calendar) {
  if (!calendar) return `${formatSpan(yearsAgo)} ago`;
  const year = THIS_YEAR - yearsAgo;
  return year > 0 ? `${year}` : `${-year} BC`;
}

// Ruler ticks for the stretch between two entries, each on a real, round year.
// The step between ticks grows tenfold whenever they'd get closer than
// TICK_SPACING, so between those steps they visibly bunch up as each year
// takes less room. `scale` carries the current step from one stretch to the
// next; each time it changes, a marker is added where the new step starts.
// → { ticks: [{ top, label }], markers: [{ top, label }] }, tops in px below
// the first entry's dot; a tick's label is null on the unlabelled ones. No
// tick labels near anything else beside the line: `avoid` is a list of
// [top, distance] (a stretch's start year, milestones, asides).
function buildTicks(fromAgo, toAgo, scale, avoid = []) {
  const start = positionOf(fromAgo);
  const length = positionOf(toAgo) - start;
  const calendar = fromAgo < CALENDAR_LIMIT;
  const ticks = [];
  const markers = [];
  let yearsAgo = fromAgo;

  for (;;) {
    const step = tickStep(TICK_SPACING * yearsPerPx(yearsAgo));
    // The next round year back in time: a calendar year that's a multiple of
    // step, or a multiple of step years ago
    let next;
    if (calendar) {
      // (ceil: a job can begin partway through a year)
      const year = Math.ceil(THIS_YEAR - yearsAgo);
      next = THIS_YEAR - Math.floor((year - 1) / step) * step;
    } else {
      next = (Math.floor(yearsAgo / step) + 1) * step;
    }
    if (next >= toAgo) break;

    const top = Math.round(positionOf(next) - start);
    if (step !== scale.step) {
      scale.step = step;
      markers.push({ top, label: `1 tick = ${formatSpan(step)}` });
    }
    const labelStep = niceStep(LABEL_SPACING * yearsPerPx(next));
    const value = calendar ? THIS_YEAR - next : next;
    const labelled =
      value !== 0 &&
      value % labelStep === 0 &&
      top > LABEL_CLEARANCE_AFTER &&
      top < length - LABEL_CLEARANCE_BEFORE &&
      avoid.every(([at, distance]) => Math.abs(top - at) > distance);
    yearsAgo = next;
    if (top < DOT_CLEARANCE || top > length - DOT_CLEARANCE) continue;
    // Where the step grows, a tick can land right after the previous one.
    // Drop whichever of the two is unlabelled.
    const previous = ticks[ticks.length - 1];
    if (previous && top - previous.top < TICK_SPACING * 0.7) {
      if (!labelled || previous.label) continue;
      ticks.pop();
    }
    ticks.push({ top, label: labelled ? tickLabel(next, calendar) : null });
  }
  return { ticks, markers };
}

// A stretch of time's band along the line, from the entry's dot (its recent
// end) down to where it began, with its milestones placed on the same scale.
// → { length, startLabel, milestones: [{ top, when, what }] }
function buildStretch(item, dotAgo) {
  const dot = positionOf(dotAgo);
  const at = (year) => Math.round(positionOf(THIS_YEAR - year) - dot);
  return {
    length: Math.round(positionOf(startAgoOf(item)) - dot),
    startLabel: formatYear(item.year),
    milestones: (item.milestones ?? []).map((milestone) => ({
      top: at(milestone.year),
      when: milestone.when,
      what: milestone.what,
    })),
  };
}

// → { nowGap, eras: [{ label, items: [{ ...item, yearsAgo, side, stretch, tenure, gap }] }] }
// nowGap is the distance in px from the "Now" point to the first entry's dot.
// tenure, for a job, is how far up the line (px) its band goes from its dot to
// when it ended, or to "Now" if it hasn't; `joined` when it ends just as the
// entry above begins, so that entry's dot marks the end.
// side is which side of the line the entry's text goes ("left"/"right");
// its date, its stretch's start year and the objects after it go opposite.
// stretch is null for a single moment. gap is { span, ticks, markers,
// objects, asides, rock }, or
// null after the very last entry; span is the distance in px from this
// entry's dot to the next one's.
// `objects` and `asides` (from nowData.js) are placed in the gap they fall
// in, each with its top in px below that gap's entry dot. Entries and
// milestones with an `image` get a picture too, placed like an object at their
// own date but without a caption (`bare`), since their text is right beside it.
// `sidePx` is how wide each side of the line is (see placePicture).
export function buildTimeline(data, objects = [], asides = [], sidePx = WIDEST_SIDE) {
  const eras = data.map((era) => ({ ...era, items: era.items.map(withDates) }));
  const all = eras.flatMap((era) => era.items);
  const nowGap = NOW_GAP + Math.round(positionOf(yearsAgoOf(all[0])));
  const withAgo = (thing) => ({
    ...thing,
    yearsAgo: thing.yearsAgo ?? THIS_YEAR - thing.year,
  });
  const pictures = all.flatMap((item) => [
    // (Not an `imageAbove` one, which Timeline.js puts over the entry's title)
    // Uncaptioned (bare), since the entry's text is beside it, unless it has
    // its own caption (imageCaption and imageWhen in nowData.js): then it's
    // shown with them, like the things from the past
    ...(item.image && !item.imageAbove
      ? [
          {
            name: item.imageCaption ?? item.what,
            when: item.imageWhen,
            yearsAgo: yearsAgoOf(item),
            image: item.image,
            bare: !item.imageCaption,
            width: item.imageWidth,
            framed: item.imageFramed,
            spot: item.imageSpot,
            offset: item.imageOffset,
          },
        ]
      : []),
    ...(item.milestones ?? [])
      .map((milestone, index) => ({ ...milestone, index }))
      .filter((milestone) => milestone.image)
      .map((milestone) => ({
        // Which milestone it belongs to, so phones can keep them together
        milestone: milestone.index,
        name: milestone.what,
        year: milestone.year,
        image: milestone.image,
        bare: true,
      })),
  ]);
  const placedObjects = [...objects, ...pictures].map(withAgo);
  const placedAsides = asides.map(withAgo);
  // Layers of rock behind an era marked `rock`, from its first entry's dot
  // down to when the Earth formed. Each gap gets its own stretch of rock,
  // shifted by how far it is from where the rock began so the layers carry
  // on unbroken from one gap to the next.
  const rockEra = eras.find((era) => era.rock);
  const rockFrom = rockEra && positionOf(yearsAgoOf(rockEra.items[0]));
  const rockTo = positionOf(EARTH_FORMED);
  // The tick step so far, down the whole line. Starts at 1 year, so the first
  // marker is the first real change ("1 tick = 10 years"), not the obvious
  // "1 tick = 1 year" at the top.
  const scale = { step: 1 };
  // The pictures placed so far on each side (see placePicture)
  const placedOnSide = { left: [], right: [] };
  let index = 0;

  const built = eras.map((era) => ({
    label: era.label,
    items: era.items.map((item) => {
      const next = all[index + 1];
      const yearsAgo = yearsAgoOf(item);
      const stretch = item.until != null ? buildStretch(item, yearsAgo) : null;
      let tenure = null;
      if (item.from) {
        const dot = positionOf(yearsAgo);
        const end = item.ended === null ? -NOW_GAP : positionOf(THIS_YEAR - item.ended);
        const above = all[index - 1];
        tenure = {
          length: Math.round(dot - end),
          joined:
            item.ended === null || (above != null && Math.abs(positionOf(yearsAgoOf(above)) - end) < 6),
        };
      }
      // Entries alternate sides of the line, starting on the right
      const side = index % 2 === 0 ? "right" : "left";
      let gap = null;
      if (next) {
        const nextAgo = yearsAgoOf(next);
        const span = Math.round(positionOf(nextAgo) - positionOf(yearsAgo));
        // The things that fall in this gap, with their px below the dot
        const inGap = (things) =>
          things
            .filter((thing) => thing.yearsAgo >= yearsAgo && thing.yearsAgo < nextAgo)
            .map((thing) => ({
              ...thing,
              // Its date, or that far below it (imageOffset in nowData.js)
              top: Math.round(positionOf(thing.yearsAgo) - positionOf(yearsAgo)) + (thing.offset ?? 0),
            }));
        const gapAsides = inGap(placedAsides);
        // Objects go on the other side of the line from this entry's text
        const objectSide = side === "left" ? "right" : "left";
        const avoid = [
          ...(stretch ? [[stretch.length, 22]] : []),
          ...(stretch ? stretch.milestones.map((milestone) => [milestone.top, 18]) : []),
          ...gapAsides.map((aside) => [aside.top, 24]),
        ];
        const { ticks, markers } = buildTicks(yearsAgo, nextAgo, scale, avoid);
        // In date order, whatever order they're listed in, so each one is
        // placed knowing the ones above it
        const text = lineText(item, stretch, gapAsides, markers, objectSide, ticks);
        const gapTop = positionOf(yearsAgo);
        // On the pictures' side are the entries before and after this one.
        // The one before ends at least 32px above this dot (its li grows if
        // its text is taller than its span), the one after starts at its dot.
        const before = all[index - 1];
        // The next entry starts at this one's end: its span, or further down if
        // this one's text is taller (its li grows, leaving 32px under the text)
        const ends = Math.max(span, textHeight(item, sidePx) + 32);
        const room = [
          before
            ? Math.min(textHeight(before, sidePx) - (gapTop - positionOf(yearsAgoOf(before))), -32)
            : -Infinity,
          ends - 14,
        ];
        // An object can choose its side (`side` in nowData.js). On the same
        // side as this entry's text it stays below that text, and clear of
        // what's by the line on that side.
        const sameSide = {
          text: lineText({ when: "" }, null, gapAsides, markers, side, ticks).slice(1),
          room: [textHeight(item, sidePx), span - 14],
        };
        const gapObjects = inGap(placedObjects)
          .sort((a, b) => a.top - b.top)
          .map((object) => {
            const objectAt = object.side ?? objectSide;
            const flipped = objectAt !== objectSide;
            return {
              ...object,
              side: object.side ? objectAt : undefined,
              ...placePicture(
                object,
                gapTop + object.top,
                gapTop,
                objectAt,
                placedOnSide[objectAt],
                flipped ? sameSide.text : text,
                flipped ? sameSide.room : room,
                sidePx,
              ),
            };
          });
        const dot = positionOf(yearsAgo);
        const rock =
          era.rock && dot < rockTo
            ? {
                // px from where the rock begins to this dot
                offset: Math.round(dot - rockFrom),
                // px below this dot where it ends, if it ends in this gap (or
                // right at the end of it, where the Earth has its own entry:
                // the 1px is for the span's rounding)
                end: rockTo <= dot + span + 1 ? Math.round(rockTo - dot) : null,
                // The next entry is the Earth forming: the rock ends at it
                toNext: Math.abs(rockTo - dot - span) <= 1,
              }
            : null;
        gap = {
          span,
          ticks,
          rock,
          // A marker just below an aside puts its label under its rule
          // instead of above it, so the two don't overlap
          markers: markers.map((marker) => ({
            ...marker,
            below: gapAsides.some(
              (aside) => marker.top - aside.top >= 0 && marker.top - aside.top < 44,
            ),
          })),
          objects: gapObjects,
          asides: gapAsides,
        };
      }
      index += 1;
      return { ...item, yearsAgo, side, stretch, tenure, gap };
    }),
  }));
  return { nowGap, eras: built };
}
