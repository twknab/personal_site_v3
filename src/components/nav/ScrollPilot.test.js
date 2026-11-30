import React from "react";
import { render, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ScrollPilot, { nextHeadingTop } from "./ScrollPilot";
import { recolorLottie } from "../../assets/lottie/recolor";
import chevrons from "../../assets/lottie/scroll-chevrons.json";

// The page is only as tall as jsdom says it is, and jsdom reports zeros for
// every layout box. These helpers stand in for a real scroll position.
const setPage = ({ height, top }) => {
  const doc = document.documentElement;
  Object.defineProperty(doc, "scrollHeight", {
    value: height,
    configurable: true,
  });
  Object.defineProperty(doc, "clientHeight", {
    value: 800,
    configurable: true,
  });
  Object.defineProperty(doc, "scrollTop", { value: top, configurable: true });
};

// Section headings at fixed viewport offsets. jsdom lays nothing out, so each
// one is told where it is; `top` is relative to the viewport, as a real
// getBoundingClientRect would be.
const setHeadings = (tops) => {
  document.querySelectorAll("h1.section-heading").forEach((h) => h.remove());
  tops.forEach((top, i) => {
    const h = document.createElement("h1");
    h.className = "section-heading";
    h.id = `section-${i}`;
    h.getBoundingClientRect = () => ({ top, bottom: top + 40, height: 40 });
    document.body.appendChild(h);
  });
};

const flushFrame = async () => {
  await act(async () => {
    window.dispatchEvent(new Event("scroll"));
    await new Promise((resolve) => requestAnimationFrame(resolve));
  });
};

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.scrollBy = jest.fn();
  window.scrollY = 0;
  setHeadings([]);
});

describe("ScrollPilot", () => {
  it("stays out of the way when the page does not scroll", () => {
    setPage({ height: 800, top: 0 });
    render(<ScrollPilot />);
    expect(document.querySelector(".scroll-pilot")).toBeNull();
  });

  it("lands on the next section heading, not a screenful down", async () => {
    setPage({ height: 4000, top: 0 });
    // One heading already passed, two still ahead.
    setHeadings([-300, 640, 1500]);
    render(<ScrollPilot />);
    await flushFrame();

    const button = document.querySelector(".scroll-pilot");
    expect(button).toBeTruthy();
    expect(button.getAttribute("aria-label")).toBe("Next section");
    expect(button.className).not.toMatch(/scroll-pilot-up/);

    await userEvent.click(button);
    // 640 up to the top edge, less the nav clearance the helper allows for.
    expect(window.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ top: 616 }),
    );
  });

  it("walks one heading at a time rather than skipping ahead", () => {
    window.scrollY = 1000;
    setHeadings([-200, 500, 1200]);
    // The 500 one is next; the 1200 one waits for the tap after.
    expect(nextHeadingTop(8)).toBe(1492);
  });

  it("finishes the page when every heading is behind", async () => {
    setPage({ height: 4000, top: 2000 });
    setHeadings([-900, -200]);
    render(<ScrollPilot />);
    await flushFrame();

    await userEvent.click(document.querySelector(".scroll-pilot"));
    expect(window.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ top: 3200 }),
    );
  });

  it("flips at the bottom and goes back to the top", async () => {
    setPage({ height: 4000, top: 3200 });
    render(<ScrollPilot />);
    await flushFrame();

    const button = document.querySelector(".scroll-pilot");
    expect(button.getAttribute("aria-label")).toBe("Back to top");
    expect(button.className).toMatch(/scroll-pilot-up/);

    await userEvent.click(button);
    expect(window.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ top: 0 }),
    );
  });
});

describe("recolorLottie", () => {
  // Every solid fill and stroke color in an animation, as hex, so the
  // assertions below read in the same units the palette is written in.
  const colorsIn = (data) => {
    const found = [];
    const walk = (node) => {
      if (Array.isArray(node)) return node.forEach(walk);
      if (!node || typeof node !== "object") return;
      const paint = node.ty === "fl" || node.ty === "st";
      if (
        paint &&
        Array.isArray(node.c?.k) &&
        typeof node.c.k[0] === "number"
      ) {
        found.push(
          "#" +
            node.c.k
              .slice(0, 3)
              .map((v) =>
                Math.round(v * 255)
                  .toString(16)
                  .padStart(2, "0"),
              )
              .join(""),
        );
      }
      Object.values(node).forEach(walk);
    };
    walk(data);
    return found;
  };

  // The two colors the artwork actually ships with, and one it does not.
  const AUTHOR_CYAN = "#93eaf0";
  const AUTHOR_INDIGO = "#4c63fe";

  it("the artwork still has the colors the palette is written against", () => {
    // If this fails, someone re-exported the animation and the palette in
    // ScrollPilot is now a no-op that would ship the author's colors.
    expect(colorsIn(chevrons)).toContain(AUTHOR_CYAN);
    expect(colorsIn(chevrons)).toContain(AUTHOR_INDIGO);
  });

  it("swaps the mapped colors and leaves the import untouched", () => {
    const before = colorsIn(chevrons);
    const out = recolorLottie(chevrons, { [AUTHOR_CYAN]: "#00e6ff" });

    expect(colorsIn(out)).toContain("#00e6ff");
    expect(colorsIn(out)).not.toContain(AUTHOR_CYAN);

    // The shared module object still has every original color, so a second
    // importer does not inherit our palette.
    expect(colorsIn(chevrons)).toEqual(before);
  });

  it("leaves colors it was not told about alone", () => {
    const out = recolorLottie(chevrons, { [AUTHOR_CYAN]: "#00e6ff" });
    expect(colorsIn(out)).toContain(AUTHOR_INDIGO);
  });
});
