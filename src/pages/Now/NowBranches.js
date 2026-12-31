import React, { useLayoutEffect, useRef, useState } from "react";

// The timeline's line, branching out of its "Now" dot into the three columns
// above it (goals, reading, listening): what now is made of. Drawn over the
// whole Now page (the element it's in), from positions measured on the page:
//   - columns side by side: from a point centred just under each column's content,
//     straight down to one level under the tallest column, then a soft S-curve
//     into the Now dot
//   - columns stacked (narrower windows): a line down their left edge with a
//     point at each column's title, curving into the Now dot at the end
// Hairlines and points in the timeline's own colours (Now.css).

const UNDER = 24; // px from a column's content down to its branch's point
const SIDE_BY_SIDE = 2; // px: columns whose tops are this close are in one row

// A soft S from (x1, y1) up to (x2, y2): leaves and arrives vertically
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
    // Each branch drops straight down from its column to one level under the
    // tallest, then they all fan in to the Now dot, so none cross
    const fork = Math.max(...boxes.map((box) => box.end)) + UNDER;
    // Centred under each column
    const points = boxes.map((box) => ({
      x: box.column.left + box.column.width / 2,
      y: box.end + UNDER,
    }));
    const bend = (trunk.y - fork) * 0.5;
    return {
      paths: points.map(
        ({ x, y }) =>
          `M ${x} ${y} L ${x} ${fork} C ${x} ${fork + bend}, ${trunk.x} ${trunk.y - bend}, ${trunk.x} ${trunk.y}`,
      ),
      points,
    };
  }
  // Stacked: down the columns' left edge, in their 32px indent (Now.css)
  const x = boxes[0].column.left + 4;
  const points = boxes.map((box) => ({ x, y: box.title.top + box.title.height / 2 }));
  const foot = boxes[boxes.length - 1].end + UNDER;
  return {
    paths: [`M ${x} ${points[0].y} L ${x} ${foot}`, curve(trunk.x, trunk.y, x, foot)],
    points,
  };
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

  return (
    <svg className="NowBranches" ref={svgRef} aria-hidden="true" focusable="false">
      {shape?.paths.map((d) => (
        <path key={d} className="NowBranches-line" d={d} />
      ))}
      {shape?.points.map(({ x, y }) => (
        <circle key={`${x},${y}`} className="NowBranches-point" cx={x} cy={y} r="3" />
      ))}
    </svg>
  );
};

export default NowBranches;
