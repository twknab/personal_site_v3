import React from "react";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import radianIco from "../../../assets/images/apps/radian-ico.png";
import DownloadButtons from "./DownloadButtons";
import { DOWNLOADS } from "./downloads";

function Radian() {
  return (
    <div>
      <Row className="project-row">
        <Col md="3" className="project-col tilt">
          <Image
            src={radianIco.src}
            alt="Radian app icon"
            className="project-icon"
            rounded
            fluid
          />
        </Col>
        <Col md="9">
          <h3>Radian</h3>
          <p>
            A calm, private browser for the Mac. Spaces live in a sidebar, each
            with its own bookmarks, tabs, icon and gradient, and its own
            sign-ins if you want Work and Play kept apart. A command bar
            searches, opens, switches tabs and runs commands from one box, and
            nothing you type leaves the machine until you press Return.
          </p>
          <p>
            Privacy is the default rather than a setting: ads, trackers and
            third-party cookies are blocked, cookie banners are answered with
            the most private choice, tracking tags are stripped from links, and
            a Privacy Report shows who tried what over the last week, counted on
            your Mac and sent nowhere. Around that, the things a browser should
            just do: reader view, video that floats out into its own window,
            tabs that sleep and archive themselves, and Claude in a drawer under
            the page.
          </p>
          <p>
            <a
              href="https://www.electronjs.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Electron
            </a>{" "}
            with Chromium inside, blocking on{" "}
            <a
              href="https://github.com/ghostery/adblocker"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ghostery&rsquo;s open-source engine
            </a>
            , and an{" "}
            <a
              href="https://expo.dev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Expo
            </a>{" "}
            iPhone app that shares its code and syncs spaces through{" "}
            <a
              href="https://firebase.google.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Firebase
            </a>
            . Named for the unit an arc is measured in.
          </p>
          <DownloadButtons slots={DOWNLOADS.radian} share="radian" />
        </Col>
      </Row>
    </div>
  );
}

export default Radian;
