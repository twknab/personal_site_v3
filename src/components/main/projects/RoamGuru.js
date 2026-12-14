import React from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import { FaApple, FaExternalLinkAlt } from "react-icons/fa";
import roamGuruWordmark from "../../../assets/images/apps/roamguru-wordmark.png";

const SITE = "https://roam.guru";
const TESTFLIGHT = "https://testflight.apple.com/join/Ny1AfWsX";

function RoamGuru() {
  return (
    <div>
      <Row className="project-row">
        <Col md="3" className="project-col project-video-col">
          {/*
            The 15-second story cut from roam.guru's own homepage, copied from
            the roam-guru-web repo (public/video/story.mp4). Click-to-play with
            controls, no autoplay: the card sits mid-page and a moving picture
            there would pull the eye off everything around it.
          */}
          <video
            className="project-video"
            src="/video/roamguru-story.mp4"
            poster="/video/roamguru-story.jpg"
            aria-label="A fifteen-second video with no sound. A new trip is made in the app, a safety contact follows a hike on a map, and a keepsake print of the hike appears."
            controls
            muted
            playsInline
            preload="none"
          />
          <p className="project-video-caption">
            Recorded in the app, with example trips. No sound.
          </p>
        </Col>
        <Col md="9">
          <h3>
            <Image
              src={roamGuruWordmark.src}
              alt=""
              className="project-wordmark"
            />
            <span className="sr-only">RoamGuru</span>
          </h3>
          <p className="project-tagline">
            Go out ready. Come home with a story.
          </p>
          <p>
            The trip app for the whole trip, solo or with a crew: packed and
            prepared before you go, your people in the loop while you&rsquo;re
            out, and a keepsake when you&rsquo;re back.
          </p>
          <p>
            <strong>Before.</strong> The night before, it answers in words, not
            a percentage &mdash; &ldquo;Ready to go&rdquo;, &ldquo;Nearly
            there&rdquo;, &ldquo;Not yet&rdquo; &mdash; and names the one thing
            still holding you up, down to whose drysuit isn&rsquo;t packed. Gear
            lists and menus are built once and attached to every trip like it,
            and each trip counts only what applies: a river trip gets a float
            plan, tides and a cold water advisory; a conference gets a meetup
            spot.
          </p>
          <p>
            <strong>Out there.</strong> One tap says you&rsquo;re heading out,
            one button says &ldquo;I&rsquo;m OK&rdquo;. A safety network of your
            own people hears when you set out and when you&rsquo;re home, and if
            you choose to share location for a trip they follow it on a map,
            signal quality and all. Run an hour past your Back by time and it
            asks you first, calmly, before it tells anyone.
          </p>
          <p>
            <strong>Back.</strong> Every finished trip earns a keepsake print
            and a stamp.
          </p>
          <p>
            <a
              href="https://reactnative.dev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              React Native
            </a>{" "}
            on{" "}
            <a
              href="https://expo.dev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Expo
            </a>
            , with{" "}
            <a
              href="https://callstack.github.io/react-native-paper/"
              target="_blank"
              rel="noopener noreferrer"
            >
              React Native Paper
            </a>
            ,{" "}
            <a
              href="https://tanstack.com/query/latest"
              target="_blank"
              rel="noopener noreferrer"
            >
              TanStack Query
            </a>{" "}
            and{" "}
            <a
              href="https://zod.dev/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Zod
            </a>{" "}
            contracts shared with the server, plus a{" "}
            <a
              href="https://developer.apple.com/documentation/swiftui/"
              target="_blank"
              rel="noopener noreferrer"
            >
              SwiftUI
            </a>{" "}
            watch app that puts readiness in a watch-face complication. Behind
            it, a{" "}
            <a
              href="https://nestjs.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              NestJS
            </a>{" "}
            API on{" "}
            <a
              href="https://cloud.google.com/run"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cloud Run
            </a>{" "}
            with{" "}
            <a
              href="https://firebase.google.com/docs/auth"
              target="_blank"
              rel="noopener noreferrer"
            >
              Firebase Authentication
            </a>
            ,{" "}
            <a
              href="https://firebase.google.com/docs/firestore"
              target="_blank"
              rel="noopener noreferrer"
            >
              Firestore
            </a>{" "}
            and{" "}
            <a
              href="https://developers.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Maps Platform
            </a>
            , all of it provisioned in{" "}
            <a
              href="https://www.terraform.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terraform
            </a>
            . Free in beta on iPhone through TestFlight.
          </p>
          <Button
            variant="primary"
            size="lg"
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn"
          >
            <FaExternalLinkAlt aria-hidden="true" />
            Visit roam.guru
          </Button>
          <Button
            variant="primary"
            size="lg"
            href={TESTFLIGHT}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn"
          >
            <FaApple aria-hidden="true" />
            Join the TestFlight beta
          </Button>
        </Col>
      </Row>
    </div>
  );
}

export default RoamGuru;
