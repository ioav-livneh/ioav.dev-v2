// The ride back up: scrolls from wherever you are to the top of the page over
// a few seconds, so the date line counts forward through billions of years,
// then history, then my own life, and lands back at today. Eases in and out,
// so it starts slowly in the dark and slows down again for the recent years.
// Any wheel, touch or key press hands control straight back to you. With
// reduced motion it jumps straight to the top instead.
// Once it lands, keyboard focus moves up with you to the page's heading, so
// the next Tab carries on from the top rather than from the button left
// behind at the very bottom.

const RIDE_MS = 3000;

const focusTop = () => {
  const heading = document.querySelector("h1");
  if (!heading) return;
  // Focusable from script only, so it doesn't add a stop when tabbing
  if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
};

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

let stopCurrentRide = null;

export function rideToNow() {
  stopCurrentRide?.();
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const from = window.scrollY;
  if (reduceMotion || from === 0) {
    window.scrollTo({ top: 0, behavior: "instant" });
    focusTop();
    return;
  }

  const startedAt = performance.now();
  let frame;
  const interruptions = ["wheel", "touchstart", "keydown", "mousedown"];
  const stop = () => {
    cancelAnimationFrame(frame);
    interruptions.forEach((type) => window.removeEventListener(type, stop));
    stopCurrentRide = null;
  };
  const step = (now) => {
    const progress = Math.min(1, (now - startedAt) / RIDE_MS);
    // "instant", so a site-wide smooth-scroll setting can't lag behind each frame
    window.scrollTo({ top: from * (1 - easeInOutCubic(progress)), behavior: "instant" });
    if (progress < 1) frame = requestAnimationFrame(step);
    else {
      stop();
      // Only after a full ride: if you took over midway, focus stays put
      focusTop();
    }
  };

  interruptions.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  stopCurrentRide = stop;
  frame = requestAnimationFrame(step);
}
