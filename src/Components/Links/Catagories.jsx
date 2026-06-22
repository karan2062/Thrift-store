import React from "react";
import { NavLink } from "react-router-dom";
import "./Catagories.css";

import laptop from "../../assets/Catagory images/laptop.jpg";
import Mobile from "../../assets/Catagory images/Mobile.jpg";
import Gadget from "../../assets/Catagory images/Gadget.jpg";
import Beauty from "../../assets/Catagory images/Beauty.jpg";

const Catagories = () => {
  return (
    <div className="categories">
      <h2 className="featured">Featured</h2>
      <h1 className="title">New Arrival</h1>

      <div className="layout">
        {/* Left large card */}
        <div className="card large">
          <img src={laptop} alt="PlayStation 5" />
          <div className="info">
            <h3>PlayStation 5</h3>
            <p>Black and White version of the PS5 coming out on sale.</p>
            <NavLink to="/shop" className="shop-btn">Shop Now</NavLink>
          </div>
        </div>

        {/* Right column cards */}
        <div className="right-column">
          <div className="card small">
            <img src={Mobile} alt="Women's Collections" />
            <div className="info dark">
              <h3>Women’s Collections</h3>
              <p>Featured woman collections that give you another vibe.</p>
              <NavLink to="/shop" className="shop-btn">Shop Now</NavLink>
            </div>
          </div>

          <div className="bottom-row">
            <div className="card small">
              <img src={Gadget} alt="Speakers" />
              <div className="info dark">
                <h3>Speakers</h3>
                <p>Amazon wireless speakers</p>
                <NavLink to="/shop" className="shop-btn">Shop Now</NavLink>
              </div>
            </div>

            <div className="card small">
              <img src={Beauty} alt="Perfume" />
              <div className="info dark">
                <h3>Perfume</h3>
                <p>GUCCI INTENSE‑OUD EDP</p>
                <NavLink to="/shop" className="shop-btn">Shop Now</NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catagories;
