import fs from "node:fs";
import path from "node:path";
import { SHARE_APPS, platformLine, shareUrl } from "./shareApps";

describe("shareApps", () => {
  it("gives every shared app a published build and an icon on disk", () => {
    SHARE_APPS.forEach((app) => {
      expect(platformLine(app.downloads)).not.toBe("");
      expect(
        fs.existsSync(path.join(__dirname, "../assets/images/apps", app.icon)),
      ).toBe(true);
    });
  });

  it("uses unique, URL-safe slugs", () => {
    const slugs = SHARE_APPS.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    slugs.forEach((s) => expect(s).toMatch(/^[a-z0-9-]+$/));
  });

  it("names platforms in a sentence", () => {
    expect(platformLine({ mac: "m", windows: "w" })).toBe("Mac and Windows");
    expect(platformLine({ mac: "m" })).toBe("Mac");
    expect(platformLine({ mac: "m", windows: "w", web: "p" })).toBe(
      "Mac, Windows and the web",
    );
    expect(shareUrl("radian")).toBe("https://timknab.dev/get/radian");
  });
});
