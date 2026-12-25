import React from "react";
import { fireEvent, render } from "@testing-library/react";
import Projects from "./Projects";
import { APPS, FOLDERS } from "./library/libraryApps";
import { DETAILS } from "./library/libraryDetails";

// Plain DOM queries rather than *ByRole: the pinned jsdom throws on
// getComputedStyle with a pseudo-element, which dom-accessibility-api calls
// while computing accessible names.
beforeEach(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  render(<Projects />);
});

const icon = (name) => document.querySelector(`[aria-label="Open ${name}"]`);
const sheet = () => document.querySelector(".lib-drawer");
const open = (name) => fireEvent.click(icon(name));
const sheetLinks = () =>
  Array.from(sheet().querySelectorAll(".lib-drawer-actions a")).map((a) => ({
    text: a.textContent,
    href: a.getAttribute("href"),
  }));

describe("Projects (App Library)", () => {
  it("shows every project, including the early ones", () => {
    const shown = new Set(FOLDERS.flatMap((f) => f.apps));
    expect(shown).toEqual(new Set(Object.keys(APPS)));
    ["Sock It!", "HikingTool", "Fitness Tracker", "GearList"].forEach((n) =>
      expect(icon(n)).toBeTruthy(),
    );
  });

  it("leads with the newest work in Suggestions", () => {
    const first = document.querySelector(".lib-folder");
    expect(first.querySelector(".lib-folder-name").textContent).toBe(
      "Suggestions",
    );
    const names = Array.from(first.querySelectorAll(".lib-icon")).map((b) =>
      b.getAttribute("aria-label"),
    );
    expect(names).toEqual([
      "Open RoamGuru",
      "Open Kingsroad",
      "Open Radian",
      "Open SquirrelStudio",
    ]);
  });

  it("gives every app a year, a blurb, a write-up and a loaded icon", () => {
    Object.entries(APPS).forEach(([id, app]) => {
      expect(app.year).toBeGreaterThanOrEqual(2017);
      expect(app.blurb).toBeTruthy();
      expect(DETAILS[id]?.length).toBeGreaterThan(0);
      expect(app.icon.src).toBeTruthy();
    });
  });

  it("opens a sheet for an app and closes it with Escape", () => {
    open("Radian");
    expect(sheet()).toBeTruthy();
    expect(sheet().getAttribute("role")).toBe("dialog");
    expect(document.getElementById("lib-drawer-title").textContent).toBe(
      "Radian",
    );
    fireEvent.keyDown(window, { key: "Escape" });
    expect(sheet()).toBeNull();
  });

  it("returns focus to the icon that opened the sheet", () => {
    icon("Radian").focus();
    open("Radian");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.activeElement).toBe(icon("Radian"));
  });

  it("swaps the summary for the full write-up on Read more", () => {
    open("Plumber Wars");
    const more = sheet().querySelector(".lib-more");
    expect(more.getAttribute("aria-expanded")).toBe("false");
    expect(sheet().querySelector(".lib-drawer-blurb")).toBeTruthy();
    fireEvent.click(more);
    expect(more.getAttribute("aria-expanded")).toBe("true");
    expect(sheet().querySelector(".lib-drawer-blurb")).toBeNull();
    expect(sheet().querySelectorAll(".lib-drawer-details p")).toHaveLength(
      DETAILS.plumberwars.length,
    );
  });

  it("offers Kingsroad on the web, Mac and Windows, plus a share card", () => {
    open("Kingsroad");
    const links = sheetLinks();
    expect(links.map((l) => l.text)).toEqual([
      "Play in your browser",
      "Download for Mac",
      "Download for Windows",
    ]);
    // The addresses that always serve the newest release, never a numbered one.
    expect(links.map((l) => l.href)).toEqual([
      "https://storage.googleapis.com/kingsroad-dev-web/index.html",
      "https://storage.googleapis.com/kingsroad-downloads/Kingsroad.dmg",
      "https://storage.googleapis.com/kingsroad-downloads/Kingsroad-Windows.zip",
    ]);
    expect(
      sheet().querySelector('[aria-label="Share Kingsroad"]'),
    ).toBeTruthy();
  });

  it("keeps the Share button on every app that has a share card", () => {
    ["Kingsroad", "Radian", "SquirrelStudio"].forEach((name) => {
      open(name);
      expect(
        sheet().querySelector(`[aria-label="Share ${name}"]`),
      ).toBeTruthy();
      fireEvent.keyDown(window, { key: "Escape" });
    });
  });

  it("links Radian and SquirrelStudio to their Mac builds", () => {
    const expected = {
      // The address that always serves the newest release, never a numbered one.
      Radian:
        /^https:\/\/storage\.googleapis\.com\/radian-browser-downloads\/Radian\.dmg$/,
      SquirrelStudio: /^https:\/\/drive\.google\.com\//,
    };
    Object.entries(expected).forEach(([name, address]) => {
      open(name);
      const mac = sheetLinks().find((l) => l.text === "Download for Mac");
      expect(mac.href).toMatch(address);
      fireEvent.keyDown(window, { key: "Escape" });
    });
  });

  it("shows RoamGuru's video and its TestFlight and site links", () => {
    open("RoamGuru");
    const video = sheet().querySelector("video");
    expect(video.getAttribute("src")).toBe("/video/roamguru-story.mp4");
    expect(video.hasAttribute("autoplay")).toBe(false);
    const hrefs = sheetLinks().map((l) => l.href);
    expect(hrefs).toContain("https://roam.guru");
    expect(
      hrefs.some((h) => h.startsWith("https://testflight.apple.com/")),
    ).toBe(true);
  });

  it("does not link Mail Digest's private repository", () => {
    open("Mail Digest");
    expect(sheetLinks()).toEqual([]);
    expect(sheet().textContent).toMatch(/private repository/i);
  });

  it("links the projects that are playable or public", () => {
    const expected = {
      "Plumber Wars": "https://plumberwars.timknab.dev",
      "Frog Garden": "https://zenfrog.netlify.app",
      CloudBar: "https://github.com/twknab/gcp-system-tray-admin",
    };
    Object.entries(expected).forEach(([name, href]) => {
      open(name);
      expect(sheetLinks().map((l) => l.href)).toContain(href);
      fireEvent.keyDown(window, { key: "Escape" });
    });
  });

  it("holds the page still behind a docked sheet on phones, and lets go", () => {
    window.matchMedia.mockReturnValue({ matches: true });
    open("Radian");
    expect(document.body.style.overflow).toBe("hidden");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(document.body.style.overflow).toBe("");
  });

  it("closes the sheet on a tap anywhere outside it, but not inside", () => {
    open("Radian");
    fireEvent.click(sheet().querySelector(".lib-drawer-blurb"));
    expect(sheet()).toBeTruthy();
    fireEvent.click(document.body);
    expect(sheet()).toBeNull();
  });
});
