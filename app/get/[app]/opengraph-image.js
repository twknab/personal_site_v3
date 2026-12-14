import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import {
  SHARE_APPS,
  getShareApp,
  platformLine,
} from "../../../src/lib/shareApps";

// The card Messages (and anything else that unfurls links) shows for
// /get/<slug>. Drawn at build time from the app's own icon, in the site's
// display face, so every card stays in step with shareApps.js.
//
// Fonts are vendored (src/assets/fonts/og, SIL OFL) rather than fetched, so a
// build never depends on Google Fonts being reachable.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "App card from timknab.dev";

export function generateStaticParams() {
  return SHARE_APPS.map((a) => ({ app: a.slug }));
}

const root = process.cwd();

// Bungee runs about 0.72em a glyph; fit the name in the ~600px beside the
// icon, never larger than 92px.
const nameSize = (name) => Math.min(92, Math.floor(600 / (name.length * 0.72)));
const read = (...p) => readFile(path.join(root, ...p));

export default async function Image({ params }) {
  const { app: slug } = await params;
  const app = getShareApp(slug);
  const [icon, bungee, raleway] = await Promise.all([
    read("src/assets/images/apps", app.icon),
    read("src/assets/fonts/og/Bungee-Regular.ttf"),
    read("src/assets/fonts/og/Raleway-Medium.ttf"),
  ]);
  const iconSrc = `data:image/png;base64,${icon.toString("base64")}`;
  const { bg, accent } = app.colors;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        padding: "0 80px",
        gap: 64,
        background: `radial-gradient(circle at 85% 15%, ${accent}33 0%, transparent 45%), ${bg}`,
        fontFamily: "Raleway",
        color: "#ffffff",
      }}
    >
      <img src={iconSrc} width={360} height={360} alt="" />
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <div
          style={{
            fontFamily: "Bungee",
            fontSize: nameSize(app.name),
            lineHeight: 1,
          }}
        >
          {app.name}
        </div>
        <div style={{ fontSize: 38, marginTop: 22, opacity: 0.92 }}>
          {app.tagline}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            alignSelf: "flex-start",
            padding: "10px 26px",
            borderRadius: 999,
            border: `3px solid ${accent}`,
            color: accent,
            fontSize: 32,
          }}
        >
          {`Free for ${platformLine(app.downloads)}`}
        </div>
        <div style={{ fontSize: 28, marginTop: 44, opacity: 0.7 }}>
          timknab.dev
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Bungee", data: bungee, weight: 400, style: "normal" },
        { name: "Raleway", data: raleway, weight: 500, style: "normal" },
      ],
    },
  );
}
