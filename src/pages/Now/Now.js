import React, { useEffect } from "react";
import NowGoals from "../../components/NowGoals/NowGoals";
import NowReading from "../../components/NowReading/NowReading";
import NowListening from "../../components/NowListening/NowListening";
import Timeline from "../../components/Timeline/Timeline";
import NowBranches from "./NowBranches";
import "./Now.css";

const Now = () => {
  // Arriving from further down another page would otherwise keep that scroll position
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="Now">
      <header className="Now-intro">
        <h1 className="Now-title">What I’m up to these days</h1>
      </header>
      <div className="Now-columns">
        <NowGoals />
        <NowReading />
        <NowListening />
      </div>
      <Timeline />
      {/* The timeline's line branching up into the columns */}
      <NowBranches />
    </div>
  );
};

export default Now;
