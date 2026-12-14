import React from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import SectionHeading from "../common/SectionHeading";
import AqiViewer from "./projects/AqiViewer";
import CloudBar from "./projects/CloudBar";
import FitnessTracker from "./projects/FitnessTracker";
import FrogGarden from "./projects/FrogGarden";
import GearList from "./projects/GearList";
import HikingTool from "./projects/HikingTool";
import KingsRoad from "./projects/KingsRoad";
import MailDigest from "./projects/MailDigest";
import PlumberWars from "./projects/PlumberWars";
import Radian from "./projects/Radian";
import RoamGuru from "./projects/RoamGuru";
import SockIt from "./projects/SockIt";
import SquirrelStudio from "./projects/SquirrelStudio";
import Scroll from "react-scroll";
const Element = Scroll.Element;

function Projects() {
  return (
    <div>
      <Element name="projects"></Element>
      <Row className="projects">
        <Col lg>
          <SectionHeading id="projects" label="Projects">
            Projects
          </SectionHeading>
          {/* Newest work first: the apps you can try today lead, the older
              experiments bring up the rear. */}
          <RoamGuru />
          <KingsRoad />
          <Radian />
          <SquirrelStudio />
          <PlumberWars />
          <MailDigest />
          <CloudBar />
          <FrogGarden />
          <GearList />
          <HikingTool />
          <FitnessTracker />
          <SockIt />
          <AqiViewer />
        </Col>
      </Row>
    </div>
  );
}

export default Projects;
