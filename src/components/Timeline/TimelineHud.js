import React from "react";
import { rideToNow } from "./rideToNow";

// The fixed controls that travel with you down the timeline: a line across
// the window saying where you are in time, and a button back to the top.
// `hud` comes from useTimelineScroll, which also fills in the readout text
// directly.
const TimelineHud = ({ hud }) => {
  const classes = ["Timeline-hud"];
  if (hud.active) classes.push("is-active");
  if (hud.deep) classes.push("is-deep");

  return (
    <div className={classes.join(" ")}>
      {/* A line across the lower part of the window, with the moment in time it's
          at. Decorative: screen readers get the dates from the entries. */}
      <div className="Timeline-readout" aria-hidden="true">
        <span className="Timeline-readout-value" />
      </div>
      <button
        type="button"
        className="Timeline-top"
        onClick={rideToNow}
        tabIndex={hud.active && hud.deep ? 0 : -1}
      >
        ↑ Back to now
      </button>
    </div>
  );
};

export default TimelineHud;
