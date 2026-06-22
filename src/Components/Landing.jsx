import React from "react";
import LandingCard from "./LandingCard";
import LandingImg from "../assets/Landing.jpg";
import "../App.css";

const Landing = () => {
  return (
    <div
      className="landing-section"
      style={{ backgroundImage: `url(${LandingImg})` }}
    >
      <LandingCard />
    </div>
  );
};

export default Landing;
