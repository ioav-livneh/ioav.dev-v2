import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { bezelRect } from "./crtMonitorView";
import "./V1Screen.css";

// The previous version of the site, built into public/v1/ by
// `npm run build-v1` (scripts/build-v1.js)
export const V1_URL = "/v1/";

const FACE_WAIT_MS = 1500; // the longest it waits for the monitor to face you
const POWER_ON_MS = 450; // the screen switching on, from a bright line
const LOAD_WAIT_MS = 3000; // the longest it waits for v1 to load before zooming anyway
const ZOOM_MS = 1300; // zooming in, and back out
const POWER_OFF_MS = 380; // the screen switching off, down to a line and a dot
const MARGIN = 0.94; // the zoomed-in monitor front fills this much of the window

const POWER_ON = [
  { transform: "scale(1, 0.006)", filter: "brightness(5)", opacity: 0.4 },
  { transform: "scale(1, 0.05)", filter: "brightness(3)", opacity: 1, offset: 0.35 },
  { transform: "none", filter: "none" },
];
const POWER_OFF = [
  { transform: "none", filter: "none" },
  { transform: "scale(1, 0.006)", filter: "brightness(5)", offset: 0.55 },
  { transform: "scale(0, 0.006)", filter: "brightness(5)", opacity: 0 },
];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolves once the monitor has settled facing you (CrtMonitor turns it when v1
// is on, then marks it), or after FACE_WAIT_MS whatever happens
const facing = (monitorEl) =>
  new Promise((resolve) => {
    if (monitorEl.dataset.facing === "true") return resolve();
    const done = () => {
      clearTimeout(timer);
      monitorEl.removeEventListener("crtmonitor:facing", done);
      resolve();
    };
    const timer = setTimeout(done, FACE_WAIT_MS);
    monitorEl.addEventListener("crtmonitor:facing", done);
  });
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Where everything is, measured with the page at its normal size (its
// transform cleared) and the monitor facing you:
//   screen: the monitor's visible screen (CrtMonitor's screen box), and its
//           corner radius
//   zoom:   how far to zoom in for the monitor's front (screen and chin, with
//           the power button) to fill the window
//   fit:    how small v1 is drawn on the unzoomed screen. It's laid out at the
//           size the screen ends up at, so once zoomed in it's at 1:1.
//   fixed:  the one point that stays still while everything scales around
//           it, chosen so the monitor's front ends up centred in the window
function measure(screenEl, monitorEl, pageEl) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const box = screenEl.getBoundingClientRect();
  const screen = {
    x: box.left,
    y: box.top,
    w: box.width,
    h: box.height,
    radius: parseFloat(getComputedStyle(screenEl).borderTopLeftRadius) || 0,
  };
  const monitorBox = monitorEl.getBoundingClientRect();
  const bezel = bezelRect(monitorBox.width);
  const front = { x: monitorBox.left + bezel.left, y: monitorBox.top + bezel.top, w: bezel.width, h: bezel.height };
  const zoom = Math.min((width * MARGIN) / front.w, (height * MARGIN) / front.h);
  const cx = front.x + front.w / 2;
  const cy = front.y + front.h / 2;
  const fixed = {
    x: cx - (width / 2 - cx) / (zoom - 1),
    y: cy - (height / 2 - cy) / (zoom - 1),
  };
  const pageBox = pageEl.getBoundingClientRect();
  return { width, height, screen, front, fit: 1 / zoom, zoom, fixed, page: { x: pageBox.left, y: pageBox.top } };
}

// v1 running on the monitor's screen. On power on: the monitor turns to face
// you, its screen switches on with v1 on it, then the camera (the whole page and
// the screen together) zooms in until the monitor's front fills the window, and
// stays there: v1 is on the screen, and the power button below it turns it off
// again. So do Escape and `exit` in v1. Powering off plays it backwards and
// calls onClosed. `controlRef` is given the power-off function, for the
// monitor's power button.
//
// v1 runs in a frame, so its global styles and scripts stay apart from this
// site. It sits inside the monitor's screen box, and the zoom scales the whole
// page (.Layout-page), so v1 stays on the glass.
const V1Screen = ({ terminalRef, controlRef, onClosed }) => {
  const frameRef = useRef(null);
  const pictureRef = useRef(null);
  const iframeRef = useRef(null);
  // A ref, so a new callback on each render doesn't restart the sequence
  const onClosedRef = useRef(onClosed);
  onClosedRef.current = onClosed;

  useEffect(() => {
    const frame = frameRef.current;
    const picture = pictureRef.current;
    const iframe = iframeRef.current;
    const screenEl = terminalRef.current.querySelector(".CrtMonitor-screen");
    const monitorEl = terminalRef.current.querySelector(".CrtMonitor");
    const pageEl = terminalRef.current.closest(".Layout-page");
    const root = document.documentElement;
    const reduce = reducedMotion();
    let cancelled = false;
    let rafId = null;
    let closing = false;
    let isOpen = false;
    let geometry = null;

    // v1 loaded. From the cache (a second visit) it can finish before this runs,
    // so check first rather than wait for a load event that's already been.
    const loaded = new Promise((resolve) => {
      try {
        const doc = iframe.contentDocument;
        if (doc?.readyState === "complete" && doc.location.pathname.startsWith(V1_URL)) return resolve();
      } catch {}
      iframe.addEventListener("load", resolve, { once: true });
    });

    // On the monitor, the bezel is v1's frame: v1's own green border (drawn for
    // a full window) goes, and its inner frame's corners follow the screen's,
    // inset as v1 insets it (18px). Same origin, so the page can style it.
    const V1_INSET = 18;
    const fitV1ToScreen = () => {
      try {
        const doc = iframe.contentDocument;
        if (!doc?.head || !doc.location.pathname.startsWith(V1_URL)) return;
        if (!doc.getElementById("v1-on-monitor")) {
          const style = doc.createElement("style");
          style.id = "v1-on-monitor";
          style.textContent = `
            .terminal-wrapper { border: 0 !important; border-radius: 0 !important; }
            .terminal-wrapper-content { border-radius: var(--monitor-inner-radius, 9.6px) !important; }`;
          doc.head.appendChild(style);
        }
        if (geometry) {
          const radius = Math.max(geometry.screen.radius * geometry.zoom - V1_INSET, 4);
          doc.documentElement.style.setProperty("--monitor-inner-radius", `${radius}px`);
        }
      } catch {}
    };
    iframe.addEventListener("load", fitV1ToScreen);

    // No scrolling the page underneath while this is up. Both html and body:
    // body's overflow-x (App.css) makes it a scroller of its own once html's
    // overflow is set.
    const previousOverflow = [root.style.overflow, document.body.style.overflow];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const unlockScroll = () => {
      [root.style.overflow, document.body.style.overflow] = previousOverflow;
    };

    // v1 laid out at the zoomed-in screen's size and shrunk to fit the screen,
    // with the page scaling around `fixed` from here. v1 is inside the screen
    // box, so it zooms with the page as one piece.
    const placeOnScreen = (g) => {
      Object.assign(iframe.style, {
        width: `${g.screen.w * g.zoom}px`,
        height: `${g.screen.h * g.zoom}px`,
        transform: `translate(-50%, -50%) scale(${g.fit})`,
      });
      frame.style.visibility = "visible";
      pageEl.style.transformOrigin = `${g.fixed.x - g.page.x}px ${g.fixed.y - g.page.y}px`;
      pageEl.classList.add("is-zooming");
    };

    const setCamera = (scale) => {
      pageEl.style.transform = scale === 1 ? "" : `scale(${scale})`;
    };
    // The zoom's will-change hint keeps it smooth, but has the browser keep
    // drawing the page at its unzoomed resolution. Dropped once zoomed in, so v1
    // is drawn again, sharp, at full size.
    const holdSharp = (sharp) => {
      pageEl.style.willChange = sharp ? "auto" : "";
    };

    // Measures with the page unzoomed, then puts it back at `scale`
    const remeasure = (scale) => {
      setCamera(1);
      geometry = measure(screenEl, monitorEl, pageEl);
      placeOnScreen(geometry);
      fitV1ToScreen();
      setCamera(scale === "zoomed" ? geometry.zoom : scale);
    };

    // Scales geometrically (each frame zooms by the same factor), so the zoom
    // feels even rather than rushing at the end
    const zoomBetween = (from, to) =>
      new Promise((resolve) => {
        const start = performance.now();
        const step = (now) => {
          if (cancelled) return resolve();
          const t = Math.min(1, (now - start) / ZOOM_MS);
          setCamera(from * (to / from) ** easeInOut(t));
          if (t < 1) rafId = requestAnimationFrame(step);
          else resolve();
        };
        rafId = requestAnimationFrame(step);
      });

    const finish = () => {
      unlockScroll();
      onClosedRef.current();
    };

    const powerOn = async () => {
      // Measured only once the monitor has finished turning to face you, so the
      // screen doesn't move out from under v1 during the zoom
      await facing(monitorEl);
      if (cancelled) return;
      remeasure(1);
      if (reduce) {
        setCamera(geometry.zoom);
        frame.animate([{ opacity: 0 }, { opacity: 1 }], 200);
      } else {
        picture.animate(POWER_ON, { duration: POWER_ON_MS, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" });
        await Promise.all([wait(POWER_ON_MS + 200), Promise.race([loaded, wait(LOAD_WAIT_MS)])]);
        if (cancelled) return;
        await zoomBetween(1, geometry.zoom);
        if (cancelled) return;
      }
      holdSharp(true);
      frame.classList.add("is-on");
      isOpen = true;
      iframe.contentWindow?.focus();
    };

    const powerOff = async () => {
      if (!isOpen || closing) return;
      closing = true;
      frame.classList.remove("is-on");
      holdSharp(false);
      // The letterboxing around v1 on the screen takes on its background,
      // in case a v1 theme changed it
      try {
        const background = getComputedStyle(iframe.contentDocument.body).backgroundColor;
        if (background && background !== "rgba(0, 0, 0, 0)") picture.style.background = background;
      } catch {}
      if (reduce) {
        await frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }).finished;
      } else {
        await zoomBetween(geometry.zoom, 1);
        if (cancelled) return;
        setCamera(1);
        await picture.animate(POWER_OFF, { duration: POWER_OFF_MS, easing: "ease-in", fill: "forwards" }).finished;
      }
      pageEl.classList.remove("is-zooming");
      pageEl.style.transformOrigin = "";
      setCamera(1);
      if (!cancelled) finish();
    };
    if (controlRef) controlRef.current = powerOff;

    const onKeyDown = (event) => {
      if (event.key === "Escape") powerOff();
    };
    // From v1 itself: Escape, or `exit` (added by scripts/build-v1.js)
    const onMessage = (event) => {
      if (event.origin === window.location.origin && event.data?.type === "v1:power-off") powerOff();
    };
    // Keeps the zoomed-in monitor filling the window as it resizes
    const onResize = () => {
      if (isOpen && !closing) remeasure("zoomed");
    };
    // A click outside the monitor's front powers it off, and does nothing else:
    // whatever's underneath (the navbar, a link) isn't clicked. Clicks in v1
    // stay in its frame and never reach here.
    const onClickOutside = (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest(".CrtMonitor-power")) return;
      if (geometry) {
        const { front, zoom, width, height } = geometry;
        const halfW = (front.w * zoom) / 2;
        const halfH = (front.h * zoom) / 2;
        const inside =
          Math.abs(event.clientX - width / 2) <= halfW && Math.abs(event.clientY - height / 2) <= halfH;
        if (inside) return;
      }
      event.preventDefault();
      event.stopPropagation();
      powerOff();
    };
    window.addEventListener("click", onClickOutside, true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("message", onMessage);
    window.addEventListener("resize", onResize);

    powerOn();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (controlRef) controlRef.current = null;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("resize", onResize);
      iframe.removeEventListener("load", fitV1ToScreen);
      pageEl.classList.remove("is-zooming");
      pageEl.style.transform = "";
      pageEl.style.transformOrigin = "";
      pageEl.style.willChange = "";
      window.removeEventListener("click", onClickOutside, true);
      unlockScroll();
    };
  }, [terminalRef, controlRef]);

  // Inside the monitor's screen box: it moves, turns and zooms with the screen,
  // and the box's rounded corners clip it, so it can't drift off the glass
  const screenEl = terminalRef.current?.querySelector(".CrtMonitor-screen");
  if (!screenEl) return null;
  return createPortal(
    <div className="V1Screen-frame" ref={frameRef} role="region" aria-label="ioav.dev v1">
      <div className="V1Screen-picture" ref={pictureRef}>
        <iframe
          className="V1Screen-iframe"
          ref={iframeRef}
          src={V1_URL}
          title="ioav.dev v1, the terminal portfolio"
        />
      </div>
    </div>,
    screenEl,
  );
};

export default V1Screen;
