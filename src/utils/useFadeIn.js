import { useLayoutEffect } from "react";

// Matches the breakpoint in Bio.css where the hero stacks into one column
// (the terminal is hidden). Crossing it either way replays the fade.
const VERTICAL_LAYOUT = "(max-width: 800px)";

// Each item rises 10px out of a slight blur while fading in, one after another
const KEYFRAMES = [
  { opacity: 0, translate: "0 10px", filter: "blur(4px)" },
  { opacity: 1, translate: "0 0", filter: "blur(0px)" },
];
const DURATION_MS = 350;
const START_DELAY_MS = 40;
const STAGGER_MS = 50;
const EASING = "cubic-bezier(0.25, 0.1, 0.25, 1)";

// Ids of fades that have played to the end, so the first-load fade doesn't
// play again when you navigate back to a page
const played = new Set();

// Fades in every [data-fade] element inside ref, in document order, when the
// page first loads and again whenever the layout switches between wide and
// vertical. Elements that aren't displayed are skipped and don't take a slot
// in the stagger. Does nothing for people who prefer reduced motion.
export function useFadeIn(ref, id) {
  // Layout effect, so the items are hidden before the first paint and don't
  // flash in at full opacity first
  useLayoutEffect(() => {
    const root = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layout = window.matchMedia(VERTICAL_LAYOUT);
    let animations = [];

    const play = () => {
      if (reduceMotion.matches) return;
      animations.forEach((animation) => animation.cancel());
      animations = [...root.querySelectorAll("[data-fade]")]
        .filter((el) => el.getClientRects().length > 0)
        .map((el, i) =>
          el.animate(KEYFRAMES, {
            duration: DURATION_MS,
            delay: START_DELAY_MS + i * STAGGER_MS,
            easing: EASING,
            // Hold the hidden first frame during each item's delay
            fill: "backwards",
          }),
        );
      // Marked as played only once it finishes; a cancel (unmount, or React's
      // dev-mode double mount) rejects this, so the fade still plays next time
      Promise.all(animations.map((animation) => animation.finished))
        .then(() => played.add(id))
        .catch(() => {});
    };

    if (!played.has(id)) play();
    layout.addEventListener("change", play);
    return () => {
      layout.removeEventListener("change", play);
      animations.forEach((animation) => animation.cancel());
    };
  }, [ref, id]);
}
