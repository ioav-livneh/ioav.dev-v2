import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Bio.css";
import MiniTerminal from "./MiniTerminal";
import PowerCable from "./PowerCable";
import V1Button from "./V1Button";
import V1Screen from "./V1Screen";
import { useFadeIn } from "../../utils/useFadeIn";

const V1_SHOW_DELAY_MS = 500; // hover this long before the "Visit v1" button appears
const V1_HIDE_DELAY_MS = 600; // it stays this long after the pointer leaves

// Split into letters that turn to grass one after another on hover
const GRASS_TEXT = "touching grass";

const Bio = () => {
  const elsewhereRef = useRef(null);
  const bioRef = useRef(null);
  useFadeIn(bioRef, "bio");

  // "Visit v1" button: appears only after the pointer has rested on the
  // terminal for a moment, and lingers briefly after it leaves. While it
  // lingers it stays clickable, so you can move across to it.
  const [v1Visible, setV1Visible] = useState(false);
  const v1TimerRef = useRef(null);
  const scheduleV1 = (visible, delay) => {
    clearTimeout(v1TimerRef.current);
    v1TimerRef.current = setTimeout(() => setV1Visible(visible), delay);
  };
  useEffect(() => () => clearTimeout(v1TimerRef.current), []);

  // v1 running on the monitor (V1Screen), from the power button until it's
  // powered off again. The monitor faces you square on the whole time.
  const terminalRef = useRef(null);
  const [v1On, setV1On] = useState(false);
  const powerOffV1 = useCallback(() => {
    setV1On(false);
    // Back to the button that turned it on
    terminalRef.current
      ?.querySelector(".Bio-v1-link")
      ?.focus({ preventScroll: true });
  }, []);

  return (
    <section id="top" className="Bio" ref={bioRef}>
      <div className="Bio-top">
        <div className="Bio-heading">
          <h1 className="Bio-title" data-fade>
            I <a href="https://ioav.dev/work">build</a> things for the web and{" "}
            <a href="https://ioav.substack.com/">write</a> about what it's doing
            to us.
          </h1>
        </div>
        <div
          className="Bio-terminal"
          ref={terminalRef}
          onMouseEnter={() => scheduleV1(true, V1_SHOW_DELAY_MS)}
          onMouseLeave={() => scheduleV1(false, V1_HIDE_DELAY_MS)}
        >
          <V1Button visible={v1Visible} onPowerOn={() => setV1On(true)} />
          <PowerCable endRef={elsewhereRef} />
          <MiniTerminal facing={v1On} />
          {v1On && <V1Screen terminalRef={terminalRef} onClosed={powerOffV1} />}
        </div>
      </div>
      <div className="Bio-body">
        <div className="bio-text">
          <p data-fade>
            Hi there! I’m Ioav. These days, being a developer mostly means
            directing AI agents and steering their work, and I've got a long
            list of sites, apps and extensions I'm using them to make.
          </p>
          <p data-fade>
            I also write about how technology shapes how we think, what we want
            and where our attention goes, and how I try to stay sane through it
            all, on{" "}
            <a className="bio-text-strong" href="https://ioav.blog">
              my blog
            </a>
            .
          </p>
          <p data-fade>
            Before this, I studied computer science in New York and worked as a
            Solutions Architect at{" "}
            <strong className="Bio-mongodb">MongoDB</strong> in Barcelona, where
            I learned to present, to listen for what clients actually need, and
            to explain complex things clearly.
          </p>
          <p data-fade>
            When I’m not at a screen, I’m strumming my guitar, doodling in a
            sketchbook, or{" "}
            <span className="Bio-grass">
              {/* Screen readers get the phrase whole, not letter by letter */}
              <span className="Bio-visually-hidden">{GRASS_TEXT}</span>
              {GRASS_TEXT.split("").map((letter, i) => (
                <span key={i} style={{ "--i": i }} aria-hidden="true">
                  {letter}
                </span>
              ))}
            </span>{" "}
            in Turia park.
          </p>
        </div>
        <aside
          className="Bio-elsewhere"
          aria-label="Find me elsewhere"
          ref={elsewhereRef}
        >
          <div className="Bio-id" data-fade>
            <h2 className="Bio-name">Ioav Livneh</h2>
            <p className="Bio-role">Developer &amp; writer</p>
            <p className="Bio-location">📍 Based in Valencia, Spain</p>
          </div>
          <p className="Bio-elsewhere-label" data-fade>
            Elsewhere
          </p>
          <div className="Bio-elsewhere-links">
            <a href="https://ioav.blog" data-fade>
              Blog →
            </a>
            <a href="https://github.com/ioav-livneh" data-fade>
              GitHub →
            </a>
            <a href="https://www.linkedin.com/in/ioav/" data-fade>
              LinkedIn →
            </a>
            <a href="mailto:ioavlivneh@gmail.com" data-fade>
              Email →
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Bio;
