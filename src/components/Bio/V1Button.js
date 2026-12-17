import React, { useState } from "react";
import PowerIcon from "./PowerIcon";
import { V1_URL } from "./V1Screen";

// Set once the button has grown out of the monitor, so that entrance only
// plays the first time (per page load); after that it just fades in.
let hasEmerged = false;

// Round power button beside the terminal that turns on the previous site on
// the monitor's screen (onPowerOn, see V1Screen.js). Opened in a new tab or
// window (cmd/ctrl/shift-click, middle click), it's just a link to it.
// `visible` is driven by the hover delay in Bio.js; keyboard focus shows it
// regardless (see .Bio-terminal:focus-within in Bio.css).
const V1Button = ({ visible, onPowerOn }) => {
  const [firstReveal, setFirstReveal] = useState(!hasEmerged);

  const classes = ["Bio-v1"];
  if (visible) classes.push("is-visible");
  if (firstReveal) classes.push("is-first");

  const powerOn = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    onPowerOn();
  };

  return (
    <div
      className={classes.join(" ")}
      onAnimationEnd={(e) => {
        if (!e.animationName.startsWith("v1-")) return;
        hasEmerged = true;
        setFirstReveal(false);
      }}
    >
      <a
        className="Bio-v1-link"
        href={V1_URL}
        onClick={powerOn}
        aria-haspopup="dialog"
        aria-label="Turn on the previous version of ioav.dev"
        title="Turn on v1"
      >
        <PowerIcon className="Bio-v1-icon" />
      </a>
    </div>
  );
};

export default V1Button;
