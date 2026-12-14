"use client";

import React, { useSyncExternalStore } from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

// A live Windy.com wind map of Washington, run as a wide strip under the
// footer's "from Washington" line (#55).
//
// Privacy, on purpose: the map is centred on the middle of the state (near
// Ellensburg), not on any city, and carries no marker. The centre point sits
// in the iframe URL where anyone can read it, so it must never be somewhere
// personal. The page already says "from Washington"; this adds nothing more.
const CENTER = { lat: 47.3, lon: -120.6 };

// A narrow screen can't fit the state at the desktop zoom, so phones get one
// level further out to keep the coast, the Sound and the Cascades in frame.
const PHONE_QUERY = "(max-width: 767px)";

function subscribe(onChange) {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

// Server and first client render assume a wide screen, so the static HTML and
// hydration agree; a phone swaps the zoom right after. The iframe is
// lazy-loaded and sits at the very bottom of the page, so by the time it is
// fetched the zoom is already the phone's.
function useIsPhone() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

export function windyEmbedUrl({ zoom }) {
  const params = new URLSearchParams({
    lat: String(CENTER.lat),
    lon: String(CENTER.lon),
    detailLat: String(CENTER.lat),
    detailLon: String(CENTER.lon),
    zoom: String(zoom),
    level: "surface",
    overlay: "wind",
    product: "ecmwf",
    menu: "",
    message: "true",
    marker: "",
    calendar: "now",
    pressure: "",
    type: "map",
    location: "coordinates",
    detail: "",
    metricWind: "mph",
    metricTemp: "°F",
    radarRange: "-1",
  });
  return `https://embed.windy.com/embed2.html?${params.toString()}`;
}

function WindBar() {
  const isPhone = useIsPhone();
  return (
    <Row className="wind-bar" data-testid="wind-bar">
      <Col>
        <figure className="wind-bar-figure">
          <iframe
            className="wind-bar-map"
            title="Live wind map of Washington State, from Windy.com"
            src={windyEmbedUrl({ zoom: isPhone ? 6 : 7 })}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <figcaption className="wind-bar-caption">
            Washington · live wind, via{" "}
            <a
              href="https://www.windy.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Windy.com
            </a>
          </figcaption>
        </figure>
      </Col>
    </Row>
  );
}

export default WindBar;
