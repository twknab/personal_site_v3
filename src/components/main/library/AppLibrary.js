"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  FaApple,
  FaExternalLinkAlt,
  FaGamepad,
  FaGithub,
  FaSearch,
  FaWindows,
} from "react-icons/fa";
import ShareButton from "../../common/ShareButton";
import { APPS, FOLDERS } from "./libraryApps";
import { DETAILS } from "./libraryDetails";

const ACTIONS = {
  testflight: { icon: FaApple, label: "Join the TestFlight beta" },
  mac: { icon: FaApple, label: "Download for Mac" },
  windows: { icon: FaWindows, label: "Download for Windows" },
  play: { icon: FaGamepad, label: "Play it" },
  site: { icon: FaExternalLinkAlt, label: "Visit" },
  github: { icon: FaGithub, label: "View on GitHub" },
};

function AppIcon({ id, onOpen, size = "lg" }) {
  const app = APPS[id];
  return (
    <button
      type="button"
      className={`lib-icon lib-icon-${size}`}
      onClick={() => onOpen(id)}
      aria-label={`Open ${app.name}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
      <img src={app.icon.src} alt="" loading="lazy" decoding="async" />
    </button>
  );
}

function Folder({ folder, onOpen }) {
  return (
    <div className="lib-folder">
      <div className="lib-folder-box">
        {folder.apps.map((id) => (
          <AppIcon key={id} id={id} onOpen={onOpen} />
        ))}
      </div>
      <div className="lib-folder-name">{folder.name}</div>
    </div>
  );
}

function Drawer({ id, onClose }) {
  const app = APPS[id];
  const details = DETAILS[id] || [];
  const closeRef = useRef(null);
  const sheetRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // preventScroll: the sheet is still sliding in, and a plain focus() would
    // scroll the phone screen to reach it.
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    // A tap anywhere outside the sheet shrinks it back down, not only on the
    // dimmed screen inside the phone: on wide screens most of the page sits
    // outside the drawn phone, where the scrim can't reach.
    const onOutside = (e) => {
      // composedPath is fixed at dispatch, so a tap on something inside that
      // re-renders away (Read more swapping the summary) still counts as inside.
      if (sheetRef.current && !e.composedPath().includes(sheetRef.current))
        onClose();
    };
    document.addEventListener("click", onOutside);
    // On phones the sheet is docked to the viewport, so hold the page still
    // behind it. On wide screens it lives inside the drawn phone and the page
    // can keep scrolling.
    const docked = window.matchMedia("(max-width: 767px)").matches;
    const prevOverflow = document.body.style.overflow;
    if (docked) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onOutside);
      if (docked) document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div className="lib-drawer-layer">
      <button
        type="button"
        className="lib-scrim"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        ref={sheetRef}
        className="lib-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lib-drawer-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="lib-grabber"
          aria-label="Close"
          onClick={onClose}
        />
        <div className="lib-drawer-head">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img src={app.icon.src} alt="" className="lib-drawer-icon" loading="lazy" decoding="async" />
          <div>
            <h3 id="lib-drawer-title" className="lib-drawer-name">
              {app.name}
            </h3>
            <div className="lib-drawer-sub">{app.subtitle}</div>
            <div className="lib-drawer-status">
              {app.year} · {app.status}
            </div>
          </div>
        </div>
        {app.video && (
          <video
            className="lib-drawer-video"
            src={app.video}
            poster={app.poster}
            controls
            muted
            playsInline
            preload="none"
            aria-label={`${app.name} in fifteen seconds, no sound`}
          />
        )}
        {/* The write-up replaces the summary rather than repeating it. */}
        {!expanded && <p className="lib-drawer-blurb">{app.blurb}</p>}
        {details.length > 0 && (
          <>
            {expanded && (
              <div className="lib-drawer-details" id={`lib-details-${id}`}>
                {details.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
                <div className="lib-drawer-stack">{app.stack}</div>
              </div>
            )}
            <button
              type="button"
              className="lib-more"
              aria-expanded={expanded}
              aria-controls={`lib-details-${id}`}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? "Show less" : "Read more"}
            </button>
          </>
        )}
        <div className="lib-drawer-actions">
          {app.actions.map((a) =>
            a.kind === "share" ? (
              <ShareButton
                key="share"
                slug={a.slug}
                name={app.name}
                tagline={app.subtitle}
                className="lib-action"
              />
            ) : (
              <a
                key={a.kind}
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`lib-action${a === app.actions[0] ? " lib-action-primary" : ""}`}
              >
                {React.createElement(ACTIONS[a.kind].icon, {
                  "aria-hidden": true,
                })}
                {a.label || ACTIONS[a.kind].label}
              </a>
            ),
          )}
          {app.actions.length === 0 && (
            <span className="lib-drawer-private">Private repository</span>
          )}
        </div>
      </div>
    </div>
  );
}

// The Projects section as an iPhone App Library. On wide screens it sits
// inside a drawn phone; on phones the frame drops away and the library is the
// page. Tapping an icon opens a sheet with the description and actions.
export default function AppLibrary() {
  const [open, setOpen] = useState(null);
  const openerRef = useRef(null);

  const openApp = (id) => {
    openerRef.current = document.activeElement;
    setOpen(id);
  };

  // Hand focus back to the icon that opened the sheet, so a keyboard user
  // picks up where they were rather than at the top of the page.
  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="lib-stage">
      <div className="lib-phone">
        <div className="lib-island" aria-hidden="true" />
        <div className="lib-screen">
          <div className="lib-statusbar" aria-hidden="true">
            <span>9:41</span>
          </div>
          <div className="lib-search" aria-hidden="true">
            <FaSearch />
            App Library
          </div>
          <div className="lib-grid">
            {FOLDERS.map((f) => (
              <Folder key={f.name} folder={f} onOpen={openApp} />
            ))}
          </div>
          <div className="lib-home" aria-hidden="true" />
          {open && <Drawer id={open} onClose={close} />}
        </div>
      </div>
    </div>
  );
}
