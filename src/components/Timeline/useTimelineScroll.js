import { useEffect, useState } from "react";
import { formatMoment, momentBetween } from "./timelineLayout";

// Everything on the timeline that reacts to scrolling, driven by one
// measurement per frame of where the reading line is (the dashed line across
// the window, READ_LINE of the way down):
//   - the "you are here" readout counting back through time
//   - the timeline's background getting darker the deeper you go, and the
//     stars coming out before the Earth formed
//   - entries fading in as they arrive, and their dots lighting up
//   - the era progress bar, and when the "back to now" button shows
//   - milestones, scale markers, objects and asides fading in and lighting up
// Most of it is written straight to the DOM and to CSS variables rather than
// through React state, so scrolling doesn't re-render the component.

export const DOT_OFFSET = 14; // px from the top of a row to the centre of its dot
const REVEAL_AT = 0.86; // entries appear once they're this far up the window
// How far down the window (0–1) the dashed reading line sits. The moment it
// shows is measured here and entries' dots light up as they pass it. Keep in
// sync with .Timeline-readout's top in Timeline.css.
export const READ_LINE = 0.78;

// Stars only come out before the Earth formed: from 4.5 billion years ago,
// reaching full brightness a billion years further back
const STARS_FROM = 4.5e9;
const STARS_FADE = 1e9;

// Page background at each depth (0 = today, 1 = the Big Bang)
const BG_STOPS = [
  [0, [11, 28, 32]], // the site's usual teal (--bg)
  [0.12, [11, 28, 32]],
  [0.3, [8, 20, 38]], // deeper and bluer through human history
  [0.6, [5, 10, 24]],
  [1, [2, 3, 8]], // near-black at the beginning of time
];

const clamp01 = (n) => Math.min(1, Math.max(0, n));

function colorAt(depth) {
  let i = 1;
  while (i < BG_STOPS.length - 1 && BG_STOPS[i][0] < depth) i++;
  const [fromAt, from] = BG_STOPS[i - 1];
  const [toAt, to] = BG_STOPS[i];
  const t = clamp01((depth - fromAt) / (toAt - fromAt));
  return from.map((channel, c) => Math.round(channel + (to[c] - channel) * t));
}

// The variables set on the timeline's <section> as you scroll: its own
// background colour (--bg, so everything inside drawn in the page colour
// matches it) and the stars. The rest of the page keeps the site's usual colours.
const SECTION_VARS = ["--bg", "--star-opacity"];

