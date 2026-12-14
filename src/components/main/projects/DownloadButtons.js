import React from "react";
import Button from "react-bootstrap/Button";
import { FaApple, FaExternalLinkAlt, FaPlay, FaWindows } from "react-icons/fa";
import { getShareApp } from "../../../lib/shareApps";
import ShareButton from "../../common/ShareButton";

const PLATFORMS = {
  mac: { icon: FaApple, label: "Download for Mac" },
  windows: { icon: FaWindows, label: "Download for Windows" },
};

// Renders the download (and optional site) buttons for one project from its
// entry in downloads.js. Buttons appear in a fixed order: web, Mac, Windows,
// site. The web build leads because it is the one with nothing to install.
// `share` names the app's /get/<slug> page; when given, a Share button sends
// that page (which carries the preview card) rather than the raw download.
function DownloadButtons({ slots, siteLabel = "Visit the site", share }) {
  const shareApp = share ? getShareApp(share) : null;
  const buttons = [];

  if (slots.web) {
    buttons.push(
      <Button
        key="web"
        variant="primary"
        size="lg"
        href={slots.web}
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn"
      >
        <FaPlay aria-hidden="true" />
        Play in your browser
      </Button>,
    );
  }

  Object.entries(PLATFORMS).forEach(([key, { icon: Icon, label }]) => {
    if (!(key in slots)) return;
    const href = slots[key];
    buttons.push(
      href ? (
        <Button
          key={key}
          variant="primary"
          size="lg"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          <Icon aria-hidden="true" />
          {label}
        </Button>
      ) : (
        <Button
          key={key}
          variant="primary"
          size="lg"
          className="project-btn project-btn-pending"
          disabled
        >
          <Icon aria-hidden="true" />
          {label}
          <span className="project-btn-soon">soon</span>
        </Button>
      ),
    );
  });

  if (slots.site) {
    buttons.push(
      <Button
        key="site"
        variant="primary"
        size="lg"
        href={slots.site}
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn"
      >
        <FaExternalLinkAlt aria-hidden="true" />
        {siteLabel}
      </Button>,
    );
  }

  if (!buttons.length) return null;

  return (
    <div className="project-downloads">
      {buttons}
      {shareApp && (
        <ShareButton
          slug={shareApp.slug}
          name={shareApp.name}
          tagline={shareApp.tagline}
          className="project-share"
        />
      )}
      <p className="project-downloads-note">
        Free while it&rsquo;s early. Try it and tell me what you think.
      </p>
    </div>
  );
}

export default DownloadButtons;
