
import React from "react";
import "./index.css";
// @ts-ignore
import { Decoration8, Decoration5 } from "@jiaminghi/data-view-react";

// type Props = {}

const Head = () => {
  return (
    <div className="header">
      <Decoration8 style={{ width: "300px", height: "90px" }} />
      <div className="head-title">
        <span>大屏Demo</span>
        <Decoration5 style={{ width: "500px", height: "90px" }} />
      </div>
      <Decoration8 reverse={true} style={{ width: "300px", height: "90px" }} />
    </div>
  );
};

export default Head;
