import React from "react";
import { render } from "@testing-library/react";
import DownloadButtons from "./DownloadButtons";

const buttons = () => Array.from(document.querySelectorAll(".btn"));

describe("DownloadButtons", () => {
  it("opens a published build in a new tab", () => {
    render(<DownloadButtons slots={{ mac: "https://example.com/a.dmg" }} />);
    const [mac] = buttons();
    expect(mac.getAttribute("href")).toBe("https://example.com/a.dmg");
    expect(mac.getAttribute("target")).toBe("_blank");
    expect(mac.getAttribute("rel")).toMatch(/noopener/);
    expect(mac.textContent).toMatch(/download for mac/i);
  });

  it("shows a pending slot as a disabled button marked soon", () => {
    render(<DownloadButtons slots={{ windows: null }} />);
    const [win] = buttons();
    expect(win.disabled).toBe(true);
    expect(win.getAttribute("href")).toBeNull();
    expect(win.textContent).toMatch(/soon/i);
  });

  it("puts Mac before Windows and adds the site only when it has a link", () => {
    render(
      <DownloadButtons
        slots={{ windows: "w.exe", mac: "m.dmg", site: "https://x.test" }}
        siteLabel="Visit X"
      />,
    );
    expect(buttons().map((b) => b.textContent)).toEqual([
      "Download for Mac",
      "Download for Windows",
      "Visit X",
    ]);
  });

  it("renders nothing when a project has no slots", () => {
    const { container } = render(<DownloadButtons slots={{ site: null }} />);
    expect(container).toBeEmptyDOMElement();
  });
});
