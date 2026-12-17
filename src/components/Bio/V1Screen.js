import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PowerIcon from "./PowerIcon";
import "./V1Screen.css";

// The previous version of the site, built into public/v1/ by
// `npm run build-v1` (scripts/build-v1.js)
export const V1_URL = "/v1/";

const FACE_MS = 650; // the monitor turning to face you (MiniTerminal's `facing`)
const POWER_ON_MS = 450; // the screen switching on, from a bright line
const LOAD_WAIT_MS = 3000; // the longest it waits for v1 to load before zooming anyway
const ZOOM_MS = 1300; // zooming in, and back out
const POWER_OFF_MS = 380; // the screen switching off, down to a line and a dot
const SCREEN_BORDER = 3; // .mini-terminal's border (Bio.css); v1 shows inside it
const SCREEN_RADIUS = 13; // the screen's corners inside that border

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
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Where everything is, measured with the page at its normal size (its
// transform cleared) and the monitor facing you:
//   screen: the monitor's screen, inside its border
//   fit:    how small v1 (laid out at the window's size) is drawn to fit on it
//   zoom:   how far to zoom in for the screen to fill the window (1 / fit)
//   fixed:  the one point that stays still while everything scales around
//           it, chosen so the screen's centre ends up at the window's centre
function measure(screenEl, pageEl) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const box = screenEl.getBoundingClientRect();
  const screen = {
    x: box.left + SCREEN_BORDER,
    y: box.top + SCREEN_BORDER,
    w: box.width - 2 * SCREEN_BORDER,
    h: box.height - 2 * SCREEN_BORDER,
  };
  const fit = Math.min(screen.w / width, screen.h / height);
  const zoom = 1 / fit;
  const cx = screen.x + screen.w / 2;
  const cy = screen.y + screen.h / 2;
  const fixed = {
    x: cx - (width / 2 - cx) / (zoom - 1),
    y: cy - (height / 2 - cy) / (zoom - 1),
  };
  const pageBox = pageEl.getBoundingClientRect();
  return { width, height, screen, fit, zoom, fixed, page: { x: pageBox.left, y: pageBox.top } };
}

