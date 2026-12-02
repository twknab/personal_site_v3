"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { scrollChevronsAnimation } from "../../assets/lottie";
import { recolorLottie } from "../../assets/lottie/recolor";

// Client-side only, for the same reason LottieFigure does it: lottie-web
// touches the DOM on import, so it must stay out of server rendering and out
// of the jsdom test environment. lottie-react 3 exports `Lottie` by name and
// takes the animation as `src`.
const Lottie = dynamic(() => import("lottie-react").then((m) => m.Lottie), {
  ssr: false,
});

// The artwork arrives in its author's indigo and pale cyan. Turquoise is the
// site's link and accent color, and it is the one hue that holds up at both
// ends of this page -- against the yellow-green hero and against the
// near-black projects band -- so it carries the bulk of the circles, with the
// hero's yellow-green as the sparks among them.
const PALETTE = {
  "#93eaf0": "#00e6ff", // $themeTurquoise -- the bulk of the circles
  "#4c63fe": "#f4fd5b", // $themeVibrantYellowGreen -- the sparks among them
};

// How close to the end counts as "the bottom". Sub-pixel scroll heights and
// elastic overscroll mean scrollTop rarely lands exactly on the maximum, so a
// hair of slack is what stops the control flickering on the last few pixels.
const BOTTOM_SLACK_PX = 96;

// Every section's <h1> carries this class and its own id (SectionHeading).
// Those headings are the page's real stops, which is why the control travels
// between them rather than by the screenful: a screenful lands wherever the
// window happens to be tall, usually mid-paragraph.
const HEADING_SELECTOR = "h1.section-heading";

// A heading has to clear the fixed navbar to count as "below us", or the one
// tucked behind it reads as still ahead and the control jumps nowhere. The
// margin is generous because the scroll-reveal animations change section
// heights while a smooth scroll is still running, so the landing drifts by a
// few tens of pixels; better to stop a little low than behind the navbar.
const NAV_CLEARANCE_PX = 24;

/** Height of whatever is pinned to the top edge, so a target clears it. */
function topChrome() {
  const nav = document.querySelector(".navbar, nav");
  const height = nav ? nav.getBoundingClientRect().height : 0;
  return height + NAV_CLEARANCE_PX;
}

/**
 * The first section heading still ahead of the reader, or null past the last.
 * Exported for the test, which has to build its own headings because jsdom
 * reports every box as zero.
 */
export function nextHeadingTop(offset = topChrome()) {
  const headings = Array.from(document.querySelectorAll(HEADING_SELECTOR));
  for (const heading of headings) {
    const top = heading.getBoundingClientRect().top;
    if (top > offset + 1) return Math.max(0, window.scrollY + top - offset);
  }
  return null;
}

/**
 * A floating control in the bottom-right corner that walks the page section by
 * section: twin chevrons pointing down, each tap landing on the next heading,
 * flipping to point up at the end so the same corner takes you home.
 *
 * It is a real `<button>`, not a decorative overlay with a click handler, so
 * it is reachable by keyboard and announces what it will do. The label changes
 * with the direction, because "next section" at the bottom of the page would
 * be a lie to anyone who cannot see which way the arrow points.
 *
 * Nothing renders when the page is not long enough to scroll.
 */
function ScrollPilot() {
  const [atBottom, setAtBottom] = useState(false);
  const [scrollable, setScrollable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const animation = useMemo(
    () => recolorLottie(scrollChevronsAnimation, PALETTE),
    [],
  );

  // Same rAF coalescing as ScrollProgress: scroll events outpace paints, and
  // all this listener does is decide a single boolean.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollable(max > BOTTOM_SLACK_PX);
      setAtBottom(max > 0 && doc.scrollTop >= max - BOTTOM_SLACK_PX);
    };

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(query.matches);
    apply();
    query.addEventListener?.("change", apply);
    return () => query.removeEventListener?.("change", apply);
  }, []);

  const handleClick = useCallback(() => {
    // A smooth jump is the whole charm of the thing, but it is also motion the
    // visitor did not ask for, so Reduce Motion gets the same destination
    // without the ride.
    const behavior = reducedMotion ? "auto" : "smooth";
    if (atBottom) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    // Past the last heading there is still the footer to reach, so the tap
    // finishes the page rather than doing nothing.
    const target = nextHeadingTop();
    const doc = document.documentElement;
    window.scrollTo({
      top: target ?? doc.scrollHeight - doc.clientHeight,
      behavior,
    });
  }, [atBottom, reducedMotion]);

  if (!scrollable) return null;

  return (
    <button
      type="button"
      className={`scroll-pilot${atBottom ? " scroll-pilot-up" : ""}`}
      onClick={handleClick}
      aria-label={atBottom ? "Back to top" : "Next section"}
      title={atBottom ? "Back to top" : "Next section"}
    >
      <span className="scroll-pilot-art" aria-hidden="true">
        <Lottie src={animation} loop autoplay={!reducedMotion} />
      </span>
    </button>
  );
}

export default ScrollPilot;
