import React from "react";
import Homepage from "./views/Homepage";
import ConfettiOverlay from "./components/fun/ConfettiOverlay";
import CursorTrail from "./components/fun/CursorTrail";
import ScrollPilot from "./components/nav/ScrollPilot";
import ScrollProgress from "./components/nav/ScrollProgress";

function App({ recentActivity, techStack, lastCommit }) {
  return (
    <div className="App">
      <ScrollProgress />
      <ConfettiOverlay />
      <CursorTrail />
      <Homepage
        recentActivity={recentActivity}
        techStack={techStack}
        lastCommit={lastCommit}
      />
      <ScrollPilot />
    </div>
  );
}

export default App;
