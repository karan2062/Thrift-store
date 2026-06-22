import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";   // ✅ external CSS only

const LandingCard = () => {
  const navigate = useNavigate();

  return (
    <div className="card-content">
      <h1>
        Curated Vintage Finds, <span>Modern Style</span>
      </h1>
      <p>
        Consciously selected pieces from across the decades, reimagined for
        the contemporary wardrobe. Join the movement towards sustainable
        elegance.
      </p>
      <button className="shop-btn" onClick={() => navigate("/shop")}>
        Shop Now
      </button>
    </div>
  );
};

export default LandingCard;
