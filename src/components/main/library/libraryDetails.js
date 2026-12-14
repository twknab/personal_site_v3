// The longer write-up behind "Read more" in each app's sheet. Condensed from
// the project cards: a few short paragraphs a visitor can read on a phone,
// keeping the decisions that make each project interesting.
export const DETAILS = {
  roamguru: [
    "Before you go, it answers in words, not a percentage: Ready to go, Nearly there, or Not yet, with the one thing still holding you up named, down to whose drysuit isn't packed.",
    "Gear lists and menus are built once and attached to every trip like it. Each trip counts only what applies: a river trip gets a float plan, tides and a cold water advisory; a conference gets a meetup spot.",
    "Out there, one tap says you're heading out and one button says I'm OK. A safety network of your own people hears when you set out and when you're home. Run an hour past your Back by time and it asks you first, calmly, before it tells anyone.",
    "Every finished trip earns a keepsake print and a stamp. Behind it: a NestJS API on Cloud Run, Firebase Auth and Firestore, Google Maps, all provisioned in Terraform, plus a SwiftUI watch app with readiness on a complication.",
  ],
  kingsroad: [
    "By day, peasants chop timber, mine gold, hunt and fortify the village. At the first nightfall one player secretly becomes the Sire, who infects the animals, levels up and hunts anyone caught outside. The fallen rise as vampires.",
    "Peasants win by killing the Sire, but every attack on a suspect is a gamble. Vampires win when no peasants remain.",
    "Built in Godot 4. A headless dedicated server owns the rules and is the only thing that decides what each player can see, so the Sire stays hidden. A small TypeScript lobby hands out invite codes and spins up a server per match. There's a web build too, so you can play right in the browser.",
  ],
  radian: [
    "Spaces live in a sidebar, each with its own bookmarks, tabs, icon, gradient and, if you want, its own sign-ins. A command bar searches, opens, switches tabs and runs commands from one box, and nothing you type leaves the Mac until you press Return.",
    "Privacy is the default, not a setting: ads, trackers and third-party cookies blocked, cookie banners answered with the most private choice, tracking tags stripped from links, and a weekly Privacy Report counted on your Mac and sent nowhere.",
    "Around that, the things a browser should just do: reader view, video that floats into its own window, tabs that sleep and archive themselves, and Claude in a drawer under the page. There's an iPhone version too, sharing its code and syncing spaces.",
  ],
  squirrelstudio: [
    "A piece is a single Scene: one validated document describing the audio (tempo, key, layered synths, effects) and the picture (pattern family, palette, motion).",
    "Both halves share one clock, and the visuals run off a live frequency analysis of the audio actually playing, so the picture breathes with the sound.",
    "The Scene is a Zod schema shared across a TypeScript monorepo, so the desktop app and the NestJS API agree on it by construction.",
  ],
  plumberwars: [
    "Made for my friends at G's Plumbing. Their crew races a foul-mouthed rival truck across Seattle, then fixes the job.",
    "The repairs are real: sixteen of the most common calls in the Puget Sound area, each broken into the steps a plumber actually takes, with a How pros do it card explaining the standard behind every fix.",
    "Every pixel is drawn in code, from the Space Needle to a dispatch map traced from real coordinates. The EDM soundtrack is synthesized live, the trash talk is voiced with Cloud Text-to-Speech, and scores go to a global leaderboard. Phone-first. Contains language.",
  ],
  cloudbar: [
    "Month-to-date spend against the budget, what's deployed across every project, and whether any of it is on fire, from the macOS menu bar.",
    "Read-only is enforced, not promised: every request passes a guard that allows only GET and BigQuery SELECT, and every billing query is capped so a runaway one fails for free.",
    "The design rule is honest status. A green check appears only when something is up and actually monitored; unknown spend is never shown as zero; every number carries its age.",
  ],
  maildigest: [
    "Reads several mail accounts three times a weekday and reports only what actually needs a person, with Claude doing the triage.",
    "Read-only by construction, and it proves it: a checker diffs unread counts across a run. Replies are drafted, never sent; sending is a separate, opt-in command.",
    "The interesting problem is identity: several aliases land in one inbox, so only the delivery headers can say which address a message belongs to, and that decides how the digest is grouped and which address a reply comes from. Runs on one Mac; nothing is uploaded.",
  ],
  froggarden: [
    "Swallow your frog, the one task you most dread, before the rest of the list unlocks. Then watch a bonsai grow through the day as frog friends gather at its base.",
    "Progress is rewarded organically, not with scoreboards or streaks, alongside a focus timer, a raked-sand canvas to fidget with, and an end-of-day reflection.",
    "Everything stays on your device: no account, no backend, no tracking.",
  ],
  gearlist: [
    "Build gear lists and gear items, add items to lists or lists to items, and see each list's weight and your real-time pack weight before you head out.",
    "Built in 2019 with Vue and Muse UI on the front, Node, Express and Mongo behind it.",
  ],
  hikingtool: [
    "Plan hikes with estimated travel times, using an algorithm adapted from a backpacking book, and keep pre- and post-trip reports alongside them.",
    "One of my first full-stack apps: concept, wireframes, build and deploy, in AngularJS with Node, Express and Mongo.",
  ],
  aqiviewer: [
    "Built during a wildfire smoke season. Save your city and the air quality number you personally care about, and the dashboard tells you whether today is over that line.",
    "Two days, by hand, with custom styling: Rails, Hotwire, bcrypt and PostgreSQL.",
  ],
  fitnesstracker: [
    "Record workouts and repetitions. An early Python project, in Django with Bootstrap.",
  ],
  sockit: [
    "Real-time chat over Socket.io and Express, with every timestamp converted to the reader's own time zone. One of the first things I built.",
  ],
};