// Returns { active, deep, era }: whether the reading line is inside
// the timeline, whether it's far enough down to offer a way back, and the
// index of the era it's in.
export function useTimelineScroll(sectionRef) {
  const [hud, setHud] = useState({ active: false, deep: false, era: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const track = section.querySelector(".Timeline-track");
    const rows = [...section.querySelectorAll(".Timeline-row")];
    const yearsAgo = rows.map((row) => Number(row.dataset.ago));
    // Milestones in a stretch, objects and asides in a gap, and the ending's
    // lines: all fade in (and light up) at their own position
    const milestones = [
      ...section.querySelectorAll(
        ".Timeline-milestone, .Timeline-object, .Timeline-aside, .Timeline-ending-line",
      ),
    ];
    const scaleMarkers = [...section.querySelectorAll(".Timeline-scale")];
    // Each era starts at its first entry (its index in rows)
    const eraStarts = [...section.querySelectorAll(".Timeline-era")].map((era) =>
      rows.indexOf(era.querySelector(".Timeline-row")),
    );
    const fills = [...section.querySelectorAll(".Timeline-progress-fill")];
    const readout = section.querySelector(".Timeline-readout-value");
    const endingAfter = section.querySelector(".Timeline-ending-after");
    const lastWhen = rows[rows.length - 1].querySelector(".Timeline-when").textContent;

    // From here on, entries start hidden and are revealed by scrolling
    track.classList.add("is-animated");
    section.classList.add("is-animated");

    // Skip DOM writes whose value hasn't changed since the last frame
    const written = new Map();
    const write = (key, value, apply) => {
      if (written.get(key) === value) return;
      written.set(key, value);
      apply(value);
    };
    const setSectionVar = (name, value) =>
      write(name, value, (v) => section.style.setProperty(name, v));

    // The beam of light (.Timeline-light): from the top of the track down to
    // the Big Bang's dot, with its point on the line there. Its top corners
    // are the window's edges. Measured from offsets, which (unlike
    // getBoundingClientRect) ignore the rows' slide-in transform. Only the
    // layout changes it, not scrolling.
    const light = section.querySelector(".Timeline-light");
    const apexShapes = [...light.querySelectorAll("[data-apex]")];
    const bangRow = rows[rows.length - 1];
    const sizeLight = () => {
      const height = bangRow.parentElement.offsetTop + bangRow.offsetTop + DOT_OFFSET;
      const trackWidth = track.offsetWidth;
      const lineVar = getComputedStyle(track).getPropertyValue("--line-x").trim();
      const lineX = lineVar.endsWith("%")
        ? (trackWidth * parseFloat(lineVar)) / 100
        : parseFloat(lineVar);
      // The beam is the window's width, centred on the track. Where the line
      // is across it, in the SVG's 0–100 units.
      const width = light.getBoundingClientRect().width;
      const apex = (((lineX + (width - trackWidth) / 2) / width) * 100).toFixed(3);
      light.style.setProperty("--light-height", `${height}px`);
      apexShapes.forEach((shape) => {
        if (shape.tagName === "polygon") {
          shape.setAttribute("points", `0,0 100,0 ${apex},100`);
        } else {
          shape.setAttribute("x2", apex);
        }
      });
    };
    sizeLight();
    const resizeObserver = new ResizeObserver(sizeLight);
    resizeObserver.observe(track);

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
        return rect.top + rect.height / 2;
      });
      const endingAfterTop = endingAfter.getBoundingClientRect().top;
      const first = rowTops[0];
      const last = rowTops[rowTops.length - 1];

      // 2. …then write.
      // How deep into time the reading line is (0–1), and how far
      // into the darkness after the Big Bang (0–1)
      const depth = clamp01((reading - first) / (last - first));
      const beyond = clamp01((reading - last) / (viewport * 0.9));
      const quantisedDepth = Math.round(depth * 250) / 250;
      const quantisedBeyond = Math.round(beyond * 50) / 50;

      // Background: era colour, then fading to pure black past the Big Bang
      const [r, g, b] = colorAt(quantisedDepth).map((channel) =>
        Math.round(channel * (1 - quantisedBeyond)),
      );
      setSectionVar("--bg", `rgb(${r} ${g} ${b})`);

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

      // Entries fade in as they arrive; dots light up once they pass the reading line
      rows.forEach((row, i) => {
        if (rowTops[i] < viewport * REVEAL_AT) row.classList.add("is-visible");
        row.classList.toggle("is-lit", rowTops[i] <= reading);
      });
      // Scale markers brighten as you pass them, at the moment the ticks step up
      scaleMarkers.forEach((marker, i) => {
        marker.classList.toggle("is-lit", scaleTops[i] <= reading);
      });
      // Milestones inside a stretch do the same, measured at their own dot
      milestones.forEach((milestone, i) => {
        if (milestoneDots[i] < viewport * REVEAL_AT) milestone.classList.add("is-visible");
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

      // Progress bar: how much of each era is above the reading line
      let era = 0;
      eraStarts.forEach((startRow, i) => {
        const start = rowTops[startRow];
        const end = i < eraStarts.length - 1 ? rowTops[eraStarts[i + 1]] : last;
        if (start <= reading) era = i;
        // An era with a single entry (the Big Bang) is full once you reach it
        const fill = end > start ? clamp01((reading - start) / (end - start)) : Number(start <= reading);
        write(`fill-${i}`, fill.toFixed(3), (v) => fills[i].style.setProperty("--fill", v));
      });

      const next = {
        // On from the first entry until the closing lines arrive, where the
        // page's own "Back to now" button takes over
        active: first <= reading && endingAfterTop > viewport * REVEAL_AT,
        deep: eraStarts.length > 1 && rowTops[eraStarts[1]] <= reading,
        era,
      };
      setHud((previous) =>
        previous.active === next.active &&
        previous.deep === next.deep &&
        previous.era === next.era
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
      resizeObserver.disconnect();
      SECTION_VARS.forEach((name) => section.style.removeProperty(name));
    };
  }, [sectionRef]);

  return hud;
}
