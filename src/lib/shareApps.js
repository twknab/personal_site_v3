import { DOWNLOADS } from "../components/main/projects/downloads";

// Apps that get a shareable page at /get/<slug>. Each page carries Open Graph
// tags and a generated 1200x630 card, so a link texted through Messages (or
// posted anywhere that unfurls links) shows the app's own art instead of a bare
// URL. The page itself hands off to the builds in downloads.js, so the links
// people already have keep working when a build moves or goes paid.
//
// `icon` is relative to src/assets/images/apps and is read from disk when the
// card is drawn at build time. `colors` paint the card: `bg` the ground,
// `accent` the free-download line.
export const SITE_URL = "https://timknab.dev";

export const SHARE_APPS = [
  {
    slug: "kingsroad",
    name: "Kingsroad",
    tagline: "Tower defense meets social deduction",
    blurb:
      "A 2–8 player PC game. Peasants fortify by day; at nightfall one of you secretly becomes the Sire, the first vampire.",
    icon: "kingsroad-ico.png",
    colors: { bg: "#1a1640", accent: "#f2c66b" },
    downloads: DOWNLOADS.kingsRoad,
  },
  {
    slug: "radian",
    name: "Radian",
    tagline: "A calm, private browser for the Mac",
    blurb:
      "Spaces in a sidebar, each with its own colors and sign-ins. Ads, trackers and cookie banners handled for you.",
    icon: "radian-ico.png",
    colors: { bg: "#2a0f14", accent: "#ffb35c" },
    downloads: DOWNLOADS.radian,
  },
  {
    slug: "squirrelstudio",
    name: "SquirrelStudio",
    tagline: "Generative music and visuals, in sync",
    blurb:
      "A desktop studio where the picture runs off the sound actually playing, so the visuals breathe with the music.",
    icon: "squirrelstudio-share.png",
    colors: { bg: "#1f0b33", accent: "#e58cff" },
    downloads: DOWNLOADS.squirrelStudio,
  },
];

export function getShareApp(slug) {
  return SHARE_APPS.find((app) => app.slug === slug);
}

export function shareUrl(slug) {
  return `${SITE_URL}/get/${slug}`;
}

// "Mac, Windows and the web", "Mac" — the platforms that have a published build.
export function platformLine(downloads) {
  const names = [];
  if (downloads.mac) names.push("Mac");
  if (downloads.windows) names.push("Windows");
  if (downloads.web) names.push("the web");
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
