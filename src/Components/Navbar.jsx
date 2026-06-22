import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "../App.css";
import { useCart } from "../CartContext";
import SearchBar from "./SearchBar";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const [animate, setAnimate] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  // Trigger animation when cart count changes
  useEffect(() => {
    if (cartCount > 0) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  return (
    <nav className={`navbar${menuOpen ? " menu-open" : ""}`}>
      <NavLink to="/" end className="brand" onClick={closeMenu}>
        Rewind Vintage
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        <NavLink to="/shop" onClick={closeMenu}>Shop</NavLink>
        <NavLink to="/categories" onClick={closeMenu}>Categories</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
      </div>

      <div className="navbar-end">
        <div className="icons">
          <SearchBar />
          <NavLink to="/cart" className="cart-icon">
            👜
            <span className={`cart-count ${animate ? "animate" : ""}`}>
              {cartCount}
            </span>
          </NavLink>
          <NavLink to="/signin" onClick={closeMenu} aria-label="Sign in">
            👤
          </NavLink>
        </div>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
