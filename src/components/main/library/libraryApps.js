import aqiViewerIco from "../../../assets/images/apps/aqiviewer-ico.svg";
import cloudBarIco from "../../../assets/images/apps/cloudbar-ico.svg";
import fitnessTrackerIco from "../../../assets/images/apps/fitnesstracker-ico.png";
import frogGardenIco from "../../../assets/images/apps/froggarden-ico.png";
import gearListIco from "../../../assets/images/apps/gearlist-ico.png";
import hikingToolIco from "../../../assets/images/apps/hikingtool-ico.png";
import kingsroadIco from "../../../assets/images/apps/kingsroad-ico.png";
import mailDigestIco from "../../../assets/images/apps/maildigest-ico.svg";
import plumberWarsIco from "../../../assets/images/apps/plumberwars-ico.png";
import radianIco from "../../../assets/images/apps/radian-ico.png";
import roamGuruIco from "../../../assets/images/apps/roamguru-ico.png";
import sockItIco from "../../../assets/images/apps/sockit-ico.png";
import squirrelStudioIco from "../../../assets/images/apps/squirrelstudio-ico.png";
import { DOWNLOADS } from "../projects/downloads";

// Every project in the App Library. Blurbs are
// condensed from each project's card; actions reuse the same links. `year` is
// when the project started (repo creation or first commit).
//
// Action kinds: "site", "play", "mac", "windows", "github", "share", "testflight".
export const APPS = {
  roamguru: {
    name: "RoamGuru",
    year: 2025,
    icon: roamGuruIco,
    subtitle: "Go out ready. Come home with a story.",
    status: "Beta on iPhone",
    blurb:
      "My passion project, the trip app for the whole trip: ready before you go, your people in the loop while you're out, and a keepsake when you're home.",
    stack: "React Native · Expo · NestJS · Cloud Run · Firestore · SwiftUI",
    video: "/video/roamguru-story.mp4",
    poster: "/video/roamguru-story.jpg",
    actions: [
      {
        kind: "testflight",
        href: "https://testflight.apple.com/join/Ny1AfWsX",
      },
      { kind: "site", href: "https://roam.guru", label: "roam.guru" },
    ],
  },
  kingsroad: {
    name: "Kingsroad",
    year: 2026,
    icon: kingsroadIco,
    subtitle: "Tower defense meets social deduction",
    status: "Free · Web, Mac and Windows",
    blurb:
      "A game for 2–8 friends. Fortify the village by day; at the first nightfall one of you secretly becomes the Sire, the first vampire. Trust no one who's out after dark.",
    stack: "Godot 4 · TypeScript lobby · Cloud Run · Terraform",
    actions: [
      {
        kind: "play",
        href: DOWNLOADS.kingsRoad.web,
        label: "Play in your browser",
      },
      { kind: "mac", href: DOWNLOADS.kingsRoad.mac },
      { kind: "windows", href: DOWNLOADS.kingsRoad.windows },
      { kind: "share", slug: "kingsroad" },
    ],
  },
  radian: {
    name: "Radian",
    year: 2026,
    icon: radianIco,
    subtitle: "A calm, private browser for the Mac",
    status: "Free · Mac",
    blurb:
      "A browser I'm building: quiet, private, and sorted into spaces. Ads, trackers and cookie banners are dealt with before you see them, and Claude waits in a drawer under the page.",
    stack: "Electron · Chromium · Ghostery engine · Expo · Firebase",
    actions: [
      { kind: "mac", href: DOWNLOADS.radian.mac },
      { kind: "share", slug: "radian" },
    ],
  },
  squirrelstudio: {
    name: "SquirrelStudio",
    year: 2026,
    icon: squirrelStudioIco,
    subtitle: "Make music you can watch",
    status: "Free · Mac",
    blurb:
      "A real passion project. Describe a mood and Claude builds a scene: a meditative, electronic or psychedelic track, with visuals that breathe along with it. Then sit back, or start turning dials.",
    stack: "Electron · React · Three.js · Tone.js · NestJS · Zod",
    actions: [
      { kind: "mac", href: DOWNLOADS.squirrelStudio.mac },
      { kind: "share", slug: "squirrelstudio" },
    ],
  },
  plumberwars: {
    name: "Plumber Wars",
    year: 2026,
    icon: plumberWarsIco,
    subtitle: "A 16-bit arcade game for G's Plumbing",
    status: "Play in the browser",
    blurb:
      "A 16-bit arcade game for my friends at G's Plumbing: race a foul-mouthed rival truck across Seattle, then fix sixteen real Puget Sound plumbing calls the way a pro would.",
    stack: "Phaser · Web Audio · Cloud Text-to-Speech · Firestore",
    actions: [
      { kind: "play", href: "https://plumberwars.timknab.dev" },
      { kind: "github", href: "https://github.com/twknab/plumber-wars" },
    ],
  },
  cloudbar: {
    name: "CloudBar",
    year: 2026,
    icon: cloudBarIco,
    subtitle: "Google Cloud in your menu bar",
    status: "macOS",
    blurb:
      "Google Cloud spend, what's deployed, and whether anything is on fire, right in the Mac menu bar. It can look, but it can't touch.",
    stack: "TypeScript · SwiftBar · BigQuery",
    actions: [
      {
        kind: "github",
        href: "https://github.com/twknab/gcp-system-tray-admin",
      },
    ],
  },
  maildigest: {
    name: "Mail Digest",
    year: 2026,
    icon: mailDigestIco,
    subtitle: "Only the mail that needs a person",
    status: "Private",
    blurb:
      "Three times a weekday it reads my inboxes and tells me only what actually needs me. Everything else can wait.",
    stack: "Python · launchd · SwiftBar · Claude",
    actions: [],
  },
  froggarden: {
    name: "Frog Garden",
    year: 2026,
    icon: frogGardenIco,
    subtitle: "A to-do list you tend like a garden",
    status: "Live on the web",
    blurb:
      "Do the task you're dreading first, then watch a bonsai grow through the day as frog friends gather. No streaks, no scoreboards.",
    stack: "Next.js · TypeScript · MUI · Framer Motion",
    actions: [
      { kind: "site", href: "https://zenfrog.netlify.app", label: "Open it" },
      { kind: "github", href: "https://github.com/twknab/zen-frog-todo" },
    ],
  },
  gearlist: {
    name: "GearList",
    year: 2019,
    icon: gearListIco,
    subtitle: "Pack lists with real weights",
    status: "Classic",
    blurb:
      "Pack lists that know what everything weighs, so you know your pack weight before it's on your back. It only did packing, and RoamGuru grew from needing more.",
    stack: "Vue · Node · Express · Mongo",
    actions: [
      { kind: "github", href: "https://github.com/twknab/gear_list_MEVN" },
    ],
  },
  hikingtool: {
    name: "HikingTool",
    year: 2017,
    icon: hikingToolIco,
    subtitle: "Trip planning and risk awareness",
    status: "Classic",
    blurb:
      "My first real full-stack app: plan a hike, estimate how long it'll take, and write up how it went. RoamGuru's great-grandparent, back when it only knew hiking.",
    stack: "AngularJS · Node · Express · Mongo",
    actions: [{ kind: "github", href: "https://github.com/twknab/mean_hike" }],
  },
  aqiviewer: {
    name: "AQI Viewer",
    year: 2022,
    icon: aqiViewerIco,
    subtitle: "Is today's air over your line?",
    status: "Classic",
    blurb:
      "Built during a wildfire smoke season: save your city and the air quality number you care about, and it tells you whether today is over the line.",
    stack: "Rails · Hotwire · PostgreSQL",
    actions: [{ kind: "github", href: "https://github.com/twknab/aqi-viewer" }],
  },
  fitnesstracker: {
    name: "Fitness Tracker",
    year: 2017,
    icon: fitnessTrackerIco,
    subtitle: "Workouts and reps",
    status: "Classic",
    blurb: "Log your workouts and reps.",
    stack: "Python · Django · Bootstrap",
    actions: [
      { kind: "github", href: "https://github.com/twknab/workout_tracker" },
    ],
  },
  sockit: {
    name: "Sock It!",
    year: 2017,
    icon: sockItIco,
    subtitle: "Real-time chat",
    status: "Classic",
    blurb:
      "Real-time chat where every timestamp shows up in your own time zone.",
    stack: "Socket.io · Express",
    actions: [
      { kind: "github", href: "https://github.com/twknab/sockets_chat" },
    ],
  },
};

// Folders, App Library style: two "smart" folders up top, then categories.
// An app may sit in more than one, as it does on an iPhone.
export const FOLDERS = [
  {
    name: "Suggestions",
    apps: ["roamguru", "kingsroad", "radian", "squirrelstudio"],
  },
  {
    name: "Recently Added",
    apps: ["kingsroad", "radian", "squirrelstudio", "plumberwars"],
  },
  {
    name: "Outdoors",
    apps: ["roamguru", "gearlist", "hikingtool", "aqiviewer"],
  },
  {
    name: "Productivity",
    apps: ["maildigest", "cloudbar", "froggarden", "radian"],
  },
  {
    name: "Play and Create",
    apps: ["kingsroad", "plumberwars", "squirrelstudio"],
  },
  // The first apps, kept on purpose: the library is meant to show the arc
  // from 2017 to now, not only the newest work.
  {
    name: "Where It Started",
    apps: ["sockit", "hikingtool", "fitnesstracker", "gearlist"],
  },
];
