import React from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Scroll from "react-scroll";
import SectionHeading from "../common/SectionHeading";
import AppLibrary from "./library/AppLibrary";
import { APPS } from "./library/libraryApps";

const Element = Scroll.Element;

// The Projects section as an iPhone App Library: every project is an icon in
// a folder, and tapping one opens a sheet with its write-up and its links.
// Old work stays in on purpose (the "Where It Started" folder): the library is
// meant to show the arc from 2017 to now.
function Projects() {
  const count = Object.keys(APPS).length;
  return (
    <div>
      <Element name="projects"></Element>
      <Row className="projects">
        <Col lg>
          <SectionHeading id="projects" label="Projects">
            Projects
          </SectionHeading>
          <p className="lib-intro">
            {count} apps and counting, from 2017 to now. Tap one to see what it
            is and try it.
          </p>
          <AppLibrary />
        </Col>
      </Row>
    </div>
  );
}

export default Projects;
