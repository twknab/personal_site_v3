import React from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import { FaEnvelope, FaExternalLinkAlt } from "react-icons/fa";
import roamGuruIco from "../../../assets/images/apps/roamguru-ico.png";

const SITE = "https://roam.guru";
const INVITE = "mailto:support@roam.guru?subject=RoamGuru%20beta";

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
            A trip-readiness app for every kind of trip: a solo hike, a road
            trip with the kids, a team offsite, a cabin weekend with friends.
            One screen answers the night-before question &mdash; are we ready?
          </p>
          <p>
            Gear lists and menus live in a library and attach to the next trip,
            with whatever does not apply switched off. Checklists record who
            checked what. People say where they stand (en route, delayed,
            arrived), and a solo traveler can share a plan with the time they
            expect to be back. Trips that need it get National Weather Service
            forecasts, nearby places, and a cold water advisory from measured
            water temperatures. Finish one and it prints a keepsake of where you
            went and what you carried.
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
            . In active development; iOS TestFlight first.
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
            href={INVITE}
            className="project-btn"
          >
            <FaEnvelope aria-hidden="true" />
            Ask for Invite
          </Button>
        </Col>
      </Row>
    </div>
  );
}

export default RoamGuru;
