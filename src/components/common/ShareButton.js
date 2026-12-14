"use client";

import React, { useState } from "react";
import { FaCheck, FaShareSquare } from "react-icons/fa";
import { shareUrl } from "../../lib/shareApps";

// Shares an app's /get/<slug> page. On phones and Safari this opens the system
// share sheet (Messages, AirDrop, ...); elsewhere it copies the link and says
// so. The link, not the download, is what's shared: it carries the preview card.
function ShareButton({ slug, name, tagline, className = "" }) {
  const [copied, setCopied] = useState(false);
  const url = shareUrl(slug);

  async function onClick() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: name,
          text: `${name}: ${tagline}`,
          url,
        });
        return;
      } catch (err) {
        // The person closed the sheet: nothing to do.
        if (err && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`share-btn ${className}`.trim()}
      aria-label={`Share ${name}`}
    >
      {copied ? (
        <FaCheck aria-hidden="true" />
      ) : (
        <FaShareSquare aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}

export default ShareButton;
