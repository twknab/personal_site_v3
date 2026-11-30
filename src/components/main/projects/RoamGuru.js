import React from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import { FaExternalLinkAlt } from "react-icons/fa";
import roamGuruIco from "../../../assets/images/apps/roamguru-ico.png";

const SITE = "https://roam.guru";

function RoamGuru() {
  return (
    <div>
      <Row className="project-row">
        <Col
          md="3"
          className="project-col tilt"
          onClick={() => window.open(SITE, "_blank")}
        >
          <Image
            src={roamGuruIco.src}
            alt="RoamGuru app icon"
            className="project-icon"
            rounded
            fluid
          />
        </Col>
        <Col md="9">
          <h3>RoamGuru</h3>
          <p>
            A trip-readiness app for every kind of trip &mdash; a solo hike, a
            road trip with the kids, a team offsite, a cabin weekend with
            friends. The idea is that readiness is the interface: the night
            before, one screen answers &ldquo;are we ready?&rdquo; instead of
            making you reconstruct the answer from memory and six group chats.
            Packing lists and menus live in a library and get attached to the
            next trip with whatever does not apply switched off, so a list is
            written once and reused for years. Checklists record who checked
            what, people say where they stand (en route, delayed, arrived), and
            a solo traveler can share a plan with the time they expect to be
            back. Each trip turns off the readiness steps it does not need
            &mdash; weather and a check-in time matter on the trail, a meetup
            point matters for the conference. The outdoor edges are where it
            gets rigorous: National Weather Service forecasts, nearby places
            worth a stop, and a cold water advisory computed from measured water
            temperatures. Finish a trip and it prints a keepsake of where you
            went, the weather while you were there, and what you carried. The
            mobile app is{" "}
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
            Apple Watch app that puts the readiness ring in a watch-face
            complication. Behind it is a{" "}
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
            </a>
            , and{" "}
            <a
              href="https://developers.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Maps Platform
            </a>
            . Every piece of the cloud, down to DNS and the secret containers,
            is{" "}
            <a
              href="https://www.terraform.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terraform
            </a>{" "}
            &mdash; a console click is a written-down exception, not a habit. In
            active development; iOS TestFlight first.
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
        </Col>
      </Row>
    </div>
  );
}

export default RoamGuru;