// v1 running on the monitor's screen, then filling the window. On power on:
// the monitor turns to face you, its screen switches on with v1 on it (laid
// out at the full window size, shrunk to fit), then the whole page and the
// screen zoom in together until the screen is the window. Powering off (the
// button, Escape, or `exit` in v1) plays it backwards and calls onClosed.
//
// v1 runs in a frame, so its global styles and scripts stay apart from this
// site. While zooming, the page (.Layout-page) and the screen are scaled by
// the same amount around the same point, so the screen stays on the monitor.
const V1Screen = ({ terminalRef, onClosed }) => {
  const frameRef = useRef(null);
  const pictureRef = useRef(null);
  const iframeRef = useRef(null);
  const closeRef = useRef(null);
  // A ref, so a new callback on each render doesn't restart the sequence
  const onClosedRef = useRef(onClosed);
  onClosedRef.current = onClosed;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const picture = pictureRef.current;
    const iframe = iframeRef.current;
    const screenEl = terminalRef.current.querySelector(".mini-terminal");
    const pageEl = terminalRef.current.closest(".Layout-page");
    const root = document.documentElement;
    const reduce = reducedMotion();
    let cancelled = false;
    let rafId = null;
    let closing = false;
    let isOpen = false;

    const loaded = new Promise((resolve) => iframe.addEventListener("load", resolve, { once: true }));

    // No scrolling the page underneath while this is up
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    // On the monitor's screen: v1 at the window's size, shrunk to fit, with
    // the page and the screen scaling around `fixed` from here
    const placeOnScreen = (g) => {
      frame.classList.remove("is-open");
      Object.assign(frame.style, {
        left: `${g.screen.x}px`,
        top: `${g.screen.y}px`,
        width: `${g.screen.w}px`,
        height: `${g.screen.h}px`,
        borderRadius: `${SCREEN_RADIUS}px`,
        transformOrigin: `${g.fixed.x - g.screen.x}px ${g.fixed.y - g.screen.y}px`,
        visibility: "visible",
      });
      Object.assign(iframe.style, {
        width: `${g.width}px`,
        height: `${g.height}px`,
        transform: `translate(-50%, -50%) scale(${g.fit})`,
      });
      pageEl.style.transformOrigin = `${g.fixed.x - g.page.x}px ${g.fixed.y - g.page.y}px`;
      pageEl.classList.add("is-zooming");
    };

    // Filling the window, with the page back to normal underneath
    const placeFullWindow = () => {
      setCamera(1);
      pageEl.classList.remove("is-zooming");
      pageEl.style.transformOrigin = "";
      frame.removeAttribute("style");
      iframe.removeAttribute("style");
      frame.classList.add("is-open");
    };

    const setCamera = (scale) => {
      const transform = scale === 1 ? "" : `scale(${scale})`;
      frame.style.transform = transform;
      pageEl.style.transform = transform;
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
      root.style.overflow = previousOverflow;
      onClosedRef.current();
    };

    const powerOn = async () => {
      if (reduce) {
        frame.classList.add("is-open");
        frame.animate([{ opacity: 0 }, { opacity: 1 }], 200);
      } else {
        await wait(FACE_MS);
        if (cancelled) return;
        const g = measure(screenEl, pageEl);
        placeOnScreen(g);
        picture.animate(POWER_ON, { duration: POWER_ON_MS, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" });
        await Promise.all([wait(POWER_ON_MS + 200), Promise.race([loaded, wait(LOAD_WAIT_MS)])]);
        if (cancelled) return;
        await zoomBetween(1, g.zoom);
        if (cancelled) return;
        placeFullWindow();
      }
      isOpen = true;
      setOpen(true);
      iframe.contentWindow?.focus();
    };

    const powerOff = async () => {
      if (!isOpen || closing) return;
      closing = true;
      setOpen(false);
      // The letterboxing around v1 on the screen takes on its background,
      // in case a v1 theme changed it
      try {
        const background = getComputedStyle(iframe.contentDocument.body).backgroundColor;
        if (background && background !== "rgba(0, 0, 0, 0)") picture.style.background = background;
      } catch {}
      if (reduce) {
        await frame.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }).finished;
      } else {
        // Same picture as now (v1 filling the window), as a zoomed-in screen
        const g = measure(screenEl, pageEl);
        placeOnScreen(g);
        setCamera(g.zoom);
        await zoomBetween(g.zoom, 1);
        if (cancelled) return;
        setCamera(1);
        pageEl.classList.remove("is-zooming");
        pageEl.style.transformOrigin = "";
        await picture.animate(POWER_OFF, { duration: POWER_OFF_MS, easing: "ease-in", fill: "forwards" }).finished;
      }
      if (!cancelled) finish();
    };
    closeRef.current = powerOff;

    const onKeyDown = (event) => {
      if (event.key === "Escape") powerOff();
    };
    // From v1 itself: Escape, or `exit` (added by scripts/build-v1.js)
    const onMessage = (event) => {
      if (event.origin === window.location.origin && event.data?.type === "v1:power-off") powerOff();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("message", onMessage);

    powerOn();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("message", onMessage);
      pageEl.classList.remove("is-zooming");
      pageEl.style.transform = "";
      pageEl.style.transformOrigin = "";
      root.style.overflow = previousOverflow;
    };
  }, [terminalRef]);

  return createPortal(
    <div className="V1Screen" role="dialog" aria-modal="true" aria-label="ioav.dev v1">
      <div className="V1Screen-frame" ref={frameRef}>
        <div className="V1Screen-picture" ref={pictureRef}>
          <iframe
            className="V1Screen-iframe"
            ref={iframeRef}
            src={V1_URL}
            title="ioav.dev v1, the terminal portfolio"
          />
        </div>
      </div>
      {open && (
        <button
          type="button"
          className="V1Screen-off"
          onClick={() => closeRef.current?.()}
          aria-label="Power off v1"
          title="Power off (Esc)"
        >
          <PowerIcon className="V1Screen-off-icon" />
        </button>
      )}
    </div>,
    document.body,
  );
};

export default V1Screen;
