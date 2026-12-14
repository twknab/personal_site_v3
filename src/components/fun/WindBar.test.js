import React from "react";
import { render } from "@testing-library/react";
import WindBar, { windyEmbedUrl } from "./WindBar";

const setPhone = (matches) => {
  window.matchMedia = jest.fn().mockReturnValue({
    matches,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  });
};

describe("WindBar", () => {
  it("embeds a lazy, titled Windy wind map", () => {
    setPhone(false);
    render(<WindBar />);
    const frame = document.querySelector("iframe.wind-bar-map");
    expect(frame.getAttribute("title")).toMatch(/Washington/);
    expect(frame.getAttribute("loading")).toBe("lazy");
    const url = new URL(frame.getAttribute("src"));
    expect(url.origin).toBe("https://embed.windy.com");
    expect(url.searchParams.get("overlay")).toBe("wind");
    expect(url.searchParams.get("zoom")).toBe("7");
  });

  it("zooms out one level on phones", () => {
    setPhone(true);
    render(<WindBar />);
    const url = new URL(document.querySelector("iframe").getAttribute("src"));
    expect(url.searchParams.get("zoom")).toBe("6");
  });

  // Privacy guard: the centre is the middle of the state, never a city, and
  // the map carries no marker or forecast pin.
  it("centres on the middle of Washington with no marker", () => {
    const url = new URL(windyEmbedUrl({ zoom: 6 }));
    const lat = Number(url.searchParams.get("lat"));
    const lon = Number(url.searchParams.get("lon"));
    expect(lon).toBeGreaterThan(-121.2); // east of the Cascades crest, not Puget Sound
    expect(lon).toBeLessThan(-119.5);
    expect(lat).toBeGreaterThan(46.5);
    expect(lat).toBeLessThan(48);
    expect(url.searchParams.get("marker")).toBe("");
    expect(url.searchParams.get("detail")).toBe("");
  });
});
