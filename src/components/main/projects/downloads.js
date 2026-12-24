// The one place free builds are linked from. Each project card reads its
// slots from here, so publishing a build, or pulling one, is a one-line change
// and never touches the card's copy.
//
// Radian's address never changes: its bucket always holds the newest release
// under this one name, so a new version needs no change here. This is the
// pattern to move the others to; Radian's infra/README.md describes it.
//
// SquirrelStudio's and Kingsroad's downloads are still on Google Drive. A Drive
// share link opens Drive's own preview page with its Download button, so the
// cards open every build in a new tab.
//
// `web` is a build that runs in the browser, hosted wherever the project
// keeps it, and opens in a new tab like the rest.
//
// A slot left `null` renders as a disabled "coming soon" button rather than
// disappearing; a key left out renders nothing.
export const DOWNLOADS = {
  squirrelStudio: {
    mac: "https://drive.google.com/file/d/179qvAvtp8NJDPJzFoqNu33mPgeCRvtQJ/view?usp=sharing",
  },
  radian: {
    mac: "https://storage.googleapis.com/radian-browser-downloads/Radian.dmg",
  },
  kingsRoad: {
    web: "https://storage.googleapis.com/kingsroad-dev-web/index.html",
    mac: "https://drive.google.com/file/d/1x4j-v5zEMN2tL0w5N0JwTYLQUyX_in73/view?usp=sharing",
    windows:
      "https://drive.google.com/file/d/14vsjr7xQEfkXQT3I8idUaA5QqK3C3r5i/view?usp=sharing",
  },
};
