import React from "react";
import { render } from "@testing-library/react";
import Projects from "./Projects";

// Note: this suite uses plain DOM queries rather than *ByRole. The pinned
// jsdom here throws on getComputedStyle with a pseudo-element, which is what
// dom-accessibility-api calls while computing accessible names.
beforeEach(() => {
  render(<Projects />);
});

const titles = () =>
  Array.from(document.querySelectorAll("h3")).map((h) => h.textContent);

describe("Projects", () => {
  it("leads with the newest work", () => {
    expect(titles().slice(0, 5)).toEqual([
      "RoamGuru",
      "Kingsroad",
      "Radian",
      "SquirrelStudio",
      "Plumber Wars",
    ]);
  });

  it("keeps the existing projects", () => {
    expect(titles()).toEqual(
      expect.arrayContaining([
        "RoamGuru",
        "GearList",
        "HikingTool",
        "Fitness Tracker",
        "Sock It!",
      ]),
    );
  });

  it("does not link Mail Digest to its repository, which is private", () => {
    expect(
      document.querySelector('a[href*="github.com/twknab/mail-digest"]'),
    ).toBeNull();
  });

  it("links CloudBar to its repository", () => {
    const link = document.querySelector(
      'a[href="https://github.com/twknab/gcp-system-tray-admin"]',
    );
    expect(link).toBeTruthy();
    expect(link.textContent).toMatch(/view on github/i);
  });

  it("links Plumber Wars to the game and its repository", () => {
    const repo = document.querySelector(
      'a[href="https://github.com/twknab/plumber-wars"]',
    );
    expect(repo).toBeTruthy();
    expect(repo.textContent).toMatch(/view on github/i);
    const play = document.querySelector(
      'a[href="https://plumberwars.timknab.dev"]',
    );
    expect(play).toBeTruthy();
    expect(play.textContent).toMatch(/play it/i);
  });

  it("links RoamGuru to its product site", () => {
    const link = document.querySelector('a[href="https://roam.guru"]');
    expect(link).toBeTruthy();
    expect(link.textContent).toMatch(/visit roam\.guru/i);
  });

  it("parks AQI Viewer at the bottom of the list", () => {
    expect(titles().at(-1)).toBe("AQI Viewer");
  });

  it("links Frog Garden to its repository", () => {
    const link = document.querySelector(
      'a[href="https://github.com/twknab/zen-frog-todo"]',
    );
    expect(link).toBeTruthy();
    expect(link.textContent).toMatch(/view on github/i);
  });

  it("gives every project card an icon, or a video in its place", () => {
    const rows = document.querySelectorAll(".project-row");
    expect(rows.length).toBe(titles().length);
    rows.forEach((row) =>
      expect(
        row.querySelector(".project-icon, video.project-video"),
      ).toBeTruthy(),
    );
  });

  it("shows the RoamGuru story video with a poster and no autoplay", () => {
    const video = document.querySelector("video.project-video");
    expect(video.getAttribute("src")).toBe("/video/roamguru-story.mp4");
    expect(video.getAttribute("poster")).toBe("/video/roamguru-story.jpg");
    expect(video.hasAttribute("autoplay")).toBe(false);
    expect(video.getAttribute("aria-label")).toBeTruthy();
  });

  it("links RoamGuru to the public TestFlight beta", () => {
    expect(
      document.querySelector('a[href^="https://testflight.apple.com/join/"]'),
    ).toBeTruthy();
  });

  it("offers a Mac and a Windows build of Kingsroad", () => {
    const labels = Array.from(
      document.querySelectorAll(".project-downloads .btn"),
    ).map((b) => b.textContent);
    expect(labels.filter((l) => /windows/i.test(l))).toHaveLength(1);
    // Mac: Kingsroad, Radian and SquirrelStudio.
    expect(labels.filter((l) => /mac/i.test(l))).toHaveLength(3);
  });

  it("lets Kingsroad be played in the browser", () => {
    const play = Array.from(
      document.querySelectorAll(".project-downloads .btn"),
    ).filter((b) => /play in your browser/i.test(b.textContent));
    expect(play).toHaveLength(1);
    expect(play[0].getAttribute("href")).toBe(
      "https://storage.googleapis.com/kingsroad-dev-web/index.html",
    );
  });

  it("has a live link behind every download button", () => {
    document.querySelectorAll(".project-downloads .btn").forEach((b) => {
      if (/play in your browser/i.test(b.textContent)) return;
      expect(b.getAttribute("href")).toMatch(/^https:\/\/drive\.google\.com\//);
    });
    expect(document.querySelector(".project-btn-pending")).toBeNull();
  });

  it("puts a Share button on each downloadable app", () => {
    const labels = Array.from(document.querySelectorAll(".project-share")).map(
      (b) => b.getAttribute("aria-label"),
    );
    expect(labels).toEqual([
      "Share Kingsroad",
      "Share Radian",
      "Share SquirrelStudio",
    ]);
  });
});
