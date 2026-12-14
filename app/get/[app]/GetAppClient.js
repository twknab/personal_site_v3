"use client";

import Link from "next/link";
import React, { useSyncExternalStore } from "react";
import Image from "react-bootstrap/Image";
import { FaApple, FaPlay, FaWindows } from "react-icons/fa";
import { platformLine } from "../../../src/lib/shareApps";
import ShareButton from "../../../src/components/common/ShareButton";

const PLATFORMS = {
  mac: { icon: FaApple, label: "Download for Mac" },
  windows: { icon: FaWindows, label: "Download for Windows" },
};

// Puts the visitor's own platform first. The static HTML ships Mac first
// (the server snapshot); Windows visitors get theirs promoted on hydration.
const noSubscribe = () => () => {};
function usePreferredPlatform() {
  return useSyncExternalStore(
    noSubscribe,
    () => (/Windows/i.test(navigator.userAgent) ? "windows" : "mac"),
    () => "mac",
  );
}

export default function GetAppClient({ app, iconSrc }) {
  const preferred = usePreferredPlatform();
  const keys = Object.keys(PLATFORMS)
    .filter((k) => app.downloads[k])
    .sort((a, b) => (a === preferred ? -1 : b === preferred ? 1 : 0));

  return (
    <main
      className="get-app"
      style={{ "--get-bg": app.colors.bg, "--get-accent": app.colors.accent }}
    >
      <div className="get-app-card">
        <Image src={iconSrc} alt="" className="get-app-icon" />
        <h1 className="get-app-name">{app.name}</h1>
        <p className="get-app-tagline">{app.tagline}</p>
        <p className="get-app-blurb">{app.blurb}</p>
        <div className="get-app-buttons">
          {keys.map((k, i) => {
            const { icon: Icon, label } = PLATFORMS[k];
            return (
              <a
                key={k}
                href={app.downloads[k]}
                target="_blank"
                rel="noopener noreferrer"
                className={`get-app-btn${i === 0 ? " get-app-btn-primary" : ""}`}
              >
                <Icon aria-hidden="true" />
                {label}
              </a>
            );
          })}
          {app.downloads.web && (
            <a
              href={app.downloads.web}
              target="_blank"
              rel="noopener noreferrer"
              className={`get-app-btn${keys.length ? "" : " get-app-btn-primary"}`}
            >
              <FaPlay aria-hidden="true" />
              Play in your browser
            </a>
          )}
        </div>
        <p className="get-app-free">
          Free for {platformLine(app.downloads)} while it&rsquo;s early. Try it
          and tell me what you think.
        </p>
        <div className="get-app-footer">
          <ShareButton
            slug={app.slug}
            name={app.name}
            tagline={app.tagline}
            className="get-app-share"
          />
          <Link href="/#projects" className="get-app-home">
            More from timknab.dev
          </Link>
        </div>
      </div>
    </main>
  );
}
