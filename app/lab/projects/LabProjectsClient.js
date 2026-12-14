"use client";

import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import SectionHeading from "../../../src/components/common/SectionHeading";
import AppLibrary from "../../../src/components/main/library/AppLibrary";

export default function LabProjectsClient() {
  return (
    <div className="lab-projects">
      <Row className="projects">
        <Col lg>
          <SectionHeading id="projects" label="Projects">
            Projects
          </SectionHeading>
          <p className="lib-intro">
            Thirteen apps and counting. Tap one to see what it is and try it.
          </p>
          <AppLibrary />
        </Col>
      </Row>
    </div>
  );
}
