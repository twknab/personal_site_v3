import React from "react";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import Row from "react-bootstrap/Row";
import kingsroadIco from "../../../assets/images/apps/kingsroad-ico.png";
import DownloadButtons from "./DownloadButtons";
import { DOWNLOADS } from "./downloads";

function KingsRoad() {
  return (
    <div>
      <Row className="project-row">
        <Col md="3" className="project-col tilt">
          <Image
            src={kingsroadIco.src}
            alt="Kingsroad app icon"
            className="project-icon"
            rounded
            fluid
          />
        </Col>
        <Col md="9">
          <h3>Kingsroad</h3>
          <p>
            A 3D, third-person PC game for two to eight players: tower defense
            crossed with social deduction. By day, peasants chop timber, mine
            gold, hunt and fortify the village. At the first nightfall one
            player secretly becomes the Sire, the first vampire, who infects the
            animals, levels up and hunts anyone caught outside. The fallen rise
            as vampires. Peasants win by killing the Sire, but every attack on a
            suspect is a gamble; vampires win when no peasants remain.
          </p>
          <p>
            Built in{" "}
            <a
              href="https://godotengine.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Godot 4
            </a>
            , with a headless dedicated server that owns the rules and is the
            only thing that decides what each player is allowed to see, so the
            Sire stays hidden. A small{" "}
            <a
              href="https://www.typescriptlang.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              TypeScript
            </a>{" "}
            lobby hands out invite codes and spins up a server per match, and
            practice servers run on{" "}
            <a
              href="https://cloud.google.com/run"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cloud Run
            </a>
            , provisioned in{" "}
            <a
              href="https://www.terraform.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Terraform
            </a>
            . Early builds for Mac and Windows go out free, and a web build runs
            right in the browser.
          </p>
          <DownloadButtons slots={DOWNLOADS.kingsRoad} share="kingsroad" />
        </Col>
      </Row>
    </div>
  );
}

export default KingsRoad;
