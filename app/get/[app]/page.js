import { notFound } from "next/navigation";
import {
  SHARE_APPS,
  SITE_URL,
  getShareApp,
  platformLine,
  shareUrl,
} from "../../../src/lib/shareApps";
import kingsroadIco from "../../../src/assets/images/apps/kingsroad-ico.png";
import radianIco from "../../../src/assets/images/apps/radian-ico.png";
import squirrelStudioIco from "../../../src/assets/images/apps/squirrelstudio-share.png";
import GetAppClient from "./GetAppClient";

const ICONS = {
  "kingsroad-ico.png": kingsroadIco,
  "radian-ico.png": radianIco,
  "squirrelstudio-share.png": squirrelStudioIco,
};

// One static page per app (static export: no server, so the set is fixed at
// build time and anything else is a 404).
export const dynamicParams = false;

export function generateStaticParams() {
  return SHARE_APPS.map((a) => ({ app: a.slug }));
}

export async function generateMetadata({ params }) {
  const { app: slug } = await params;
  const app = getShareApp(slug);
  if (!app) return {};
  const title = `${app.name}: ${app.tagline}`;
  const description = `${app.blurb} Free for ${platformLine(app.downloads)} while it's early.`;
  // The og:image itself comes from the colocated opengraph-image.js.
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: `/get/${slug}` },
    openGraph: {
      title,
      description,
      url: shareUrl(slug),
      siteName: "timknab.dev",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function GetAppPage({ params }) {
  const { app: slug } = await params;
  const app = getShareApp(slug);
  if (!app) notFound();
  return <GetAppClient app={app} iconSrc={ICONS[app.icon].src} />;
}
