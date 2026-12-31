import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FACING, FOLLOW, REST, powerButtonCircle, screenRect, screenTransform } from "./crtMonitorView";
import { V1_URL } from "./V1Screen";
import { terminalLogo } from "./terminalLogo";
import { typeOut } from "../../utils/typeOut";

// Set once the logo has typed out, so the boot only plays on the first page
// load, not every time you come back to the home page
let hasTypedOut = false;

const BOOT_PAUSE_MS = 1000; // blank screen before the scanlines flicker on
const FLICKER_MS = 700; // length of the flicker (matches screen-flicker in Bio.css)
const TYPE_DELAY_MS = 300; // gap between the flicker ending and the logo typing out

// How quickly the monitor turns towards its target angle: the share of the
// remaining turn it covers per 60th of a second (scaled to the real time between
// frames, so it turns at the same speed at any frame rate). Faster when it turns
// to face you for v1.
const EASE = 0.08;
const EASE_FACING = 0.16;
const FRAME_MS = 1000 / 60;
const SETTLED = 0.0004; // radians: close enough to stop drawing

const clamp = (value) => Math.max(-1, Math.min(1, value));
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The beige CRT monitor beside the headline: a Three.js model rebuilt from a photo
// (crtMonitorModel.js). A picture of it, rendered from the same camera, shows
// first; the 3D version replaces it once Three.js has loaded (lazily, so it
// doesn't hold up the page), and the picture simply stays if WebGL isn't there.
//
// It rests turned slightly towards the headline, and turns a little further to
// face the mouse as it moves around the window, easing back when it leaves; it
// stays still with reduced motion. While v1 is on, it faces you square on.
//
// `.CrtMonitor-screen` is a box warped onto the monitor's screen, whatever its
// angle (crtMonitorView.js). It shows the scanlines and the ioav.dev logo (which
// boots on first load), and V1Screen.js reads its position, once the monitor
// faces you, to put v1 on the screen and zoom into it.
//
// The power button on the chin turns v1 on (onPowerOn) and off again
// (onPowerOff); it's a real link laid over
// the 3D button, which presses in while held. Its light glows green while v1 is on
// (`powered`), and is off otherwise. While the pointer is over the monitor and
// v1 is off, a ring pings out of the button, to show it's the way in.
// Opened in a new tab or window, it's just a link to v1.
const CrtMonitor = ({ powered = false, onPowerOn, onPowerOff }) => {
  const boxRef = useRef(null);
  const screenRef = useRef(null);
  const powerRef = useRef(null);
  // The 3D scene's controls (press, light), once it has loaded
  const sceneRef = useRef(null);
  const [live, setLive] = useState(false);
  const logoRef = useRef(null);

  // Boot sequence on first load: a short pause with a blank screen, then the
  // scanlines flicker on, then the ioav.dev logo types out.
  // "booting" → "flicker" → "typing"; "done" when it has already played (or
  // straight away with reduced motion).
  const [bootPhase, setBootPhase] = useState(() =>
    hasTypedOut || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "booting",
  );

  useEffect(() => {
    if (bootPhase === "done") return;
    let finish = null;
    let typeTimer;
    const pauseTimer = setTimeout(() => {
      setBootPhase("flicker");
      typeTimer = setTimeout(() => {
        // typeOut empties the text before the next paint, so revealing the
        // (now blank) text in the same tick doesn't flash the logo
        finish = typeOut(
          [logoRef.current],
          (typing) => {
            if (!typing) hasTypedOut = true;
          },
          // Don't scroll the page to follow the output; take ~1.2s in total
          { followOutput: false, maxDuration: 1200 },
        );
        setBootPhase("typing");
      }, FLICKER_MS + TYPE_DELAY_MS);
    }, BOOT_PAUSE_MS);
    // Restores the full logo if this unmounts mid-sequence. It doesn't mark the
    // boot as played, so React's dev-mode double mount still shows it.
    return () => {
      clearTimeout(pauseTimer);
      clearTimeout(typeTimer);
      finish?.(false);
    };
    // Runs once: the phase it starts from decides whether to boot at all
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The monitor's angle now, and the one it's turning towards
  const anglesRef = useRef({ ...REST });
  const targetRef = useRef({ ...REST });
  const poweredRef = useRef(powered);
  // Starts the turn towards targetRef, set in the effect below
  const turnRef = useRef(() => {});

  // Puts the 3D monitor, the screen box and the power button's link at an angle
  // Does nothing once the monitor has gone (leaving the page): React clears the
  // refs before its effects stop the turn, and a last frame can land between.
  const applyAngles = (angles) => {
    const size = boxRef.current?.clientWidth;
    if (!size) return;
    screenRef.current.style.transform = screenTransform(size, angles);
    const button = powerButtonCircle(size, angles);
    Object.assign(powerRef.current.style, { left: `${button.x}px`, top: `${button.y}px` });
    // The hover ring traces the button's ring (Bio.css)
    powerRef.current.style.setProperty("--power-size", `${button.radius * 2}px`);
    sceneRef.current?.setAngles(angles);
  };

  // Sizes the screen box (laid out face-on, then warped onto the screen) as the
  // monitor resizes
  useLayoutEffect(() => {
    const box = boxRef.current;
    const screen = screenRef.current;
    const layout = () => {
      const rect = screenRect(box.clientWidth);
      Object.assign(screen.style, {
        left: "0px",
        top: "0px",
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        borderRadius: `${rect.radius}px`,
        transformOrigin: "0 0",
      });
      // The logo and scanlines scale with the screen (Bio.css)
      screen.style.setProperty("--screen-width", `${rect.width}px`);
      applyAngles(anglesRef.current);
    };
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(box);
    return () => observer.disconnect();
    // applyAngles only reads refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The turn: eases towards targetRef one frame at a time, drawing only while it
  // moves. The mouse sets the target anywhere in the window (not touch, which
  // would turn it while scrolling); leaving the window sends it back to rest.
  useEffect(() => {
    let frame = null;
    let lastTime = null;
    // Once it has settled facing you, it says so (data-facing, and a
    // "crtmonitor:facing" event): V1Screen measures the screen only then
    const markFacing = (facing) => {
      const box = boxRef.current;
      if (!box || facing === (box.dataset.facing === "true")) return;
      if (facing) {
        box.dataset.facing = "true";
        box.dispatchEvent(new CustomEvent("crtmonitor:facing", { bubbles: true }));
      } else {
        delete box.dataset.facing;
      }
    };
    const step = (time) => {
      frame = null;
      // The monitor has gone (see applyAngles)
      if (!boxRef.current) return;
      const elapsed = lastTime === null ? FRAME_MS : Math.min(time - lastTime, 100);
      lastTime = time;
      const now = anglesRef.current;
      const target = targetRef.current;
      const perFrame = poweredRef.current ? EASE_FACING : EASE;
      const ease = 1 - (1 - perFrame) ** (elapsed / FRAME_MS);
      const next = {
        yaw: now.yaw + (target.yaw - now.yaw) * ease,
        pitch: now.pitch + (target.pitch - now.pitch) * ease,
      };
      const settled =
        Math.abs(target.yaw - next.yaw) < SETTLED && Math.abs(target.pitch - next.pitch) < SETTLED;
      anglesRef.current = settled ? { ...target } : next;
      applyAngles(anglesRef.current);
      if (!settled) {
        frame = requestAnimationFrame(step);
        return;
      }
      lastTime = null;
      // Once it faces you for v1, drawn in more detail for the zoom (not during
      // the turn, where each frame would cost three times as much)
      if (poweredRef.current) {
        sceneRef.current?.setDetail(3);
        markFacing(true);
      }
    };
    const turn = () => {
      if (reduceMotion()) {
        // No turning: straight to the target (which only changes for v1)
        anglesRef.current = { ...targetRef.current };
        applyAngles(anglesRef.current);
        if (poweredRef.current) {
          sceneRef.current?.setDetail(3);
          markFacing(true);
        }
        return;
      }
      markFacing(false);
      if (frame === null) frame = requestAnimationFrame(step);
    };
    turnRef.current = turn;

    const onPointerMove = (event) => {
      if (event.pointerType !== "mouse" || poweredRef.current || reduceMotion() || !boxRef.current) return;
      const box = boxRef.current.getBoundingClientRect();
      if (!box.width) return;
      const x = clamp((event.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2));
      const y = clamp((event.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2));
      targetRef.current = { yaw: REST.yaw + x * FOLLOW.yaw, pitch: REST.pitch + y * FOLLOW.pitch };
      turn();
    };
    const onPointerOut = (event) => {
      if (event.relatedTarget || poweredRef.current) return;
      targetRef.current = { ...REST };
      turn();
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      cancelAnimationFrame(frame);
    };
    // applyAngles only reads refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Faces you while v1 is on (V1Screen waits for the turn), back to rest after
  useEffect(() => {
    poweredRef.current = powered;
    targetRef.current = powered ? { ...FACING } : { ...REST };
    turnRef.current();
  }, [powered]);

  // Loads Three.js and draws the 3D version only once the monitor is actually
  // shown: it's hidden on narrow screens (Bio.css), where nothing is fetched
  useEffect(() => {
    const box = boxRef.current;
    let cancelled = false;
    let started = false;
    let scene = null;
    const start = () => {
      if (started || !box.clientWidth) return;
      started = true;
      import("./crtMonitorScene")
        .then(({ mountCrtMonitor }) => {
          if (cancelled) return;
          try {
            scene = mountCrtMonitor(box, { onReady: () => setLive(true) });
            sceneRef.current = scene;
            scene.setAngles(anglesRef.current);
          } catch {
            // No WebGL: the picture stays
          }
        })
        .catch(() => {});
    };
    const observer = new ResizeObserver(start);
    observer.observe(box);
    start();
    return () => {
      cancelled = true;
      observer.disconnect();
      sceneRef.current = null;
      scene?.dispose();
    };
  }, []);

  // The light follows v1 being on, including once the scene has loaded. (The
  // extra detail for the zoom is switched on once it faces you, in the turn.)
  useEffect(() => {
    sceneRef.current?.setPowered(powered);
    if (!powered) sceneRef.current?.setDetail(1);
  }, [powered, live]);

  const press = (pressed) => sceneRef.current?.setPressed(pressed);
  const powerOn = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    if (powered) onPowerOff?.();
    else onPowerOn?.();
  };

  return (
    <div
      className={`CrtMonitor${live ? " is-live" : ""}${powered ? " is-powered" : ""}`}
      ref={boxRef}
    >
      <img
        className="CrtMonitor-poster"
        src="/crt-monitor.webp"
        alt=""
        width="640"
        height="640"
        loading="lazy"
      />
      {/* v1 is put in here while it's on (V1Screen), so it moves with the screen */}
      <div className={`CrtMonitor-screen is-${bootPhase}`} ref={screenRef}>
        <div className="CrtMonitor-scanlines" aria-hidden="true" />
        <div className="CrtMonitor-logo" ref={logoRef} aria-hidden="true">
          {terminalLogo.map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>
      </div>
      <a
        className="CrtMonitor-power"
        ref={powerRef}
        href={V1_URL}
        onClick={powerOn}
        onPointerDown={() => press(true)}
        onPointerUp={() => press(false)}
        onPointerLeave={() => press(false)}
        onKeyDown={(event) => event.key === "Enter" && press(true)}
        onKeyUp={() => press(false)}
        aria-haspopup="dialog"
        aria-label={powered ? "Turn off the previous version of ioav.dev" : "Turn on the previous version of ioav.dev"}
        title={powered ? "Turn off v1 (Esc)" : "Turn on v1"}
      />
    </div>
  );
};

export default CrtMonitor;
