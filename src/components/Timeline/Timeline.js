import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  eras,
  objects,
  asides,
  ending,
  EGG_URL,
} from "../../pages/Now/nowData";
import { buildTimeline, WIDEST_SIDE } from "./timelineLayout";
import { useTimelineScroll } from "./useTimelineScroll";
import TimelineHud from "./TimelineHud";
import EggVideo from "./EggVideo";
import { rideToNow } from "./rideToNow";
import "./Timeline.css";

// How wide each side of the line is (px), for placing the pictures beside it:
// measured in steps, so resizing the window only now and then moves them. On
// phones (one column, sized in Timeline.css) it's left at the widest.
const SIDE_STEP = 20;
function useSideWidth(trackRef) {
  const [side, setSide] = useState(WIDEST_SIDE);
  useLayoutEffect(() => {
    const phone = window.matchMedia("(max-width: 640px)");
    const measure = () => {
      const half = Math.floor(trackRef.current.offsetWidth / 2);
      setSide(
        phone.matches || half >= WIDEST_SIDE
          ? WIDEST_SIDE
          : Math.floor(half / SIDE_STEP) * SIDE_STEP,
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [trackRef]);
  return side;
}

// Things from the past (the first website, a T. rex…) at their exact date in
// the gap after an entry: a picture with its name and date, on the other side
// of the line from the entry, each at its own spot across that side and its
// own size (x and size, from timelineLayout.js), nudged up or down from its
// date (shift) only where it would otherwise overlap something. An entry's or milestone's own
// picture is `bare`: smaller, and without a caption, since its text is beside it.
// On phones all of them join the reading flow instead, as a row of small
// cards after the entry's text (Timeline.css), except a milestone's, which goes
// just above it at its date. A bare picture with its own size
// (`is-sized`, imageWidth in nowData.js: a logo, say) keeps that size there;
// the rest shrink.
const TimelineObjects = ({ objects }) => (
  <ul className="Timeline-objects">
    {objects.map((object) => (
      <li
        key={object.name}
        className={`Timeline-object${object.bare ? " is-bare" : ""}${object.width ? " is-sized" : ""}${object.framed ? " is-framed" : ""}${object.side ? ` on-${object.side}` : ""}`}
        data-milestone={object.milestone}
        style={{
          "--top": `${object.top}px`,
          "--x": object.x,
          "--size": `${object.size}px`,
          "--shift": `${object.shift}px`,
          // Placed by its entry (imageSpot): may come closer to the line on
          // the left too (Timeline.css)
          ...(object.spot != null && { "--clearance": "60px" }),
        }}
      >
        <span className="Timeline-object-card">
          <ObjectImage src={object.image} />
          <span className="Timeline-object-name">{object.name}</span>
          {!object.bare && object.when && (
            <span className="Timeline-object-when">{object.when}</span>
          )}
        </span>
      </li>
    ))}
  </ul>
);

// The picture, or until its file is in public/timeline/, an empty frame with
// the file name it's waiting for (nowData.js has the paths)
const ObjectImage = ({ src }) => {
  const [missing, setMissing] = useState(!src);
  return (
    <span className="Timeline-object-image">
      {missing ? (
        src && (
          <span className="Timeline-object-file">{src.split("/").pop()}</span>
        )
      ) : (
        // Lazy, so pictures far down the timeline only load as you scroll
        // towards them
        <img src={src} alt="" loading="lazy" onError={() => setMissing(true)} />
      )}
    </span>
  );
};

// Lines that talk to you as you scroll ("Every human who ever lived is above
// you now") and comparisons with how far you've come ("You've scrolled back 100
// human lifetimes"), centred across the line at their date
const TimelineAsides = ({ asides }) => (
  <div className="Timeline-asides">
    {asides.map((aside) => (
      <p
        key={aside.text}
        className={`Timeline-aside is-${aside.kind}`}
        style={{ "--top": `${aside.top}px` }}
      >
        <span className="Timeline-aside-text">{aside.text}</span>
      </p>
    ))}
  </div>
);

// Ruler along the line from an entry's dot down to the next one's, with a
// tick on each round year and some of them labelled, and a marker wherever
// the ticks step up tenfold ("1 tick = 1,000 years")
const TimelineRuler = ({ ticks, markers }) => (
  <div className="Timeline-ruler" aria-hidden="true">
    {markers.map((marker) => (
      <span
        key={marker.label}
        className={`Timeline-scale${marker.below ? " is-below" : ""}`}
        style={{ top: `${marker.top}px` }}
      >
        <span className="Timeline-scale-label">{marker.label}</span>
      </span>
    ))}
    {ticks.map((tick) => (
      <span
        key={tick.top}
        className={`Timeline-tick${tick.label ? " is-major" : ""}`}
        style={{ top: `${tick.top}px` }}
      >
        {tick.label && (
          <span className="Timeline-tick-label">{tick.label}</span>
        )}
      </span>
    ))}
  </div>
);

// Layers of rock behind this entry's stretch of the line, the full width of
// the window (see `rock` in nowData.js). Shifted up by how far it is from
// where the rock began, so the layers line up with the stretch above. Where
// the Earth formed (rock.end) it stops.
const TimelineRock = ({ rock }) => (
  <div
    className={`Timeline-rock${rock.offset === 0 ? " is-first" : ""}${rock.end != null ? " is-last" : ""}${rock.toNext ? " is-to-next" : ""}`}
    style={{
      "--offset": `${rock.offset}px`,
      ...(rock.end != null && { "--end": `${rock.end}px` }),
    }}
    aria-hidden="true"
  />
);

// A stretch of time (the Industrial Revolution, say): a band along the line
// from the entry's dot down to where it began, capped with the start year.
// Drawn before the entry, so the entry's dot sits on top of it.
const TimelineStretch = ({ stretch }) => (
  <div
    className="Timeline-stretch"
    style={{ "--length": `${stretch.length}px` }}
    aria-hidden="true"
  >
    <span className="Timeline-stretch-start">{stretch.startLabel}</span>
  </div>
);

// A job's band, and over it a wider area to hover, focus or tap that shows a
// card with its exact dates and how long it lasted. They're separate because
// the band is drawn behind the line, where the pointer can't reach it. The job's
// title is this button's <label>, so hovering or tapping the title does the
// same to the button, and opens the card too.
const tenureId = (item) => `job-${item.from}`;
const TimelineTenure = ({ item }) => (
  <>
    <button
      type="button"
      id={tenureId(item)}
      className="Timeline-tenure-hit"
      style={{ "--length": `${item.tenure.length}px` }}
      aria-label={`${item.what}: ${item.dates}, ${item.lasted}`}
    >
      <span className="Timeline-tenure-card">
        <span className="Timeline-tenure-what">{item.what}</span>
        <span className="Timeline-tenure-dates">{item.dates}</span>
        <span className="Timeline-tenure-lasted">{item.lasted}</span>
      </span>
    </button>
    <div
      className={`Timeline-tenure${item.tenure.joined ? " is-joined" : ""}`}
      style={{ "--length": `${item.tenure.length}px`, "--band": item.color }}
      aria-hidden="true"
    />
  </>
);

// Dated moments inside a stretch, each at its place on the time scale
const TimelineMilestones = ({ milestones }) => (
  <ol className="Timeline-milestones">
    {milestones.map((milestone) => (
      <li
        key={milestone.when}
        className="Timeline-milestone"
        style={{ "--top": `${milestone.top}px` }}
      >
        <span className="Timeline-milestone-when">{milestone.when}</span>{" "}
        {milestone.what}
      </li>
    ))}
  </ol>
);

// A very long scroll back through time: jobs, childhood, computing, human
// history, life on Earth, the Big Bang… then a few lines in the dark, an egg,
// and a ride back up to today.
// The scroll-driven effects live in useTimelineScroll.
const Timeline = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const side = useSideWidth(trackRef);
  // Only where the pictures go depends on the width: everything else is the
  // same each time, so the elements useTimelineScroll holds on to stay put
  const { nowGap, eras: timeline } = useMemo(
    () => buildTimeline(eras, objects, asides, side),
    [side],
  );
  const lastItem = timeline[timeline.length - 1].items.slice(-1)[0];
  const hud = useTimelineScroll(sectionRef);
  const [eggOpen, setEggOpen] = useState(false);

  // Plays the story over the page, unless you asked for a new tab or window
  const openEgg = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)
      return;
    event.preventDefault();
    setEggOpen(true);
  };

  return (
    <section
      className="Timeline section"
      aria-label="Timeline"
      ref={sectionRef}
    >
      {/* Fixed star field that fades in the deeper you scroll */}
      <div className="Timeline-stars" aria-hidden="true" />
      <div className="Timeline-track" ref={trackRef} style={{ "--now-gap": `${nowGap}px` }}>
        {/* Your own life: a heavier line over the line of time, from today down
            to the entry marked `birth` in nowData.js, where it ends in an open
            dot. Only the thin line of time goes on below it. Draws itself as
            you scroll (useTimelineScroll). */}
        <span className="Timeline-life" aria-hidden="true" />
        {/* Today, at the top of the line, a little above the first entry
            (that far above it on the scale). On the Now page, the line branches up from here
            into the columns above (NowBranches.js). */}
        <div className="Timeline-now">
          <span className="Timeline-now-label">Now</span>
        </div>
        {/* The universe, as wide as it was at each moment: an edge of light
            down each side of the window that barely moves for most of the way,
            then curves in to a point at the Big Bang, with a faint wash of
            light between the two. The edges only come out as the page goes
            dark. useTimelineScroll draws the paths, in this viewBox's 0–100
            units both ways, stretched to fit. Each edge is three strokes, two
            wide and faint under a fine one, for its glow. */}
        <svg
          className="Timeline-light"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="Timeline-light-fill" />
          <path className="Timeline-light-edge is-halo" />
          <path className="Timeline-light-edge is-glow" />
          <path className="Timeline-light-edge" />
        </svg>
        {timeline.map((era) => (
          <div className="Timeline-era" key={era.label}>
            {/* No visible heading, so the list carries the era's name for
                screen readers */}
            <ol className="Timeline-items" aria-label={era.label}>
              {era.items.map((item) => {
                const isBang = item === lastItem;
                return (
                  <li
                    key={item.what}
                    className={item.side === "left" ? "is-left" : undefined}
                    style={
                      item.gap ? { "--span": `${item.gap.span}px` } : undefined
                    }
                  >
                    {item.gap?.rock && <TimelineRock rock={item.gap.rock} />}
                    {item.stretch && <TimelineStretch stretch={item.stretch} />}
                    {/* A job's band, up the line from its dot to its end */}
                    {item.tenure && <TimelineTenure item={item} />}
                    <div
                      className={`Timeline-row${isBang ? " is-bang" : ""}${item.birth ? " is-birth" : ""}${item.major ? " is-major" : ""}`}
                      data-ago={item.yearsAgo}
                    >
                      {/* The burst of light the line ends in */}
                      {isBang && (
                        <span className="Timeline-bang" aria-hidden="true" />
                      )}
                      <span className="Timeline-when">{item.when}</span>
                      <span className="Timeline-what">
                        {/* Its picture just above its title (imageAbove) */}
                        {item.image && item.imageAbove && (
                          <img
                            className="Timeline-what-image"
                            src={item.image}
                            alt=""
                            loading="lazy"
                            style={{
                              ...(item.imageWidth != null && { "--image-width": `${item.imageWidth}px` }),
                              ...(item.imageInset != null && { "--image-inset": `${item.imageInset}px` }),
                              ...(item.imageGap != null && { "--image-gap": `${item.imageGap}px` }),
                              ...(item.imageTilt != null && { "--image-tilt": `${item.imageTilt}deg` }),
                            }}
                          />
                        )}
                        {item.tenure ? (
                          <label
                            className="Timeline-job"
                            htmlFor={tenureId(item)}
                            style={{ "--band": item.color }}
                          >
                            {item.what}
                          </label>
                        ) : (
                          item.what
                        )}
                        {item.detail && (
                          <span className="Timeline-detail">{item.detail}</span>
                        )}
                      </span>
                    </div>
                    {item.stretch && (
                      <TimelineMilestones
                        milestones={item.stretch.milestones}
                      />
                    )}
                    {item.gap && (
                      <TimelineRuler
                        ticks={item.gap.ticks}
                        markers={item.gap.markers}
                      />
                    )}
                    {item.gap && item.gap.asides.length > 0 && (
                      <TimelineAsides asides={item.gap.asides} />
                    )}
                    {item.gap && item.gap.objects.length > 0 && (
                      <TimelineObjects objects={item.gap.objects} />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      {/* Past the beginning of time: a few lines alone in the darkness, a
          question, the egg, then the way home. */}
      <div className="Timeline-void">
        <p className="Timeline-ending-line is-question">{ending.question}</p>
        <div className="Timeline-ending-line Timeline-egg-wrap">
          <a
            className="Timeline-egg"
            href={EGG_URL}
            onClick={openEgg}
            aria-haspopup="dialog"
            aria-label={`Watch ${ending.egg.title}: ${ending.egg.credit}`}
          >
            {/* The glowing egg: rays and a halo behind the egg picture */}
            <span className="Timeline-egg-art" aria-hidden="true">
              <span className="Timeline-egg-rays" />
              <img
                className="Timeline-egg-image"
                src="/timeline/egg.png"
                alt=""
              />
            </span>
            <span className="Timeline-egg-label" aria-hidden="true">
              {ending.egg.title}
            </span>
          </a>
          <p className="Timeline-egg-credit">{ending.egg.credit}</p>
        </div>
        {/* Once this is reached the fixed controls step aside, so the page
            ends on its own button */}
        <div className="Timeline-ending-after">
          <div className="Timeline-ending-line">
            <button type="button" className="Timeline-ride" onClick={rideToNow}>
              ↑ Back to now
            </button>
          </div>
        </div>
      </div>
      <EggVideo
        open={eggOpen}
        onClose={() => setEggOpen(false)}
        videoId={ending.egg.videoId}
        title={`${ending.egg.title}: ${ending.egg.credit}`}
      />
      <TimelineHud hud={hud} />
    </section>
  );
};

export default Timeline;
