import React from "react";
import "./About.css";
import AboutImg from "../../assets/Landing.jpg";

const About = () => {
  return (
    <div
      className="about-section"
      style={{ backgroundImage: `url(${AboutImg})` }}
    >
      <div className="about-card">
        <h1>
          About <span>Thrift Store</span>
        </h1>
        <p>
          We believe fashion should be sustainable, affordable, and timeless.
          Our mission is to give pre‑loved items a second life — blending
          vintage charm with modern style. Every piece tells a story, and every
          purchase supports conscious living.
        </p>
        <p>
          Founded with a passion for creativity and community, Thrift Store
          connects people who value quality, individuality, and eco‑friendly
          choices. Join us in redefining what it means to shop smart and stylish.
        </p>
      </div>
    </div>
  );
};

export default About;
