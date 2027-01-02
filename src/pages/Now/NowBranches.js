import React, { useLayoutEffect, useRef, useState } from "react";
import { READ_LINE } from "../../components/Timeline/useTimelineScroll";

// The timeline's line, branching out of its "Now" dot into the three columns
// above it (goals, reading, listening): what now is made of. Drawn over the
// whole Now page (the element it's in), from positions measured on the page:
//   - columns side by side: from a point centred just under each column's content,
//     straight down until just before the end of the tallest column, then a long
//     S-curve into the Now dot
//   - columns stacked (narrower windows): a line down their left edge with a
//     point at each column's title, curving into the Now dot at the end
// Lines and dots in the timeline's own weight and colours (Now.css).
// They draw themselves as you scroll, down to the same reading line as your
// life's line under them (useTimelineScroll), so they meet in the Now dot just
// as that one sets off. Each dot appears as its branch starts.

const UNDER = 24; // px from a column's content down to its branch's point
// Side by side, px above the foot of the tallest column where the others start to
// curve. They've barely left their own column by its foot, so stay clear of it.
const LEAD = 80;
// How far each end of a curve reaches along the vertical, as a share of its
// height: longer makes rounder bends and a flatter middle
const REACH = 0.56;
const SIDE_BY_SIDE = 2; // px: columns whose tops are this close are in one row

// A soft S from (x1, y1) to (x2, y2): leaves and arrives vertically
const curve = (x1, y1, x2, y2) => {
  const bend = (y1 - y2) * 0.5;
  return `M ${x1} ${y1} C ${x1} ${y1 - bend}, ${x2} ${y2 + bend}, ${x2} ${y2}`;
};

function measure(page) {
  const columns = [...page.querySelectorAll(".Now-column")];
  const now = page.querySelector(".Timeline-now");
  if (columns.length === 0 || !now) return null;
  const origin = page.getBoundingClientRect();
  const at = (rect) => ({
    left: rect.left - origin.left,
    top: rect.top - origin.top,
    bottom: rect.bottom - origin.top,
    height: rect.height,
    width: rect.width,
  });
  const dot = at(now.getBoundingClientRect());
  const trunk = { x: dot.left + dot.width / 2, y: dot.top + dot.height / 2 };
  const boxes = columns.map((column) => ({
    column: at(column.getBoundingClientRect()),
    title: at(column.querySelector(".Now-column-title").getBoundingClientRect()),
    // Where its content ends: its last child (the columns are only as tall as
    // their content, Now.css, but the player under the tracks pulls itself up
    // into the gap above it while closed)
    end: at(column.lastElementChild.getBoundingClientRect()).bottom,
  }));
  const inOneRow = boxes.every((box) => Math.abs(box.column.top - boxes[0].column.top) <= SIDE_BY_SIDE);

  if (inOneRow) {
    // Each branch drops straight down from its column to one level, LEAD above
    // the foot of the tallest (or its own foot, if that's lower), then they
    // all fan in to the Now dot, so none cross
    const fork = Math.max(...boxes.map((box) => box.end)) + UNDER;
    // Centred under each column (0.5: the centre of the timeline's line, so the
    // middle branch runs straight down into it)
    const points = boxes.map((box) => ({
      x: box.column.left + box.column.width / 2 + 0.5,
      y: box.end + UNDER,
    }));
    return {
      paths: points.map(({ x, y }) => {
        const start = Math.max(y, fork - LEAD);
        const reach = (trunk.y - start) * REACH;
        return `M ${x} ${y} L ${x} ${start} C ${x} ${start + reach}, ${trunk.x} ${trunk.y - reach}, ${trunk.x} ${trunk.y}`;
      }),
      points,
    };
  }
  // Stacked: down the columns' left edge, in their 32px indent (Now.css)
  // 4.5: the centre of the timeline's line, so the two run straight on
  const x = boxes[0].column.left + 4.5;
  const points = boxes.map((box) => ({ x, y: box.title.top + box.title.height / 2 }));
  const foot = boxes[boxes.length - 1].end + UNDER;
  return {
    paths: [`M ${x} ${points[0].y} L ${x} ${foot}`, curve(x, foot, trunk.x, trunk.y)],
    points,
  };
}

// How much of a path (px along it) is above y. Every path only ever goes down,
// so halving the stretch it could be in finds it.
function lengthAbove(path, y) {
  const total = path.getTotalLength();
  if (path.getPointAtLength(0).y >= y) return 0;
  if (path.getPointAtLength(total).y <= y) return total;
  let low = 0;
  let high = total;
  while (high - low > 0.25) {
    const middle = (low + high) / 2;
    if (path.getPointAtLength(middle).y < y) low = middle;
    else high = middle;
  }
  return low;
}

// Draws the branches as far as the reading line (all of them with reduced motion)
function draw(svg, reduced) {
  const reading = reduced
    ? Infinity
    : window.innerHeight * READ_LINE - svg.getBoundingClientRect().top;
  svg.querySelectorAll(".NowBranches-line").forEach((path) => {
    const total = path.getTotalLength();
    const drawn = lengthAbove(path, reading);
    path.style.strokeDasharray = drawn >= total ? "none" : `${drawn} ${total + 1}`;
  });
  svg.querySelectorAll(".NowBranches-point").forEach((point) => {
    point.classList.toggle("is-drawn", point.cy.baseVal.value <= reading);
  });
}

const NowBranches = () => {
  const svgRef = useRef(null);
  const [shape, setShape] = useState(null);
  const frame = useRef(null);

  useLayoutEffect(() => {
    // Drawn over the element it's in, the Now page. (Its own ref, not the
    // page's: a parent's ref isn't attached yet when this first runs.)
    const page = svgRef.current.parentElement;
    const update = () => {
      frame.current = null;
      setShape(measure(page));
    };
    update();
    // Columns grow as books and tracks load, and the window resizes. Measured
    // in the next frame, so the resizes it reacts to have all landed.
    const observer = new ResizeObserver(() => {
      if (frame.current === null) frame.current = requestAnimationFrame(update);
    });
    observer.observe(page);
    page.querySelectorAll(".Now-column").forEach((column) => observer.observe(column));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  // Before paint, each time the branches move too, so they never flash whole
  useLayoutEffect(() => {
    const svg = svgRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let next = null;
    const update = () => {
      next = null;
      draw(svg, motion.matches);
    };
    const request = () => {
      if (next === null) next = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    motion.addEventListener("change", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      motion.removeEventListener("change", request);
      cancelAnimationFrame(next);
    };
  }, [shape]);

  return (
    <svg className="NowBranches" ref={svgRef} aria-hidden="true" focusable="false">
      {shape?.paths.map((d) => (
        <path key={d} className="NowBranches-line" d={d} />
      ))}
      {shape?.points.map(({ x, y }) => (
        <circle key={`${x},${y}`} className="NowBranches-point" cx={x} cy={y} r="4.5" />
      ))}
    </svg>
  );
};

export default NowBranches;
